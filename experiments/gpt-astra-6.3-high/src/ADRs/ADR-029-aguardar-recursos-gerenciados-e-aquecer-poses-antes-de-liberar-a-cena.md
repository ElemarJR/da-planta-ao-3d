# ADR-029 · Aguardar recursos gerenciados e aquecer poses antes de liberar a cena

**Estado** Accepted · **Impacto** Alto · **Domínio** Desempenho

## Significância arquitetural

Transições testadas curtas. A escolha afeta interação, desempenho, carga e tamanho.

## Contexto

A primeira entrada em Walk travava na R4 mesmo com ensaio de regime estável.

## Critérios de decisão

[brief.md:367-387](evidencias/brief.md#L367-L387) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

T3 na R4 propôs mover ou repetir o aquecimento depois da imagem para reduzir a primeira pausa. A ordem inicial evitava uma barreira explícita mas registrou atrasos. O código final usa a espera. Não há ensaio isolado entre mover e repetir.

## Alternativa retrospectiva

Se houver limite de abertura comparar aquecimento progressivo com teste de primeira entrada.

## Decisão observada

No onLoad do gerenciador Three, desenhar interiores e Study, voltar à apresentação inicial, retirar indicador e iniciar o ciclo.

## Fundamentação

**Corroborada pela execução.** T3 pediu aquecimento após carga. Os desenhos antecipados constam no comentário e na implementação.

## Concessões

Transições testadas curtas. Em contrapartida, trabalho antecipado antes de interagir. 

## Consequências e validação

**Teste delimitado.** 36 intervalos em três aberturas entre 16,5 e 16,8 ms. Prontidão instrumentada em 8.454,1 ms numa abertura, sem isolamento do aquecimento ou cache frio.

**Risco residual ou de reintrodução R029.** Teste em três sessões. Gatilho para revisão — a primeira troca exceder o critério de reteste de 50 ms.

## Evidências

`app.js:211-217` · [history/r4/technical-current.md:16](evidencias/history/r4/technical-current.md#L16) · `switch-release.json` · [technical-current.md](evidencias/technical-current.md) · [performance-release.md](evidencias/performance-release.md) · `history/r4/app.js:166-178`

## Reversibilidade

**Moderada** (estimativa de engenharia). Reordenar carregamento e compilação. Repetir trocas em sessões novas e medir primeiro uso. 

## Relações

- substitui [ADR-037](ADR-037-disparar-o-aquecimento-da-r4-sem-esperar-a-imagem-assincrona.md) · sucessão de política, sem inferir ensaio comparativo (documental)
- [ADR-020](ADR-020-aplicar-residence-film-e-study-a-mesma-cena.md) viabiliza esta decisão · ativação antecipada dos estilos (direta)
- entra em tensão com [ADR-030](ADR-030-incorporar-codigo-e-recursos-em-html-unico-com-esbuild.md) · prontidão após decodificação (inferida)

## Avaliação retrospectiva

O teste favorece a primeira interação em troca de espera inicial, coerente com a prioridade menor da carga. **Recomendação.** Manter enquanto o custo de partida for aceitável.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Média. Corroborada pela execução no escopo explicitado acima.
- Alternativas — Média. Contraste registrado, sem matriz completa de opções.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
