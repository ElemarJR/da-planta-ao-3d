# Da planta ao 3D

Entreguei a mesma [planta baixa](planta.png) e o mesmo [prompt](prompt.md) ao GPT, ao Claude e ao Gemini. Queria abrir o navegador, entrar no apartamento e caminhar pelos cômodos. Os três entregaram uma versão mobiliada e navegável.

**[Explorar o apartamento](https://elemarjr.github.io/da-planta-ao-3d/)** · [Assistir à história no YouTube](https://www.youtube.com/watch?v=qjwwlnFqfIU&list=PLUX06415w5mk) · [Explorar o código](experiments/)

[![Página inicial de Da planta ao 3D com a planta original, a sala marcada e o seletor de GPT, Claude e Gemini](docs/home.jpg)](https://elemarjr.github.io/da-planta-ao-3d/)

Escolha um modelo na base da tela para acompanhar a construção da sala. No fim do percurso, clique em **Entrar no apartamento**. Nas três versões, você pode caminhar, observar a planta de cima, mudar a hora do dia e fazer um passeio guiado. As medidas são aproximadas.

## Dentro de `experiments/`

Cada pasta reúne a aplicação pronta em `dist/`, o código em `src/` e os materiais que ajudam a entender como o modelo interpretou a planta. O [guia dos experimentos](experiments/README.md) mostra por onde começar em cada projeto.

| Projeto | Materiais para explorar | Passeio direto |
| --- | --- | --- |
| [GPT Astra 6.3](experiments/gpt-astra-6.3-high/) | [Modelo em JSON](experiments/gpt-astra-6.3-high/src/model.json), [arquitetura](experiments/gpt-astra-6.3-high/src/docs/architecture/) e [testes de regressão](experiments/gpt-astra-6.3-high/src/regression/) | [Entrar no GPT](https://elemarjr.github.io/da-planta-ao-3d/#gpt) |
| [Claude Opus 5.6](experiments/claude-opus-5.6-high/) | [Modelo do apartamento](experiments/claude-opus-5.6-high/model/), [cálculo da iluminação](experiments/claude-opus-5.6-high/tools/baker/) e [galeria](experiments/claude-opus-5.6-high/gallery/) | [Entrar no Claude](https://elemarjr.github.io/da-planta-ao-3d/#claude) |
| [Gemini Neon](experiments/gemini-neon-high/) | [Modelo canônico](experiments/gemini-neon-high/canonical/), [verificações](experiments/gemini-neon-high/verification/) e [vídeos](experiments/gemini-neon-high/videos/) | [Entrar no Gemini](https://elemarjr.github.io/da-planta-ao-3d/#gemini) |

## Executar o site no seu computador

Na raiz do repositório, execute

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abra [localhost na porta 8000](http://127.0.0.1:8000/) no Chrome com aceleração gráfica. O site já vem pronto. Para abrir um apartamento sem servidor, entre na pasta do modelo e abra `dist/index.html` com os demais arquivos da distribuição ao lado.

[Como funciona a animação, o cache e a publicação](docs/site.md) · [Licenças e atribuições](licenses/)

A planta foi fornecida para o experimento. Confira as permissões de uso dos materiais antes de redistribuí-los.

## Sobre o projeto

Um experimento de [Elemar Jr](https://elemarjr.com/). Para levar IA à engenharia de software da sua empresa, [conheça a eximia.co](https://eximia.co/).
