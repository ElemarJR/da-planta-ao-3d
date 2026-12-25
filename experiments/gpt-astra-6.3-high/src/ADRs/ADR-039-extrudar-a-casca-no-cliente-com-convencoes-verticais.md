# ADR-039 · Extrudar a casca no cliente com convenções verticais

**Estado** Accepted · **Impacto** Alto · **Domínio** Modelo

## Significância arquitetural

Volume navegável sem desenho executivo. A escolha afeta fidelidade, imagem, manutenção.

## Contexto

Não há elevação, orientação ou detalhes de esquadria na fonte.

## Critérios de decisão

[brief.md:103-125](evidencias/brief.md#L103-L125) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Manter valores marcados como hipóteses até obter cortes.

## Decisão observada

Aplicar altura assumida de 2,85 m, lajes contínuas pelo contorno e peitoril de 61 ou 7 unidades conforme largura da janela. Reconhecer guardas por coordenada. Parte da arquitetura só está em JS.

## Fundamentação

**Inferida retrospectivamente.** Completar verticalmente a planta é necessário. Os limiares específicos carecem de fundamento levantado.

## Concessões

Volume navegável sem desenho executivo. Em contrapartida, tensão com a exigência de fonte canônica completa e privacidade incerta. 

## Consequências e validação

**Parcial.** A inspeção confirmou casca e vãos na resolução da planta. Alturas e sistemas de construção não foram certificados.

**Risco residual ou de reintrodução R039.** Convenções registradas e inspeção de casca. Gatilho para revisão — adicionar cortes reais ou novo tipo de janela.

## Evidências

[assumptions.md](evidencias/assumptions.md) · `model.py:75` · `geometry.js:1-3` · `scene.js:162-209` · [architecture4.md](evidencias/architecture4.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Mover cotas verticais e exceções para o esquema. Comparar cobertura, janelas, cortes e colisores. 

## Relações

- [ADR-004](ADR-004-gerar-um-contrato-json-ortogonal-em-python.md) viabiliza esta decisão · dados do modelo (direta)
- viabiliza [ADR-007](ADR-007-fundir-malhas-estaticas-por-grupo-e-material.md) · formação da casca e grupos (direta)
- viabiliza [ADR-024](ADR-024-animar-folhas-e-tecidos-por-escala-e-sincronizar-o-bloqueio-da-porta.md) · formação da casca e grupos (direta)
- entra em tensão com [ADR-004](ADR-004-gerar-um-contrato-json-ortogonal-em-python.md) · regras verticais fora do JSON (inferida)

## Avaliação retrospectiva

A premissa vertical é legítima para interpretação. Sua dispersão no código é a parte incompatível com uma fonte plenamente autossuficiente. **Recomendação.** Reverter a dispersão de regras.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
