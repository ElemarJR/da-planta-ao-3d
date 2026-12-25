# ADR-037 · Disparar o aquecimento da R4 sem esperar a imagem assíncrona

**Estado** Superseded → [ADR-029](ADR-029-aguardar-recursos-gerenciados-e-aquecer-poses-antes-de-liberar-a-cena.md) · **Impacto** Médio · **Domínio** Desempenho

## Significância arquitetural

Preparação antecipada sem barreira explícita. A escolha afeta interação, desempenho, carga e tamanho.

## Contexto

A primeira visualização antecedia a entrada manual no interior.

## Critérios de decisão

[brief.md:367-387](evidencias/brief.md#L367-L387) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para conteúdo sem carga tardia validar prontidão por sinal explícito.

## Decisão observada

Desenhar Walk, Study e Model logo no início. A chamada não aguardava prontidão do panorama.

## Fundamentação

**Desconhecida.** O comentário explicita o aquecimento mas nada justifica a ordem relativa às imagens.

## Concessões

Preparação antecipada sem barreira explícita. Em contrapartida, variantes podem permanecer frias. 

## Consequências e validação

**Histórica.** Primeira entrada de 216,7, 233,4 e 233,3 ms em três sessões. A coincidência não identifica uma causa única.

**Risco residual ou de reintrodução R037.** Barreira de carga posterior · ADR-029. Gatilho para revisão — voltar a iniciar render antes das imagens.

## Evidências

`history/r4/app.js:166-178` · [history/r4/technical-current.md:16](evidencias/history/r4/technical-current.md#L16) · `history/r4/switch-release.json`

## Reversibilidade

**Fácil** (estimativa de engenharia). Introduzir barreira de prontidão e repetir a primeira troca. 

## Relações

- [ADR-029](ADR-029-aguardar-recursos-gerenciados-e-aquecer-poses-antes-de-liberar-a-cena.md) substitui esta decisão · sucessão de política, sem inferir ensaio comparativo (documental)

## Avaliação retrospectiva

A primeira pausa tornou inadequada a ordem de preparação para uso imediato, apesar dos intervalos principais aceitáveis. **Recomendação.** Não repetir com texturas assíncronas.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Não verificada. Desconhecida no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
