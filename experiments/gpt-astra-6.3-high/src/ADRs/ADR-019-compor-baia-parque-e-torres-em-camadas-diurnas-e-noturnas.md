# ADR-019 · Compor baía, parque e torres em camadas diurnas e noturnas

**Estado** Accepted · **Impacto** Alto · **Domínio** Exterior

## Significância arquitetural

Paisagem reconhecível de dia e à noite. A escolha afeta imagem, interação, desempenho, carga e tamanho.

## Contexto

O pedido posterior especificou cidade moderna. O encontro de vistas e uma varanda duplicada exigiram revisões.

## Critérios de decisão

[brief.md:43-48](evidencias/brief.md#L43-L48) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para voo externo amplo usar geometria real no entorno próximo.

## Decisão observada

Projetar quatro JPEGs e duas torres PNG geradas por IA, misturar horários e deslocar primeiro plano mais que horizonte. Omitir em Model e Study e quando near chega a 27. R16 estreitou a mistura.

## Fundamentação

**Corroborada pela execução.** A direção urbana está registrada e o relato associa a alteração da junção à duplicação. A razão de preferir projeção não foi preservada.

## Concessões

Paisagem reconhecível de dia e à noite. Em contrapartida, paralaxe limitada e ausência de faces laterais em Fly. 

## Consequências e validação

**Parcial.** Avaliação externa separada de 8,5. A amostra lateral mostra deslocamento relativo. A exploração livre irrestrita continua em tensão com a proibição de truques de câmera.

**Risco residual ou de reintrodução R019.** Torres na junção e comparação lateral. Gatilho para revisão — ampliar o voo além da fachada.

## Evidências

[assets.md](evidencias/assets.md) · `harbor.js:1-67` · `atmosphere.js:13-15` · `scene.js:731-735` · `app.js:219` · [REPORT.md](evidencias/REPORT.md) · [summary.md:178-190](evidencias/summary.md#L178-L190) · [visual-current.md](evidencias/visual-current.md) · `junction.html` · `lateral.json`

## Reversibilidade

**Difícil** (estimativa de engenharia). Recriar seis imagens ou modelar volumes. Conferir junções, noite, empacotamento e voo lateral. 

## Relações

- substitui [ADR-018](ADR-018-usar-um-panorama-equiretangular-na-linha-r4r8.md) · sucessão de política, sem inferir ensaio comparativo (documental)
- viabiliza [ADR-020](ADR-020-aplicar-residence-film-e-study-a-mesma-cena.md) · visibilidade e tratamento da cidade (direta)
- entra em tensão com [ADR-022](ADR-022-compartilhar-camera-em-orbita-caminhada-e-voo.md) · paralaxe limitada em voo (inferida)

## Avaliação retrospectiva

O parecer separado sustenta a melhoria percebida do entorno como apresentação. Não basta para garantir vistas livres nem a aprovação de um estilo. **Recomendação.** Manter como horizonte declarado.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Média. Corroborada pela execução no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
