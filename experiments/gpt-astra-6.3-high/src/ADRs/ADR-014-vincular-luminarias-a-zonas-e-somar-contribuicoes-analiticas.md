# ADR-014 · Vincular luminárias a zonas e somar contribuições analíticas

**Estado** Accepted · **Impacto** Alto · **Domínio** Luz

## Significância arquitetural

Efeito compartilhado entre representações. A escolha afeta imagem, interação, manutenção.

## Contexto

A missão pede controle individual e mudança perceptível de iluminação.

## Critérios de decisão

[brief.md:305-328](evidencias/brief.md#L305-L328) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Usar registro de luminárias independentes se o acessório precisar operar sozinho.

## Decisão observada

Usar vetores indexados por ambiente, emissão da lâmpada e termos locais para bancada, camas e mesa. O par de cabeceira usa o peso da suíte.

## Fundamentação

**Inferida retrospectivamente.** Associar o comando a uma zona parece simplificar o controle. A intenção de granularidade não está documentada.

## Concessões

Efeito compartilhado entre representações. Em contrapartida, uma fonte decorativa pode não ter interruptor próprio. 

## Consequências e validação

**Parcial.** Os controles foram exercitados. A correspondência um para um de toda luminária visível não está demonstrada. Há tensão com a exigência individual.

**Risco residual ou de reintrodução R014.** Lista de controles e mudança de pesos. Gatilho para revisão — exigir desligamento independente de uma arandela.

## Evidências

`scene.js:58-103` · `scene.js:686-703` · `scene.js:738-740` · `app.js:129-136` · `technical-check-release.json` · [ux-current.md](evidencias/ux-current.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Dar IDs a fontes e desacoplar índices do shader. Conferir cada interruptor por diferença de imagem. 

## Relações

- [ADR-011](ADR-011-estender-materiais-fisicos-por-substituicoes-em-glsl.md) viabiliza esta decisão · integração dos cálculos no material (direta)
- [ADR-038](ADR-038-representar-zonas-por-limites-retangulares-e-poses-ordenadas.md) viabiliza esta decisão · índices e limites (direta)
- entra em tensão com [ADR-045](ADR-045-combinar-painel-dom-lista-por-tipo-e-acao-por-proximidade.md) · controle por zona limita individualização (inferida)

## Avaliação retrospectiva

A unidade de comando atende zonas. A prioridade de interação recomenda validar por acessório antes de declarar cobertura completa. **Recomendação.** Rever para controle literal.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
