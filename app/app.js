const $=id=>document.getElementById(id);
const dialog=$('issue-dialog'); let issues=[];
const statusValues=['Aberto','Em análise','Resolvido'];
async function request(url, options={}) {
  const response=await fetch(url,{headers:{'Content-Type':'application/json'},...options});
  if(response.status===204) return;
  const data=await response.json();
  if(!response.ok) throw new Error(data.error||'Falha na requisição.');
  return data;
}
function element(type, text, cls) {
  const node=document.createElement(type);
  if(text!==undefined)node.textContent=text;
  if(cls)node.className=cls;
  return node;
}
function toast(text){$('toast').textContent=text;$('toast').hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').hidden=true,3000);}
function setError(message){$('error').textContent=message;$('error').hidden=!message;}
function render(){
  $('metric-total').textContent=issues.length;
  $('metric-open').textContent=issues.filter(i=>i.status==='Aberto').length;
  $('metric-analysis').textContent=issues.filter(i=>i.status==='Em análise').length;
  $('metric-resolved').textContent=issues.filter(i=>i.status==='Resolvido').length;
  const q=$('search').value.trim().toLowerCase(), status=$('status-filter').value;
  const view=issues.filter(i=>(!status||i.status===status)&&(!q||[i.title,i.description,i.id].some(s=>s.toLowerCase().includes(q))));
  $('list-count').textContent=String(view.length)+' de '+String(issues.length)+' ocorrências';
  const list=$('issues'); list.replaceChildren();
  if(!view.length){list.append(element('p','Nenhuma ocorrência encontrada.','empty'));return;}
  for(const issue of view){
    const row=element('article',undefined,'row');row.dataset.testid='issue-row';row.dataset.issueId=issue.id;
    const main=element('div',undefined,'issue-main');
    main.append(element('span',issue.id,'issue-id'),element('h3',issue.title,'issue-title'),element('p',issue.description,'issue-desc'));
    const severity=element('span',issue.severity,'badge '+issue.severity);severity.dataset.testid='issue-severity';
    const select=element('select');select.dataset.testid='issue-status';select.setAttribute('aria-label','Status de '+issue.title);
    for(const s of statusValues){const opt=element('option',s);opt.value=s;select.append(opt);}select.value=issue.status;
    select.addEventListener('change',async()=>{try{setError('');await request('/api/issues/'+issue.id,{method:'PATCH',body:JSON.stringify({status:select.value})});await refresh();toast('Status atualizado.');}catch(e){setError(e.message);render();}});
    const remove=element('button','Excluir','delete');remove.dataset.testid='delete-issue';remove.setAttribute('aria-label','Excluir '+issue.title);
    remove.addEventListener('click',async()=>{if(!window.confirm('Excluir esta ocorrência?'))return;try{setError('');await request('/api/issues/'+issue.id,{method:'DELETE'});await refresh();toast('Ocorrência excluída.');}catch(e){setError(e.message);}});
    row.append(main,severity,select,remove);list.append(row);
  }
}
async function refresh(){try{issues=await request('/api/issues');render();}catch(e){setError(e.message);}}
$('search').addEventListener('input',render);$('status-filter').addEventListener('change',render);
$('open-form').addEventListener('click',()=>{$('issue-form').reset();$('form-error').hidden=true;dialog.showModal();$('title').focus();});
$('close-dialog').addEventListener('click',()=>dialog.close());$('cancel-form').addEventListener('click',()=>dialog.close());
$('issue-form').addEventListener('submit',async e=>{
  e.preventDefault();$('form-error').hidden=true;
  const title=$('title').value.trim();if(title.length<3){$('form-error').textContent='Título deve ter entre 3 e 100 caracteres.';$('form-error').hidden=false;$('title').focus();return;}
  const button=$('issue-form').querySelector('button[type=submit]');button.disabled=true;
  try{await request('/api/issues',{method:'POST',body:JSON.stringify({title,description:$('description').value,severity:$('severity').value})});dialog.close();$('search').value='';$('status-filter').value='';await refresh();toast('Ocorrência criada com sucesso.');}
  catch(e){$('form-error').textContent=e.message;$('form-error').hidden=false;}finally{button.disabled=false;}
});
refresh();
