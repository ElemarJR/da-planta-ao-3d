# Gate 2 — reavaliação independente

**APROVADO.** O achado moderado e os três menores do [parecer inicial](gate2.md) foram encerrados. Confirmei também a correção factual G1-01. Nenhum defeito de evidência permanece aberto no escopo avaliado.

Reexaminei os cinco registros contra as fontes do projeto e os campos correspondentes em catalog.md, catalog.csv e risks.csv. Procurei as formulações anteriores também em trace.csv, map.md e graph.json. A matriz inicial permanece válida com as qualificações abaixo. O parecer inicial foi preservado.

|Achado|Resultado e prova|
|---|---|
|G2-1 · ADR-001|Encerrado. O registro e o CSV tratam o erro de escala como risco. R001 explicita que falta medição externa. assumptions.md, linha 1, PLAN.md, linha 3, e app.js, linha 105, sustentam estimativa, registro visual e altura nominal. D para a convenção e I para o risco.|
|G2-2 · ADR-010|Encerrado. Concessão, catálogo tabular e R010 qualificam as emendas como risco inferido. scene.js, linhas 147–152, demonstra a projeção por eixo. Não se atribui à crítica uma observação de emenda.|
|G2-3 · ADR-022|Encerrado. PLAN.md, linha 5, documenta a responsabilidade de app.js. A câmera é observável em app.js, linha 12. A justificativa passou a I com confiança baixa no registro e nos dois índices.|
|G2-4 · ADR-015|Encerrado. As 28 leituras se restringem à execução de obscurance no passe principal. atmosphere.js, linhas 43–60, e scene.js, linha 110, corroboram o escopo. A referência ao desvio durante reflexos está presente também no catálogo tabular.|
|G1-01 · ADR-017|Encerrado quanto à exatidão. app.js, linha 219, exige Walk ou Fly, paredes inteiras, modo diferente de Study e near abaixo de 20. mirrors.js, linhas 37–50, aplica direção e distância. Não há teste de inclusão na planta. O texto atualizado permite Fly fora dela.|

Mantém-se o suporte para 41 de 41 escolhas aceitas, oito substituídas e uma rejeitada. Não identifiquei história fabricada, contradição ou certeza histórica indevida pendente. Esta rodada revisitou as correções documentais, sem nova execução dos testes de produto. Os limites da primeira auditoria continuam aplicáveis, em particular a ausência de histórico Git e de prova de desempenho no M3 Pro.
