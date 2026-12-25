# ADR-017 · Unir espelhos do spa e habilitar reflexões elegíveis sem recursão

**Estado** Accepted · **Impacto** Alto · **Domínio** Reflexos

## Significância arquitetural

Continuidade no par. A escolha afeta imagem, desempenho, manutenção.

## Contexto

O cruzamento do par expôs a descontinuidade T4.

## Critérios de decisão

[brief.md:162-182](evidencias/brief.md#L162-L182) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

T4 da R6 identifica a seleção exclusiva e pede continuidade no par. O passe único restringia o número de desenhos mas alternava os painéis. A unificação em R7 manteve o mesmo centro nas sondas. T4 também propôs suspender oclusão primária ou gerar profundidade da câmera espelhada para evitar amostragem incorreta. R7 usa a suspensão. Custo relativo e razão da preferência entre ambas desconhecidos.

## Alternativa retrospectiva

Se o limite ficar visível, comparar transição gradual para uma sonda.

## Decisão observada

Compartilhar geometria no spa e permitir múltiplas superfícies a menos de 160 e dentro do cone. Usar alvo 768², ocultar pares durante a passagem e distorcer água por funções fixas. Exigir Walk ou Fly com paredes inteiras, fora de Study e near menor que 20. Fly pode ativar reflexos fora do contorno, pois o filtro não verifica pertencimento ao apartamento.

## Fundamentação

**Corroborada pela execução.** O novo teste liga a unificação à correção do salto. O motivo preciso dos limiares é desconhecido.

## Concessões

Continuidade no par. Em contrapartida, custo variável e desaparecimento nas bordas de elegibilidade. 

## Consequências e validação

**Parcial.** R7 manteve o centro 521,5 nas duas posições. O singular em design.md está desatualizado. Falta varrer todas as fronteiras atuais.

**Risco residual ou de reintrodução R017.** Geometria compartilhada e guarda de recursão. Gatilho para revisão — acrescentar espelho ou trocar limites.

## Evidências

`mirrors.js:7-50` · `app.js:219` · [history/r7/technical-current.md](evidencias/history/r7/technical-current.md) · `mirror-check.json` · [design.md](evidencias/design.md) · [technical-current.md](evidencias/technical-current.md) · [history/r6/technical-current.md](evidencias/history/r6/technical-current.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Rever alvos, recursão, água e oclusão. Medir vistas com múltiplos reflexos. 

## Relações

- substitui [ADR-016](ADR-016-eleger-apenas-o-refletor-mais-proximo-na-r6.md) · sucessão de política, sem inferir ensaio comparativo (documental)
- [ADR-006](ADR-006-usar-three-js-sobre-webgl-2-no-chrome.md) viabiliza esta decisão · interfaces gráficas ou contexto WebGL (direta)
- [ADR-015](ADR-015-amostrar-profundidade-opaca-para-oclusao-em-tela.md) viabiliza esta decisão · sinalizador de passagem refletida (direta)

## Avaliação retrospectiva

O par resolveu o caso documentado. O custo máximo depende da composição e merece medição em ângulos extremos. **Recomendação.** Manter a união.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Média. Corroborada pela execução no escopo explicitado acima.
- Alternativas — Média. Contraste registrado, sem matriz completa de opções.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
