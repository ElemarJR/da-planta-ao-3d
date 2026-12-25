# Claude Opus 5.6 · Residence, 4 suites

[Todos os experimentos](../README.md) · [Planta](../../planta.png) · [Prompt](../../prompt.md)

**[Entrar no apartamento](https://elemarjr.github.io/da-planta-ao-3d/#claude)** · [Ver a construção](https://elemarjr.github.io/da-planta-ao-3d/?modelo=claude) · [Abrir o código](src/main.js)

[![Sala de estar na versão do Claude](../../assets/images/claude.webp)](https://elemarjr.github.io/da-planta-ao-3d/#claude)

O Claude separou a construção do apartamento em duas etapas. Ferramentas em Python e C++ geram a geometria, os materiais e parte da iluminação. No navegador, o renderizador WebGL 2 combina esses dados com a posição da câmera, o horário e as ações do visitante.

## Como explorar

Na sala, mude a hora do dia e feche as cortinas. Observe como varia a luz sobre o piso. Parte da iluminação indireta foi calculada com as portas abertas, por isso o efeito de fechá-las é aproximado.

| Ação | Controle |
| --- | --- |
| Caminhar e olhar ao redor | `WASD` ou setas e arraste do mouse |
| Alternar caminhada, voo e órbita | `V` |
| Interagir com portas, cortinas ou luzes | Clique ou pressione `F` |
| Iniciar e pausar o passeio | `T` e barra de espaço |
| Comparar com a planta | `C` |

## Onde está cada parte

| Caminho | O que você encontra |
| --- | --- |
| [dist/](dist/) | Aplicação pronta e pacotes de recursos |
| [model/apartment.json](model/apartment.json) e [tools/canonical/](tools/canonical/) | Modelo do apartamento e scripts que verificam o traçado |
| [src/main.js](src/main.js), [renderer.js](src/renderer.js) e [nav.js](src/nav.js) | Inicialização, renderização e navegação |
| [tools/scene/](tools/scene/) e [tools/baker/](tools/baker/) | Geração de móveis, texturas e iluminação indireta |
| [gallery/](gallery/) e [evidence/](evidence/) | Imagens dos cômodos, medições e verificações |

## Executar e recompilar

Para visitar sem internet, mantenha [dist/](dist/) inteira e abra [dist/index.html](dist/index.html) no Chrome com aceleração gráfica. No macOS, [start.command](start.command) também permite servir a demo localmente.

Se você mudou só o JavaScript ou a interface, execute nesta pasta com Node.js e npm. O comando atualiza os arquivos de `dist/` e reutiliza os recursos já gerados.

```sh
npm ci
node tools/build.mjs --code
```

Para gerar a cena completa, siga o [guia técnico original](GUIA-TECNICO.md). Essa etapa também usa Python, C++, Embree e Open Image Denoise. Os arquivos `src/packs.js` e `src/app.js` mantêm o endereço antigo da demo funcionando. A entrada da aplicação é `src/main.js`.

## Documentação e verificações

- [Estrutura do projeto](structure.md) e [relatório do experimento](docs/MISSION_REPORT.md).
- [Fidelidade à planta](docs/FIDELITY_REPORT.md) e [desempenho](docs/PERFORMANCE_REPORT.md).
- [Scripts de verificação](tools/verify/) para testar circulação e interações.
