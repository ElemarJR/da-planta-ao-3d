# GPT Astra 6.3 · Forma, Residence 04

[Todos os experimentos](../README.md) · [Planta](../../planta.png) · [Prompt](../../prompt.md)

**[Entrar no apartamento](https://elemarjr.github.io/da-planta-ao-3d/#gpt)** · [Ver a construção](https://elemarjr.github.io/da-planta-ao-3d/?modelo=gpt) · [Abrir o código](src/app.js)

[![Sala de estar na versão do GPT](../../assets/images/sala-gpt.webp)](https://elemarjr.github.io/da-planta-ao-3d/#gpt)

O GPT transformou o traçado da planta em um modelo JSON. A aplicação usa esse modelo para montar a cena em Three.js e determinar por onde o visitante pode caminhar. O empacotador reúne a cena, a planta e os materiais em um único HTML.

## Como explorar

Comece pela vista de cima. Selecione um cômodo para entrar e depois use **Compare** para sobrepor a planta ao modelo.

| Ação | Controle |
| --- | --- |
| Girar a vista e aproximar | Arraste e use a roda do mouse |
| Caminhar e olhar ao redor | `WASD` ou setas e arraste do mouse |
| Interagir com o objeto indicado | `F` |
| Iniciar o passeio guiado | **Tour** |

## Onde está cada parte

| Caminho | O que você encontra |
| --- | --- |
| [dist/](dist/) | HTML pronto, instruções e licença do Three.js |
| [src/model.py](src/model.py) e [src/model.json](src/model.json) | Traçado em Python e dados usados pela aplicação |
| [src/app.js](src/app.js), [scene.js](src/scene.js) e [geometry.js](src/geometry.js) | Inicialização, montagem do apartamento e colisões |
| [src/materials/](src/materials/) e [src/gallery/](src/gallery/) | Texturas e imagens da cena |
| [src/regression/](src/regression/) e [work/](work/) | Evidências das revisões e scripts auxiliares |

## Executar e recompilar

Para visitar sem internet, abra [dist/index.html](dist/index.html) no Chrome com aceleração gráfica. Ao distribuir a aplicação, mantenha a [licença](dist/THREE-LICENSE).

O [empacotador](src/build.mjs) grava `index.html` no diretório de trabalho. No repositório, `src/index.html` redireciona visitantes do endereço antigo. Para preservar esse arquivo e comparar o resultado com a distribuição publicada, execute nesta pasta com Node.js, npm e um terminal Unix.

```sh
tmp=$(mktemp -d)
cp -R src "$tmp/src"
(cd "$tmp/src" && npm ci && node build.mjs) && cmp "$tmp/src/index.html" dist/index.html
```

Se os arquivos forem idênticos, `cmp` termina sem imprimir diferenças.

## Documentação e verificações

- [Guia técnico original](src/README.md) para regenerar o modelo e executar os testes.
- [Arquitetura](src/docs/architecture/README.md) para seguir os dados da planta até a renderização.
- [Relatório do experimento](src/REPORT.md) e [auditoria técnica](src/technical.md) para consultar resultados e limitações.

Um caminho pessoal em um registro de erro anterior foi substituído por `/project`.
