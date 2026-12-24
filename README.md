# Da planta ao 3D

[Visitar o projeto](https://elemarjr.github.io/da-planta-ao-3d/) · [Ler o prompt original](prompt.md) · [Ver a planta original](planta.png)

![Da planta ao 3D](assets/images/social.jpg)

Três interpretações de uma mesma planta de apartamento. [Assista à história do experimento no YouTube](https://www.youtube.com/watch?v=qjwwlnFqfIU&list=PLUX06415w5mk).

Os três modelos entregaram versões mobiliadas e navegáveis do mesmo apartamento. Em todas elas, você pode caminhar pelos cômodos, observar o apartamento de cima, mudar a hora do dia e fazer um passeio guiado. As imagens na página mostram a vista inicial de cada versão.

[Abrir GPT Astra 6.3](https://elemarjr.github.io/da-planta-ao-3d/#gpt) · [Abrir Claude Opus 5.6](https://elemarjr.github.io/da-planta-ao-3d/#claude) · [Abrir Gemini Neon](https://elemarjr.github.io/da-planta-ao-3d/#gemini)

A reconstrução é experimental. As dimensões são aproximadas.

## Passeios virtuais

Cada passeio tem uma entrada independente. Clique em “Planta original” na introdução para ampliar a imagem original. Os passeios 3D só são carregados ao entrar em cada versão e mantêm seus controles originais, pensados para computador.

## IA na engenharia de software

Quer explorar como aplicar IA no desenvolvimento de software da sua empresa? [Conheça a eximia.co](https://eximia.co/).

## Executar localmente

Na raiz do projeto, execute `python3 -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000/ no Chrome com aceleração gráfica.

O site é estático e dispensa compilação. Os fragmentos `#claude`, `#gpt` e `#gemini` abrem cada versão com a barra de navegação. A troca reinicia a cena.

As versões [GPT](licenses/gpt-THREE-LICENSE.txt) e [Gemini](licenses/gemini-THREE-LICENSE.txt) incluem Three.js. A versão Gemini usa o pacote de distribuição original.

A seção do prompt lê o arquivo [prompt.md](prompt.md) via HTTP. O índice usa os nove títulos principais do texto original.

## Estrutura

- A raiz reúne a página inicial, a planta e o prompt original.
- [assets](assets/) contém os estilos, scripts, imagens e fontes do site.
- [experiments](experiments/) reúne as três versões distribuídas para navegador. Cada pasta contém uma cópia do aplicativo em `src/`, com o arquivo de entrada `index.html`.
- [licenses](licenses/) reúne os avisos das fontes, do Three.js e do [GitHub Corners](https://tholman.com/github-corners/).

## Publicação

O GitHub Pages publica a raiz da branch `main`. O arquivo `.nojekyll` mantém a distribuição estática. A capa do vídeo vem do YouTube. Os arquivos das demos são servidos pelo próprio site.

A identidade visual vem de [elemarjr.com](https://elemarjr.com/). A planta reproduz a imagem de referência incorporada ao aplicativo GPT. Antes de redistribuir o material, verifique as permissões de uso da planta e dos demais recursos.
