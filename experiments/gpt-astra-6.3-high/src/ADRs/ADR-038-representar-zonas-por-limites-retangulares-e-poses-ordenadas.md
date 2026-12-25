# ADR-038 · Representar zonas por limites retangulares e poses ordenadas

**Estado** Accepted · **Impacto** Alto · **Domínio** Modelo

## Significância arquitetural

Consulta e visita direta. A escolha afeta fidelidade, interação, manutenção.

## Contexto

Espaços sociais contíguos não têm separação física inequívoca.

## Critérios de decisão

[brief.md:429-447](evidencias/brief.md#L429-L447) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Usar polígonos se o objetivo passar a ser área útil.

## Decisão observada

Guardar nome, limites, posição e alvo, extensões aproximadas em 27 registros. Inferir adjacência das passagens. A menor distância vence, com primeiro índice em empate.

## Fundamentação

**Desconhecida.** Não há justificativa da escolha de retângulos nem da indexação posicional.

## Concessões

Consulta e visita direta. Em contrapartida, ambiguidade em sobreposição e quebra ao reordenar. 

## Consequências e validação

**Parcial.** As 27 seleções diretas foram verificadas. Não se validou exaustivamente a classificação em zonas sobrepostas.

**Risco residual ou de reintrodução R038.** Verificação de destinos e poses. Gatilho para revisão — inserir ou reordenar ambientes.

## Evidências

`model.py:44-76` · [assumptions.md](evidencias/assumptions.md) · `app.js:112-119` · `app.js:148-154` · [fidelity.md](evidencias/fidelity.md) · [ux-current.md](evidencias/ux-current.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Atribuir IDs estáveis e migrar tomadas, luzes e cliques. Repetir testes de fronteira. 

## Relações

- [ADR-004](ADR-004-gerar-um-contrato-json-ortogonal-em-python.md) viabiliza esta decisão · dados do modelo (direta)
- viabiliza [ADR-014](ADR-014-vincular-luminarias-a-zonas-e-somar-contribuicoes-analiticas.md) · índices e limites (direta)
- viabiliza [ADR-025](ADR-025-sobrepor-raster-svg-e-plano-3d-no-mesmo-registro.md) · índices e limites (direta)
- viabiliza [ADR-027](ADR-027-dirigir-27-tomadas-temporizadas-na-cena-interativa.md) · índices e limites (direta)

## Avaliação retrospectiva

Identificar espaços por índice funcionou para o catálogo fixo. A fragilidade atinge simultaneamente UI, luz e percurso. **Recomendação.** Rever índices antes de inserir zonas.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Não verificada. Desconhecida no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
