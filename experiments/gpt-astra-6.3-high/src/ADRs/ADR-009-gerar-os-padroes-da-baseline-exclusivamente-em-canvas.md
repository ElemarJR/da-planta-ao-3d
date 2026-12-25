# ADR-009 · Gerar os padrões da baseline exclusivamente em Canvas

**Estado** Superseded → [ADR-010](ADR-010-combinar-fotos-e-normais-locais-com-texturas-geradas.md) · **Impacto** Médio · **Domínio** Materiais

## Significância arquitetural

Independência de fotografias. A escolha afeta imagem, carga e tamanho.

## Contexto

O primeiro pacote preservado registra ausência de mapas externos.

## Critérios de decisão

[brief.md:127-157](evidencias/brief.md#L127-L157) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para superfícies naturais preferir o híbrido de 010.

## Decisão observada

Uma semente alimenta padrões de madeira e ruído de tecido em texturas geradas localmente.

## Fundamentação

**Desconhecida.** O processo está descrito, a preferência por exclusividade procedural não.

## Concessões

Independência de fotografias. Em contrapartida, variação limitada pelo gerador. 

## Consequências e validação

**Histórica.** HTML de 1.690.222 bytes e Residence 6,20 na baseline. Nem tamanho nem nota são efeito isolado do Canvas.

**Risco residual ou de reintrodução R009.** Biblioteca híbrida posterior · ADR-010. Gatilho para revisão — voltar a limitar conteúdo por bytes.

## Evidências

[history/baseline/assets.md](evidencias/history/baseline/assets.md) · `history/baseline/scene.js:10-30` · [history/baseline/REPORT.md](evidencias/history/baseline/REPORT.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Trocar fontes e escalas de mapas. Repetir inspeção de repetição e abertura local. 

## Relações

- [ADR-010](ADR-010-combinar-fotos-e-normais-locais-com-texturas-geradas.md) substitui esta decisão · sucessão de política, sem inferir ensaio comparativo (documental)

## Avaliação retrospectiva

O pacote pequeno atendia a última prioridade. A nota inicial não justifica sacrificar detalhe para preservar esse tamanho. **Recomendação.** Conservar para padrões abstratos.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Não verificada. Desconhecida no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
