# Plano de Testes — QA Workbench

**Objetivo:** confirmar que o fluxo principal de gestão de ocorrências funciona de forma consistente na interface e na API, com validação de entradas, status e exclusão.

## Escopo

| Funcionalidade | Risco | Estratégia |
|---|---|---|
| Cadastro de ocorrência | Alto | Funcional, API, partição de equivalência e valores-limite |
| Filtros por texto e status | Médio | Funcional, API, E2E |
| Atualização de estado | Alto | E2E e API, consistência após recarregar |
| Exclusão | Alto | API, E2E, confirmação na interface e recurso inexistente |
| Usabilidade responsiva | Médio | Viewport mobile e revisão manual |
| Desempenho | Médio | Carga leve JMeter, sem SLA predefinido |

## Regras de negócio demonstrativas

- RN01 — Título obrigatório, após remoção de espaços, com mínimo de 3 e máximo de 100 caracteres.
- RN02 — Descrição opcional, limitada a 500 caracteres.
- RN03 — Severidade: Baixa, Média, Alta ou Crítica.
- RN04 — Status inicial Aberto; transições válidas para Aberto, Em análise e Resolvido.
- RN05 — A pesquisa deve considerar título, descrição e ID, sem diferenciar maiúsculas/minúsculas; o filtro por status pode ser combinado com a pesquisa.
- RN06 — Excluir deve exigir confirmação na interface; após exclusão o recurso retorna HTTP 404.
- RN07 — Identificador é gerado pelo sistema; não pode ser alterado por PATCH.
- RN08 — Métricas refletem o conjunto completo de ocorrências, independentemente do filtro visual.
- RN09 — Interface deve adaptar-se a telas reduzidas, sem rolagem horizontal no cenário de referência.

## Pré-condições

Node.js ≥ 20; navegador compatível; servidor iniciado. Para automações externas, instalar dependências das respectivas suítes. Massa inicial: três ocorrências sintéticas. Utilizar instâncias distintas quando houver execução concorrente ou reiniciar o servidor para restauração da massa.

## Critérios de entrada e saída

Entrada: aplicação disponível, requisitos definidos, ferramentas instaladas.

Saída: todos os casos críticos executados; evidências arquivadas; defeitos registrados; nenhuma falha crítica não tratada para uma aprovação de release. Validação desta entrega: API executada e aprovada; suites adicionais dependem da execução no ambiente alvo. Não tratar o projeto como release produtivo.

## Limites

Sem autenticação, persistência em banco, integrações externas ou testes reais em Android/iOS. O laboratório não utiliza dados pessoais nem dados de clientes.
