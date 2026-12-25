# Matriz de afirmações e evidências

Para auditoria. Os caminhos da tabela partem de outputs. Cada grupo E é descrito no [inventário](inventory.md). A [matriz normalizada](trace.csv) contém as demais relações por decisão. Leia-a da esquerda para a direita para investigar impacto ou filtre por risco, qualidade, bloco ou requisito para a consulta inversa. Cada linha é uma associação significativa, não afirma que um ensaio isolou o efeito da decisão. O intervalo de brief.md inclui o contexto e o teste indicado pode abranger a família de requisitos.

ID e natureza | Afirmação ou limite | Fonte focal | Vistas e decisões principais
---|---|---|---
E01 · documental | Relação visual com a planta precede qualidade e cadência. Escala e orientação são hipóteses. | brief.md 13–49, assumptions.md 1–4 | 01,03,07 • 001,003,039
E02 · direta | Uma porta móvel referencia o trecho e o teste encurta o comprimento ativo. | model.json openings, geometry.js 7–19 | 05–07 • 004,023,024,038
E03 · corroborada | A correção de Sage exigiu mirar o interior do box, além de alcançar poses. | architecture3.md, architecture4.md, gate1.cjs 11–17 | 01,08,11 • 005,031
E04 · direta | O quadro retorna cedo em manual. As seções prevalecem na identificação. | app.js 195–227 | 05–07,10 • 026,027,047,048
E05 · direta | O céu e os refletores têm portas de habilitação distintas. Uma vista refletida dispensa a oclusão primária. | app.js 219, mirrors.js 21–50, scene.js 110,732 | 05,06,12 • 015,017,019
E06 · declarada | Mapas e panoramas são insumos locais. A procedência declarada não certifica permissão externa. | assets.md, atmosphere.js 1–15 | 02,08,09 • 010,019,036
E07 · corroborada | A injeção de módulos e imagens resulta no documento autônomo ensaiado. | build.mjs 1–4, technical-current.md, embedded.json | 01,02,09 • 006,030
E08 · pareceres | A aprovação do desktop não resolve a reprovação visual da R16. | ux-current.md, visual-current.md | 03,11,15 • 020,031,034
E09 · medida | P99 de 16,8 ms nas três séries principais de rAF no Max. Não há resultado no Pro. | performance-release.md, timing-audit.json | 09,11,13 • 032,033
E10 · histórica | O erro de compilação deixou passar a busca mas não a inspeção de imagens. | gate1-initial/architecture.md, regression/initial-shader-error.txt, technical-current.md | 04,12,15 • 011,034,042
E11 · retrospectiva | O relato de um espelho exclusivo é histórico. A condição atual aceita vários. | ADRs 016–017, history/r6/mirrors.js, mirrors.js 37–50 | 06,12 • 016,017
E12 · direta | Capturar 1.800 instantes para vídeo não mede quadros ao vivo. | capture.mjs 39–47, film.sh | 08,11 • 027,035
E13 · reprodução pontual | Trocas mantiveram abertura parcial e pose. A leitura de bloqueio precisa receber o estado de mobiliário. | [ensaio](probe.json), [condição original](probe-default.json), [script](../tools/probe.mjs) | 01,06,07,10 • 020,023,024,041
E14 · inferência | Reordenar zonas pode deslocar fonte e tomada simultaneamente. Não se fez mutação na R16. | app.js 47–83,148–155, scene.js 58–103,686–703 | 07,13–15 • 014,027,038

Os cruzamentos P1–P6 remetem à [prioridade principal](../03-architectural-drivers.md), sem excluir forças secundárias. Q7–Q9 são atributos de suporte e restrições, não três novas prioridades. As colunas de risco e mudança apontam ao caso mais próximo para investigar propagação. As recomendações M1–M6 não são componentes da versão atual.
