# Reprodução e checagem

Para quem mantém a referência. Trabalhe a partir de outputs/docs/architecture, na árvore completa do projeto. Use Python 3.11 ou posterior, Pandoc 3.8.3, PyMuPDF para ajustar os endereços do PDF, Node com Playwright resolvível pelos diretórios ancestrais e Chrome instalado. Os diagramas e as verificações textuais usam somente a biblioteca padrão Python. Chrome roda offline. O ensaio do produto exige WebGL 2.

~~~sh
python3 tools/links.py
python3 tools/render.py
node tools/inspect.mjs
python3 tools/book.py
node tools/print.mjs
python3 tools/pdf_links.py
python3 tools/check.py
~~~

links.py transforma as associações por número de decisão no índice e no CSV. A edição da tabela-fonte deve acompanhar mudanças de ADR. render.py lê os JSON F01–F17, gera SVG e o guia. inspect.mjs abre cada SVG, verifica texto fora da largura, colisão entre textos e largura de caixa. Aceita como argumento uma pasta para salvar PNGs de revisão visual. A inspeção humana ou independente continua necessária. book.py usa Pandoc e o CSS para consolidar os capítulos e incorporar as figuras. print.mjs verifica imagens, navegação interna e largura desktop, depois imprime com sumário de marcadores. pdf_links.py converte as referências locais da edição PDF em caminhos relativos. Alguns leitores bloqueiam abertura de arquivos externos. Use a edição HTML nesses casos. check.py compara fontes e saídas, destinos locais, intervalos de linha, numeração, vínculos de decisão, matriz e hash do HTML.

Para refazer apenas a sondagem de comportamento, rode `node tools/probe.mjs` e compare a saída com [a medição conservada](../evidence/probe.json). Não sobrescreva a referência. O [teste inicial](../evidence/probe-default.json) pode ser reproduzido numa cópia do script omitindo o terceiro argumento de blocked(338,1032,...). Espera-se falha da asserção de alternância nesse caso. O ensaio não substitui o benchmark ou o controle por teclado.

Para recontar a grade, execute `node tools/grid.mjs`. O [resultado](../evidence/grid.json) inclui a fila histórica e uma segunda busca de diagnóstico com origem marcada e guarda de linha.

As verificações documentais não executam scripts históricos nem alteram a aplicação. Não execute Python com -O, que desabilita asserções. A comparação de hash acusa mudança do produto, não autentica sua procedência. Os links externos ao guia dependem da árvore original. Não se certifica a disponibilidade de URLs da internet.
