# ADR-005 · Validar em projeções e máscaras antes do acabamento

**Estado** Accepted · **Impacto** Alto · **Domínio** Validação

## Significância arquitetural

Revisão sem dependência de acabamento. A escolha afeta fidelidade, auditabilidade, manutenção.

## Contexto

A fase intermediária exige confronto ortográfico antes da produção visual cara.

## Critérios de decisão

[brief.md:448-472](evidencias/brief.md#L448-L472) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para corredores críticos acrescentar análise contínua de folga.

## Decisão observada

Pillow desenha projeção, mistura e corte. A máscara infla obstáculos em oito unidades e inunda desde (225,700). A busca JS usa o predicado do projeto.

## Fundamentação

**Documentada à época.** Encontrar erros de planta antes e depois de detalhar, conforme plano. A sequência exata de cada script não está datada.

## Concessões

Revisão sem dependência de acabamento. Em contrapartida, falsa segurança se a máscara omitir mobiliário. 

## Consequências e validação

**Teste delimitado.** A primeira revisão falhou e a segunda liberou a base. Sage escapou à verificação por destinos. route sozinho não importa scene.js.

**Risco residual ou de reintrodução R005.** Confronto posterior no navegador. Gatilho para revisão — mudar qualquer abertura ou box.

## Evidências

[PLAN.md:3](evidencias/PLAN.md#L3) · `model.py:77-87` · `sections.py` · `verify.py` · `route.mjs` · [architecture1.md](evidencias/architecture1.md) · [architecture2.md](evidencias/architecture2.md) · [architecture3.md](evidencias/architecture3.md) · `overlay.png`

## Reversibilidade

**Moderada** (estimativa de engenharia). Substituir rasterização e oráculos de alcance. Comparar mapas e caixas mobiliadas. 

## Relações

- [ADR-004](ADR-004-gerar-um-contrato-json-ortogonal-em-python.md) viabiliza esta decisão · dados do modelo (direta)
- condiciona [ADR-031](ADR-031-testar-o-modelo-implantado-com-busca-sondas-e-comandos-reais.md) · duas etapas de alcance (inferida)

## Avaliação retrospectiva

A reprovação inicial mostra utilidade para a fidelidade. Um segundo oráculo continua necessário depois de mobiliar. **Recomendação.** Manter a etapa.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Alta. Documentada à época no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
