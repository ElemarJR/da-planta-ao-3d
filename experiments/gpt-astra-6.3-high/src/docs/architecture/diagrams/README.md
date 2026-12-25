# Figuras • guia de reprodução

Para leitores das vistas. Cada figura responde à pergunta do capítulo indicado. Mesmos nomes designam a mesma unidade dentro de uma vista. A caixa central destaca um elo, sem sugerir propriedade. Em sequências cada coluna representa um participante lógico. As setas de estratégia são inferências. As demais representam a implementação ou abstrações de seu estado. [Instruções](../tools/README.md).

## F01 · Visita e prova no mesmo artefato

[Vista 01](../01-architecture-overview.md) · [Fonte](F01.json) · [Imagem](F01.svg) · fluxo

A produção congela os dados. A página constrói o volume e a automação observa o que foi entregue.

[build.mjs](../../../build.mjs) · [app.js](../../../app.js) · [gate1.cjs](../../../gate1.cjs)

## F02 · O que cruza a fronteira do produto

[Vista 02](../02-system-context.md) · [Fonte](F02.json) · [Imagem](F02.svg) · contexto

O visitante depende do navegador. Rede para aquisição e máquina de produção ficam fora da abertura local.

[brief.md](../../../brief.md) · [assets.md](../../../assets.md) · [shell.html](../../../shell.html) · [benchmark.mjs](../../../benchmark.mjs)

## F03 · Da prioridade à tática

[Vista 04](../04-solution-strategy.md) · [Fonte](F03.json) · [Imagem](F03.svg) · inferência

As relações são leitura retrospectiva de forças, não prova de que alternativas foram comparadas.

[PLAN.md](../../../PLAN.md) · [model.py](../../../model.py) · [scene.js](../../../scene.js) · [build.mjs](../../../build.mjs)

## F04 · Unidades executáveis

[Vista 05](../05-building-blocks.md) · [Fonte](F04.json) · [Imagem](F04.svg) · estrutura

Python e Node têm papéis de produção. O navegador do visitante contém toda a execução interativa. Chrome devolve os dados a Node para gravar os arquivos.

[model.py](../../../model.py) · [build.mjs](../../../build.mjs) · [app.js](../../../app.js) · [benchmark.mjs](../../../benchmark.mjs) · [film.sh](../../../film.sh) · [capture.mjs](../../../capture.mjs)

## F05 · Quem consulta e quem modifica

[Vista 05](../05-building-blocks.md) · [Fonte](F05.json) · [Imagem](F05.svg) · componentes

B6 reúne caixas e portas. A cena também escreve nesse registro durante a construção, antes dos movimentos.

[app.js](../../../app.js) · [geometry.js](../../../geometry.js) · [scene.js](../../../scene.js)

## F06 · Passes e recursos gráficos

[Vista 05](../05-building-blocks.md) · [Fonte](F06.json) · [Imagem](F06.svg) · componentes

B7 e B9 coexistem em scene.js. Os arcos exprimem consumo e chamadas, não ordem temporal.

[scene.js](../../../scene.js) · [atmosphere.js](../../../atmosphere.js) · [daylight.js](../../../daylight.js) · [mirrors.js](../../../mirrors.js) · [app.js](../../../app.js)

## F07 · O que a planta identifica

[Vista 07](../07-data-and-domain-model.md) · [Fonte](F07.json) · [Imagem](F07.svg) · domínio

A associação da pose à zona é explícita. Adjacência é inferida dos vãos. O grupo gráfico existe só na sessão.

[model.json](../../../model.json) · [geometry.js](../../../geometry.js) · [scene.js](../../../scene.js)

## F08 · Projeções de uma mesma coordenada

[Vista 07](../07-data-and-domain-model.md) · [Fonte](F08.json) · [Imagem](F08.svg) · dados

As caixas perdem a forma detalhada. O plano mantém o vão nominal mesmo quando a folha se move.

[model.py](../../../model.py) · [geometry.js](../../../geometry.js) · [app.js](../../../app.js) · [scene.js](../../../scene.js)

## F09 · Construção e computador de visita

[Vista 09](../09-deployment-view.md) · [Fonte](F09.json) · [Imagem](F09.svg) · implantação

O arquivo é a ponte entre máquinas lógicas. Não há conexão obrigatória com a estação do produtor.

[build.mjs](../../../build.mjs) · [package.json](../../../package.json) · [technical-current.md](../../../technical-current.md)

## F10 · Produção de uma revisão

[Vista 08](../08-production-pipeline.md) · [Fonte](F10.json) · [Imagem](F10.svg) · atividade

O ramo de reprovação retorna à autoria. A figura organiza etapas lógicas e não atribui todos os julgamentos ao script.

[model.py](../../../model.py) · [verify.py](../../../verify.py) · [build.mjs](../../../build.mjs) · [cycle.sh](../../../cycle.sh) · [REPORT.md](../../../REPORT.md)

## F11 · Abertura e aquecimento

[Vista 06](../06-runtime-view.md) · [Fonte](F11.json) · [Imagem](F11.svg) · sequência

A decodificação da planta é separada. A figura ordena chamadas e a notificação do gerenciador, não a conclusão de cada download.

[app.js](../../../app.js) · [atmosphere.js](../../../atmosphere.js) · [scene.js](../../../scene.js)

## F12 · Um quadro com reflexão elegível

[Vista 06](../06-runtime-view.md) · [Fonte](F12.json) · [Imagem](F12.svg) · sequência

Recorte do caminho normal. A sequência aninhada só ocorre com superfície elegível visível. O desenho principal engloba a reflexão.

[app.js](../../../app.js) · [atmosphere.js](../../../atmosphere.js) · [mirrors.js](../../../mirrors.js) · [scene.js](../../../scene.js)

## F13 · Operar e testar uma folha

[Vista 06](../06-runtime-view.md) · [Fonte](F13.json) · [Imagem](F13.svg) · sequência

No passo normal move precede animate. Uma nova posição passa a ser consultada com o comprimento atualizado no movimento seguinte.

[app.js](../../../app.js) · [geometry.js](../../../geometry.js) · [scene.js](../../../scene.js)

## F14 · Folha em movimento

[Vista 06](../06-runtime-view.md) · [Fonte](F14.json) · [Imagem](F14.svg) · estado

Modelo de estados derivado de open e value. É possível inverter a intenção durante o percurso. A proteção de ocupação vale em Walk.

[geometry.js](../../../geometry.js) · [app.js](../../../app.js)

## F15 · Controle do tour

[Vista 06](../06-runtime-view.md) · [Fonte](F15.json) · [Imagem](F15.svg) · estado

Estados conceituais de playing e paused. Parada explícita escolhe Model. Fim natural só encerra a reprodução.

[app.js](../../../app.js)

## F16 · Relógios do ensaio

[Vista 11](../11-quality-attributes.md) · [Fonte](F16.json) · [Imagem](F16.svg) · sequência

Resumo de uma iteração com extensão disponível. A coleta GPU é assíncrona e pode terminar em iterações posteriores.

[benchmark.mjs](../../../benchmark.mjs) · [audit-timing.mjs](../../../audit-timing.mjs)

## F17 · Escolhas com efeitos em cadeia

[Vista 12](../12-architectural-decisions.md) · [Fonte](F17.json) · [Imagem](F17.svg) · dependência

IDs referem-se aos ADRs. A direção indica habilitação ou condicionamento técnico, sem pressupor cronologia de deliberação.

[model.py](../../../model.py) · [app.js](../../../app.js) · [scene.js](../../../scene.js) · [geometry.js](../../../geometry.js) · [benchmark.mjs](../../../benchmark.mjs)
