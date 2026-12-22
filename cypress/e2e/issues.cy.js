const ui = (id) => cy.get('[data-testid="' + id + '"]');
const unique = () => 'CT Cypress ' + Date.now() + '-' + Cypress._.random(100, 999);

// The HTTP response can arrive before the app has rendered the updated DOM.
function waitForIssues() {
  cy.wait('@issues').then(({ response }) => {
    expect(response.statusCode).to.eq(200);
    expect(response.body).to.be.an('array');
    ui('metric-total').should('have.text', String(response.body.length));
  });
}

function createIssue(title, severity = 'Alta') {
  cy.intercept('POST', '/api/issues').as('createIssue');
  ui('open-form').click();
  ui('title').type(title);
  ui('description').type('Massa de teste fictícia');
  ui('severity').select(severity);
  ui('save').click();
  cy.wait('@createIssue').its('response.statusCode').should('eq', 201);
  waitForIssues();
  cy.contains('[data-testid="issue-row"]', title).should('be.visible');
}

describe('QA Workbench - regressão E2E', () => {
  beforeEach(() => {
    cy.intercept('GET', '/api/issues').as('issues');
    cy.visit('/');
    waitForIssues();
  });

  it('E2E-01 | cadastra ocorrência e incrementa contador', () => {
    const title = unique();
    ui('metric-total')
      .should(($total) => expect($total.text()).to.match(/^\d+$/))
      .then(($total) => {
        const before = Number($total.text());
        createIssue(title);
        ui('metric-total').should('have.text', String(before + 1));
        cy.contains('[data-testid="issue-row"]', title)
          .find('[data-testid="issue-severity"]')
          .should('have.text', 'Alta');
      });
  });

  it('E2E-02 | impede cadastro inválido', () => {
    ui('open-form').click();
    ui('save').click();
    ui('form-error').should('be.visible').and('contain', 'Título');
    cy.get('#issue-dialog').should('have.attr', 'open');
  });

  it('E2E-03 | pesquisa e filtra por status', () => {
    const title = unique();
    createIssue(title);
    ui('search').type(title);
    ui('issue-row').should('have.length', 1);
    ui('status-filter').select('Resolvido');
    cy.contains('Nenhuma ocorrência encontrada.').should('be.visible');
    ui('status-filter').select('Aberto');
    ui('issue-row').should('have.length', 1);
  });

  it('E2E-04 | atualiza status e mantém dado ao recarregar', () => {
    const title = unique();
    createIssue(title);
    cy.intercept('PATCH', '/api/issues/*').as('updateIssue');
    cy.contains('[data-testid="issue-row"]', title)
      .find('[data-testid="issue-status"]').select('Resolvido');
    cy.wait('@updateIssue').its('response.statusCode').should('eq', 200);
    waitForIssues();
    cy.contains('Status atualizado.').should('be.visible');
    cy.reload();
    waitForIssues();
    cy.contains('[data-testid="issue-row"]', title)
      .find('[data-testid="issue-status"]')
      .should('have.value', 'Resolvido');
  });

  it('E2E-05 | exclui ocorrência após confirmação', () => {
    const title = unique();
    createIssue(title);
    cy.intercept('DELETE', '/api/issues/*').as('deleteIssue');
    cy.on('window:confirm', () => true);
    cy.contains('[data-testid="issue-row"]', title)
      .find('[data-testid="delete-issue"]').click();
    cy.wait('@deleteIssue').its('response.statusCode').should('eq', 204);
    waitForIssues();
    cy.contains('Ocorrência excluída.').should('be.visible');
    cy.contains('[data-testid="issue-row"]', title).should('not.exist');
  });

  it('E2E-06 | mantém operação em viewport mobile', () => {
    cy.viewport('iphone-8');
    const title = unique();
    createIssue(title, 'Média');
    cy.get('body').should('be.visible');
    cy.contains('[data-testid="issue-row"]', title).should('be.visible');
  });
});
