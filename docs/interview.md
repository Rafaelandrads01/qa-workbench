# Roteiro de demonstração técnica (5–7 minutos)

1. Apresente o problema: validar um ciclo simples de gestão de ocorrências, sem dados reais de cliente.
2. Abra a aplicação e demonstre a massa inicial, cadastro, filtro, mudança de status e exclusão.
3. Mostre o plano de testes: riscos, regras, valores-limite e rastreabilidade.
4. Rode `npm test` e mostre os resultados reais da API.
5. Explique a organização do Cypress/Selenium, o uso dos seletores `data-testid`, a sincronização com requisições e a massa dinâmica.
6. Apresente a coleção Postman, o Robot Framework e a carga leve JMeter.
7. Mostre o workflow de CI/CD. Se o pipeline ainda não tiver rodado, diga isso claramente.

## Perguntas para preparar

- Como escolher o que automatizar? Priorizar fluxos críticos, regressões frequentes, estabilidade e retorno de manutenção.
- Como tratar false positives? Usar seletores estáveis, sincronização por condição, dados isolados e logs.
- Como testar API além de status code? Validar corpo, campos, dados obrigatórios, limites, efeitos e consistência após alterações.
- Por que testar com Cypress e Selenium? Demonstrar estratégias distintas de automação web; não executar sempre todas as ferramentas em um projeto real sem justificativa.
- Como analisar desempenho? Observar percentis, taxa de erro e throughput, alinhando critérios ao ambiente e aos requisitos.

## Pitch sugerido

"Sou Analista de Testes QA Pleno, certificado ISTQB CTFL, com mais de cinco anos de experiência. Este portfólio é um laboratório criado para demonstrar conceitos de planejamento, testes funcionais, API e automação. A suíte de API foi executada e aprovada; estou utilizando o projeto para validar as demais suítes no ambiente adequado. Minha experiência com infraestrutura também complementa a investigação de falhas."

Importante: o portfólio foi construído com auxílio de IA. Antes de apresentá-lo, execute cada suíte e compreenda as decisões técnicas. Não atribua o código a experiências profissionais anteriores nem declare resultados que ainda não foram medidos.
