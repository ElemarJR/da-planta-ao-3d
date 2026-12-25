# Registro de evidências • Forma
Primeiro levantamento, antes das duas descobertas. Caminhos relativos a outputs/. Fontes presentes salvo indicação. Consulte também o manifesto por arquivo com vínculos inversos.

ID | Local | Tipo e uso | Confiabilidade e limite
---|---|---|---
E01 | brief.md, plan.png | especificação e raster de entrada | autoridade sobre metas e topologia visível, sem escala certificada
E02 | PLAN.md, assumptions.md, design.md | plano inicial e premissas de produção | fortes para intenções explícitas, sem garantia de execução
E03 | model.py, model.json, geometry.js, verify.py, sections.py, route.mjs | geração, dados e provas espaciais | fortes para representação, testes podem compartilhar erros
E04 | scene.js, atmosphere.js, daylight.js, mirrors.js, harbor.js, pedestal.js, materials/, assets.md | renderizador, recursos e inventário | fortes para técnica, inspeção visual amostral
E05 | app.js, shell.html | interação e estado | código final, sem história de intenção
E06 | package*.json, build.mjs, index.html, Forma-offline.zip | dependências, compilação, artefato | forte para publicação, portabilidade limitada aos testes
E07 | cycle.sh, *.cjs, *.mjs, regression/, *check*.json | automação e resultados | cobertura restrita aos cenários
E08 | benchmark-release.json, performance-release.md, history/performance.md | medições | M3 Max, sem equivalência presumida ao Pro
E09 | *-current.md, gate1-initial/, architecture*.md, gallery/, *.jpg | avaliações, imagens, falha inicial | versões distintas e juízo subjetivo
E10 | history/baseline, history/r4 até r15, ../work/ | instantâneos e intermediários | série parcial, sem genealogia Git
E11 | REPORT.md, matrix.csv, README.md, summary.md | sínteses e relato posterior | pistas a confrontar, sem prova de motivação original
E12 | .git, registro integral de comandos, máquina alvo, planta cotada | indisponíveis no levantamento | sem commits, tempos de autoria, alternativas privadas ou validação dimensional absoluta

Sequência de referência conforme relatórios e pastas preservadas: interpretação, protótipo, baseline, R4–R9, retomada de R8 em R10, R11–R15, R16 na raiz e empacotamento posterior. Os vídeos editoriais posteriores ficam fora do produto original. O catálogo não altera a aplicação.

O [índice de fontes](sources.csv) detalha os arquivos referenciados e seus ADRs. O [manifesto](manifest.csv) identifica os 6.807 arquivos de outputs anteriores ao catálogo por tamanho e SHA-256. Inventário não significa leitura individual de cada quadro. A auditoria é retrospectiva e amostral para mídia. A disponibilidade refere-se ao diretório de trabalho. Os caminhos ../work apontam para auxiliares irmãos. As linhas nos links são inclusivas, legíveis no texto do link mesmo sem suporte do visualizador.

[Missão do catálogo](mission.md) · [Missão do produto](../brief.md) · [Matriz anterior](../matrix.csv) · [Histórico posterior](../summary.md). A conversa registra a retomada de R8 e o pedido de cidade moderna, corroborados por summary.md 178–182. Não há transcrição integral e temporalmente autenticada das ferramentas. Relatórios da época descrevem as escolhas, mas não foram escritos como ADRs. Uma razão classificada como contemporânea pode abranger só o objetivo expresso no plano. As escolhas de implementação mais específicas são qualificadas no próprio registro.
