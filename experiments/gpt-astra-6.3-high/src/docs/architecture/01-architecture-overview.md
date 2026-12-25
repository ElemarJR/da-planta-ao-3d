# 01 · Uma planta, três leituras, uma aplicação

Para quem precisa decidir se a solução serve para uma demonstração ou para um novo empreendimento.

**Forma 04 permite comparar uma planta fornecida como imagem com um apartamento navegável no navegador.** O visitante pode selecionar um cômodo, alternar entre uma apresentação residencial, uma cinematográfica e uma maquete, caminhar, voar e operar objetos. A interpretação da planta foi feita durante a produção. Abrir outra imagem no navegador não gera outro apartamento.

![Do desenho à visita e à verificação](diagrams/F01.svg)

[F01 · Fonte e interpretação](diagrams/README.md)

## O contrato que mantém as vistas juntas

Um desenho de 736 × 1094 pixels funciona como referência comum. O gerador em Python registra intervalos de parede, aberturas, áreas de referência, núcleos e pilares. Produz um JSON e imagens de comparação. O cliente emprega esses dados tanto para construir volumes quanto para decidir se uma pessoa passa por uma porta. Os três tratamentos alteram a mesma cena. A caminhada e a maquete têm regras de câmera distintas, independentes da escolha visual.

Considere a porta da varanda. A planta define onde o vão começa e termina. O cliente cria uma folha com origem numa extremidade. A animação muda a fração aberta e o teste de passagem usa esse valor. Na [sondagem da R16](evidence/probe.json), com a porta a 50%, um lado bloqueou e o outro ficou livre. Trocar o estilo preservou a câmera e a abertura nos três casos. Esse pequeno ensaio liga [representação](07-data-and-domain-model.md), [colaboração](06-runtime-view.md) e [teste](11-quality-attributes.md). É também um exemplo de por que uma bela fotografia não demonstra navegabilidade.

## Onde se faz o trabalho

A produção prepara dados, materiais e código. O empacotador reúne tudo em um HTML com cerca de 19,8 MB. No computador do visitante, o JavaScript constrói as malhas, calcula uma aproximação da entrada de luz, carrega imagens incorporadas e desenha vistas de aquecimento. Depois, a cada quadro, processa movimento ou passeio, anima, atualiza o painel e desenha profundidade e cor. Há reflexos adicionais conforme a vista. O visitante paga parte do custo de produção na partida. Não precisa de um servidor para abrir o resultado.

A automação usa o próprio HTML. Pode controlar a câmera em tempos conhecidos ou exercer comandos reais. Essas abordagens respondem a perguntas diferentes. Na primeira R16, a busca de caminhos ainda funcionava quando uma falha de shader já impedia ver o apartamento. [O registro inicial](../../gate1-initial/architecture.md) explica por que a confirmação visual do artefato publicado é indispensável.

## Adequação

A [avaliação geométrica](../../architecture-current.md) confirmou 27 destinos e seis interiores de box no nível de detalhe do desenho. A imagem não tem cotas legíveis. A referência de 45 pixels por metro é estimada. O JSON não contém todos os detalhes verticais e o cliente inclui posições fixas de móveis e iluminação. A [estratégia](04-solution-strategy.md) privilegia uma demonstração específica, com custo de adaptação alto para uma segunda planta.

A [operação desktop](../../ux-current.md) foi aprovada no ambiente ensaiado. A [qualidade visual](../../visual-current.md) ficou abaixo de 9 nos três estilos. O [ensaio de desempenho](../../technical-current.md) atingiu os limites numéricos no M3 Max, com aceitação pendente no M3 Pro. Portanto, há um produto demonstrável e uma missão original ainda incompleta. O principal cuidado ao evoluí-lo é preservar a correspondência espacial sem confundir coerência interna com exatidão física.

Decisões centrais • [ADR-001](evidence/decisions.md#adr-001), [ADR-004](evidence/decisions.md#adr-004), [ADR-006](evidence/decisions.md#adr-006), [ADR-020](evidence/decisions.md#adr-020), [ADR-023](evidence/decisions.md#adr-023), [ADR-030](evidence/decisions.md#adr-030) e [ADR-034](evidence/decisions.md#adr-034).

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](02-system-context.md)
