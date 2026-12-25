# ADR-049 · Preservar versões em diretórios e retomar R8 para R10

**Estado** Accepted · **Impacto** Médio · **Domínio** Processo

## Significância arquitetural

Revisões recuperáveis. A escolha afeta manutenção, auditabilidade.

## Contexto

Foi solicitada retomada de R8. Não há repositório Git disponível para reconstruir commits.

## Critérios de decisão

[brief.md:553-575](evidencias/brief.md#L553-L575) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Usar controle de versão e manifestos por compilação.

## Decisão observada

Manter instantâneos, aplicar substituições em scripts e publicar por cópia. R9 foi preservada separadamente. O script de publicação copia relatórios atuais sob outros nomes.

## Fundamentação

**Corroborada pela execução.** O pedido de retomada explica a derivação. Não se conhece a motivação de usar cópias no lugar de outro controle de versão.

## Concessões

Revisões recuperáveis. Em contrapartida, nomes duplicados e substituições textuais dificultam provar genealogia. 

## Consequências e validação

**Parcial.** O relato e os arquivos sustentam a bifurcação. Script disponível não prova toda execução nem a ausência de outras versões.

**Risco residual ou de reintrodução R049.** Instantâneos, referências e hashes. Gatilho para revisão — publicar nova revisão ou substituir relatórios.

## Evidências

[REPORT.md](evidencias/REPORT.md) · [summary.md:178-182](evidencias/summary.md#L178-L182) · `../work/r10patch.py:1-10` · `../work/publish.sh:1-10` · `verify-release.py` · `history/r8/app.js` · `history/r9/app.js` · `history/r10/app.js`

## Reversibilidade

**Moderada** (estimativa de engenharia). Importar instantâneos com hashes e parentesco declarado. Conferir diferenças sem inventar commits antigos. 

## Relações

- viabiliza [ADR-034](ADR-034-submeter-revisoes-a-quatro-avaliacoes-sem-herdar-aprovacao.md) · arquivos das rodadas (direta)

## Avaliação retrospectiva

A preservação permitiu reconstituir a bifurcação. O método é insuficiente para garantir histórico completo de autoria. **Recomendação.** Reverter a dependência de cópias para futuras edições.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Média. Corroborada pela execução no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
