# 03 · Forças que moldaram a arquitetura

Para quem arbitra requisitos concorrentes. A ordem vem do [pedido original](../../brief.md#L13-L49). O objetivo de demonstração é tornar verificável a passagem do desenho bidimensional para uma experiência espacial. Não se encontrou exigência de edição BIM, serviço multiusuário ou medição de obra.

## O que prevalece quando há conflito

ID e prioridade | Consequência para o projeto | Decisão e teste de satisfação
---|---|---
P1 Fidelidade | Não alargar um corredor para facilitar Walk. Manter o traçado e ajustar os obstáculos inferidos. A escala continua provisória. | [ADR-001](evidence/decisions.md#adr-001), [ADR-003](evidence/decisions.md#adr-003), [ADR-004](evidence/decisions.md#adr-004), [ADR-005](evidence/decisions.md#adr-005). Q1 combina sobreposição, extensões e acesso mobiliado.
P2 Imagem | Três linguagens precisam de materiais e luz próprios sem redesenhar o apartamento. A paisagem posterior deve representar uma cidade moderna. | [ADR-010](evidence/decisions.md#adr-010), [ADR-019](evidence/decisions.md#adr-019), [ADR-020](evidence/decisions.md#adr-020), [ADR-040](evidence/decisions.md#adr-040). Q2 confronta cada tratamento com a rubrica visual.
P3 Interação | Porta visível, área livre e orientação no mapa precisam concordar. O voo é uma exceção deliberada à barreira física. | [ADR-022](evidence/decisions.md#adr-022) a [ADR-025](evidence/decisions.md#adr-025). Q3 inclui transições, ações e repetição de passagem.
P4 Cadência | Aparência não pode ser simplificada silenciosamente para atingir os limites. A escolha de pré-calcular e selecionar passes desloca custo, sem garantia universal. | [ADR-013](evidence/decisions.md#adr-013), [ADR-015](evidence/decisions.md#adr-015), [ADR-017](evidence/decisions.md#adr-017), [ADR-028](evidence/decisions.md#adr-028), [ADR-032](evidence/decisions.md#adr-032). Q4 mede cauda e média no perfil declarado.
P5 Execução | A demonstração deve abrir sem instalação ou rede. A missão permitia servidor local. O HTML único foi a resposta adotada. | [ADR-030](evidence/decisions.md#adr-030) e [ADR-036](evidence/decisions.md#adr-036). Q5 observa requisições e repete build.
P6 Partida e tamanho | Um pacote maior e aquecimento podem ser aceitáveis se preservarem imagem e uso. Não há teto arbitrário de bytes. | [ADR-029](evidence/decisions.md#adr-029) e [ADR-030](evidence/decisions.md#adr-030). Q6 separa prontidão, custo do download local e primeira troca.

## Restrições descobertas

A página em branco do ensaio não expôs navigator.gpu. O [plano](../../PLAN.md) associa a adoção de Three sobre WebGL 2 ao contexto offline observado, temporização disponível e malhas agrupadas. A preferência por WebGPU era do pedido. A ausência observada vale para aquela sondagem. Nenhum ensaio pareado permite afirmar superioridade de API.

A [pausa na primeira entrada](../../history/r4/technical-current.md) e a [troca abrupta de reflexo](../../history/r6/technical-current.md) tornaram importantes os estados transitórios. Medir só o quadro estável não os detecta. O pedido posterior de retomar R8 e rever a paisagem aparece no [histórico](../../summary.md#L178-L186). Não se deve confundi-lo com requisito de localização real do apartamento.

A representação ortogonal, os 27 índices, o corte global, a dependência de VideoToolbox nas gravações e a grade de luz são restrições introduzidas pela solução. Uma nova implementação poderia substituí-las preservando a intenção. Já o M3 Pro, a resolução de ensaio, o veto a artifícios que falhem na exploração e as avaliações independentes continuam obrigatórios.

[Resultados por cenário](11-quality-attributes.md) · [Matriz de forças e decisões](evidence/trace.csv) · [Diferenças identificadas](evidence/discrepancies.md)

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](04-solution-strategy.md)
