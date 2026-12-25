# Gate 1 · primeira verificação independente

**PASS com uma imprecisão Minor.** A descoberta cega precedeu o acesso ao inventário autoral. Confrontei as 40 linhas de reviews/discovery.md, a proposta autoral, reconciliation.md e a decisão independente reviews/scope.md com os arquivos ADR-001 a ADR-050 em records. Para cada arquivo li identificação, estado, impacto, decisão observada e referências. Conferi existência dos destinos e limites dos intervalos de linhas em Evidências e confrontei as escolhas com os artefatos da descoberta e amostras adicionais dos originais. Não recertifiquei a aplicação nem atribuí cobertura a explicações históricas desacompanhadas de escolha observável.

## Contagem

- Alto impacto documentado em 001–008, 010–015, 017, 019, 020, 022–027, 029–032, 034, 038–041 e 047. São 33/33 = 100%.
- Médio impacto documentado em 009, 016, 018, 021, 028, 033, 035–037, 042–046 e 048–050. São 17/17.
- Total de escolhas distintas com evidência identificável de 50/50 = 100%. Critérios mínimos de 100% e 95% atendidos.

## Controle qualitativo

- Não identifiquei omissão relevante nem distinção de impacto pendente. A topologia anterior em 002 é verificável por architecture1.md mesmo sem o primeiro JSON. Os registros 003, 004, 038 e 039 distinguem fronteiras do apartamento, contrato, regras de seleção por zona e complementos verticais no cliente.
- Sem duplicação ou fragmentação significativa. 012 e 050 documentam mudança efetiva de projeção de sombras em history/r12/scene.js 588 e history/r13/scene.js 628. 015, 041 e 042 separam oclusão por profundidade, sincronização de configuração e marcas de contato. 024 preserva a escala de persianas e cortinas e a animação de portas, conforme app.js 137–146. 044 isola o antigo comportamento incompatível com o painel, descrito em history/baseline/technical.md T2.
- As demais políticas substituídas permanecem em 009, 016, 018, 037, 043 e 046. A comparação de history/r6/mirrors.js com mirrors.js 37–50 confirma a mudança de seleção. A de history/r8/app.js 36–65 com app.js 36–78 confirma a troca de vistas altas por seções. A existência de regras implícitas em 026, 038, 039, 047 e 048 é verificável independentemente da motivação histórica.
- Não identifiquei fusão indevida nem decisão trivial contada separadamente. Mantenho a aprovação explícita de reviews/scope.md para tratar erro GLSL, rótulo e obstáculo ausente como defeitos, sem exclusão de escolha independente. Nenhuma linha excluída. Sem defeito Critical, Major ou Moderate no escopo de descoberta.

## G1-01 · Minor · ADR-017

A expressão “Exigir interior com paredes” pode sugerir um teste de posição dentro do apartamento. Em app.js 219 a condição de habilitação é navegação diferente de Model, fora de Study, corte zero e near abaixo de 20. Fly é elegível mesmo fora do contorno, sujeito aos filtros de mirrors.js 37–50. A seleção múltipla e o agrupamento do spa permanecem corretamente identificados e evidenciados, por isso a imprecisão não invalida a contagem. Para encerrar, nomear Walk ou Fly com paredes inteiras e manter os demais filtros, sem implicar teste de pertencimento espacial.
