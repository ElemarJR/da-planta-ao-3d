# ADR-048 · Expor controle de quadro e inspeção no cliente distribuído

**Estado** Accepted · **Impacto** Médio · **Domínio** Validação

## Significância arquitetural

Testes sobre o artefato entregue. A escolha afeta interação, manutenção, auditabilidade.

## Contexto

Scripts precisam inspecionar geometria e controlar o instante renderizado.

## Critérios de decisão

[brief.md:835-853](evidencias/brief.md#L835-L853) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Manter teste externo pelos controles.

## Decisão observada

Publicar inspectModel e api em window, inclusive comando manual que suspende o avanço normal e permite chamar o desenho diretamente.

## Fundamentação

**Inferida retrospectivamente.** Repetibilidade é uma leitura dos consumidores. Não há razão documentada para manter todos os controles no produto.

## Concessões

Testes sobre o artefato entregue. Em contrapartida, acoplamento a internos e possibilidade de contornar entrada normal. 

## Consequências e validação

**Parcial.** Benchmark chama funções de produção. A validação manual por API não substitui o exercício de controles.

**Risco residual ou de reintrodução R048.** Testes de interface além das chamadas diretas. Gatilho para revisão — integrar código de terceiros ou trocar o contrato.

## Evidências

`app.js:11` · `app.js:218-227` · `gate1.cjs:7-10` · `capture.mjs` · `benchmark.mjs:36-45` · [technical-current.md](evidencias/technical-current.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Versionar interface e adaptar captura e sondas. Conferir identidade do build testado. 

## Relações

- [ADR-026](ADR-026-coordenar-modulos-mutaveis-por-um-ciclo-de-quadro-unico.md) viabiliza esta decisão · coordenação pelo cliente (direta)
- viabiliza [ADR-031](ADR-031-testar-o-modelo-implantado-com-busca-sondas-e-comandos-reais.md) · controle e inspeção no navegador (direta)
- viabiliza [ADR-032](ADR-032-medir-percursos-de-60-s-por-estilo-com-relogios-separados.md) · controle e inspeção no navegador (direta)
- viabiliza [ADR-033](ADR-033-acompanhar-retencao-apos-coleta-e-contar-recursos-em-rotas-repetidas.md) · controle e inspeção no navegador (direta)
- viabiliza [ADR-035](ADR-035-capturar-a-aplicacao-em-galeria-filme-amostrado-e-demonstracao-de-controles.md) · controle e inspeção no navegador (direta)

## Avaliação retrospectiva

A API favorece auditabilidade do mesmo build. A exposição irrestrita não é requisito do usuário final. **Recomendação.** Restringir mutações a sessão diagnóstica se o produto for exposto a extensões.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
