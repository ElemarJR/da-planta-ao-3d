# ADR-018 · Usar um panorama equiretangular na linha R4–R8

**Estado** Superseded → [ADR-019](ADR-019-compor-baia-parque-e-torres-em-camadas-diurnas-e-noturnas.md) · **Impacto** Médio · **Domínio** Exterior

## Significância arquitetural

Uma imagem cobre as direções. A escolha afeta imagem, carga e tamanho.

## Contexto

A planta não fornece a paisagem. A revisão seguinte pediu uma cidade moderna.

## Critérios de decisão

[brief.md:127-157](evidencias/brief.md#L127-L157) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Uma captura esférica seria opção para horizonte distante.

## Decisão observada

Usar sunset como mapa equiretangular e fundo na visão interior pertinente. A declaração continua na R9, ramo separado.

## Fundamentação

**Desconhecida.** Não há comparação contemporânea entre projeção e volumetria.

## Concessões

Uma imagem cobre as direções. Em contrapartida, sem profundidade geométrica para translação. 

## Consequências e validação

**Histórica.** O código confirma a técnica e o histórico registra insatisfação. Não há medida de paralaxe ou comparação controlada.

**Risco residual ou de reintrodução R018.** Camadas posteriores · ADR-019. Gatilho para revisão — exigir deslocamento lateral convincente.

## Evidências

`history/r4/atmosphere.js:13-14` · `history/r8/scene.js:558-562` · `history/r8/atmosphere.js:13-14` · `history/r9/atmosphere.js:13-14` · [summary.md:178-182](evidencias/summary.md#L178-L182)

## Reversibilidade

**Moderada** (estimativa de engenharia). Trocar mapeamento, recursos e controle horário. Verificar vistas opostas. 

## Relações

- [ADR-019](ADR-019-compor-baia-parque-e-torres-em-camadas-diurnas-e-noturnas.md) substitui esta decisão · sucessão de política, sem inferir ensaio comparativo (documental)
- substitui [ADR-043](ADR-043-construir-predios-procedurais-ao-redor-da-baseline.md) · sucessão de política, sem inferir ensaio comparativo (documental)

## Avaliação retrospectiva

O cenário anterior deixou de atender à expectativa urbana posterior. O histórico não permite medir o prejuízo visual da projeção isolada. **Recomendação.** Não recuperar como fundo próximo.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Não verificada. Desconhecida no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
