# ADR-025 · Sobrepor raster, SVG e plano 3D no mesmo registro

**Estado** Accepted · **Impacto** Alto · **Domínio** Planta

## Significância arquitetural

Comparação e salto direto. A escolha afeta fidelidade, interação, auditabilidade.

## Contexto

É preciso demonstrar a relação entre desenho e visita sem perder orientação.

## Critérios de decisão

[brief.md:284-304](evidencias/brief.md#L284-L304) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para uso de medição oferecer vista ortográfica e seleção poligonal.

## Decisão observada

Projetar geometria em SVG, converter cliques para 736 × 1094 e visitar a zona mais próxima. Misturar fonte e desenho e colocar a fonte no piso. Limitar marcador às bordas.

## Fundamentação

**Inferida retrospectivamente.** Usar um único registro parece reduzir reconciliações. A tecnologia SVG não tem justificativa preservada.

## Concessões

Comparação e salto direto. Em contrapartida, paralaxe acima do piso e empates entre limites. 

## Consequências e validação

**Parcial.** Regressão exerceu mapa, dimensões e sobreposição e acertou as 27 seleções diretas. Não demonstra todo clique de fronteira.

**Risco residual ou de reintrodução R025.** Mistura ajustável e rótulo aproximado. Gatilho para revisão — exigir medições de precisão.

## Evidências

`app.js:110-128` · `app.js:195-202` · `shell.html` · [README.md](evidencias/README.md) · [ux-current.md](evidencias/ux-current.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Refazer transformação tela–planta e seleção. Verificar mistura e ponteiro em vários tamanhos. 

## Relações

- [ADR-001](ADR-001-manter-pixels-da-imagem-e-estimar-45-px-por-metro.md) viabiliza esta decisão · escala e eixos (direta)
- [ADR-004](ADR-004-gerar-um-contrato-json-ortogonal-em-python.md) viabiliza esta decisão · dados do modelo (direta)
- [ADR-038](ADR-038-representar-zonas-por-limites-retangulares-e-poses-ordenadas.md) viabiliza esta decisão · índices e limites (direta)

## Avaliação retrospectiva

A sobreposição é evidência forte de registro em planta, mas fraca para comparar objetos altos ou escala absoluta. **Recomendação.** Preservar o registro.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
