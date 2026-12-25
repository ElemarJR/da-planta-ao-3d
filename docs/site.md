# Como funciona o site

[Voltar ao projeto](../README.md) · [Explorar os experimentos](../experiments/)

## Da planta à sala

[![A sala do Claude durante a passagem do desenho técnico para o ambiente mobiliado](construcao.jpg)](https://elemarjr.github.io/da-planta-ao-3d/?modelo=claude)

A abertura começa com o Claude. Para escolher outra versão, use o seletor na base da tela ou abra a página com `?modelo=gpt` ou `?modelo=gemini`. O marcador na planta indica onde a câmera vai chegar.

O botão **Iniciar percurso** reproduz a animação em 11,5 segundos. Também é possível rolar a página ou arrastar a linha de progresso. Com movimento reduzido ou sem WebGL 2, os nomes levam diretamente aos passeios. As demos têm requisitos gráficos próprios.

A abertura usa Three.js com [licença MIT](../licenses/gemini-THREE-LICENSE.txt). Os arquivos em `assets/scene/` contêm versões simplificadas da geometria de cada demo. As posições foram normalizadas para o mesmo espaço de referência da planta de 736 × 1094 pixels. Cada conjunto tem uma malha para arquitetura, outra para mobiliário e outra para o teto, com posições quantizadas em milímetros, índices e segmentos das arestas. Os arquivos .pack usam diferenças entre valores consecutivos, inteiros de tamanho variável e gzip. O navegador descompacta somente a versão selecionada.

As posições da câmera na imagem original são (387, 934) para GPT, (455, 925) para Claude e (272, 920) para Gemini. O acabamento usa uma captura real de cada sala alinhada à perspectiva final. O botão de entrada abre o respectivo aplicativo. Para GPT e Gemini a página solicita a posição da sala pelas APIs das próprias demos. A entrada pela vitrine preserva a inicialização padrão.

## Carregamento das demos

Ao iniciar a animação, a página antecipa o download apenas da versão escolhida. Essa antecipação é desativada se o navegador sinalizar economia de dados ou uma conexão 2G ou 3G. A rolagem manual por si só não baixa os apartamentos. A entrada direta no Claude antecipa o último arquivo de iluminação enquanto o restante do aplicativo carrega.

O [service worker](../demo-worker.js) atende apenas a pasta `experiments/` e guarda cópias dos arquivos originais no navegador. Enquanto houver espaço e o navegador conservar os dados, é possível voltar a uma demo sem repetir os downloads. A página inicial ainda precisa de conexão. Sem suporte a service workers, o navegador acessa os arquivos normalmente.

Ao atualizar uma distribuição, execute `node tools/demo-manifest.mjs` na raiz com Node.js 22 ou superior e publique também o [manifesto](../demo-manifest.js) atualizado. Ele identifica a versão do cache e contém os hashes SHA-256 usados para verificar os arquivos baixados antecipadamente.

## Publicação

O GitHub Pages serve a raiz da branch `main` com `.nojekyll`. A [página inicial](../index.html) usa os [estilos](../assets/css/), [scripts](../assets/js/) e [geometrias](../assets/scene/) do repositório. A seção do prompt lê o [Markdown original](../prompt.md) por HTTP. A capa do vídeo vem do YouTube.

Os links `#gpt`, `#claude` e `#gemini` abrem a distribuição de cada projeto com a barra de navegação. Os endereços antigos em `src/index.html` continuam funcionando por redirecionamento. No Claude, dois pequenos arquivos de compatibilidade em `src/` fazem esse encaminhamento.
