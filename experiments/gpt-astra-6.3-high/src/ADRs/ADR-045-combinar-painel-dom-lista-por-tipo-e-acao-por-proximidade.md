# ADR-045 · Combinar painel DOM, lista por tipo e ação por proximidade

**Estado** Accepted · **Impacto** Médio · **Domínio** Cliente

## Significância arquitetural

Mais de um caminho de operação. A escolha afeta interação, manutenção.

## Contexto

Comandos devem ser descobertos e poder desaparecer durante a demonstração.

## Critérios de decisão

[brief.md:330-349](evidencias/brief.md#L330-L349) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Se houver acionamento através de parede validar alvo por raio.

## Decisão observada

Ligar botões, tecla F e lista à operação de objetos. Pontuar candidatos por distância e direção com restrições adicionais em Fly. H oculta a interface. A restauração completa recarrega o arquivo.

## Fundamentação

**Inferida retrospectivamente.** Combinar exploração local e acesso explícito é interpretação funcional.

## Concessões

Mais de um caminho de operação. Em contrapartida, proximidade não garante linha de visão e o painel cobre parte da cena. 

## Consequências e validação

**Parcial.** A regressão exercitou fullscreen e resets. A revisão observa sobreposição em Powder. Trackpad físico pendente.

**Risco residual ou de reintrodução R045.** Lista complementar e teste de janelas pequenas. Gatilho para revisão — painel ocultar alvo ou sugerir objeto atrás de parede.

## Evidências

`shell.html` · `app.js:129-136` · `app.js:162-181` · `app.js:203-210` · [ux1.md](evidencias/ux1.md) · [ux-current.md](evidencias/ux-current.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Trocar painel e seleção, preservar comandos e seletores de teste. Ensaiar janelas estreitas. 

## Relações

- [ADR-026](ADR-026-coordenar-modulos-mutaveis-por-um-ciclo-de-quadro-unico.md) viabiliza esta decisão · coordenação pelo cliente (direta)
- [ADR-014](ADR-014-vincular-luminarias-a-zonas-e-somar-contribuicoes-analiticas.md) entra em tensão com esta decisão · controle por zona limita individualização (inferida)

## Avaliação retrospectiva

A operação respondeu no desktop. Uma ação sugerida sem prova de visibilidade pode prejudicar a descoberta de controles. **Recomendação.** Preservar lista e atalhos.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
