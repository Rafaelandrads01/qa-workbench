const ui=(id)=>cy.get('[data-testid="'+id+'"]');
const unique=()=> 'CT Cypress '+Date.now()+'-'+Cypress._.random(100,999);
function createIssue(title,severity='Alta'){
  ui('open-form').click();ui('title').type(title);ui('description').type('Massa de teste fictícia');ui('severity').select(severity);ui('save').click();
  cy.contains('[data-testid="issue-row"]',title).should('be.visible');
}
describe('QA Workbench - regressão E2E',()=>{
  beforeEach(()=>{cy.intercept('GET','/api/issues').as('issues');cy.visit('/');cy.wait('@issues').its('response.statusCode').should('eq',200);});
  it('E2E-01 | cadastra ocorrência e incrementa contador',()=>{const title=unique();ui('metric-total').invoke('text').then(before=>{createIssue(title);ui('metric-total').should('have.text',String(Number(before)+1));cy.contains('[data-testid="issue-row"]',title).find('[data-testid="issue-severity"]').should('have.text','Alta');});});
  it('E2E-02 | impede cadastro inválido',()=>{ui('open-form').click();ui('save').click();ui('form-error').should('be.visible').and('contain','Título');cy.get('#issue-dialog').should('have.attr','open');});
  it('E2E-03 | pesquisa e filtra por status',()=>{const title=unique();createIssue(title);ui('search').type(title);ui('issue-row').should('have.length',1);ui('status-filter').select('Resolvido');cy.contains('Nenhuma ocorrência encontrada.').should('be.visible');ui('status-filter').select('Aberto');ui('issue-row').should('have.length',1);});
  it('E2E-04 | atualiza status e mantém dado ao recarregar',()=>{const title=unique();createIssue(title);cy.contains('[data-testid="issue-row"]',title).find('[data-testid="issue-status"]').select('Resolvido');cy.contains('Status atualizado.').should('be.visible');cy.reload();cy.contains('[data-testid="issue-row"]',title).find('[data-testid="issue-status"]').should('have.value','Resolvido');});
  it('E2E-05 | exclui ocorrência após confirmação',()=>{const title=unique();createIssue(title);cy.on('window:confirm',()=>true);cy.contains('[data-testid="issue-row"]',title).find('[data-testid="delete-issue"]').click();cy.contains('Ocorrência excluída.').should('be.visible');cy.contains('[data-testid="issue-row"]',title).should('not.exist');});
  it('E2E-06 | mantém operação em viewport mobile',()=>{cy.viewport('iphone-8');const title=unique();createIssue(title,'Média');cy.get('body').should('be.visible');cy.contains('[data-testid="issue-row"]',title).should('be.visible');});
});
