# ADR-003 · Delimitar núcleo fechado, terraço aberto e acessos revisados

**Estado** Accepted · **Impacto** Alto · **Domínio** Modelo

## Significância arquitetural

Leitura e circulação compatíveis com a imagem. A escolha afeta fidelidade, interação, manutenção.

## Contexto

O desenho sugere pares de cabines e áreas externas estreitas. A interpretação inicial contrariou símbolos visíveis.

## Critérios de decisão

[brief.md:103-119](evidencias/brief.md#L103-L119) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

A1–A5 em architecture1.md identificam a interpretação anterior e propõem correções verificáveis por sobreposição. A versão inicial fornecia vãos mensuráveis mas errou limites e acessos. A segunda revisão aceitou os reparos. Não há custo comparativo.

## Alternativa retrospectiva

Se houver planta condominial, extrair dela os limites de propriedade.

## Decisão observada

Selar frentes de elevador, excluir guardas e borda técnica da circulação, manter terraço acessível e separar compartimentos do spa. Na etapa mobiliada o vidro de Sage mudou de lado e a segunda cuba voltou.

## Fundamentação

**Corroborada pela execução.** Corrigir as discrepâncias A1–A5 e liberar a entrada de Sage conforme as reavaliações.

## Concessões

Leitura e circulação compatíveis com a imagem. Em contrapartida, uma hipótese sobre limites pode excluir área legítima. 

## Consequências e validação

**Teste delimitado.** A primeira cena chegava aos destinos mas falhava em (76,405). A revisão mobiliada passou e R16 conserva seis acessos de banho.

**Risco residual ou de reintrodução R003.** Busca mobiliada e sondas internas. Gatilho para revisão — mudar o limite privativo.

## Evidências

[assumptions.md](evidencias/assumptions.md) · [architecture2.md](evidencias/architecture2.md) · [architecture3.md](evidencias/architecture3.md) · [architecture4.md](evidencias/architecture4.md) · [architecture-current.md](evidencias/architecture-current.md) · `model.py:16-43` · [architecture1.md](evidencias/architecture1.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Reabrir contorno, obstáculos, cabeceiras dos vãos e mapa. Repetir busca incluindo exterior. 

## Relações

- substitui [ADR-002](ADR-002-representar-o-primeiro-tracado-com-25-zonas-e-30-aberturas.md) · sucessão de política, sem inferir ensaio comparativo (documental)
- viabiliza [ADR-004](ADR-004-gerar-um-contrato-json-ortogonal-em-python.md) · limites e segmentos (direta)

## Avaliação retrospectiva

A correção favoreceu circulação e fidelidade mesmo em áreas pequenas. Acesso real ao prédio fica fora da experiência. **Recomendação.** Preservar a correção.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Média. Corroborada pela execução no escopo explicitado acima.
- Alternativas — Média. Contraste registrado, sem matriz completa de opções.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
