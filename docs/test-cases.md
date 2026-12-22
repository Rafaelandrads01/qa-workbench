# Casos de teste e rastreabilidade

| ID | Prioridade | Regras | Ação | Resultado esperado | Automação |
|---|---|---|---|---|---|
| CT01 | Alta | RN01–RN04, RN08 | Cadastrar título válido, descrição e severidade Alta | Registro criado em Aberto; contador +1; HTTP 201 | API-02, E2E-01, Selenium, RF-02, PM-02 |
| CT02 | Alta | RN01 | Tentar cadastrar título vazio, espaços, 2 caracteres | Bloqueio, mensagem clara e HTTP 400 na API | API-03, E2E-02, Selenium, RF-03, PM-05 |
| CT03 | Alta | RN01 | Validar comprimentos 3, 100, 101 | 3/100 aceitos, 101 rejeitado | API-04 |
| CT04 | Média | RN02, RN03 | Enviar descrição > 500 ou severidade fora da lista | HTTP 400; cadastro recusado | API-05, API-06 |
| CT05 | Média | RN05 | Buscar texto em letras maiúsculas e filtrar status | Apenas ocorrências compatíveis | API-07, E2E-03 |
| CT06 | Alta | RN04, RN08 | Alterar status e recarregar a página | Estado mantido na sessão do servidor | API-08, E2E-04, Selenium, RF-02, PM-04 |
| CT07 | Alta | RN07 | Tentar alterar o ID pelo PATCH | HTTP 400; ID preservado | API-09 |
| CT08 | Alta | RN06, RN08 | Excluir e aceitar confirmação | Item removido; HTTP 204 e consulta 404 | API-10, E2E-05, RF-02, PM-06/07 |
| CT09 | Média | RN09 | Usar viewport mobile e criar ocorrência | Formulário visível e fluxo concluído | E2E-06; Smoke |
| CT10 | Média | Disponibilidade | Consultar health e recursos estáticos | HTTP 200 | API-01, API-12, RF-01, PM-01 |
| CT11 | Média | Tratamento de erros | Consultar ID inválido e usar método não permitido | HTTP 404 e 405 | API-11 |

## BDD

```gherkin
Funcionalidade: Gestão de ocorrências
  Cenário: Registrar uma ocorrência com sucesso
    Dado que o QA está na página de ocorrências
    Quando informar um título válido e uma severidade permitida
    E salvar a ocorrência
    Então a ocorrência deve ser exibida com status "Aberto"
    E o total de ocorrências deve aumentar em uma unidade

  Cenário: Impedir cadastro inválido
    Dado que o formulário de cadastro está aberto
    Quando o QA tentar salvar sem preencher o título
    Então a aplicação deve exibir uma mensagem de validação
    E não deve criar uma ocorrência

  Cenário: Alterar o status de uma ocorrência
    Dado que exista uma ocorrência em aberto
    Quando alterar seu status para "Resolvido"
    Então o status deve permanecer "Resolvido" ao recarregar a página
```

Os cenários BDD são documentação de critérios; não representam uma suíte Cucumber executada.
