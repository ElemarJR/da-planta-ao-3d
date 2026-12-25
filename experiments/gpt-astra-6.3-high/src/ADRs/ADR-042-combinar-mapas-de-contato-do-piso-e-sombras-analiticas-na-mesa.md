# ADR-042 · Combinar mapas de contato do piso e sombras analíticas na mesa

**Estado** Accepted · **Impacto** Médio · **Domínio** Luz

## Significância arquitetural

Contato ajustável em superfícies conhecidas. A escolha afeta imagem, desempenho, manutenção.

## Contexto

Objetos pequenos e superfícies de apoio pedem ancoragem visual.

## Critérios de decisão

[brief.md:162-182](evidencias/brief.md#L162-L182) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Com mesa móvel gerar contatos em espaço local.

## Decisão observada

Pintar marcas com solid e armazenar versões com e sem móveis. No tampo calcular sombras por coordenadas dos lugares e da planta central.

## Fundamentação

**Inferida retrospectivamente.** Obter detalhe localizado sem simular transporte completo é inferência. Não há custo por técnica.

## Concessões

Contato ajustável em superfícies conhecidas. Em contrapartida, sombras podem ficar órfãs ao mover objetos. 

## Consequências e validação

**Parcial.** T1 mediu a troca das máscaras. A sondagem de shader confirmou termos de mesa em 15 fontes, sem validar precisão óptica.

**Risco residual ou de reintrodução R042.** Sondagem de shader e máscara dupla. Gatilho para revisão — mudar disposição ou altura de mesa.

## Evidências

`scene.js:27-31` · `scene.js:104-131` · `scene.js:161` · `scene.js:360-362` · [design.md](evidencias/design.md) · [technical-current.md](evidencias/technical-current.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Extrair posições dos próprios objetos. Conferir mesa, máscara vazia e ligação GLSL. 

## Relações

- [ADR-008](ADR-008-construir-moveis-e-equipamentos-por-familias-de-malhas-em-javascript.md) viabiliza esta decisão · cadastro por solid (direta)
- [ADR-011](ADR-011-estender-materiais-fisicos-por-substituicoes-em-glsl.md) viabiliza esta decisão · integração dos cálculos no material (direta)
- [ADR-041](ADR-041-sincronizar-mobiliario-visivel-colisoes-e-mapa-de-contato.md) viabiliza esta decisão · máscara dependente da configuração (direta)

## Avaliação retrospectiva

A técnica ajuda a sugerir contato em superfícies fixas. A fragilidade espacial e de shader exige teste ao mover um lugar à mesa. **Recomendação.** Rever coordenadas duplicadas.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
