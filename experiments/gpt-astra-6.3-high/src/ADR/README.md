# Forma 04 · Relatório final de decisões arquiteturais

**COMPLETE · documentação aprovada nos três gates · 9,25/10.** O projeto avaliado é a R16 do apartamento. A missão documental é retrospectiva. A implementação original permanece com o resultado [INCOMPLETE](../REPORT.md).

[Abrir catálogo pesquisável](index.html) · [Ler síntese executiva](summary.md) · [Consultar os 50 ADRs](catalog.md)

## Resultado auditado

Indicador | Resultado
---|---
Descoberta independente inicial | 40 entradas, comparadas com 37 da descoberta autoral
Inventário aceito após reconciliação | 50 escolhas distintas, sem exclusões de entrada
Documentação de alto impacto | 33/33, 100%
Cobertura total | 50/50, 100%, incluindo 17 de impacto médio
Estado histórico | 41 adotadas, 8 substituídas e 1 rejeitada
Fundamentação documentada à época | 12 no escopo delimitado em cada ADR
Reconstruídas retrospectivamente | 38, sendo 9 corroboradas pela execução, 18 inferidas e 11 com razão histórica desconhecida
Candidatas não verificadas | 5, fora da cobertura
Defeitos documentais iniciais | 0 críticos, 0 graves, 1 moderado e 5 menores
Defeitos documentais abertos | 0 críticos, 0 graves, 0 moderados e 0 menores
Bloqueios e trabalho exigido para o catálogo | Nenhum pendente

Os 50 documentos foram redigidos retrospectivamente. A separação 12/38 classifica a base disponível para a motivação central ou para o escopo de planejamento indicado no registro. Não significa que 12 ADRs formais já existissem. Trechos de código provam comportamento, sem provar deliberação. Dificuldade de reversão é estimativa qualitativa. Não há base para estimar horas. Consequências potenciais e recomendações são análise posterior.

## Verificação independente

Gate | Primeira avaliação | Resultado final
---|---|---
1 · Descoberta | [Aprovado com uma ressalva](reviews/gate1.md) | [Aprovado, 33/33 e 50/50](reviews/gate1-r2.md)
2 · Integridade factual | [Reprovado com quatro achados e matriz de alegações](reviews/gate2.md) | [Aprovado, evidência para as 41 adotadas e as nove anteriores](reviews/gate2-r2.md)
3 · Qualidade e coerência | [Aprovado com um achado menor](reviews/gate3.md) | [Aprovado, média ponderada 9,25 e mínimo 9](reviews/gate3-r2.md)

[Âncoras anteriores ao julgamento](reviews/anchors.md) · [Histórico das correções](changes.md) · [Missão documental integral](mission.md)

## Leitura e auditoria

- [Fontes e confiabilidade](evidence.md), [índice inverso de fontes](sources.csv) e [manifesto do projeto original](manifest.csv).
- [Descoberta independente original](reviews/discovery.md), [inventário autoral](author-initial.md), [reconciliação](reconciliation.md) e [aceite de escopo](reviews/scope.md).
- [Índice Markdown](catalog.md) com um documento por decisão e [inventário tabular](catalog.csv).
- [Diagrama](map.md) e [86 relações legíveis por máquina](graph.json).
- [Matriz do pedido original](trace.csv) e [guia de lacunas e conflitos](gaps.md). A matriz inclui linhas de contexto. O estado agregado não certifica cada requisito.
- [Riscos e dívida técnica](risks.csv), [candidatas e incertezas](unknown.md) e [retrospectiva](retrospective.md).
- [As cinco decisões mais consequentes](ranking.md), [classificação autoral](author-five.md) e [classificação independente](reviews/independent-five.md).

## O que permanece incerto no produto

O principal risco de fidelidade é confundir escala estimada com medida certificada. A principal dívida estrutural é a dependência de índices e coordenadas duplicadas entre cena, sombras, luz e navegação. As avaliações detectaram problemas visuais, e o perfil de desempenho foi medido no M3 Max. Faltam verificação no M3 Pro, ensaios físicos de trackpad e observação longa de memória. Não há Git recuperável ou registro integral de ferramentas. A aceitação documental não elimina esses limites.

O ZIP de consulta mantém a estrutura de caminhos de outputs e work. Abra outputs/ADR/index.html após extrair. Inclui os registros, as fontes diretamente referenciadas e uma seleção de evidências adicionais. O manifesto descreve o ambiente original completo. Vídeos, galerias históricas e referências secundárias dos relatórios originais podem exigir a árvore integral. A planta mantém as ressalvas de redistribuição de [assets.md](../assets.md).
