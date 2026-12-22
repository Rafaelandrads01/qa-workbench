const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');
const {randomUUID} = require('node:crypto');

const statuses = ['Aberto', 'Em análise', 'Resolvido'];
const severities = ['Baixa', 'Média', 'Alta', 'Crítica'];
const samples = [
  {id:'QA-001', title:'Filtro de busca não retorna resultados', description:'Pesquisar por ocorrência em ambiente de homologação.', severity:'Alta', status:'Aberto'},
  {id:'QA-002', title:'Mensagem de validação em formulário', description:'Validar feedback ao tentar salvar campos obrigatórios vazios.', severity:'Média', status:'Em análise'},
  {id:'QA-003', title:'Ajuste de layout responsivo', description:'Conferir exibição em largura de tela reduzida.', severity:'Baixa', status:'Resolvido'}
];

function send(res, status, payload) {
  res.writeHead(status, {'Content-Type':'application/json; charset=utf-8', 'Cache-Control':'no-store'});
  res.end(payload === undefined ? '' : JSON.stringify(payload));
}
function fail(res, status, message) { send(res, status, {error:message}); }
async function body(req) {
  let raw='';
  for await (const chunk of req) {
    raw+=chunk;
    if (Buffer.byteLength(raw)>65536) throw new Error('Payload muito grande.');
  }
  try { const value=JSON.parse(raw); if (!value || typeof value!=='object' || Array.isArray(value)) throw new Error(); return value; }
  catch { throw new Error('JSON inválido.'); }
}
function validate(data) {
  if(typeof data.title!=='string' || data.title.trim().length<3 || data.title.trim().length>100)
    return 'Título deve ter entre 3 e 100 caracteres.';
  if(typeof data.description!=='string' || data.description.trim().length>500)
    return 'Descrição deve ter até 500 caracteres.';
  if(!severities.includes(data.severity)) return 'Severidade inválida.';
  if(!statuses.includes(data.status)) return 'Status inválido.';
  return null;
}
function createServer({seed=true}={}) {
  const issues = seed ? samples.map(i=>({...i})) : [];
  return http.createServer(async (req,res) => {
    const url=new URL(req.url,'http://localhost');
    try {
      if(req.method==='GET' && url.pathname==='/api/health') return send(res,200,{status:'ok'});
      if(url.pathname==='/api/issues') {
        if(req.method==='GET') {
          const q=(url.searchParams.get('q')||'').trim().toLowerCase();
          const status=url.searchParams.get('status');
          if(status && !statuses.includes(status)) return fail(res,400,'Status inválido.');
          return send(res,200,issues.filter(i=>(!status||i.status===status)&&(!q||[i.title,i.description,i.id].some(t=>t.toLowerCase().includes(q)))));
        }
        if(req.method==='POST') {
          const p=await body(req);
          const data={title:typeof p.title==='string'?p.title.trim():p.title,description:p.description ?? '',severity:p.severity,status:p.status ?? 'Aberto'};
          const error=validate(data);
          if(error) return fail(res,400,error);
          const item={id:'QA-'+randomUUID().slice(0,8).toUpperCase(),...data, description:data.description.trim()};
          issues.unshift(item);
          return send(res,201,item);
        }
        return fail(res,405,'Método não permitido.');
      }
      const match=url.pathname.match(/^\/api\/issues\/([A-Z0-9-]+)$/i);
      if(match) {
        const index=issues.findIndex(i=>i.id===match[1]);
        if(index<0) return fail(res,404,'Ocorrência não encontrada.');
        if(req.method==='GET') return send(res,200,issues[index]);
        if(req.method==='PATCH') {
          const p=await body(req);
          if(Object.keys(p).some(k=>!['status','severity','title','description'].includes(k))) return fail(res,400,'Campo não permitido.');
          const candidate={...issues[index],...p};
          const error=validate(candidate);
          if(error) return fail(res,400,error);
          issues[index]={...candidate,title:candidate.title.trim(),description:candidate.description.trim()};
          return send(res,200,issues[index]);
        }
        if(req.method==='DELETE') {issues.splice(index,1); res.writeHead(204); return res.end();}
        return fail(res,405,'Método não permitido.');
      }
      const assets={'/':'index.html','/styles.css':'styles.css','/app.js':'app.js'};
      if(req.method==='GET' && assets[url.pathname]) {
        const file=assets[url.pathname], extension=path.extname(file);
        const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript'}[extension];
        res.writeHead(200,{'Content-Type':mime+'; charset=utf-8','X-Content-Type-Options':'nosniff'});
        return res.end(fs.readFileSync(path.join(__dirname,file)));
      }
      return fail(res,404,'Recurso não encontrado.');
    } catch(e) {return fail(res,400,e.message);}
  });
}
if(require.main===module) {
  const port=Number(process.env.PORT||3000);
  createServer().listen(port,'0.0.0.0',()=>console.log('QA Workbench: http://localhost:'+port));
}
module.exports={createServer};
