# ADR-043 · Construir prédios procedurais ao redor da baseline

**Estado** Superseded → [ADR-018](ADR-018-usar-um-panorama-equiretangular-na-linha-r4r8.md) · **Impacto** Médio · **Domínio** Exterior

## Significância arquitetural

Entorno com geometria própria. A escolha afeta imagem, desempenho.

## Contexto

A apresentação precisava de contexto além das esquadrias, sem referência de sítio.

## Critérios de decisão

[brief.md:127-157](evidencias/brief.md#L127-L157) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para paralaxe próxima testar volumes com fachadas mais variadas.

## Decisão observada

Distribuir 73 iterações de edifícios com variações de distância, dimensões e elementos de cobertura em vista.

## Fundamentação

**Desconhecida.** A razão histórica da volumetria procedural é desconhecida.

## Concessões

Entorno com geometria própria. Em contrapartida, variação restrita às famílias geradas. 

## Consequências e validação

**Histórica.** O registro inicial confirma malhas locais. A nota visual da baseline não isola o entorno.

**Risco residual ou de reintrodução R043.** Substituição de estratégia, sem teste isolado da baseline · ADR-018. Gatilho para revisão — exigir observação lateral das fachadas.

## Evidências

`history/baseline/scene.js:287-296` · [history/baseline/assets.md](evidencias/history/baseline/assets.md) · [history/baseline/REPORT.md](evidencias/history/baseline/REPORT.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Trocar malhas e visibilidade por outro fundo. Revisar enquadramentos de janela. 

## Relações

- [ADR-018](ADR-018-usar-um-panorama-equiretangular-na-linha-r4r8.md) substitui esta decisão · sucessão de política, sem inferir ensaio comparativo (documental)

## Avaliação retrospectiva

A volumetria poderia beneficiar o voo, mas não há nota específica que justifique recuperar os prédios originais. **Recomendação.** Não restaurar o conjunto original.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Não verificada. Desconhecida no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
