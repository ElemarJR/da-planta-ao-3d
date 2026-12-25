# Verificação da referência da R16 corrigida

Para auditar o [relatório final](../final-mission-report.md), comece pelos primeiros registros de cada avaliador. Esta página consolida o processo e as correções do autor. Os pareceres vinculados são os registros independentes. A independência decorre de quatro contextos de avaliação distintos e da ordem de acesso às provas. Foram avaliações por agentes no mesmo ambiente de trabalho, sem isolamento físico do sistema de arquivos.

## Sequência e evidências

1. A [descoberta independente](reviews/discovery.md) antecedeu a consulta às decisões e à referência. A [descoberta autoral](author-discovery.md) e o [plano](plan.md) preservam a reconciliação. O [parecer de fidelidade](reviews/gate1.md) cobre D01–D24 e registra a inspeção visual individual dos 17 diagramas. O [reteste de fidelidade](reviews/gate1-r2.md) confirma as três correções.
2. A [auditoria de evidências](reviews/gate2.md) contém inspeção inicial, classificação das afirmações, resultados reproduzidos e reavaliação. Confrontou as 50 decisões com a matriz, recalculou intervalos de quadros e repetiu as duas sondas locais. O acordo de estrutura, sequência, dados e implantação está documentado por grupo de vistas.
3. As [âncoras](reviews/anchors.md) e as [20 respostas](reviews/answers.md) precederam o confronto com a implementação. A [correção por pergunta](reviews/gate3.md) mantém as respostas originais, a avaliação dos mecanismos, os três achados comuns à primeira auditoria, a reavaliação e a nota ponderada.
4. As [previsões de manutenção](reviews/impact.md) precederam a [verificação estática](reviews/gate4.md). A [reavaliação de M1](reviews/gate4-r2.md) fecha as lacunas sem reatribuir crédito às previsões. Nenhuma das cinco mudanças foi implementada.

## Registro de correções

Seis ocorrências distintas, todas de gravidade menor. Os três primeiros itens foram observados por dois revisores. Os IDs G3 preservam a correspondência com o terceiro parecer.

ID | Local e problema inicial | Prova e condição de encerramento | Resultado
---|---|---|---
G1-01 / G3-1 | [11 Q1](../11-quality-attributes.md) confundia fila e posições | [Busca original](../../../gate1.cjs#L11-L17) e [recontagem](grid.json). Distinguir a origem duplicada e conferir os destinos | Encerrado. 196.670 entradas, 196.669 posições distintas, mesmos 27 destinos. X13 preserva o conflito histórico
G1-02 / G3-2 | [06 S1](../06-runtime-view.md) invertia a inicialização | [Ordem executável](../../../app.js#L9-L13). Situar init antes da câmera | Encerrado. Inicialização e aquecimento separados
G1-03 / G3-3 | [05](../05-building-blocks.md) e [F04](../diagrams/F04.svg) deixavam ambígua a persistência | [Captura](../../../capture.mjs#L35-L37) e [séries](../../../benchmark.mjs#L90). Mostrar quem recebe e grava | Encerrado. Node grava JSON e JPEG. Figura regenerada e reinspecionada
G2-01 | [06 S5](../06-runtime-view.md) exibia sintaxe literal | Separar o ADR-044 do [ensaio T2](../../../technical-current.md#L16) e conferir o HTML | Encerrado em duas passagens. Primeiro o aninhamento, depois o destino específico. Validador atualizado
G4-01 | [14 M1](../14-evolution-guide.md) omitia pré-condição da mistura | [Gerador](../../../model.py#L77-L83). Explicitar dimensões e transformação | Encerrado. Instrução para normalizar ou projetar nas dimensões da entrada
G4-02 | M1 deixava implícita a migração da sonda | [Teste](../../../ux-slider.js#L2-L9). Localizar índices literais e indicar validação | Encerrado. Zona 26 e doors[1] identificados, com verificação por identidade, tipo e posição

## Limites da verificação

Os [comandos](../tools/README.md) permitem regenerar figuras, matriz, HTML e PDF e verificar destinos, intervalos, IDs e identidade do produto. A inspeção da edição impressa incluiu uma revisão geral das 38 páginas renderizadas e uma amostra independente de cinco páginas. Legibilidade em todo dispositivo ou leitor PDF não foi ensaiada.

A [primeira sonda](probe-default.json) mostrou o efeito de omitir o estado do mobiliário ao consultar a colisão. A [sonda corrigida](probe.json) passa o estado explicitamente. O [registro de divergências](discrepancies.md) explica por que o primeiro resultado foi preservado. A execução local confirma comportamentos delimitados. As séries históricas foram examinadas sem reeditar a produção nem substituir o ensaio na máquina requerida.

As avaliações de compreensão e mudança mantêm os denominadores e os resumos criptográficos dos arquivos iniciais. O grau de confiança de uma motivação gráfica específica continua disponível na [matriz](trace.csv) e na decisão individual. Repeti-lo junto a cada cadeia do capítulo 12 é uma sugestão editorial opcional.
