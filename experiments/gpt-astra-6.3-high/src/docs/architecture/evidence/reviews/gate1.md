# Gate 1 documental · parecer independente inicial

**Aprovado com ressalvas menores na versão examinada.** A aprovação é da fidelidade arquitetural da referência. A avaliação visual do apartamento e o teste no hardware alvo continuam pendências do produto.

## Base e método

Congelei primeiro a [descoberta independente](discovery.md) sem acesso às decisões ou à referência. Nesta segunda leitura confrontei a [descoberta do autor](../author-discovery.md), as vistas, as [divergências](../discrepancies.md), o [índice de decisões](../decisions.md) e a seção de decisão observada dos 50 registros da revisão original com o briefing, a implementação e os resultados preservados. Para mecanismos históricos fiz verificações dirigidas, inclusive em `history/r6/mirrors.js` e `history/r12/scene.js`. A identidade de referência é o HTML de resumo iniciado por 5a7dc309, conferido na descoberta. Não reexecutei o produto, a medição ou a geração de imagens. O julgamento de cobertura é manual. Não tive acesso aos demais pareceres desta auditoria.

Uma unidade conta quando é possível identificar o mecanismo, sua responsabilidade, uma dependência ou limite e o ponto de conferência. Uma simples ocorrência do nome não basta. As unidades A1–A8 e M1–M2 refinam as 24 iniciais, sem acrescentar fronteira independente. Conservei todos os IDs e seus impactos, sem exclusões. O risco transversal de A5 já está em D13, além dos casos especializados D19 e D20. A concorrência de A8 também afeta a validade de D16.

## Inventário reconciliado e cobertura

Cada linha abaixo foi considerada coberta. Números de dois dígitos na terceira coluna identificam capítulos. S e Q designam cenários da referência.

ID | Autor | Local e elemento conferido | Fonte de confronto em outputs
---|---|---|---
D01 | A2 | 02, 09 · limite da página, produtor e visitante | brief.md, shell.html, app.js
D02 | A1 | 07, 08 · traçado, escala e incerteza | model.py, assumptions.md
D03 | A1, M2 | 07 · tuplas, coordenadas, poses, identidade por ordem | model.json, geometry.js
D04 | A2 | 05 B4, 09 · incorporação, dependências e ZIP | build.mjs, package-lock.json, index.html
D05 | A3 | 05 B6–B7, 07 · construção ao importar, dados parciais | scene.js, geometry.js
D06 | A3 | 04, 05 B7 · fusão e custo de granularidade | scene.js 143–161 e 704–708
D07 | A6 | 06 S1, 11 Q6 · duas prontidões e aquecimento | app.js 9–13, 123, 211–217
D08 | A4, A6 | 06 S2, S8 · eventos, tempo limitado e modo manual | app.js 218–227
D09 | A4 | 06 S3, 07 · câmera e teste sequencial por eixo | app.js navigation e move, geometry.js
D10 | A4 | 06 S4, 07 · clique, seleção, desenho e retorno da pose | app.js nearest, mix e ui
D11 | A4 | 06 S5–S6 · intenção, progresso, presença, corte e móveis | app.js operate, animate e visibility
D12 | A5 | 04, 05 B9, 06 S6 · tratamentos, luz e invalidação | scene.js style e light, daylight.js
D13 | A5 | 06 S2, 11 Q7 · passes, profundidade e falha GLSL | atmosphere.js, scene.js, regression/initial-shader-error.txt
D14 | A4 | 06 S7, 08 · planos, seções, duração e saída | app.js pose, hold, shot e stop
D15 | A6, A7 | 05 B12, 08 · sondas e limites da busca | route.mjs, gate1.cjs, ux.cjs
D16 | A8 | 11 Q4, Q6 e Q8 · relógios, hardware e memória | benchmark.mjs, performance-release.md, retention.json
D17 | A7 | 08, 11 · quatro avaliações e escopo das provas | brief.md, visual-release.md, ux-release.md, verify-release.py
D18 | M2 | 05 B3, 09, 11 Q9 · aquisição, origem e direitos | history/r15/fetch.py, assets.md, THREE-LICENSE
D19 | A5 | 05 B10, 06 S2 · filtro múltiplo, água, reentrada | mirrors.js, app.js render
D20 | A5 | 05 B11, 06 S2 · fundo projetado e suporte | harbor.js, pedestal.js, scene.js light
D21 | A8 | 08 · captura, filme e demonstração | capture.mjs, film.sh, demo.mjs
D22 | M1 | 08 · galeria, comparação e pacote da cidade | gallery.py, compare.py, cidade-package.py
D23 | A8, M1 | 08, 09 · concorrência, repetição e conservação | cycle.sh, reproduce.sh
D24 | M1 | 08, 09, 12 · revisões e identidade | history/, technical-check-release.json, REPORT.md

**Alto impacto 17/17 (100%). Médio impacto 7/7 (100%). Total 24/24 (100%).** Patamares de 100% alto e 95% total atendidos. Não identifiquei elemento implementado inventado, padrão sem sustentação, contradição material aberta ou discrepância significativa omitida entre decisões e implementação. O arranjo de produção por arquivos e de cliente por eventos e quadros é sustentado por build.mjs e app.js. A divisão B7/B9 é de responsabilidades internas de scene.js. Não implica dois processos. A distinção entre ADR-016 e ADR-017 confere com a atualização de dist em R6 e sua ausência no cliente atual. A exclusão de roof em R12, ADR-050, não vale na fusão atual. A referência delimita corretamente o alcance de ADR-004, 039, 029 e 048 em X01 e X07.

## Achados na primeira leitura

1. **Menor, precisão quantitativa, 11 Q1.** A versão lida repete a descrição de 196.670 posições conectadas de architecture-release.md. Em gate1.cjs 11–17 a fila nasce com a pose de Salon sem marca em seen. A busca volta a inserir a origem ao visitar um vizinho. gate1.json registra Salon alcançável, o que requer essa segunda inserção. Como cada vizinho é marcado antes de entrar na fila, há 196.670 entradas e 196.669 posições distintas por dedução. Distinguir os números e a dedução. A conclusão dos 27 destinos não muda.
2. **Menor, ordem de inicialização, 06 S1.** A frase lida posiciona inicialização gráfica após a câmera. app.js 9–13 cria o renderer, anexa o canvas, chama init(r) e só depois instancia câmera e OrbitControls. Reordenar a frase. O aquecimento no callback é etapa posterior e está descrito corretamente.
3. **Menor, ambiguidade de responsabilidade, F04.** A seta de Chrome para arquivos pode ser lida como persistência pelo navegador. Os dados provêm da página, mas capture.mjs 35–37 e benchmark.mjs 90 gravam via Node. Explicitar o intermediário na legenda ou nos rótulos.

Essas correções são locais. Para verificar a remediação, reler Q1 e S1 junto aos trechos indicados e conferir a legenda de F04. Este parecer registra a primeira leitura e não atesta edições posteriores.

## Inspeção das figuras

Examinei individualmente F01–F17 nos PNGs de resolução original de `work/refviews/Fnn.svg.png`, agrupados em pares verticais sem redimensionamento, com F17 isolada. Não usei o mosaico anterior. Todas as 17 ficaram legíveis, sem cortes ou sobreposições que impedissem seguir setas ou títulos. Esta inspeção não testa impressão ou telas estreitas.

- F01, F02 e F03 separam produção, uso e prova. A relação de prioridades com táticas é explicitamente uma inferência.
- F04, F05 e F06 mostram processos, consumo de dados e passes. Vale a ressalva de F04 acima. O registro em B6 por B7 e o sinal de B10 para B8 conferem com as importações e mutações.
- F07 e F08 preservam as cardinalidades e a derivação das medidas. As 14 portas incluem 13 door e uma slider. A divisão por 45 ocorre no gerador.
- F09 e F10 distinguem instalação local e revisão lógica. O ciclo não promete a emissão automática de pareceres.
- F11 e F12 ordenam carga, aquecimento, profundidade e reflexão. F11 agrega a preparação do controlador e não especifica a ordem interna do achado 2.
- F13 e F14 distinguem leitura de bloqueio e avanço da folha. A proteção por ocupação é condicionada a Walk no cenário S5.
- F15 separa fim natural de parada pelo botão. F16 situa a consulta gráfica antes do trabalho e seu encerramento depois da submissão. F17 representa dependências técnicas. A colisão limita a escolha de algumas poses, sem assegurar travessia entre tomadas.
