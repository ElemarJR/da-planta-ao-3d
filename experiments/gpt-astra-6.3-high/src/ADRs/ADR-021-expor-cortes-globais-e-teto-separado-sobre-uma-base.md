# ADR-021 · Expor cortes globais e teto separado sobre uma base

**Estado** Accepted · **Impacto** Médio · **Domínio** Maquete

## Significância arquitetural

Inspeção superior rápida. A escolha afeta fidelidade, imagem, interação.

## Contexto

Paredes inteiras escondem ambientes na inspeção superior.

## Critérios de decisão

[brief.md:268-283](evidencias/brief.md#L268-L283) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para corte técnico usar plano de recorte com cotas.

## Decisão observada

Model inicia sem teto. A rotina comprime malhas elegíveis da casca a 29% ou a oculta. A base acompanha a navegação Model, inclusive fora de Study.

## Fundamentação

**Documentada à época.** O documento de design associa cortes e fundo de estudo à leitura da forma.

## Concessões

Inspeção superior rápida. Em contrapartida, altura aparente incorreta para medir e obstáculos invisíveis em Walk. 

## Consequências e validação

**Parcial.** Plan e Axon couberam entre barras a 1366 × 768. Ocultação parede a parede não está demonstrada.

**Risco residual ou de reintrodução R021.** Retorno a paredes inteiras e controle de teto. Gatilho para revisão — usar corte para medir altura ou navegar.

## Evidências

`app.js:28-35` · `app.js:94-108` · `app.js:165-166` · `pedestal.js` · `scene.js:735` · [design.md](evidencias/design.md) · [assumptions.md](evidencias/assumptions.md) · [ux-current.md](evidencias/ux-current.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Separar cortes por recinto e preservar colisores. Rever marcadores e teto. 

## Relações

- [ADR-007](ADR-007-fundir-malhas-estaticas-por-grupo-e-material.md) viabiliza esta decisão · grupos de malhas (direta)

## Avaliação retrospectiva

A leitura superior ganha prioridade durante a inspeção. A altura comprimida deve permanecer inequívoca para não comprometer a fidelidade. **Recomendação.** Manter como modo de inspeção sinalizado.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Alta. Documentada à época no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
