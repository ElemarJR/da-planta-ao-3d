# ADR-033 · Acompanhar retenção após coleta e contar recursos em rotas repetidas

**Estado** Accepted · **Impacto** Médio · **Domínio** Validação

## Significância arquitetural

Série comparável por passagem. A escolha afeta desempenho, auditabilidade.

## Contexto

A missão proíbe crescimento progressivo de memória.

## Critérios de decisão

[brief.md:773-834](evidencias/brief.md#L773-L834) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para sessões longas medir memória residente e inclinação após estabilização.

## Decisão observada

Combinar picos amostrados, medições após coleta e contadores de geometria, programas e texturas em passagens adicionais.

## Fundamentação

**Inferida retrospectivamente.** Separar alocações transitórias de retenção é a interpretação metodológica. O horizonte escolhido não foi justificado.

## Concessões

Série comparável por passagem. Em contrapartida, memória de processo e VRAM incompletas. 

## Consequências e validação

**Parcial.** Na série separada de dez rotas, JS passou de 6.593.300 a 7.054.016 bytes. Contagens ficaram em 107 geometrias, 28 texturas e 27 programas. O benchmark principal registra 108 geometrias. Não se comprovou estabilidade indefinida.

**Risco residual ou de reintrodução R033.** Série separada de retenção. Gatilho para revisão — crescimento persistir após coleta em sessões longas.

## Evidências

`benchmark.mjs:70-92` · `check-retention.mjs` · `retention.json` · [technical-current.md](evidencias/technical-current.md) · [performance-release.md](evidencias/performance-release.md)

## Reversibilidade

**Fácil** (estimativa de engenharia). Trocar coleta CDP preservando cenários e séries. Conferir impacto do próprio coletor. 

## Relações

- [ADR-032](ADR-032-medir-percursos-de-60-s-por-estilo-com-relogios-separados.md) viabiliza esta decisão · séries de memória (direta)
- [ADR-048](ADR-048-expor-controle-de-quadro-e-inspecao-no-cliente-distribuido.md) viabiliza esta decisão · controle e inspeção no navegador (direta)

## Avaliação retrospectiva

O ritmo de crescimento observado pede cautela. Estabilidade de contagem não equivale a limite de memória. **Recomendação.** Preservar contagens.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
