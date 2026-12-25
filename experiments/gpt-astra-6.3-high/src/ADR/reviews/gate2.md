# Gate 2 — auditoria independente de evidência, primeira leitura

**Resultado inicial — REPROVADO.** Encontrei suporte para a escolha subjacente em 41 de 41 registros Accepted, nas oito versões Superseded e no registro Rejected. Um defeito moderado e três menores. Nenhum indício identificado de experimento, decisão, alternativa ou medição fabricados. O requisito de qualificação de toda alegação material ainda falha.

Consultei o catálogo, os 50 registros e suas referências locais, o brief original e as fontes abaixo. Os caminhos partem de outputs. Todos os destinos relativos dos registros existiam na leitura. Tratei cópias do mesmo parecer como uma fonte. Sem Git ou trilha contínua de comandos, uma diferença de arquivos demonstra estados, enquanto o relato posterior de uma solicitação não autentica a mensagem original. Considerei testes e críticas preservados como evidência do que foi registrado. Não repeti o Chrome, o build, os ensaios de GPU ou a avaliação artística e não autentiquei a independência dos críticos originais.

## Achados e critérios de correção

1. **G2-1 · Moderado · ADR-001, concessões e R001.** “Erro sistemático na altura do olho e nas distâncias” é afirmado sem condicional. assumptions.md, linha 1, diz que o desvio é possível. architecture-current.md, último parágrafo, confirma apenas aritmética interna. app.js fixa a altura de entrada de Walk em 72 unidades. Nenhuma cota externa revela sinal ou magnitude do erro. Essa distinção afeta a primeira prioridade do brief. Descrever o risco se a escala real diferir da estimativa e distinguir altura nominal da câmera e correspondência física. Ajustar também a natureza da evidência em R001. O registro visual consta de PLAN.md, linha 3, que convém citar junto à estimativa.
2. **G2-2 · Menor · ADR-010, concessões.** A projeção por mudança de eixo em scene.js, linhas 147–152, permite descontinuidades. A nota de materiais em visual-current.md não demonstra emenda visível em curva. Qualificar como possibilidade, como já sugere a classificação de R010, ou apontar captura inequívoca.
3. **G2-3 · Menor · ADR-022, fundamentação e confiança.** PLAN.md, linha 5, atribui a navegação a app.js. A câmera única aparece no código, linha 12. A frase específica já chama a motivação de inferida, porém o cabeçalho e o resumo da confiança dizem documentada à época. Atribuir documentação à divisão de responsabilidades e inferência à motivação central, refletindo a distinção nos índices.
4. **G2-4 · Menor · ADR-015, decisão.** atmosphere.js, linhas 43–60, executa 28 leituras por chamada de obscurance. scene.js, linha 110, dispensa essa função no reflexo, exceção reconhecida no risco. Limitar a contagem aos fragmentos que usam o efeito no passe principal e citar a condição no shader. Uma extrapolação por todos os fragmentos superestimaria o trabalho.

Reavaliar essas quatro passagens e representações derivadas após correção. Esta leitura não atesta fechamento.

## Matriz de alegações materiais

D indica evidência direta, C corroboração por fontes distintas, I inferência retrospectiva, S ausência de suporte para a afirmação literal e X contradição. O traço indica lacuna já reconhecida, sem imputação de intenção. A primeira coluna de prova cobre contexto factual e implementação ou prática. A segunda trata da razão histórica. A terceira trata do resultado no escopo observado. Misturas têm o limite indicado na última coluna. Em todas as linhas, recomendações, esforço, cenários, benefícios esperados e riscos futuros são I, salvo fatos reproduzidos das colunas de prova ou exceções dos achados. O brief é evidência D de requisitos, sem provar cumprimento ou motivação. Avaliações estéticas são D da opinião publicada.

|ADR|Escolha|Razão|Resultado|Base e delimitação|
|---|---|---|---|---|
|001|C|D|C/S|assumptions, PLAN, model.py, architecture-current. 54 extensões, zero cotas. G2-1|
|002|D|—|D|architecture1.md, 25 zonas, 30 aberturas, 50 extensões e A1–A5. Parecer inicial|
|003|C|C|C|architecture1–4, gate1-before.json e architecture-current. Falha em (76,405), duas cubas e seis sondas|
|004|C|D|C|PLAN, model.py, model.json, gate1.json e architecture-current. Formato das tuplas sem motivo|
|005|C|D|C|PLAN, verify.py, sections.py, route.mjs e architecture1–3. Ordem integral desconhecida|
|006|C|D|C|brief linha 37, PLAN, package-lock.json, app.js e technical-current. Sondagem limitada à página em branco|
|007|D|I|C|scene.js e benchmark-release.json. 108 geometrias, sem diferencial de custo|
|008|D|I|D|scene.js, architecture-current e visual-current. Observações de forma, sem atribuição causal|
|009|C|—|D|history/baseline/scene.js, index.html e visual-release.md. 1.690.222 bytes e 6,20|
|010|C|I|C/S|atmosphere.js, scene.js, embedded.json e visual-current. G2-2|
|011|C|I|C|scene.js, gate1-initial/architecture.md, regression/initial-shader-error.txt e technical-current. Falha inicial distinta da entrega|
|012|C|C|C|scene.js, app.js, history/r12 e r13, summary.md e timing-audit.json. Cinco intervalos, sem nexo demonstrado|
|013|C|I|C|daylight.js e technical-current. Grade estática, sem custo isolado|
|014|D|I|D|scene.js, app.js, ux-current e brief linha 310. Controle por zona não certifica cada peça|
|015|C|I|C|atmosphere.js, scene.js e technical-current. G2-4 limita a leitura literal|
|016|C|—|C|history/r6/mirrors.js, mirror-check.json e T4. Um alvo de 512²|
|017|C|C|C|T4 da R6, mirrors.js e sondas da R7, app.js atual. Par contínuo nas duas amostras|
|018|C|—|D|history/r4–r9, atmosphere.js e scene.js. R9 também usa dusk. Insatisfação é relato|
|019|C|C|D|harbor.js, atmosphere.js, summary.md e visual-current. 8,5 externo. Pedido e origem por IA relatados|
|020|C|D|C|design.md, app.js, scene.js, regression/final.json, críticas R15 e R16. 7,925, 8,125 e 8,975 atuais|
|021|C|D|D|design.md, app.js, scene.js e ux-current. Legibilidade documentada, corte global|
|022|C|D/I|D|PLAN, app.js e ux-current. G2-3|
|023|C|I|C|geometry.js, app.js, gate1.json e architecture-current. 206 obstáculos e 196.670 posições|
|024|C|C|C|ux1.md, T2, geometry.js, app.js e ux-current. 13 pivôs e 14 centros têm denominadores distintos|
|025|C|I|C|app.js, shell.html, regression/final.json e ux-current. Seleção direta difere de clicar em fronteiras|
|026|D|I|C|app.js, scene.js e regression/final.json. Um ciclo observado|
|027|C|I|C|app.js, technical-current e visual-current. 6.495 posições horizontais, sem validar composição|
|028|C|—|D|app.js e regression/quality.txt. Duplicação por eixo, sem ensaio de desempenho em 2×|
|029|C|C|C|T3 R4, app.js, switch-release.json e performance-release. 36 intervalos e prontidão são ensaios distintos|
|030|C|D|C|PLAN, build.mjs, arquivos finais e technical-current. HTML e ZIP conferidos por tamanho|
|031|C|D|C|PLAN, gate1.cjs, gate1-initial, architecture3 e architecture-current. Busca não prova imagem|
|032|C|D|C|PLAN, benchmark.mjs, benchmark-release.json e timing-audit.json. Pro pendente|
|033|C|I|C|check-retention.mjs, retention.json e technical-current. 107 geometrias nesta série|
|034|C|D|C|PLAN, cycle.sh, history/r15 e quatro pareceres atuais. Independência declarada|
|035|C|D|D|PLAN, capture.mjs, film.sh, demo.mjs e visual-current. Filme de 60 s e percurso de 108 s|
|036|C|I|D|assets.md, THREE-LICENSE e pacote. Origem declarada, sem conclusão jurídica|
|037|C|—|C|history/r4/app.js, T3 e switch-release.json. Atrasos sem isolamento causal|
|038|C|—|C|model.json, nearest em app.js e ux-current. Desempate pelo primeiro índice|
|039|C|I|D|model.py, geometry.js, scene.js e architecture-current. Altura assumida|
|040|C|D|D|design.md, scene.js e críticas R8 e R16. Coerência distinta da nota global|
|041|C|C|C|scene.js, geometry.js, T1 e technical-check-release.json. Duas máscaras, retorno à primeira|
|042|C|I|C|scene.js, technical-check-release.json e technical-current. Presença do código não prova óptica|
|043|D|—|D|history/baseline/scene.js, linhas 287 em diante. 73 iterações|
|044|C|—|C|ux1.md, history/baseline/technical.md e technical-check-initial.json. Três falhas em 13. Código arquivado já corrigido|
|045|C|I|D|shell.html, app.js e ux-current. Limite da sondagem de entrada|
|046|C|—|D|history/r8/app.js e ux-current.md da R8. 6.480 por estado|
|047|C|C|C|history/r10 e r11, ux-current.md, app.js e relatórios atuais. Nove saídas em Walk|
|048|D|I|C|app.js, benchmark.mjs e capture.mjs. Controle manual usado pelos consumidores|
|049|C|C|C|summary.md 178–182, history/r8–r10, ../work/r10patch.py e publish.sh. Pedido conhecido pelo relato|
|050|C|—|D|scene.js da R12 e R13, crítica R12. Sem ensaio isolando a causa das manchas|

### Alternativas e verificações cruzadas

Há evidência D de propostas ou requisitos alternativos em 003 (A1–A5), 006 (preferência WebGPU e escolha no PLAN), 017 (T4 inclusive alternativas de profundidade), 024 (T2 e ux1) e 029 (T3). As transições de código e pareceres corroboram as correções. Nenhum desses casos demonstra comparação controlada. Nos 45 restantes a deliberação é desconhecida e a proposta posterior recebe I. Não encontrei contradição X material remanescente entre versões quando respeitados os escopos. O singular dos reflexos e o teto retirado no design são descrições históricas insuficientes para R16, já ressalvadas nos registros.

Comparei o SHA-256 do HTML com o campo do benchmark e recalculei a coluna de intervalos rAF das séries main, com percentil por posto superior. Foram 3.596, 3.601 e 3.601 intervalos com dez ações por série. Médias de 16,689, 16,666 e 16,666 ms, P99 de 16,8 ms e máximos de 33,4, 16,8 e 16,8 ms confirmam o ADR-032. Isso mede agendamento headless no Max. A apresentação física no Pro continua sem prova. A retenção após coleta sobe de 6.593.300 para 7.054.016 bytes. A estabilidade dos contadores não elimina essa incerteza.
