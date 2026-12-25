# ADR-002 · Representar o primeiro traçado com 25 zonas e 30 aberturas

**Estado** Rejected → [ADR-003](ADR-003-delimitar-nucleo-fechado-terraco-aberto-e-acessos-revisados.md) · **Impacto** Alto · **Domínio** Modelo

## Significância arquitetural

Primeira base mensurável. A escolha afeta fidelidade, interação, auditabilidade.

## Contexto

O primeiro confronto encontrou símbolos mal interpretados no spa e nas bordas.

## Critérios de decisão

[brief.md:103-119](evidencias/brief.md#L103-L119) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para outra planta ambígua, marcar cada vão incerto antes da extrusão.

## Decisão observada

A versão inicial fechava dois vãos laterais, usava uma frente central de elevador e divisões contínuas nos boxes oeste.

## Fundamentação

**Desconhecida.** A auditoria descreve a versão sem justificar essas simplificações.

## Concessões

Primeira base mensurável. Em contrapartida, perda de janelas e de acessos. 

## Consequências e validação

**Histórica.** 50 extensões coerentes não impediram a reprovação A1–A5. Quatro achados graves e um moderado.

**Risco residual ou de reintrodução R002.** Correções A1–A5 · ADR-003. Gatilho para revisão — reutilizar uma planta preliminar.

## Evidências

[architecture1.md](evidencias/architecture1.md) · [architecture2.md](evidencias/architecture2.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Redesenhar intervalos, compartimentos e projeções. Reinspecionar A1–A5. 

## Relações

- [ADR-003](ADR-003-delimitar-nucleo-fechado-terraco-aberto-e-acessos-revisados.md) substitui esta decisão · sucessão de política, sem inferir ensaio comparativo (documental)

## Avaliação retrospectiva

A consistência aritmética ficou subordinada à leitura dos símbolos. A reprovação foi apropriada. **Recomendação.** Não restaurar.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Não verificada. Desconhecida no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
