# 09 · Construir, entregar e abrir

Para operação e engenharia de release. A unidade de distribuição executável é [index.html](../../index.html). O [ZIP portátil](../../Forma-offline.zip) contém também START.txt e THREE-LICENSE. Extraia o ZIP e abra o HTML no Chrome com WebGL 2. Para redistribuição preserve o aviso de licença e confira os direitos da planta.

![Fronteira física entre estação de produção e computador do visitante](diagrams/F09.svg)

[F09 · Fonte e interpretação](diagrams/README.md)

## Dependências na prática

[package.json](../../package.json) lista Three, esbuild e Playwright juntos. Seus papéis são distintos. Three 0.188.0 e auxiliares importados entram no código compilado. esbuild transforma os módulos. Playwright conduz o navegador de teste. As versões resolvidas estão no [lock](../../package-lock.json). Python e Pillow preparam a base. npm pode exigir rede no ambiente de produção. Os mapas prontos vêm da pasta local.

No cliente, o navegador interpreta o HTML, o CSS e o script incorporado. O código obtém imagens por dados embutidos e usa WebGL 2. O contexto gráfico envia trabalho ao driver e à GPU. Não é preciso instalar Node, executar Python, buscar CDN ou iniciar um servidor. A interface configura hora, estilo e multiplicador do buffer. Os padrões de início ficam no [cliente](../../app.js#L9-L26). Não se identificou um arquivo de configuração externo da visita.

## Reproduzir sem apagar a evidência

Use uma cópia descartável de outputs e execute nela, com uma pasta irmã work gravável. A [receita original](../../README.md) registra macOS, Node 25.2.1, Chrome, Python 3 e Pillow 13.0. FFmpeg com VideoToolbox é necessário para os caminhos de vídeo citados. Para reproduzir somente o build com o modelo entregue, use npm ci e node build.mjs, sem rodar o gerador.

~~~sh
npm ci
python3 model.py
python3 verify.py
node route.mjs
node build.mjs
shasum -a 256 index.html
node gate1.cjs
node ux.cjs local
node technical-check.mjs
node benchmark.mjs benchmark-local.json
node report-performance.mjs benchmark-local.json > performance-local.md
zip -X Forma-local.zip index.html START.txt THREE-LICENSE
~~~

Para a última linha, use nome de arquivo novo. Compare os testes com [os critérios](11-quality-attributes.md), não apenas com o código de saída. Para mera inspeção offline, use [a sondagem da documentação](tools/README.md). Ela não recompila o produto. Os artefatos de imagem da aplicação não precisam ser enviados ao visitante em separado.

## Identidade e limites

O [relatório técnico](../../technical-current.md) identifica o HTML por SHA-256 `5a7dc309f5248e3a55e628f99d50057a76cd1fccf31d8b85e1888c637ef3df41`. São 19.782.278 bytes e 14.533.649 no ZIP segundo [REPORT.md](../../REPORT.md). A verificação de incorporação viu 13 JPEGs, dois PNGs de torres e a planta. Abrir a página em outro hardware pode mudar compilação, memória gráfica, gestos e desempenho.

O ambiente de aceitação exige MacBook Pro M3 Pro. Os resultados aqui são de Chrome 159.0.8154.113 em macOS 14.4.1, M3 Max com 128 GiB, ANGLE Metal. O script de benchmark chama sw_vers e sysctl de macOS. Outros sistemas podem abrir o produto sem conseguir rodar o mesmo instrumento. Os scripts de publicação também pressupõem utilitários e caminhos locais. Não há comprovação equivalente em outro navegador.

Ver [ADR-006](../../ADRs/ADR-006-usar-three-js-sobre-webgl-2-no-chrome.md), [ADR-028](../../ADRs/ADR-028-oferecer-resolucao-manual-1x-ou-2x-por-eixo.md), [ADR-030](../../ADRs/ADR-030-incorporar-codigo-e-recursos-em-html-unico-com-esbuild.md), [ADR-032](../../ADRs/ADR-032-medir-percursos-de-60-s-por-estilo-com-relogios-separados.md) e [ADR-036](../../ADRs/ADR-036-registrar-origens-e-distribuir-o-aviso-do-three-junto-ao-pacote.md).

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](10-crosscutting-concepts.md)
