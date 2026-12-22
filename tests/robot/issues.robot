*** Settings ***
Documentation    Testes de API e ciclo de vida de ocorrências, com dados sintéticos.
Library    IssueApi.py
Library    Collections

*** Test Cases ***
RF-01 Serviço Disponível
    ${status}    ${body}=    API Request    GET    /api/health
    Should Be Equal As Integers    ${status}    200
    Should Be Equal    ${body}[status]    ok

RF-02 Cadastro E Exclusão
    ${payload}=    Create Dictionary    title=Robot Framework Demo    description=Dados fictícios    severity=Média
    ${status}    ${issue}=    API Request    POST    /api/issues    ${payload}
    Should Be Equal As Integers    ${status}    201
    Should Be Equal    ${issue}[status]    Aberto
    ${patch}=    Create Dictionary    status=Resolvido
    ${status}    ${updated}=    API Request    PATCH    /api/issues/${issue}[id]    ${patch}
    Should Be Equal As Integers    ${status}    200
    Should Be Equal    ${updated}[status]    Resolvido
    ${status}    ${body}=    API Request    DELETE    /api/issues/${issue}[id]
    Should Be Equal As Integers    ${status}    204
    ${status}    ${body}=    API Request    GET    /api/issues/${issue}[id]
    Should Be Equal As Integers    ${status}    404

RF-03 Validação De Campo Obrigatório
    ${payload}=    Create Dictionary    title=${EMPTY}    severity=Alta
    ${status}    ${body}=    API Request    POST    /api/issues    ${payload}
    Should Be Equal As Integers    ${status}    400
    Should Contain    ${body}[error]    Título
