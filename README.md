# QA Workbench | Rafael Silvino

**Analista de Testes QA Pleno · ISTQB CTFL · Automação de Testes · API · Mobile**

Projeto de portfólio que demonstra uma abordagem de qualidade de software do planejamento à regressão automatizada, utilizando um laboratório de gestão de ocorrências desenvolvido exclusivamente para testes. Todos os dados são fictícios; não há código, evidências ou informações de clientes.

[LinkedIn — Rafael Silvino](https://www.linkedin.com/in/rafael-silvino-b28225169/)

## O que este projeto demonstra

| Área | Implementação |
|---|---|
| Análise de requisitos | Regras, cenários, critérios de aceitação, matriz de rastreabilidade |
| Testes manuais | Roteiro funcional e regressivo, tratamento de dados inválidos |
| Automação web | Cypress + JavaScript; Selenium WebDriver + Python |
| Testes de API | Suíte nativa Node.js, coleção Postman/Newman e Robot Framework |
| Performance | Plano JMeter de carga leve para ambiente local |
| CI/CD | Workflow GitHub Actions para execução das suítes e coleta de evidências |
| Mobile | Validação responsiva via viewport; não simula testes em dispositivos Android/iOS reais |

## Aplicação de demonstração

QA Workbench permite cadastrar, consultar, filtrar, alterar o status e excluir ocorrências de software. A aplicação utiliza Node.js e interface web responsiva. O armazenamento é em memória: os dados são reiniciados quando o servidor é encerrado. O objetivo é demonstrar técnicas de teste, não disponibilizar um sistema real de gestão de defeitos.

### Executar localmente (Windows, Linux ou macOS)

Pré-requisito: Node.js 20 ou superior. O servidor não precisa de dependências externas.

```bash
npm start
```

Abra **http://localhost:3000**. Para alterar a porta, configure a variável `PORT`.

### Executar testes automatizados

**API (sem dependências):**

```bash
npm test
```

Os testes de API iniciam um servidor temporário em uma porta livre, sem depender do servidor da aplicação.

**Cypress (E2E web):**

Em um terminal, mantenha `npm start` ativo. Em outro:

```bash
npm install
npm run test:e2e
# modo interativo
npm run test:e2e:open
```

**Selenium + Python:**

Com a aplicação ativa e Chrome instalado (Selenium Manager pode baixar o driver compatível):

```bash
python -m pip install -r tests/selenium/requirements.txt
python -m pytest tests/selenium -v
```

**Robot Framework:**

```bash
python -m pip install -r tests/robot/requirements.txt
robot --outputdir results/robot tests/robot/issues.robot
```

**Postman:**

Importe `postman/QA-Workbench.postman_collection.json` e execute a coleção na ordem. A variável `baseUrl` aponta para `http://localhost:3000`. Ou utilize:

```bash
npx --yes newman@6.2.1 run postman/QA-Workbench.postman_collection.json
```

**JMeter:**

Com o Apache JMeter 5.6+ instalado, abra o arquivo `jmeter/qa-workbench.jmx`. O cenário possui 10 usuários virtuais, ramp-up de 5 s e 5 iterações, totalizando 50 requisições de leitura. Execute somente em seu laboratório:

```bash
jmeter -n -t jmeter/qa-workbench.jmx -l results.jtl -e -o jmeter-report
```

O cenário não estabelece um SLA de mercado — observe taxa de erro, tempos de resposta, percentis e throughput de acordo com o hardware utilizado.

## Resultados de validação

| Suíte | Casos preparados | Estado nesta entrega |
|---|---:|---|
| API Node.js | 12 | **12/12 aprovados** (local e CI) |
| Cypress | 6 | **6/6 aprovados** (CI) |
| Selenium | 2 | **2/2 aprovados** (CI) |
| Robot Framework | 3 | **3/3 aprovados** (CI) |
| Postman/Newman | 7 requisições | **7/7 requisições concluídas com sucesso** (CI) |
| JMeter | 1 cenário | Plano XML validado estruturalmente; carga não executada |
| Smoke Playwright | 1 fluxo | Código complementar; execução pendente |

**GitHub Actions — [execução #4](https://github.com/Rafaelandrads01/qa-workbench/actions/runs/51114297109) concluída com sucesso**, no commit `84415e8`. As suítes automatizadas somam 23 testes aprovados, além das 7 requisições executadas pelo Newman. Consulte os logs e o artefato `qa-evidence` na execução e a [evidência local da API](docs/evidence/api-test-results.txt). JMeter e o smoke Playwright não fizeram parte dessa execução.

**Correções e revalidação:** as primeiras execuções identificaram três problemas na automação. Foi desativado o arquivo de suporte não utilizado do Cypress; o script PM-02 do Postman passou a armazenar o identificador após validação, sem colisão de variável; e o Cypress passou a sincronizar as respostas HTTP com a renderização da interface antes de ler o contador inicial. A execução #4 aprovou as cinco suítes do pipeline.

## Documentação

- [Plano de Testes e critérios de aceitação](docs/test-plan.md)
- [Casos de teste e rastreabilidade](docs/test-cases.md)
- [Exemplo de registro de defeito](docs/bug-report-example.md)
- [Roteiro para apresentação técnica em entrevista](docs/interview.md)
- [Modelo de README pessoal GitHub](PROFILE_README.md)

## Visão técnica

```text
qa-portfolio-rs/
├── app/                    # Aplicação e API REST demonstrativa
├── cypress/e2e/            # Testes E2E JavaScript
├── tests/api/              # Testes de API com Node.js
├── tests/selenium/         # Selenium WebDriver + Python
├── tests/robot/            # Robot Framework
├── postman/                # Coleção exportável
├── jmeter/                 # Plano de carga
├── docs/                   # Casos de teste, evidência e entrevista
└── .github/workflows/      # Pipeline de regressão
```

### Endpoints principais

| Método | Recurso | Respostas |
|---|---|---|
| GET | /api/health | 200 |
| GET | /api/issues?q=...&status=... | 200, 400 |
| POST | /api/issues | 201, 400 |
| GET | /api/issues/:id | 200, 404 |
| PATCH | /api/issues/:id | 200, 400, 404 |
| DELETE | /api/issues/:id | 204, 404 |

## Sobre Rafael

QA Pleno com mais de cinco anos de experiência e certificação ISTQB CTFL. Experiência em testes manuais e automatizados, testes funcionais, regressão, APIs, mobile e qualidade contínua em equipes Scrum e Kanban. Conhecimento adicional de infraestrutura Windows N3, útil para investigar problemas envolvendo aplicações e ambientes.

**English summary:** Mid-level QA Analyst, ISTQB CTFL certified, with 5+ years in software quality. This repository provides a synthetic issue-tracking application, test plans, an executable API suite, Cypress and Selenium web automation, Robot Framework and Postman API tests, a JMeter load test plan and a GitHub Actions workflow. The [GitHub Actions run #4](https://github.com/Rafaelandrads01/qa-workbench/actions/runs/51114297109) completed successfully: 12 Node.js API tests, 6 Cypress tests, 2 Selenium tests, 3 Robot Framework tests and 7 Postman/Newman requests. JMeter load testing and the supplementary Playwright smoke flow have not been executed.

## Página de apresentação

A página estática [docs/index.html](docs/index.html) pode ser aberta localmente. Para publicá-la como GitHub Pages em um repositório autorizado, configure Settings → Pages → Deploy from a branch → branch principal → pasta `/docs`. Este passo deve ser feito somente se o proprietário desejar o portfólio publicamente acessível.
