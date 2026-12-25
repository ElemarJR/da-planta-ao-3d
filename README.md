# Da planta ao 3D

[Visitar o projeto](https://elemarjr.github.io/da-planta-ao-3d/) · [Ler o prompt original](prompt.md) · [Ver a planta original](planta.png)

![Da planta ao 3D](assets/images/social.jpg)

Três interpretações de uma mesma planta de apartamento. [Assista à história do experimento no YouTube](https://www.youtube.com/watch?v=qjwwlnFqfIU&list=PLUX06415w5mk).

Os três modelos entregaram versões mobiliadas e navegáveis do mesmo apartamento. Em todas elas, você pode caminhar pelos cômodos, observar o apartamento de cima, mudar a hora do dia e fazer um passeio guiado. As imagens na página mostram a vista inicial de cada versão.

[Abrir GPT Astra 6.3](https://elemarjr.github.io/da-planta-ao-3d/#gpt) · [Abrir Claude Opus 5.6](https://elemarjr.github.io/da-planta-ao-3d/#claude) · [Abrir Gemini Neon](https://elemarjr.github.io/da-planta-ao-3d/#gemini)

A reconstrução é experimental. As dimensões são aproximadas.

## Abertura interativa

Selecione GPT Astra 6.3, Claude Opus 5.6 ou Gemini Neon na base da tela. Cada escolha carrega o modelo correspondente e inicia a animação. A versão inicial é a do Claude, com a opção de entrar por `?modelo=gpt` ou `?modelo=gemini`. O marcador indica a posição da câmera na planta.

Use a roda do mouse ou deslize a tela para avançar e voltar. O botão **Iniciar percurso** reproduz a entrada em 11,5 segundos. A linha de progresso no rodapé aceita arraste. O botão à direita pausa e retoma a reprodução. **Passeios** pula a abertura. Se o navegador não tiver WebGL 2 ou a preferência de movimento reduzido estiver ativa, os nomes abrem os aplicativos diretamente.

Os três aplicativos em `experiments/` permanecem inalterados. A abertura usa Three.js com [licença MIT](licenses/gemini-THREE-LICENSE.txt). Os arquivos em `assets/scene/` contêm versões simplificadas da geometria de cada demo. As posições foram normalizadas para o mesmo espaço de referência da planta de 736 × 1094 pixels. Cada conjunto tem uma malha para arquitetura, outra para mobiliário e outra para o teto, com posições quantizadas em milímetros, índices e segmentos das arestas. Os arquivos .pack usam diferenças entre valores consecutivos, inteiros de tamanho variável e gzip. O navegador descompacta somente a versão selecionada.

As posições da câmera na imagem original são (387, 934) para GPT, (455, 925) para Claude e (272, 920) para Gemini. O acabamento usa uma captura real de cada sala alinhada à perspectiva final. O botão de entrada abre o respectivo aplicativo. Para GPT e Gemini a página solicita a posição da sala pelas APIs das próprias demos. A entrada pela vitrine preserva a inicialização padrão.

## Passeios virtuais

Cada passeio tem uma entrada independente. Clique em “Planta original” na introdução para ampliar a imagem original. Os passeios mantêm seus controles originais, pensados para computador.

## IA na engenharia de software

Quer explorar como aplicar IA no desenvolvimento de software da sua empresa? [Conheça a eximia.co](https://eximia.co/).

## Executar localmente

Na raiz do projeto, execute `python3 -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000/ no Chrome com aceleração gráfica.

O site é estático e dispensa compilação. Os fragmentos `#claude`, `#gpt` e `#gemini` abrem cada versão com a barra de navegação. A troca reinicia a cena.

As versões [GPT](licenses/gpt-THREE-LICENSE.txt) e [Gemini](licenses/gemini-THREE-LICENSE.txt) incluem Three.js. A versão Gemini usa o pacote de distribuição original.

A seção do prompt lê o arquivo [prompt.md](prompt.md) via HTTP. O índice usa os nove títulos principais do texto original.

## Carregamento das demos

Ao iniciar a animação, a página antecipa o download apenas da versão escolhida. Essa antecipação é desativada se o navegador sinalizar economia de dados ou uma conexão 2G ou 3G. A rolagem manual por si só não baixa os apartamentos. A entrada direta no Claude antecipa o último arquivo de iluminação enquanto o restante do aplicativo carrega.

O [service worker](demo-worker.js) atende apenas a pasta `experiments/` e guarda cópias dos arquivos originais no navegador. Enquanto houver espaço e o navegador conservar os dados, é possível voltar a uma demo sem repetir os downloads. A página inicial ainda precisa de conexão. Sem suporte a service workers, o navegador acessa os arquivos normalmente.

Ao atualizar os arquivos de uma demo, execute `node tools/demo-manifest.mjs` na raiz com Node.js 22 ou superior e publique também o [manifesto](demo-manifest.js) atualizado. Ele identifica a versão do cache e contém os hashes SHA-256 usados para verificar os arquivos baixados antecipadamente.

## Estrutura

- A raiz reúne a página inicial, a planta e o prompt original.
- [assets](assets/) contém os estilos, scripts, imagens e fontes do site.
- [Claude Opus 5.6](experiments/claude-opus-5.6-high/) inclui o [código-fonte](experiments/claude-opus-5.6-high/src/), o modelo, as ferramentas de geração, a galeria e a documentação original. O site abre [dist/index.html](experiments/claude-opus-5.6-high/dist/index.html). Consulte o [README do Claude](experiments/claude-opus-5.6-high/README.md) para recompilar o projeto.
- Os arquivos `src/packs.js` e `src/app.js` do Claude são adaptações do site para encaminhar o endereço antigo a `dist/`. O processo de compilação gera os arquivos de distribuição a partir de `src/main.js` e dos recursos do projeto.
- [GPT Astra 6.3](experiments/gpt-astra-6.3-high/) inclui os [fontes](experiments/gpt-astra-6.3-high/src/) e a [arquitetura](experiments/gpt-astra-6.3-high/src/docs/architecture/README.md). O site abre `dist/index.html`.
- [Gemini Neon](experiments/gemini-neon-high/) inclui o [código TypeScript](experiments/gemini-neon-high/src/), o [modelo canônico](experiments/gemini-neon-high/canonical/), [documentação](experiments/gemini-neon-high/docs/), [galeria](experiments/gemini-neon-high/gallery/) e [vídeos](experiments/gemini-neon-high/videos/). O site abre `dist/index.html`.
- [licenses](licenses/) reúne os avisos das fontes, do Three.js e do [GitHub Corners](https://tholman.com/github-corners/).

## Publicação

O GitHub Pages publica a raiz da branch `main`. O arquivo `.nojekyll` mantém a distribuição estática. A capa do vídeo vem do YouTube. Os arquivos das demos são servidos pelo próprio site.

A identidade visual vem de [elemarjr.com](https://elemarjr.com/). A planta reproduz a imagem de referência incorporada ao aplicativo GPT. Antes de redistribuir o material, verifique as permissões de uso da planta e dos demais recursos.
