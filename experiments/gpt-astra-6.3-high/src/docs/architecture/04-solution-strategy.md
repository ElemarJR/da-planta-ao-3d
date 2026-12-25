# 04 · Estratégia de solução

Para arquitetos que precisam distinguir um princípio reutilizável de uma convenção desta planta. A síntese é retrospectiva. O [plano inicial](../../PLAN.md) explicita motor, verificação e empacotamento. As demais relações de intenção abaixo são leitura técnica, salvo indicação.

![Por que as prioridades convergem em contratos compartilhados](diagrams/F03.svg)

[F03 · Fonte e interpretação](diagrams/README.md)

## Fixar o registro antes de investir no acabamento

O produtor escreve o traçado no espaço da imagem. O perímetro e os mesmos intervalos alimentam o desenho, a colisão e a casca. Assim, uma mudança em uma parede pode ser inspecionada primeiro em projeção, sem esperar por móveis ou luz. A [primeira revisão](../../architecture1.md) encontrou vãos ausentes mesmo com as contas dos retângulos corretas. A [revisão seguinte](../../architecture2.md) aceitou a base corrigida. O custo dessa simplicidade aparece nas exceções geométricas de [scene.js](../../scene.js#L162-L209). Um guarda identificado pela coordenada perde significado se o edifício mudar de lugar. [ADR-004](../../ADRs/ADR-004-gerar-um-contrato-json-ortogonal-em-python.md) e [ADR-039](../../ADRs/ADR-039-extrudar-a-casca-no-cliente-com-convencoes-verticais.md) precisam ser lidas juntas.

## Compor uma vez e variar durante a sessão

O produto combina uma transformação de arquivos na produção com um cliente orientado a eventos e a quadros. Essa descrição vem do encadeamento de [build.mjs](../../build.mjs) e [app.js](../../app.js#L211-L227). Os módulos não são serviços. A importação de scene já registra obstáculos e prepara geometria. Grupos por material recebem primitivas transformadas e fundidas. Uma porta mantém seu próprio grupo porque seu pivô precisa sobreviver à fusão. Editar uma cadeira depois da fusão seria mais difícil. Não há medição que isole a economia desta escolha, [ADR-007](../../ADRs/ADR-007-fundir-malhas-estaticas-por-grupo-e-material.md).

A câmera e o estado dos objetos sobrevivem à troca de estilo porque a rotina de tratamento percorre materiais e chama a iluminação sem trocar o controlador de navegação. Uma troca de navegação, ao contrário, pode reposicionar a pessoa. Essa assimetria separa a comparação artística do acesso físico. A contrapartida de [ADR-020](../../ADRs/ADR-020-aplicar-residence-film-e-study-a-mesma-cena.md) é que um defeito de shader comum pode aparecer em várias apresentações.

## Distribuir custo no tempo

O [campo de luz](../../daylight.js) troca cálculo durante movimento por trabalho no início da sessão. O mapa de sombras espera invalidação. A oclusão em tela precisa acompanhar cada vista. Reflexos só aparecem em condições específicas. Nenhuma dessas estratégias resolve todos os tipos de luz. Fechar uma cortina movimenta a malha e pode invalidar sombras, mas não reconstrói o campo bidimensional. A [vista dinâmica](06-runtime-view.md) distingue esses efeitos. O carregamento antecipado de [ADR-029](../../ADRs/ADR-029-aguardar-recursos-gerenciados-e-aquecer-poses-antes-de-liberar-a-cena.md) responde à pausa observada na R4, ao custo de uma espera inicial.

## Verificar pelo lado do consumidor

Acoplar a automação ao cliente publicado evita manter um renderizador separado para imagens. Entretanto, a busca usa o mesmo predicado de colisão e a API pode conduzir cenas sem passar pelos eventos humanos. Por isso as evidências mais informativas cruzam duas observações independentes na prática, como uma captura e uma tentativa de passagem. Ver [produção](08-production-pipeline.md) e [qualidades](11-quality-attributes.md). A prova de que a página funciona em disco é mais forte que a simples ausência de URLs no código. A prova de prazo no hardware alvo continua faltando.

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](05-building-blocks.md)
