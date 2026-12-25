# ADR-012 · Combinar sol horário, hemisfério, PMREM e sombras em cache

**Estado** Accepted · **Impacto** Alto · **Domínio** Luz

## Significância arquitetural

Luz variável e reuso de sombra. A escolha afeta imagem, desempenho, manutenção.

## Contexto

A cena alterna horários. R12 recebeu crítica de manchas e R13 passou a incluir o teto na sombra.

## Critérios de decisão

[brief.md:162-199](evidencias/brief.md#L162-L199) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Com orientação real, substituir a trajetória artística por simulação calibrada.

## Decisão observada

Usar RoomEnvironment, ACES e luz direcional com mapa 2048². Desativar atualização automática e sinalizar mudanças de iluminação, visibilidade e animação.

## Fundamentação

**Corroborada pela execução.** A correção de sombra está associada à revisão de vazamentos. Não se conhece o motivo exato da resolução ou da curva.

## Concessões

Luz variável e reuso de sombra. Em contrapartida, risco de invalidação incompleta e direção solar fictícia. 

## Consequências e validação

**Parcial.** A crítica ainda aponta pouca variação direcional. Houve cinco intervalos acima de 33 ms após voltar ao dia, sem causa confirmada.

**Risco residual ou de reintrodução R012.** Atualizações explícitas e revisão de manchas. Gatilho para revisão — reaparecer luz atravessando a cobertura.

## Evidências

`scene.js:704-740` · `app.js:28-35` · `app.js:137-146` · `history/r13/scene.js:628` · [REPORT.md](evidencias/REPORT.md) · [visual-current.md](evidencias/visual-current.md) · [technical-current.md](evidencias/technical-current.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Rever fontes, cache, exposição e invalidações. Comparar mudanças de hora e de teto. 

## Relações

- substitui [ADR-050](ADR-050-excluir-a-cobertura-do-grupo-que-projeta-sombras-na-r12.md) · sucessão de política, sem inferir ensaio comparativo (documental)
- [ADR-006](ADR-006-usar-three-js-sobre-webgl-2-no-chrome.md) viabiliza esta decisão · interfaces gráficas ou contexto WebGL (direta)
- viabiliza [ADR-020](ADR-020-aplicar-residence-film-e-study-a-mesma-cena.md) · parâmetros de luz e atmosfera (direta)

## Avaliação retrospectiva

A resposta horária é útil à interação. A avaliação de iluminação impede considerar encerrada a parte visual. **Recomendação.** Manter a invalidação monitorada.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Média. Corroborada pela execução no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
