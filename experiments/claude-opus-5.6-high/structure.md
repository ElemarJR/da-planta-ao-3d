# Estrutura do código

Este documento descreve o pacote entregue em 23/12/2026 (`Residencia_4_suites.zip`). A última seção lista o que a cópia de trabalho tem a mais.

## Propósito

O projeto transforma a imagem de uma planta baixa em um apartamento 3D que se percorre no navegador, sem instalação e sem internet.

O usuário pode:

- caminhar, voar ou ver o apartamento como maquete;
- alternar entre os modos fotorrealista, cinematográfico e maquete arquitetônica;
- abrir portas e cortinas, acender luminárias e mudar a hora do dia;
- assistir a um passeio automático;
- comparar o modelo com a planta original.

A residência tem 4 suítes e cerca de 277 m² internos. A escala foi inferida do piso desenhado na planta, que não tem cotas. As medidas em metros são, portanto, estimadas.

## Ideia central

O trabalho pesado acontece antes. Programas em Python e C++ geram geometria, texturas e luz. O navegador recebe tudo pronto e cuida de desenho, navegação e interação.

```
planta (imagem)
  -> tools/canonical/plan_trace.py      traçado em pixels
  -> tools/canonical/build_model.py     model/apartment.json, em metros
  -> tools/scene/export.py              malhas, colisão, zonas e luminárias
  -> tools/baker/baker.cpp              luz calculada, separada em grupos
  -> tools/baker/pack.py                luz compactada
  -> tools/build.mjs                    dist/, a aplicação pronta
```

As texturas seguem um ramo próprio, `textures.py` e `pack_textures.py`, e entram no `build.mjs`.

O arquivo `model/apartment.json` é a fonte única da arquitetura. Ele guarda 33 ambientes (31 navegáveis), 142 paredes, 29 portas e 21 janelas. Para corrigir uma parede, edite `plan_trace.py` e gere o resto de novo.

## Tecnologias

| Área | Tecnologia | Uso |
|---|---|---|
| Aplicação | JavaScript puro, módulos ES | 13 módulos, sem framework e sem TypeScript |
| Gráficos | WebGL 2 e GLSL | Motor de renderização próprio |
| Interface | HTML, CSS e DOM | Painéis, planta e controles, em português e inglês |
| Geração da cena | Python, NumPy, SciPy, Shapely, mapbox_earcut, OpenCV | Modelo, malhas, móveis e texturas |
| Cálculo de luz | C++17, Embree 4.3, Open Image Denoise 2.3 | Traçado de raios e remoção de ruído |
| Empacotamento | Node.js e esbuild | Gera `dist/` |
| Verificação | Playwright com Chrome, Python e Node.js | Interação, imagens, fidelidade e alcance a pé |

A aplicação não carrega nenhuma biblioteca JavaScript em execução. O único recurso externo distribuído, além da imagem da planta, é a fonte Hanken Grotesk.

## Diretórios

```
.
├── dist/              aplicação pronta (88 MB)
│   └── assets/        geometria, luz, materiais e modelo, em scripts base64
├── src/               código-fonte da aplicação
├── model/             planta original e modelo canônico
├── tools/             programas que geram e verificam o projeto
│   ├── canonical/     da planta ao modelo em metros
│   ├── whitebox/      maquete simples em C++, para conferir a geometria
│   ├── scene/         arquitetura, móveis, materiais, texturas e exportação
│   ├── baker/         cálculo e compactação da luz
│   ├── viewfinder/    busca de posições de câmera
│   ├── verify/        testes, medições, capturas e relatórios
│   └── build.mjs      empacotador
├── docs/              premissas, interiores, ativos e relatórios
├── evidence/          medições, auditorias, testes e imagens de prova
├── gallery/           83 imagens do modo fotorrealista
├── assets_src/        vazio no pacote; recebe as texturas geradas
├── README.md          uso, controles e reconstrução
├── package.json       dependências do Node.js
└── start.command      inicia um servidor local no macOS
```

O diretório `build/` não vem no pacote. Ele é criado na reconstrução e guarda arquivos intermediários, que somam cerca de 2 GB.

### `src/`

| Arquivo | Responsabilidade |
|---|---|
| `main.js` | Entrada. Mantém o estado, o laço de quadros e a qualidade adaptativa |
| `renderer.js` | Passes de desenho, sombras, reflexos e recombinação da luz |
| `shaders.js` | Todo o GLSL |
| `gl.js` | Camada fina sobre o WebGL 2 e funções de matrizes |
| `lighting.js` | Sol, céu, luminárias e cortinas conforme a hora |
| `visibility.js` | Escolhe os ambientes visíveis por portas e janelas |
| `nav.js` | Caminhada com colisão, voo, órbita e comparação com a planta |
| `tour.js` | Passeio automático |
| `plan.js` | Planta interativa e cotas |
| `ui.js`, `i18n.js` | Interface e textos |
| `assets.js` | Carrega os pacotes de dados |
| `bench.js` | Medição de desempenho de 60 segundos por modo |
| `index.html`, `style.css` | Página e aparência |

`main.js` cria as demais partes e passa a si mesmo para várias delas. O estado fica nesse objeto central, acessível no navegador como `window.app`.

### `tools/scene/`

| Arquivo | Responsabilidade |
|---|---|
| `geo.py` | Primitivas de malha |
| `arch.py` | Paredes, pisos e tetos, a partir do modelo canônico |
| `openings.py` | Portas, janelas, cortinas e persianas |
| `props.py`, `interior.py` | Móveis e a composição de cada ambiente |
| `materials.py`, `textures.py`, `pack_textures.py` | Materiais e texturas |
| `export.py` | Junta tudo e grava os arquivos do cálculo de luz e do navegador |

## Por onde começar

| Objetivo | Caminho |
|---|---|
| Usar | Abra `dist/index.html` no Chrome |
| Mudar comportamento ou interface | Edite `src/` e rode `node tools/build.mjs --code` |
| Mudar paredes, portas ou janelas | Edite `tools/canonical/plan_trace.py` e refaça todas as etapas |
| Mudar móveis | Edite `tools/scene/interior.py` ou `props.py`, exporte e recalcule a luz |
| Medir desempenho | Abra a aplicação com `?bench=1` |

Rode `npm install` antes do primeiro `build.mjs`. O recálculo completo da luz leva cerca de uma hora em dois núcleos.

## Pontos de atenção

- **Código denso:** 167 linhas de `src/` passam de 300 caracteres, e não há tipos nem testes unitários.
- **`package.json` incompleto:** `three` está declarado e não é usado. O campo `main` aponta para um arquivo que não existe, e `npm test` só devolve erro. Os testes reais estão em `tools/verify/`.
- **Receita de luz divergente:** o `README.md` e o `tools/README.md` trazem parâmetros diferentes para o `baker`.
- **Limite de 32 zonas:** o valor é fixo em `renderer.js` e já está todo em uso. Um ambiente novo exige mudar o código.
- **Sem histórico:** o pacote não tem repositório Git.

## O que a cópia de trabalho tem a mais

Estes itens vieram depois da entrega, para produzir os vídeos de demonstração:

- `src/rec/` e `tools/build_rec.mjs`: gravador dos filmes, que gera `dist/rec.html` e `dist/rec.js`;
- `route.mjs`, `reel_draft.py` e `reel_ui.py`, em `tools/verify/`;
- ajustes pequenos em cinco módulos de `src/` e na posição da manta do sofá, em `props.py`;
- `summary.md`, com o passo a passo da construção.
