# 03 · Forças que moldaram a arquitetura

Para quem arbitra requisitos concorrentes. A ordem vem do [pedido original](../../brief.md#L13-L49). O objetivo de demonstração é tornar verificável a passagem do desenho bidimensional para uma experiência espacial. Não se encontrou exigência de edição BIM, serviço multiusuário ou medição de obra.

## O que prevalece quando há conflito

ID e prioridade | Consequência para o projeto | Decisão e teste de satisfação
---|---|---
P1 Fidelidade | Não alargar um corredor para facilitar Walk. Manter o traçado e ajustar os obstáculos inferidos. A escala continua provisória. | [ADR-001](../../ADRs/ADR-001-manter-pixels-da-imagem-e-estimar-45-px-por-metro.md), [ADR-003](../../ADRs/ADR-003-delimitar-nucleo-fechado-terraco-aberto-e-acessos-revisados.md), [ADR-004](../../ADRs/ADR-004-gerar-um-contrato-json-ortogonal-em-python.md), [ADR-005](../../ADRs/ADR-005-validar-em-projecoes-e-mascaras-antes-do-acabamento.md). Q1 combina sobreposição, extensões e acesso mobiliado.
P2 Imagem | Três linguagens precisam de materiais e luz próprios sem redesenhar o apartamento. A paisagem posterior deve representar uma cidade moderna. | [ADR-010](../../ADRs/ADR-010-combinar-fotos-e-normais-locais-com-texturas-geradas.md), [ADR-019](../../ADRs/ADR-019-compor-baia-parque-e-torres-em-camadas-diurnas-e-noturnas.md), [ADR-020](../../ADRs/ADR-020-aplicar-residence-film-e-study-a-mesma-cena.md), [ADR-040](../../ADRs/ADR-040-organizar-interiores-modernistas-por-materiais-recorrentes-e-identidades-de-quartos.md). Q2 confronta cada tratamento com a rubrica visual.
P3 Interação | Porta visível, área livre e orientação no mapa precisam concordar. O voo é uma exceção deliberada à barreira física. | [ADR-022](../../ADRs/ADR-022-compartilhar-camera-em-orbita-caminhada-e-voo.md) a [ADR-025](../../ADRs/ADR-025-sobrepor-raster-svg-e-plano-3d-no-mesmo-registro.md). Q3 inclui transições, ações e repetição de passagem.
P4 Cadência | Aparência não pode ser simplificada silenciosamente para atingir os limites. A escolha de pré-calcular e selecionar passes desloca custo, sem garantia universal. | [ADR-013](../../ADRs/ADR-013-calcular-um-campo-bidimensional-de-luz-natural-na-partida.md), [ADR-015](../../ADRs/ADR-015-amostrar-profundidade-opaca-para-oclusao-em-tela.md), [ADR-017](../../ADRs/ADR-017-unir-espelhos-do-spa-e-habilitar-reflexoes-elegiveis-sem-recursao.md), [ADR-028](../../ADRs/ADR-028-oferecer-resolucao-manual-1x-ou-2x-por-eixo.md), [ADR-032](../../ADRs/ADR-032-medir-percursos-de-60-s-por-estilo-com-relogios-separados.md). Q4 mede cauda e média no perfil declarado.
P5 Execução | A demonstração deve abrir sem instalação ou rede. A missão permitia servidor local. O HTML único foi a resposta adotada. | [ADR-030](../../ADRs/ADR-030-incorporar-codigo-e-recursos-em-html-unico-com-esbuild.md) e [ADR-036](../../ADRs/ADR-036-registrar-origens-e-distribuir-o-aviso-do-three-junto-ao-pacote.md). Q5 observa requisições e repete build.
P6 Partida e tamanho | Um pacote maior e aquecimento podem ser aceitáveis se preservarem imagem e uso. Não há teto arbitrário de bytes. | [ADR-029](../../ADRs/ADR-029-aguardar-recursos-gerenciados-e-aquecer-poses-antes-de-liberar-a-cena.md) e [ADR-030](../../ADRs/ADR-030-incorporar-codigo-e-recursos-em-html-unico-com-esbuild.md). Q6 separa prontidão, custo do download local e primeira troca.

## Restrições descobertas

A página em branco do ensaio não expôs navigator.gpu. O [plano](../../PLAN.md) associa a adoção de Three sobre WebGL 2 ao contexto offline observado, temporização disponível e malhas agrupadas. A preferência por WebGPU era do pedido. A ausência observada vale para aquela sondagem. Nenhum ensaio pareado permite afirmar superioridade de API.

A [pausa na primeira entrada](../../history/r4/technical-current.md) e a [troca abrupta de reflexo](../../history/r6/technical-current.md) tornaram importantes os estados transitórios. Medir só o quadro estável não os detecta. O pedido posterior de retomar R8 e rever a paisagem aparece no [histórico](../../summary.md#L178-L186). Não se deve confundi-lo com requisito de localização real do apartamento.

A representação ortogonal, os 27 índices, o corte global, a dependência de VideoToolbox nas gravações e a grade de luz são restrições introduzidas pela solução. Uma nova implementação poderia substituí-las preservando a intenção. Já o M3 Pro, a resolução de ensaio, o veto a artifícios que falhem na exploração e as avaliações independentes continuam obrigatórios.

[Resultados por cenário](11-quality-attributes.md) · [Matriz de forças e decisões](evidence/trace.csv) · [Diferenças identificadas](evidence/discrepancies.md)

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](04-solution-strategy.md)
