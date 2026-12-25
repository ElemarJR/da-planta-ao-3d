# Gate 2 · Auditoria independente das evidências e da consistência

Destinatários são responsáveis pela aceitação e manutenção da referência. Objeto da análise é a R16 corrigida, HTML SHA-256 `5a7dc309f5248e3a55e628f99d50057a76cd1fccf31d8b85e1888c637ef3df41`. Fiz a conferência com as fontes do projeto e a referência, sem consultar conclusões de outros revisores da documentação. Os nomes de arquivos do produto abaixo partem de outputs.

## Critério e primeira inspeção

Considerei crítica a fabricação ou identificação errada da entrega. Erro que muda entendimento de uma dependência, decisão ou conclusão de qualidade requer correção antes de aceitar. Falha local de apresentação sem perda de conteúdo tem gravidade menor. Um destino interno quebrado precisa ser resolvido independentemente da gravidade.

A primeira execução de `python3 tools/check.py` na raiz documental passou com 17 módulos, 17 figuras, 50 vínculos de decisão e 797 ocorrências de links locais. `node tools/inspect.mjs` abriu 17 SVGs sem acusar sobreposição de texto ou extrapolação nos testes implementados. A regeneração em memória comparou os SVGs com as fontes JSON. Os testes automáticos não demonstram que o sentido das setas está correto. Conferi as relações de produção, dependência, estado, sequência e implantação com o texto e o código. A revisão gráfica fina não é objeto deste parecer.

**G2-01 · menor.** Em [06, S5](../../06-runtime-view.md), o link do ADR-044 estava envolvido em outro link. O HTML exibia o caminho literal de discrepancies.md. O destino do ADR funcionava. A verificação de existência por expressão regular não detectou o defeito de composição. Pedi remover o invólucro redundante, gerar novamente o consolidado e conferir a frase e o destino. Decisão inicial pendente dessa revisão. Nenhum outro defeito documental material identificado.

## Classificação das afirmações

Usei os identificadores da [matriz](../claims.md). Uma afirmação direta é observável na fonte indicada. Corroboração exige outro artefato ou uma reprodução. Classifico hipóteses separadamente, mesmo quando a motivação registrada parece plausível.

Grupo | Classificação independente e confronto
---|---
E01 | Direta para a ordem em brief.md 13–28 e hipóteses de assumptions.md. A escala real continua sem evidência de levantamento.
E02 e E04 | Diretas em model.json, geometry.js 3–19 e app.js 195–227. Salon é rooms[24]. A slider de 271 a 403 termina em 337 a meio curso. A identificação da seção precede nearest e o retorno manual antecede a atualização de last.
E03 e E10 | Corroboradas por architecture3.md, architecture4.md, gate1-before.json como registro apontado na avaliação de Sage, gate1-initial/architecture.md e technical-current.md. Conectividade não detectou o problema de imagem do build df52feff.
E05 e E11 | Diretas por comparação de history/r6/mirrors.js com mirrors.js 21–50, app.js 219 e scene.js 110,732. R6 atualizava a menor distância. A revisão atual usa limite estrito de 160 e guarda no desenho refletido. ADRs 016 e 017 têm escopos históricos distintos.
E06 e E07 | Procedência declarada em assets.md. Incorporação corroborada por atmosphere.js, build.mjs, inspeção do ZIP e abertura local. O arquivo no ZIP é idêntico byte a byte ao HTML avaliado. START.txt e THREE-LICENSE o acompanham.
E08 e E09 | Pareceres de produto em ux-current.md, visual-current.md e technical-current.md. Conferi os três resultados visuais de 7,925, 8,125 e 8,975. Recalculei a cadência a partir de benchmark-release.json, sem executar novo benchmark.
E12 | Direta em capture.mjs e film.sh. Os 1.800 instantes solicitados e a codificação a 30 quadros por segundo não medem entrega interativa.
E13 | Corroborada por reprodução. O terceiro argumento de blocked explica a diferença entre probe-default.json e probe.json. O ensaio verifica o predicado e a pose nesses pontos. Não prova todos os percursos.
E14 | Inferência justificada pelos índices em app.js 38–83,148–155 e scene.js 58–103,686–703. Não fiz a mutação proposta.

**Sem suporte suficiente** estão a extrapolação ao M3 Pro, precisão física de 1% sem cotas, autorização de divulgação da planta e ausência de vazamento prolongado. Os capítulos 07, 09, 11 e 13 preservam essas limitações. **Contraditas** estão as leituras de um único refletor atual e de 196.670 posições distintas. [X02 e X13](../discrepancies.md) já as distinguem da implementação. Não encontrei alegação material desse tipo apresentada como verificada na narrativa atual.

## Reprodução e coerência entre vistas

- Rodei `node tools/probe.mjs` e `node tools/grid.mjs` em Chrome offline e comparei a saída integral com [probe.json](../probe.json) e [grid.json](../grid.json) por diff. Sem diferenças. Houve somente a requisição de index.html, sem erros registrados. Conferi 206 obstáculos, 14 portas, 27 zonas, 27 pontos de luz e preservação de posição e meio curso nos três tratamentos. Em gate1.cjs 11–17 a origem entra sem marcação. Nas duas execuções da grade há 196.669 posições distintas e 27 poses alcançáveis. A primeira fila contém a origem duas vezes.
- Nas três séries main.frames usei a coluna de intervalo rAF, índice 1. Respectivamente 3.596, 3.601 e 3.601 observações, médias de 16,689, 16,666 e 16,666 ms, p99 de 16,8 ms nas três. Os cinco intervalos acima de 30 ms começam entre 53.164,5 e 53.364,6 ms em Residence. A associação temporal com o comando de 53 s não identifica causa. O contador de 107 geometrias em retention.json pertence a outra série, frente a 108 no benchmark principal.
- README e 01–04 separam a força original da escolha de empacotamento. 05–07 e 10 preservam identidade e direção entre controle, predicado compartilhado e construção da cena. A distinção de modo visual e navegação em 16 é a usada em 06. F05 e F06 representam dependências distintas da sequência de F12. A ordem move, animate, ui e render é consistente com a ressalva temporal de F13.
- 08–09 e F04, F09 e F10 distinguem dependências de autoria, build e visita. O manifesto e o empacotador não dão ao visitante responsabilidade de gerar o JSON. 11–15 associam os resultados às versões e separam medidas de recomendações. O risco de renumeração e a separação entre build e geração voltam às mudanças M1 e M5.
- Conferi estado e qualificação da motivação das 50 linhas de [trace.csv](../trace.csv) contra os respectivos ADRs. Verifiquei nomes de destino dos links de decisão e os 88 IDs únicos do HTML inicial. Não encontrei destinos ausentes no exame de href e src. A árvore de trabalho não apresentou repositório Git. O histórico consultado é de diretórios e relatórios. A auditoria não certifica genealogia de commits nem reconstitui os julgamentos de imagem.

## Reavaliação

A primeira correção desfez o aninhamento e preservou ADR-044. A etiqueta T2 passou a apontar ao registro geral de discrepâncias, onde o leitor não encontrava o ensaio. Solicitei apontar diretamente à linha 16 de technical-current.md. Conferi também os acréscimos de M1 em model.py 77–83 e ux-slider.js 2–9, incluindo a resolução da projeção e os índices 26 e 1. Ao inserir este relatório, uma transcrição literal do sufixo defeituoso no próprio registro foi interpretada como link pelo verificador. Substituí a citação por descrição e repeti o teste com sucesso.

**G2-01 encerrado. Gate 2 APROVADO.** Conferi no Markdown e no HTML regenerado os destinos separados de [T2](../../../../technical-current.md#L16) e ADR-044. A linha citada contém o ensaio de pivô. Revalidei IDs e destinos do HTML. Os dois verificadores passaram novamente. Sem referência interna quebrada, evidência fabricada, afirmação material sem suporte apresentada como fato ou contradição material entre vistas identificada. Saldo de defeitos desta auditoria igual a zero. O aceite diz respeito à integridade documental da revisão examinada e não confere aprovação visual ou técnica ao produto.
