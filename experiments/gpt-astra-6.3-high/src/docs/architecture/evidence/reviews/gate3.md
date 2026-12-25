# Gate 3 — Compreensão e qualidade explicativa

**APROVADO para a documentação da R16 corrigida.** 20/20 respostas corretas, 16/16 fundamentais, nenhuma excluída. Média ponderada 9,00/10, menor nota 9. Nenhum mecanismo significativo ficou sem explicação suficiente. A aprovação deste relatório não se estende à qualidade visual ou ao desempenho do produto.

## Separação das etapas

Primeiro registrei as [âncoras](anchors.md). Na leitura documental usei o pedido, capítulos, figuras, decisões e matriz, sem abrir implementação ou registros de execução. Congelei as [perguntas e respostas](answers.md) antes do acesso às provas. SHA-256 das respostas `27b68041436f91ac937d2b6c56f9e6f36e0728aa03dc6ec8a7fb68d134b4c6e5`. A segunda etapa confrontou essas respostas com fontes e resultados existentes e verificou diretamente contagens do modelo, lista do ZIP e hash do HTML. Não executei novamente a aplicação ou o benchmark. A inspeção visual por amostragem do PDF de 38 páginas abrangeu as páginas 1, 8, 13, 17 e 20.

## Confronto por pergunta

Caminhos da tabela relativos a outputs. F identifica questão fundamental. Cada linha corresponde a um acerto integral. A versão de index.html conferida tem SHA-256 `5a7dc309f5248e3a55e628f99d50057a76cd1fccf31d8b85e1888c637ef3df41`.

Nº | Evidência confrontada | Resultado
---|---|---
1 F | brief.md, Mission e Priorities, app.js 110–128 | Objetivo e prioridade corretos. O mapa remete à planta fornecida.
2 F | model.py 76–87, build.mjs, scene.js 704–740 | Confirmadas geração anterior à visita, composição e variação da mesma cena.
3 F | build.mjs, gate1.cjs 1–9, technical-current.md | Chrome abre o arquivo offline. A planta está incorporada em base64.
4 F | app.js 1–12, benchmark.mjs, capture.mjs, film.sh | A decomposição é lógica. Os módulos do cliente compilam juntos e a produção fica separada.
5 F | geometry.js, scene.js 161 e 704–740, atmosphere.js, mirrors.js, benchmark.mjs e capture.mjs | Responsabilidades confirmadas, inclusive caixas acrescentadas pela cena e arquivos escritos por Node.
6 F | model.py 1–11 e 76–87, gate1.cjs, gate1.json, architecture-current.md | O código autoral produz dados e imagens. O modelo publicado coincide com o JSON.
7 F | model.py, model.json, geometry.js 1–5, scene.js 162–185, app.js 132–146 | Distingue corretamente fontes de traçado, interpretação vertical e progresso transitório.
8 F | model.json, geometry.js 3–5, scene.js 162–170 e 704–708 | Contagem direta de 93 paredes, 42 vãos e 27 zonas. Sinal, rotação e agrupamento conferem.
9 F | atmosphere.js 1–15, scene.js 713–716, app.js 9–13 e 211–217 | Sequência descrita correta. Entre criação do renderer e câmera há init(r), passo que a resposta não detalhou. Decodificação da planta independente confirmada.
10 F | app.js 219–225, atmosphere.js 22 em diante, mirrors.js | Confirmados limite do passo, ordem do quadro, pré-passe e reflexão condicionada.
11 | app.js 97–146 e 187–210, geometry.js, ux-current.md | Controle de pose, navegação por eixo, raio e guarda de ocupação conferem.
12 F | app.js 26 e 219, scene.js 717–740 e shader film | Materiais, luz e elegibilidade mudam sem criar outra câmera.
13 F | model.json, geometry.js, app.js 137–146 e 165–168, scene.js 161 | O extremo móvel é 403 − 0,5 × 132 = 337. Caixa, pivô e configuração de móveis conferem.
14 F | build.mjs, Forma-offline.zip, technical-current.md | Três entradas confirmadas. O empacotador pressupõe dados prontos.
15 F | package-lock.json, app.js 1–12, technical-current.md | Dependências incorporadas e ambiente de visita corretamente distinguidos.
16 | scene.js 704–740, benchmark.mjs, visual-current.md, technical-current.md | Mecanismos confirmados e avaliações visuais 7,925, 8,125 e 8,975 abaixo de 9.
17 F | geometry.js, app.js 9–26 e 219–225, build.mjs, architecture-current.md e ux-current.md | Escolhas centrais materializadas nos contratos e na verificação da mesma revisão.
18 | scene.js 704–708, daylight.js, app.js 137–146 e 211–217 | Inferências coerentes com a fusão e o cálculo antecipado. Não atribuem ganho medido isoladamente.
19 | technical-current.md, visual-current.md, architecture-current.md, build.mjs | Distinção correta entre riscos prospectivos, incidentes e ausência de ensaio no M3 Pro.
20 F | app.js 97–109 e 219–225, geometry.js, gate1.cjs, benchmark.mjs | Invariantes derivados do comportamento e critérios de comparação. São regras a preservar, sem alegar garantia automática.

## Achados e reteste

A versão consultada na primeira etapa tinha três imprecisões que a revisão atual já corrigiu. Nenhuma resposta congelada afirma o valor de posições, inverte init ou atribui a gravação ao navegador. Não alterei respostas ou critérios após o confronto.

Achado inicial e gravidade | Critério de correção | Reavaliação
---|---|---
G3-1 · Menor. Q1 tratava o tamanho da fila como posições únicas. | Distinguir a origem repetida e testar alcance com marcação inicial. | Encerrado. gate1.cjs 11–17 não marca a semente antes da busca. [Comparação](../grid.json) confirma 196.669 posições, 196.670 entradas antes da guarda e 27 zonas em ambos os casos. Cap. 11 e PDF distinguem as contagens.
G3-2 · Menor. S1 situava a preparação gráfica depois dos controles. | Reproduzir a ordem de app.js 9–13 sem confundir carga de imagens com init. | Encerrado. Cap. 06 S1 agora explicita renderer, canvas, init, câmera e controles. A resposta 9 agrupava essa etapa sem localizar init.
G3-3 · Menor. F04 não deixava claro quem persiste capturas e séries. | Mostrar retorno de dados ao processo que grava os arquivos. | Encerrado. [F04](../../diagrams/F04.svg) termina em Node para JSON e JPEG, coerente com fs.writeFileSync em benchmark.mjs e capture.mjs.

Pendências documentais deste parecer após reteste: zero críticas, maiores ou menores. O maior limite de compreensão residual é distinguir rapidamente o grau de evidência de cada escolha gráfica. O capítulo 12 oferece síntese, mas consultar a matriz e a ADR individual continua necessário para separar motivação histórica e interpretação posterior.

## Aplicação das âncoras

Critério | Peso | Nota | Parcela | Fundamentação
---|---:|---:|---:|---
Entendimento | 20% | 9 | 1,80 | Foi possível prever efeitos de uma nova planta e localizar autoridades distribuídas. A leitura inicial não distinguiu o ponto exato de init.
Profundidade | 20% | 9 | 1,80 | O exemplo do vão permite calcular a passagem sem o programa. O efeito de cada parcela de iluminação é menos desenvolvido que a colisão.
Estrutura e comportamento | 15% | 9 | 1,35 | B5–B7 e S3–S5 explicam o ciclo de estado. A recuperação de falhas gráficas fica distribuída entre S1, S2 e contratos.
Coerência | 15% | 9 | 1,35 | As três diferenças apontadas foram resolvidas. A interpretação do total histórico ainda exige distinguir registros originais da correção em Q1.
Justificativas | 10% | 9 | 0,90 | Capítulos 04, 12 e 15 confrontam custo, consequência e escolha. Para refinar a atribuição de intenção é preciso abrir decisões individuais.
Diagramas | 10% | 9 | 0,90 | F12 mostra com clareza o desenho aninhado e F07 situa identidades. F10 requer seguir a repetição de nomes entre linhas para ler a volta de revisão.
Organização | 10% | 9 | 0,90 | Rotas por público funcionam e o PDF permite consulta autônoma da narrativa. A passagem da síntese a uma exceção específica ainda usa múltiplos índices.
**Total** | **100%** | | **9,00** | Soma das parcelas sem arredondar para atingir o limiar.

Como melhoria editorial opcional, indicar junto às cadeias de decisões gráficas os trechos cuja motivação é retrospectiva. O juízo técnico já está qualificado na documentação.
