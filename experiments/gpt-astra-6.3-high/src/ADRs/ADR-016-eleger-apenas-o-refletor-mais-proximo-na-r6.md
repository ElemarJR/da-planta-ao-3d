# ADR-016 · Eleger apenas o refletor mais próximo na R6

**Estado** Superseded → [ADR-017](ADR-017-unir-espelhos-do-spa-e-habilitar-reflexoes-elegiveis-sem-recursao.md) · **Impacto** Médio · **Domínio** Reflexos

## Significância arquitetural

Um passe aninhado no teste. A escolha afeta imagem, desempenho.

## Contexto

Dois painéis coplanares disputavam a elegibilidade.

## Critérios de decisão

[brief.md:162-182](evidencias/brief.md#L162-L182) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para espelho isolado medir o limite em máquina mais lenta.

## Decisão observada

Filtrar por direção e distância inferior a 130, escolher um centro e ativar apenas esse refletor.

## Fundamentação

**Desconhecida.** O limite existe no código, mas não há orçamento de passes que explique a escolha.

## Concessões

Um passe aninhado no teste. Em contrapartida, troca visível no centro do par. 

## Consequências e validação

**Histórica.** T4 reproduziu alternância de imagem e painel cinza ao passar de x521,4 a 521,6, com alvo 512².

**Risco residual ou de reintrodução R016.** Teste lateral T4 · ADR-017. Gatilho para revisão — reintroduzir exclusividade entre superfícies vizinhas.

## Evidências

`history/r6/mirrors.js` · [history/r6/technical-current.md:40-44](evidencias/history/r6/technical-current.md#L40-L44)

## Reversibilidade

**Moderada** (estimativa de engenharia). Trocar eleição e geometria. Conferir travessia lateral. 

## Relações

- [ADR-017](ADR-017-unir-espelhos-do-spa-e-habilitar-reflexoes-elegiveis-sem-recursao.md) substitui esta decisão · sucessão de política, sem inferir ensaio comparativo (documental)

## Avaliação retrospectiva

A troca perceptível comprometeu a segunda prioridade. O orçamento de um passe não justifica descontinuidade na bancada dupla. **Recomendação.** Não restaurar no spa.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Não verificada. Desconhecida no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
