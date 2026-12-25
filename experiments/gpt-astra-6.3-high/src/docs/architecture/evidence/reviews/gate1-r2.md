# Gate 1 documental · reavaliação independente

**Aprovado. Os três achados menores foram encerrados.** Mantive o [parecer inicial](gate1.md) e a [base de descoberta](discovery.md). Reexaminei as mudanças nos pontos afetados, sem repetir a auditoria integral. A cobertura permanece em 17/17 de alto impacto e 24/24 no total. Não encontrei regressão nesses pontos.

1. **Contagem da grade, encerrado.** [Q1](../../11-quality-attributes.md) separa as entradas da fila dos locais distintos. [X13](../discrepancies.md) preserva a divergência com ADR-023 e o relato original. Conferi o SHA-256 do HTML contra [grid.json](../grid.json) e executei novamente [grid.mjs](../../tools/grid.mjs) em Chrome offline. A saída foi idêntica ao JSON pelo comando de comparação abaixo. O algoritmo de gate1.cjs 11–17 enfileira a origem sem marcá-la. São 196.670 entradas, duas da origem. Com marcação inicial e guarda de linha juntas são 196.669 entradas, uma da origem. Ambas as execuções encontram 196.669 posições distintas e 27 destinos. A recontagem usa o predicado do produto e não certifica a geometria de forma independente.
2. **Inicialização, encerrado.** [S1](../../06-runtime-view.md) agora respeita app.js 9–13. O cliente cria o renderizador, anexa o canvas, chama init(r) e depois cria a câmera e os controles. O aquecimento continua separado.
3. **Responsabilidade de gravação, encerrado.** [Capítulo 05](../../05-building-blocks.md), [fonte F04](../../diagrams/F04.json) e legenda indicam o retorno ao Node. A nova imagem F04.svg.png foi inspecionada em resolução original. As linhas de séries e quadros terminam em Node com JSON e JPEG, respectivamente. Rótulos e setas legíveis e sem cortes. Atribuição compatível com benchmark.mjs 90 e capture.mjs 37.

Comando de reprodução a partir de outputs/docs/architecture, com resultado de comparação vazio e código 0 nesta revisão.

~~~sh
node tools/grid.mjs | diff - evidence/grid.json
~~~
