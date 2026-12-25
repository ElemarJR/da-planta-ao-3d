# Um apartamento, três projetos

[Voltar ao projeto](../README.md) · [Ver a planta](../planta.png) · [Ler o prompt](../prompt.md) · [Assistir à história](https://www.youtube.com/watch?v=qjwwlnFqfIU)

Escolha uma sala para entrar no apartamento ou siga o link do projeto para explorar os arquivos. As imagens mostram a sala de estar de cada versão ao final da animação do site.

| GPT Astra 6.3 | Claude Opus 5.6 | Gemini Neon |
| :---: | :---: | :---: |
| [![Sala do GPT](../assets/images/sala-gpt.webp)](https://elemarjr.github.io/da-planta-ao-3d/#gpt) | [![Sala do Claude](../assets/images/claude.webp)](https://elemarjr.github.io/da-planta-ao-3d/#claude) | [![Sala do Gemini](../assets/images/sala-gemini.webp)](https://elemarjr.github.io/da-planta-ao-3d/#gemini) |
| [Projeto do GPT](gpt-astra-6.3-high/) | [Projeto do Claude](claude-opus-5.6-high/) | [Projeto do Gemini](gemini-neon-high/) |

## Como explorar os arquivos

- **Para visitar**, abra `dist/index.html` dentro da pasta escolhida. Mantenha a pasta inteira ao copiar a demo.
- **Para estudar**, comece em `src/`. O GPT e o Claude usam JavaScript. O Gemini usa TypeScript. Os três guias indicam a entrada do código e como recompilar.
- **Para investigar a reconstrução**, siga uma medida da planta até a cena. No GPT, comece pelo [traçado em Python](gpt-astra-6.3-high/src/model.py). No Claude, veja a [geração e validação do modelo](claude-opus-5.6-high/tools/canonical/). No Gemini, acompanhe o [construtor da arquitetura](gemini-neon-high/src/architecture/ArchitectureBuilder.ts).

A abertura que transforma a planta em uma sala é parte do [site](../docs/site.md). Os controles dentro de cada apartamento pertencem à aplicação que o modelo entregou.
