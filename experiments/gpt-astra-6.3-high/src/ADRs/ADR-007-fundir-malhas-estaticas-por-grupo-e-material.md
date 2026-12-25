# ADR-007 · Fundir malhas estáticas por grupo e material

**Estado** Accepted · **Impacto** Alto · **Domínio** Motor

## Significância arquitetural

Menos unidades lógicas para submeter. A escolha afeta imagem, desempenho, manutenção.

## Contexto

Muitos elementos coexistem com folhas que precisam mover-se individualmente.

## Critérios de decisão

[brief.md:520-542](evidencias/brief.md#L520-L542) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Medir instâncias para cadeiras repetidas se a memória limitar.

## Decisão observada

Desindexar quando necessário, transformar vértices, gravar cores e UV, agrupar e fundir. As folhas têm grupos próprios. O mapa de lotes é limpo.

## Fundamentação

**Inferida retrospectivamente.** Agrupar submissões parece compatível com a meta de tempo. O plano prevê fusão, sem ensaio de custo.

## Concessões

Menos unidades lógicas para submeter. Em contrapartida, perda de seleção por peça e possível duplicação de vértices. 

## Consequências e validação

**Parcial.** O relatório mede 108 geometrias nas fases do benchmark. Não há comparação de chamadas ou bytes antes e depois.

**Risco residual ou de reintrodução R007.** Grupos móveis separados e estatísticas de recursos. Gatilho para revisão — introduzir seleção individual.

## Evidências

`scene.js:143-161` · `scene.js:192-209` · `scene.js:704-708` · [PLAN.md:1](evidencias/PLAN.md#L1) · [performance-release.md](evidencias/performance-release.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Repartir lotes e materiais, conservar pivôs e sombras. Comparar pico de memória e imagens. 

## Relações

- [ADR-006](ADR-006-usar-three-js-sobre-webgl-2-no-chrome.md) viabiliza esta decisão · interfaces gráficas ou contexto WebGL (direta)
- viabiliza [ADR-021](ADR-021-expor-cortes-globais-e-teto-separado-sobre-uma-base.md) · grupos de malhas (direta)
- viabiliza [ADR-041](ADR-041-sincronizar-mobiliario-visivel-colisoes-e-mapa-de-contato.md) · grupos de malhas (direta)
- [ADR-039](ADR-039-extrudar-a-casca-no-cliente-com-convencoes-verticais.md) viabiliza esta decisão · formação da casca e grupos (direta)

## Avaliação retrospectiva

A composição em lotes atende a cena estática. A troca deixa de ser convincente quando a interação exige editar uma peça. **Recomendação.** Manter para itens fixos.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
