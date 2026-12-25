# ADR-008 · Construir móveis e equipamentos por famílias de malhas em JavaScript

**Estado** Accepted · **Impacto** Alto · **Domínio** Interiores

## Significância arquitetural

Ajuste fino ao traçado. A escolha afeta fidelidade, imagem, manutenção.

## Contexto

Mobiliário reconhecível ocupa zonas que também precisam ser navegáveis.

## Critérios de decisão

[brief.md:494-519](evidencias/brief.md#L494-L519) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para estofados vistos de perto comparar malhas autorais importadas com licença.

## Decisão observada

Combinar primitivas, superfícies de roupa de cama e assentos em posições específicas. Registrar volumes aproximados em solid.

## Fundamentação

**Inferida retrospectivamente.** O controle direto de forma e implantação é plausível. Não há seleção comparativa de bibliotecas de móveis.

## Concessões

Ajuste fino ao traçado. Em contrapartida, repetição de peças e deslocamento manual de colisores. 

## Consequências e validação

**Parcial.** A auditoria reconheceu a mesa de dez lugares. A crítica registrou debrum rígido e difusor facetado. Não isolou a técnica como causa.

**Risco residual ou de reintrodução R008.** Auditoria de planta e crítica por ambiente. Gatilho para revisão — repetição visível em aproximação.

## Evidências

[assets.md](evidencias/assets.md) · `scene.js:211-255` · `scene.js:363-435` · `scene.js:517-556` · [visual-current.md](evidencias/visual-current.md) · [architecture-current.md](evidencias/architecture-current.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Migrar pivôs, escalas, UV e volumes. Revisar alinhamento e circulação. 

## Relações

- viabiliza [ADR-023](ADR-023-resolver-caminhada-com-disco-e-retangulos-por-eixo.md) · cadastro por solid (direta)
- viabiliza [ADR-042](ADR-042-combinar-mapas-de-contato-do-piso-e-sombras-analiticas-na-mesa.md) · cadastro por solid (direta)
- [ADR-040](ADR-040-organizar-interiores-modernistas-por-materiais-recorrentes-e-identidades-de-quartos.md) condiciona esta decisão · linguagem orienta famílias (inferida)

## Avaliação retrospectiva

O arranjo preservou a leitura espacial. O acabamento observado impede tratar a geração procedural como solução suficiente para a segunda prioridade. **Recomendação.** Conservar geradores dimensionais.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
