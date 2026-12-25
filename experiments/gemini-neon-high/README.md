# Gemini Neon · Vera Mendes Residence

[Todos os experimentos](../README.md) · [Planta](../../planta.png) · [Prompt](../../prompt.md)

**[Entrar no apartamento](https://elemarjr.github.io/da-planta-ao-3d/#gemini)** · [Ver a construção](https://elemarjr.github.io/da-planta-ao-3d/?modelo=gemini) · [Abrir o código](src/main.ts)

[![Sala de estar na versão do Gemini](../../assets/images/sala-gemini.webp)](https://elemarjr.github.io/da-planta-ao-3d/#gemini)

O Gemini usou um modelo JSON como referência para os 24 ambientes. O código em TypeScript constrói paredes, aberturas e móveis em Three.js. A distribuição para navegador incorpora as texturas e a planta para que o apartamento funcione também sem internet.

## Como explorar

Ative a vista de cima e use a sobreposição da planta para localizar a sala. Depois, entre no ambiente e altere o horário no painel de controles para observar a iluminação e a vista das janelas.

| Ação | Controle |
| --- | --- |
| Alternar caminhada, voo e órbita | `F1`, `F2` e `F3` |
| Caminhar e olhar ao redor | `WASD` ou setas e arraste do mouse |
| Sobrepor a planta | `C` |
| Abrir os controles do ambiente | `M` |
| Iniciar o passeio guiado | `T` |

## Onde está cada parte

| Caminho | O que você encontra |
| --- | --- |
| [dist/](dist/) | Aplicação pronta com os recursos incorporados |
| [canonical/apartment.canonical.json](canonical/apartment.canonical.json) | Modelo que descreve os ambientes e a geometria |
| [src/main.ts](src/main.ts), [architecture/](src/architecture/) e [furniture/](src/furniture/) | Inicialização, construção do apartamento e mobiliário |
| [public/](public/) e [tools/](tools/) | Texturas, dados, empacotamento e scripts de verificação |
| [gallery/](gallery/) e [videos/](videos/) | Imagens dos cômodos e gravações dos passeios |

## Executar e recompilar

Para visitar sem internet, mantenha [dist/](dist/) inteira e abra [dist/index.html](dist/index.html) no Chrome com aceleração gráfica. Para desenvolver, execute nesta pasta com Node.js e npm.

```sh
npm ci
npm run dev
```

A entrada de desenvolvimento é [template.html](template.html). Para verificar os tipos e gerar uma nova distribuição, execute `npm run build`. O comando grava em `dist/` e atualiza o `index.html` desta pasta. O arquivo `src/index.html` preserva o link antigo da demo.

Para reproduzir a compactação WebP, use Python com Pillow e suporte a WebP. A variável `PYTHON` seleciona o executável. Só é preciso definir `GEMINI_ASSET_DIR` para reprocessar imagens externas. As texturas prontas estão em `public/`.

## Documentação e verificações

- [Guia técnico original](GUIA-TECNICO.md) e [relatório do experimento](docs/final-mission-report.md).
- [Premissas de escala](docs/architectural-assumptions.md) e [fidelidade à planta](docs/architectural-fidelity-report.md).
- [Verificações](verification/) e [medições de desempenho](benchmarks/).
