# Forma · Residence 04

[Abrir o apartamento](https://elemarjr.github.io/da-planta-ao-3d/#gpt) · [Fontes](src/) · [Arquitetura](src/docs/architecture/README.md) · [50 decisões](src/ADRs/) · [Relatório](src/REPORT.md)

A pasta `dist/` contém a versão offline original, as instruções e a licença do Three.js. A página pública usa apenas `dist/index.html`. A pasta `work/` reúne dois scripts auxiliares citados na documentação.

Em `src/`, o arquivo de entrada do programa é [app.js](src/app.js). O empacotador original [build.mjs](src/build.mjs) grava o resultado em `index.html`. No repositório, esse endereço contém um redirecionamento para preservar o link antigo. Para testar a compilação sem substituir o redirecionamento, execute nesta pasta com Node.js e npm em um terminal Unix.

```sh
tmp=$(mktemp -d)
cp -R src "$tmp/src"
(cd "$tmp/src" && npm ci && node build.mjs) && cmp "$tmp/src/index.html" dist/index.html
```

Consulte as [instruções originais](src/README.md) para regenerar o modelo e executar os testes. Um caminho pessoal no registro de erro de uma versão anterior foi substituído por `/project`.
