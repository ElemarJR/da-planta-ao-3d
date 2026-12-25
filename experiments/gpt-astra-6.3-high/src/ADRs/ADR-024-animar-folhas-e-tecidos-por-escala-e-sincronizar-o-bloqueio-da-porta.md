# ADR-024 · Animar folhas e tecidos por escala e sincronizar o bloqueio da porta

**Estado** Accepted · **Impacto** Alto · **Domínio** Navegação

## Significância arquitetural

Passagem coerente durante a animação. A escolha afeta fidelidade, interação, manutenção.

## Contexto

A revisão encontrou bloqueio no lado errado e confusão entre cortina e porta.

## Critérios de decisão

[brief.md:305-328](evidencias/brief.md#L305-L328) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

O relatório T2 da baseline e ux1.md confrontam caixa transladada e segmento encurtado. A primeira falhou junto ao pivô. A segunda foi requerida para coincidir com a folha. Benefício pretendido da primeira e custo relativo não foram registrados.

## Alternativa retrospectiva

Com ferragens conhecidas animar translação recortada ou folha articulada conforme projeto.

## Decisão observada

Escalar grupos ao longo do eixo, inclusive persianas verticais. Encurtar o segmento bloqueado da porta pelo progresso e reabrir se o usuário de Walk ocupa o vão durante fechamento.

## Fundamentação

**Corroborada pela execução.** T2 e a revisão de UX exigiam coincidência entre painel e colisão. O mecanismo construtivo é inferido.

## Concessões

Passagem coerente durante a animação. Em contrapartida, folhas encolhem e não representam o movimento físico completo. 

## Consequências e validação

**Teste delimitado.** 13 sondas elegíveis de pivô passaram e 14 vãos foram testados abertos e fechados. Não se cobriram todas as fases.

**Risco residual ou de reintrodução R024.** Reabertura durante ocupação e sondas parciais. Gatilho para revisão — mudar dobradiça ou sentido de recolhimento.

## Evidências

`scene.js:192-209` · `app.js:137-146` · `geometry.js:14-19` · [ux1.md](evidencias/ux1.md) · [technical-current.md](evidencias/technical-current.md) · [ux-current.md](evidencias/ux-current.md) · [history/baseline/technical.md](evidencias/history/baseline/technical.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Redefinir pivôs, trajetórias e obstáculos. Repetir testes durante movimento. 

## Relações

- substitui [ADR-044](ADR-044-transladar-a-caixa-inteira-durante-o-fechamento-parcial-inicial.md) · sucessão de política, sem inferir ensaio comparativo (documental)
- [ADR-023](ADR-023-resolver-caminhada-com-disco-e-retangulos-por-eixo.md) viabiliza esta decisão · predicado e estado de colisão (direta)
- viabiliza [ADR-031](ADR-031-testar-o-modelo-implantado-com-busca-sondas-e-comandos-reais.md) · testes de porta (direta)
- [ADR-026](ADR-026-coordenar-modulos-mutaveis-por-um-ciclo-de-quadro-unico.md) viabiliza esta decisão · coordenação pelo cliente (direta)
- [ADR-039](ADR-039-extrudar-a-casca-no-cliente-com-convencoes-verticais.md) viabiliza esta decisão · formação da casca e grupos (direta)

## Avaliação retrospectiva

A correção favorece interação efetiva. Sem folha identificável no raster, o movimento continua uma convenção. **Recomendação.** Conservar o vínculo.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Média. Corroborada pela execução no escopo explicitado acima.
- Alternativas — Média. Contraste registrado, sem matriz completa de opções.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
