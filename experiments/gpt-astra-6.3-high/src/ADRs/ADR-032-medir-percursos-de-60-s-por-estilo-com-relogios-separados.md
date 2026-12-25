# ADR-032 · Medir percursos de 60 s por estilo com relógios separados

**Estado** Accepted · **Impacto** Alto · **Domínio** Validação

## Significância arquitetural

Repetição auditável. A escolha afeta desempenho, auditabilidade.

## Contexto

O M3 Pro exigido não estava disponível. A máquina encontrada foi M3 Max de 128 GiB.

## Critérios de decisão

[brief.md:773-834](evidencias/brief.md#L773-L834) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para julgar apresentação física acrescentar medição no compositor.

## Decisão observada

Rodar 6 s acelerados, 60 s principais e 6 s acelerados por estilo, com dez eventos programados. Distinguir rAF, intervalo entre callbacks, submissão CPU e consultas GPU. Usar 1920 × 1080.

## Fundamentação

**Documentada à época.** O plano exige três ensaios aquecidos e preserva a condição de hardware.

## Concessões

Repetição auditável. Em contrapartida, agendamento headless não mede apresentação física e ações podem ocorrer fora da vista. 

## Consequências e validação

**Parcial.** Médias rAF de 16,689, 16,666 e 16,666 ms. P99 de 16,8 em todos. Pico de 33,4 em Residence e 16,8 nos demais. Gate técnico pendente.

**Risco residual ou de reintrodução R032.** Roteiro bruto e recálculo independente. Gatilho para revisão — disponibilidade do Pro ou repetição do agrupamento de quadros lentos.

## Evidências

[PLAN.md:6](evidencias/PLAN.md#L6) · `benchmark.mjs:36-92` · [performance-release.md](evidencias/performance-release.md) · `timing-audit.json` · [technical-current.md](evidencias/technical-current.md) · `benchmark-release.json`

## Reversibilidade

**Moderada** (estimativa de engenharia). Portar temporizadores e conservar roteiro e dados brutos. Recalcular percentis. 

## Relações

- [ADR-006](ADR-006-usar-three-js-sobre-webgl-2-no-chrome.md) viabiliza esta decisão · interfaces gráficas ou contexto WebGL (direta)
- [ADR-027](ADR-027-dirigir-27-tomadas-temporizadas-na-cena-interativa.md) viabiliza esta decisão · função de tomada (direta)
- [ADR-030](ADR-030-incorporar-codigo-e-recursos-em-html-unico-com-esbuild.md) viabiliza esta decisão · artefato local testado ou inventariado (direta)
- viabiliza [ADR-033](ADR-033-acompanhar-retencao-apos-coleta-e-contar-recursos-em-rotas-repetidas.md) · séries de memória (direta)
- [ADR-048](ADR-048-expor-controle-de-quadro-e-inspecao-no-cliente-distribuido.md) viabiliza esta decisão · controle e inspeção no navegador (direta)
- [ADR-028](ADR-028-oferecer-resolucao-manual-1x-ou-2x-por-eixo.md) entra em tensão com esta decisão · medição padrão não cobre 2× (inferida)

## Avaliação retrospectiva

A separação de relógios sustenta a comparação no Max. O resultado não encerra a quarta prioridade no alvo. **Recomendação.** Manter o protocolo e executá-lo no Pro.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Alta. Documentada à época no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
