# Gate 4 · Segunda revisão de M1

**Aprovado. Duas correções confirmadas, nenhuma pendência nas duas observações.** Revi o trecho M1 do [guia de evolução](../../14-evolution-guide.md) por confronto estático com a implementação e os dados atuais.

1. **Dimensões da mistura.** [model.py](../../../../model.py#L77-L83) cria a projeção RGB de 736 × 1094 e converte o PNG para RGB sem redimensioná-lo antes de Image.blend. M1 agora identifica a exigência de dimensões iguais e explica como preservar o registro ao normalizar uma cópia ou gerar a projeção no tamanho da entrada. A lacuna de IMP-01, item 3, está resolvida na orientação.
2. **Identidade da porta.** [ux-slider.js](../../../../ux-slider.js#L2-L9) seleciona a zona 26 e observa doors[1] ao esperar a animação e ler a intenção. Conferi no [modelo](../../../../model.json) que rooms[26] é Terrace. Aplicando a seleção ordenada de [geometry.js](../../../../geometry.js#L7-L11), a segunda folha é a slider em z=960, de x=271 a 403. M1 agora orienta a conferir a zona e identificar a folha por tipo e posição após reordenação. Isso cobre o risco de observar outro objeto.

A [análise cega](impact.md) conserva o SHA-256 registrado no [parecer inicial](gate4.md). Permanecem **5 cenários, 24/25 implicações de alto impacto (96%), 6/6 invariantes críticos**. O reteste avaliou somente as correções documentais, sem implementar os cenários ou recalcular a pontuação.
