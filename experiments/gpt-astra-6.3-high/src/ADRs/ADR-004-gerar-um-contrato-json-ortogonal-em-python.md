# ADR-004 · Gerar um contrato JSON ortogonal em Python

**Estado** Accepted · **Impacto** Alto · **Domínio** Modelo

## Significância arquitetural

Base comum para testes e cena. A escolha afeta fidelidade, interação, manutenção, auditabilidade.

## Contexto

A especificação exige uma fonte geométrica independente do motor.

## Critérios de decisão

[brief.md:429-447](evidencias/brief.md#L429-L447) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para múltiplas plantas, adotar esquema versionado com identificadores e atributos verticais.

## Decisão observada

A função run decompõe sequências em eixo, centro, espessura, início, fim e tipo. O arquivo fornece também perímetro, zonas, pilares e núcleos a consumidores distintos.

## Fundamentação

**Documentada à época.** O plano liga o gerador à verificação antes e depois do detalhamento. A escolha de tuplas não foi justificada.

## Concessões

Base comum para testes e cena. Em contrapartida, índices frágeis e detalhes construtivos fora do contrato em 039. 

## Consequências e validação

**Parcial.** A auditoria confirmou igualdade serializada e coincidência com R15. Isso não detecta um erro espacial compartilhado.

**Risco residual ou de reintrodução R004.** Comparação serializada e cortes. Gatilho para revisão — alterar o esquema ou a ordem de campos.

## Evidências

[PLAN.md:2-4](evidencias/PLAN.md#L2-L4) · `model.py:1-15` · `model.py:72-77` · `model.json` · `geometry.js:1-13` · `scene.js:162-181` · `app.js:110-125` · [architecture-current.md](evidencias/architecture-current.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Converter gerador, leitores JS, validador e projeções. Comparar JSON normalizado e cortes. 

## Relações

- [ADR-001](ADR-001-manter-pixels-da-imagem-e-estimar-45-px-por-metro.md) viabiliza esta decisão · escala e eixos (direta)
- [ADR-003](ADR-003-delimitar-nucleo-fechado-terraco-aberto-e-acessos-revisados.md) viabiliza esta decisão · limites e segmentos (direta)
- viabiliza [ADR-005](ADR-005-validar-em-projecoes-e-mascaras-antes-do-acabamento.md) · dados do modelo (direta)
- viabiliza [ADR-013](ADR-013-calcular-um-campo-bidimensional-de-luz-natural-na-partida.md) · dados do modelo (direta)
- viabiliza [ADR-023](ADR-023-resolver-caminhada-com-disco-e-retangulos-por-eixo.md) · dados do modelo (direta)
- viabiliza [ADR-025](ADR-025-sobrepor-raster-svg-e-plano-3d-no-mesmo-registro.md) · dados do modelo (direta)
- viabiliza [ADR-038](ADR-038-representar-zonas-por-limites-retangulares-e-poses-ordenadas.md) · dados do modelo (direta)
- viabiliza [ADR-039](ADR-039-extrudar-a-casca-no-cliente-com-convencoes-verticais.md) · dados do modelo (direta)
- [ADR-039](ADR-039-extrudar-a-casca-no-cliente-com-convencoes-verticais.md) entra em tensão com esta decisão · regras verticais fora do JSON (inferida)

## Avaliação retrospectiva

A base única favorece a primeira prioridade, mas o contrato ainda não permite reconstruir sozinho as elevações. **Recomendação.** Preservar a fonte única.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Alta. Documentada à época no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
