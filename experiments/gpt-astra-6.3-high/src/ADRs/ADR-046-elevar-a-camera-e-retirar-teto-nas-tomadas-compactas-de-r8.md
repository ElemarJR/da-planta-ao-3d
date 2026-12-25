# ADR-046 · Elevar a câmera e retirar teto nas tomadas compactas de R8

**Estado** Superseded → [ADR-047](ADR-047-usar-secoes-dirigidas-com-recorte-e-destino-explicito.md) · **Impacto** Médio · **Domínio** Tour

## Significância arquitetural

Visão ampla do interior. A escolha afeta imagem, interação.

## Contexto

Os recintos estreitos oferecem pouco recuo.

## Critérios de decisão

[brief.md:351-366](evidencias/brief.md#L351-L366) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Na apresentação preferir seção identificada quando não houver recuo.

## Decisão observada

Na sequência survey esconder teto e lâmpadas e olhar de cima com zoom alterado.

## Fundamentação

**Desconhecida.** Não se documentou por que essa solução foi preferida a outras vistas.

## Concessões

Visão ampla do interior. Em contrapartida, perda da leitura ao nível do visitante. 

## Consequências e validação

**Histórica.** A revisão de R8 registrou 6.480 amostras livres por estado de portas e dificuldade de apresentação de alguns espaços. A busca não avalia composição.

**Risco residual ou de reintrodução R046.** Seções posteriores e verificação de saída · ADR-047. Gatilho para revisão — reintroduzir câmera aérea em recinto estreito.

## Evidências

`history/r8/app.js:36-42` · `history/r8/app.js:59-65` · [history/r8/ux-current.md](evidencias/history/r8/ux-current.md) · [history/r8/visual-current.md](evidencias/history/r8/visual-current.md) · [REPORT.md](evidencias/REPORT.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Restaurar projeção, teto e luz ao sair. Rever orientação em cada box. 

## Relações

- [ADR-047](ADR-047-usar-secoes-dirigidas-com-recorte-e-destino-explicito.md) substitui esta decisão · sucessão de política, sem inferir ensaio comparativo (documental)

## Avaliação retrospectiva

A visão alta serve à inspeção. Como tomada principal pode romper a continuidade de altura da experiência. **Recomendação.** Manter só como inspeção opcional.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Não verificada. Desconhecida no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
