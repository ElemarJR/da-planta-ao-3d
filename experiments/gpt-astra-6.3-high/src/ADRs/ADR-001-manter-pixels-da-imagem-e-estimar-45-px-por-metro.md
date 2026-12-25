# ADR-001 · Manter pixels da imagem e estimar 45 px por metro

**Estado** Accepted · **Impacto** Alto · **Domínio** Modelo

## Significância arquitetural

Comparação direta com o raster. A escolha afeta fidelidade, interação, auditabilidade.

## Contexto

Faltam escala e cotas legíveis. Camas de cerca de 90 px e portas de 30–40 px dão referências independentes de tamanho típico.

## Critérios de decisão

[brief.md:53-74](evidencias/brief.md#L53-L74) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Com levantamento, separar unidades físicas da transformação de imagem.

## Decisão observada

X cresce à direita, Z para baixo e Y em altura. Os vãos são diferenças de coordenadas divididas por 45. As 72 unidades de entrada em Walk equivalem nominalmente a 1,60 m. Se a escala real for diferente, essa correspondência física muda.

## Fundamentação

**Documentada à época.** Conservar o registro visual e obter medidas aproximadas a partir dos objetos.

## Concessões

Comparação direta com o raster. Em contrapartida, risco de erro sistemático na conversão das distâncias e da altura nominal do olho. 

## Consequências e validação

**Parcial.** 54 extensões conferem a duas casas. O teste de 1% tem zero observações aplicáveis.

**Risco residual ou de reintrodução R001.** Medidas aproximadas identificadas e comparação sobreposta. Gatilho para revisão — receber dimensão de obra.

## Evidências

[assumptions.md:1](evidencias/assumptions.md#L1) · [PLAN.md:3](evidencias/PLAN.md#L3) · `app.js:105` · `model.py:72-76` · `plan.png` · [architecture-current.md](evidencias/architecture-current.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Recalibrar unidades, poses, raio, luz e SVG. Conferir alinhamento e passagens. 

## Relações

- viabiliza [ADR-004](ADR-004-gerar-um-contrato-json-ortogonal-em-python.md) · escala e eixos (direta)
- viabiliza [ADR-022](ADR-022-compartilhar-camera-em-orbita-caminhada-e-voo.md) · escala e eixos (direta)
- viabiliza [ADR-025](ADR-025-sobrepor-raster-svg-e-plano-3d-no-mesmo-registro.md) · escala e eixos (direta)
- condiciona [ADR-023](ADR-023-resolver-caminhada-com-disco-e-retangulos-por-eixo.md) · escala altera raio físico (inferida)

## Avaliação retrospectiva

A fidelidade relativa justifica manter a escala provisória. Cotas absolutas permanecem sem validação. **Recomendação.** Manter o registro até obter cota confiável.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Alta. Documentada à época no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
