# ADR-013 · Calcular um campo bidimensional de luz natural na partida

**Estado** Accepted · **Impacto** Alto · **Domínio** Luz

## Significância arquitetural

Contribuição espacial baseada na planta. A escolha afeta fidelidade, imagem, desempenho.

## Contexto

As divisórias e aberturas definem quanta luz pode alcançar zonas profundas.

## Critérios de decisão

[brief.md:162-182](evidencias/brief.md#L162-L182) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Se o fechamento exigir resposta indireta, invalidar regiões por abertura.

## Decisão observada

Lançar 64 raios por célula numa grade 368 × 547. Codificar energia, direção e abertura e consultar por posição e normal.

## Fundamentação

**Inferida retrospectivamente.** Amortizar o cálculo por quadro é interpretação. Não há cronômetro isolado.

## Concessões

Contribuição espacial baseada na planta. Em contrapartida, campo insensível a portas e cortinas móveis. 

## Consequências e validação

**Parcial.** A verificação técnica confirmou a grade e sua limitação. A crítica de luz não identifica o campo como causa.

**Risco residual ou de reintrodução R013.** Geometria de abertura no cálculo inicial, sem mitigação dinâmica comprovada. Gatilho para revisão — exigir resposta indireta ao movimento.

## Evidências

`daylight.js:1-37` · `scene.js:33-57` · [technical-current.md:7-9](evidencias/technical-current.md#L7-L9) · [visual-current.md](evidencias/visual-current.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Regerar textura e integração GLSL. Testar quartos fechados sob diferentes horários. 

## Relações

- [ADR-004](ADR-004-gerar-um-contrato-json-ortogonal-em-python.md) viabiliza esta decisão · dados do modelo (direta)
- [ADR-011](ADR-011-estender-materiais-fisicos-por-substituicoes-em-glsl.md) viabiliza esta decisão · integração dos cálculos no material (direta)

## Avaliação retrospectiva

O cálculo respeita a distribuição espacial estática. Um visitante pode esperar que fechar uma cortina escureça também a luz indireta. **Recomendação.** Preservar como aproximação.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
