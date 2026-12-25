# ADR-010 · Combinar fotos e normais locais com texturas geradas

**Estado** Accepted · **Impacto** Alto · **Domínio** Materiais

## Significância arquitetural

Detalhe visível sem rede. A escolha afeta imagem, distribuição, carga e tamanho.

## Contexto

Piso e tecidos ocupam grandes áreas, com funcionamento offline obrigatório.

## Critérios de decisão

[brief.md:494-519](evidencias/brief.md#L494-L519) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Com orçamento de carga estrito testar compressão de textura e legibilidade.

## Decisão observada

Carregar quatro pares de cor e normal e uma normal de reboco. Usar sRGB para cor e NoColorSpace para normal. Projetar UV por orientação e escala. Manter pedra gerada.

## Fundamentação

**Inferida retrospectivamente.** Buscar microdetalhe é inferência apoiada na direção visual. A motivação da seleção de cada mapa falta.

## Concessões

Detalhe visível sem rede. Em contrapartida, decodificação inicial e risco de emendas em superfícies curvas. 

## Consequências e validação

**Parcial.** O teste offline confirmou os arquivos. O crítico reconheceu trama mas deu 7,5 aos materiais de Residence e Film.

**Risco residual ou de reintrodução R010.** Teste de incorporação e vistas de detalhe. Gatilho para revisão — surgirem emendas ou gargalo de decodificação.

## Evidências

`history/r4/atmosphere.js:1-14` · `atmosphere.js:1-15` · `scene.js:15-26` · `scene.js:148-154` · [assets.md](evidencias/assets.md) · [technical-current.md](evidencias/technical-current.md) · [visual-current.md](evidencias/visual-current.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Substituir biblioteca, UV, tintas e normais. Conferir repetição e peso do HTML. 

## Relações

- substitui [ADR-009](ADR-009-gerar-os-padroes-da-baseline-exclusivamente-em-canvas.md) · sucessão de política, sem inferir ensaio comparativo (documental)
- viabiliza [ADR-011](ADR-011-estender-materiais-fisicos-por-substituicoes-em-glsl.md) · texturas de superfície (direta)
- viabiliza [ADR-020](ADR-020-aplicar-residence-film-e-study-a-mesma-cena.md) · texturas de superfície (direta)

## Avaliação retrospectiva

A escolha aceita mais recursos para atender à imagem antes do tamanho. A avaliação de materiais indica retorno ainda insuficiente. **Recomendação.** Conservar procedência e mapas.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
