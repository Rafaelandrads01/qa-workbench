# Exemplo de relatório de defeito (fictício)

> Modelo didático para demonstrar comunicação de defeitos. Não é um defeito real encontrado neste projeto.

**Título:** [Ocorrências] Cadastro permite salvar título preenchido apenas com espaços

**Severidade:** Alta · **Prioridade sugerida:** Alta · **Ambiente:** laboratório de demonstração

**Pré-condição:** aplicação em execução.

**Passos:**
1. Selecionar Nova ocorrência.
2. Preencher o título apenas com espaços.
3. Selecionar severidade Alta.
4. Acionar Salvar ocorrência.

**Resultado esperado:** apresentar validação do campo título e não criar registro.

**Resultado observado (hipotético):** o registro é criado com título em branco.

**Impacto:** inconsistência nos dados e dificuldade na identificação das ocorrências.

**Evidência sugerida:** print da tela, resposta da API (HTTP 201 incorreto) e identificador do registro sintético.

**Vínculo:** RN01 / CT02.

**Reteste neste laboratório:** API-03 passou na execução local. Não confundir o cenário hipotético com uma falha real observada.
