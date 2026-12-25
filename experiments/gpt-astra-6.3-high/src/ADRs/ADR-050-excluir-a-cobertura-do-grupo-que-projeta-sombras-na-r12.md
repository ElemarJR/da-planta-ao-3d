# ADR-050 · Excluir a cobertura do grupo que projeta sombras na R12

**Estado** Superseded → [ADR-012](ADR-012-combinar-sol-horario-hemisferio-pmrem-e-sombras-em-cache.md) · **Impacto** Médio · **Domínio** Luz

## Significância arquitetural

Menos geometria elegível para esse passe. A escolha afeta imagem, desempenho.

## Contexto

O teto podia estar visível sem bloquear luz no mapa de sombras.

## Critérios de decisão

[brief.md:162-182](evidencias/brief.md#L162-L182) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Se a maquete precisar de mais luz definir política separada para inspeção.

## Decisão observada

Excluir roof da condição castShadow nas malhas fundidas da R12.

## Fundamentação

**Desconhecida.** O motivo da exclusão não consta dos registros consultados.

## Concessões

Menos geometria elegível para esse passe. Em contrapartida, risco de luz atravessar a cobertura. 

## Consequências e validação

**Histórica.** R12 registrou manchas na banheira e R13 retirou a exclusão. Não há prova isolada de que toda mancha vinha do teto.

**Risco residual ou de reintrodução R050.** Projeção posterior do teto · ADR-012. Gatilho para revisão — exibir recinto coberto com sol direto.

## Evidências

`history/r12/scene.js:588` · [history/r12/visual-current.md](evidencias/history/r12/visual-current.md) · `history/r13/scene.js:628` · [REPORT.md](evidencias/REPORT.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Restaurar projeção e conferir faces, cortes, sombras e horários. 

## Relações

- [ADR-012](ADR-012-combinar-sol-horario-hemisferio-pmrem-e-sombras-em-cache.md) substitui esta decisão · sucessão de política, sem inferir ensaio comparativo (documental)

## Avaliação retrospectiva

A exclusão reduz participação no passe mas fragiliza a coerência de interiores. O histórico não demonstra ganho que compense o risco. **Recomendação.** Não retomar em ambiente fechado.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Não verificada. Desconhecida no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
