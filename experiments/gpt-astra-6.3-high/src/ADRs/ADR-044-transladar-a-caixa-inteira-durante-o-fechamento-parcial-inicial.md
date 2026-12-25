# ADR-044 · Transladar a caixa inteira durante o fechamento parcial inicial

**Estado** Superseded → [ADR-024](ADR-024-animar-folhas-e-tecidos-por-escala-e-sincronizar-o-bloqueio-da-porta.md) · **Impacto** Médio · **Domínio** Navegação

## Significância arquitetural

Uma caixa móvel representava o estado. A escolha afeta fidelidade, interação.

## Contexto

A folha visível encurtava a partir de uma extremidade fixa.

## Critérios de decisão

[brief.md:305-328](evidencias/brief.md#L305-L328) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Só usar deslocamento integral com painel rígido que de fato se translade.

## Decisão observada

Os pareceres descrevem deslocamento do retângulo completo durante a animação. A fórmula exata anterior não está preservada nestas referências.

## Fundamentação

**Desconhecida.** Não há indício de escolha deliberada do desalinhamento.

## Concessões

Uma caixa móvel representava o estado. Em contrapartida, bloqueio no lado errado durante a transição. 

## Consequências e validação

**Histórica.** T2 registra falha de três entre 13 sondas elegíveis antes da correção.

**Risco residual ou de reintrodução R044.** Sondas de pivô e encurtamento posterior · ADR-024. Gatilho para revisão — falhar bloqueio a meia abertura.

## Evidências

[ux1.md](evidencias/ux1.md) · [history/baseline/technical.md](evidencias/history/baseline/technical.md) · `technical-check-initial.json`

## Reversibilidade

**Moderada** (estimativa de engenharia). Vincular comprimento ao progresso. Testar ambas as extremidades. 

## Relações

- [ADR-024](ADR-024-animar-folhas-e-tecidos-por-escala-e-sincronizar-o-bloqueio-da-porta.md) substitui esta decisão · sucessão de política, sem inferir ensaio comparativo (documental)

## Avaliação retrospectiva

A falha contradiz o requisito explícito de efeito físico da porta. O caso precisa continuar no conjunto de regressão. **Recomendação.** Rejeitar para folha encurtada.

## Confiança na evidência

- Existência — Média. Pareceres concordantes, sem fonte original exata.
- Motivação — Não verificada. Desconhecida no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
