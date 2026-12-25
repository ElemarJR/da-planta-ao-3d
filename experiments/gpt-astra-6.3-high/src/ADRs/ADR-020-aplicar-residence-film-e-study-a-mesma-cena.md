# ADR-020 · Aplicar Residence, Film e Study à mesma cena

**Estado** Accepted · **Impacto** Alto · **Domínio** Estilos

## Significância arquitetural

Coerência espacial. A escolha afeta fidelidade, imagem, interação.

## Contexto

A missão exige tratamentos distintos com posição, objetos e navegação estáveis.

## Critérios de decisão

[brief.md:216-227](evidencias/brief.md#L216-L227) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Se Film continuar próximo de Residence, experimentar pós-processamento próprio sob o mesmo contrato.

## Decisão observada

Alterar materiais e luz sem chamar navigation na troca. Film muda sol, névoa e contraste. Study retira mapas dos materiais tratados e separa valores. Residence usa resposta física aproximada.

## Fundamentação

**Documentada à época.** A direção de arte atribui atmosferas distintas a cada estilo. A preservação é exigida pelo contrato comum.

## Concessões

Coerência espacial. Em contrapartida, mudanças compartilhadas podem regredir outro estilo. 

## Consequências e validação

**Parcial.** Câmera preservada nas nove combinações. Notas 7,925, 8,125 e 8,975. Study atingiu 9 na R15, sem transferência de aprovação.

**Risco residual ou de reintrodução R020.** Matriz de nove combinações e crítica por estilo. Gatilho para revisão — um novo tratamento alterar posição ou piorar outra vista.

## Evidências

[design.md](evidencias/design.md) · `app.js:20-28` · `scene.js:717-740` · [ux-current.md](evidencias/ux-current.md) · [visual-current.md](evidencias/visual-current.md) · [history/r15/visual-current.md](evidencias/history/r15/visual-current.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Separar estados materiais e sincronizar entidades. Comparar poses, interações e galeria completa. 

## Relações

- [ADR-010](ADR-010-combinar-fotos-e-normais-locais-com-texturas-geradas.md) viabiliza esta decisão · texturas de superfície (direta)
- [ADR-012](ADR-012-combinar-sol-horario-hemisferio-pmrem-e-sombras-em-cache.md) viabiliza esta decisão · parâmetros de luz e atmosfera (direta)
- [ADR-019](ADR-019-compor-baia-parque-e-torres-em-camadas-diurnas-e-noturnas.md) viabiliza esta decisão · visibilidade e tratamento da cidade (direta)
- viabiliza [ADR-029](ADR-029-aguardar-recursos-gerenciados-e-aquecer-poses-antes-de-liberar-a-cena.md) · ativação antecipada dos estilos (direta)
- [ADR-026](ADR-026-coordenar-modulos-mutaveis-por-um-ciclo-de-quadro-unico.md) viabiliza esta decisão · coordenação pelo cliente (direta)

## Avaliação retrospectiva

A estabilidade de posição atende à navegação. A falta de aprovação visual em R16 impede considerar resolvida a diferenciação artística. **Recomendação.** Preservar a cena comum.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Alta. Documentada à época no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
