# 02 · Contexto, fronteiras e responsabilidades

Para líderes técnicos e responsáveis pela distribuição. A fronteira do produto é a página compilada executada no Chrome. O sistema de produção inclui artefatos e ferramentas que não são instalados junto com ela.

![Relações externas antes e durante a visita](diagrams/F02.svg)

[F02 · Fonte e interpretação](diagrams/README.md)

## Quem depende de quem

Relação e sentido | Informação e mecanismo | Responsabilidade e limite
---|---|---
Fornecedor da planta → produção | [Raster original](../../plan.png) e [objetivos](../../brief.md), interpretados no gerador | Quem prepara o traçado responde por hipóteses de escala e ambiguidades. Não há importador automático na página.
Produção → repositórios de pacotes e imagens | npm resolve o lock. O [auxiliar histórico](../../history/r15/fetch.py) consulta Poly Haven por HTTPS e baixa mapas. Respostas voltam como arquivos. | Disponibilidade e licença precisam ser verificadas antes de publicar. Nem todo download histórico é incorporado.
Geração de imagens → produção | [Registro de ativos](../../assets.md) atribui panoramas e torres à geração OpenAI. A entrada efetiva do build são imagens locais. | Não se recuperou receita determinística para regenerar o mesmo cenário. Não há chamada desse serviço na visita.
Produção → pessoa que apresenta | HTML ou ZIP local com instruções e licença | Preservar o aviso Three e verificar permissão da imagem antes de divulgação pública. O arquivo contém a planta original recuperável.
Visitante ↔ página | Teclado, roda, arrasto, clique e painel DOM entram. Canvas, mapa SVG e rótulos retornam. | O navegador arbitra tela cheia e captura do ponteiro. A avaliação de trackpad físico permanece aberta.
Página → navegador → GPU | A página solicita WebGL 2, envia buffers e shaders e recebe quadros pelo ambiente gráfico. | Chrome e driver devem oferecer contexto compatível. A medição em ANGLE Metal não certifica outros drivers.
Automação ↔ página → avaliadores | Playwright abre o HTML local, injeta comandos, lê estado e captura imagens. Pareceres e medições retornam à produção. | A automação pode controlar o relógio. Separar a evidência de gesto da evidência de render controlado.

## O que cruza a fronteira de confiança

O documento local contém código executável, dados e imagens. Confiar no pacote implica confiar nos insumos e no código de build. Um hash permite comparar arquivos com uma referência confiável, sem atestar autoria. O [teste local](evidence/probe.json) registrou apenas a requisição do próprio HTML. A página expõe objetos mutáveis a scripts no mesmo contexto. Não foi identificado serviço remoto de sessão, autenticação de usuários ou sincronização de preferências nos [pontos de entrada](../../app.js#L1-L26).

A maquete pode ser usada sem os scripts de teste. Já quem quiser produzir uma nova versão precisará do [ambiente de build](09-deployment-view.md). Os filmes de apresentação e o comparador de versões são consumidores do resultado. O filme não substitui o percurso gerado durante a interação. Ver [ADR-030](../../ADRs/ADR-030-incorporar-codigo-e-recursos-em-html-unico-com-esbuild.md), [ADR-035](../../ADRs/ADR-035-capturar-a-aplicacao-em-galeria-filme-amostrado-e-demonstracao-de-controles.md), [ADR-036](../../ADRs/ADR-036-registrar-origens-e-distribuir-o-aviso-do-three-junto-ao-pacote.md) e [ADR-048](../../ADRs/ADR-048-expor-controle-de-quadro-e-inspecao-no-cliente-distribuido.md).

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](03-architectural-drivers.md)
