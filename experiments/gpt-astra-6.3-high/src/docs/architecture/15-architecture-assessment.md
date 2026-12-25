# 15 · Avaliação arquitetural

Para decisão de investimento. Este é o juízo sobre o produto demonstrado, independente da avaliação da documentação.

**O desenho funciona melhor como uma aplicação autoral para uma planta fixa.** Um modelo pequeno, um documento executável e uma cena compartilhada tornam a visita fácil de distribuir e de conferir. A simplicidade desaparece quando se tenta trocar o apartamento. A fonte das paredes está fora do motor, mas alturas, guarda, bancada, colisor, contatos, luz e enquadramento não têm uma única unidade de edição.

## O que as evidências permitem recomendar

Ação | Fundamentação | Consequência esperada e limite
---|---|---
Preservar • registro comum, troca de estilo e distribuição | [Fidelidade](../../architecture-current.md), [UX](../../ux-current.md) e [rebuild](../../technical-current.md) sustentam [ADR-004](../../ADRs/ADR-004-gerar-um-contrato-json-ortogonal-em-python.md), [ADR-020](../../ADRs/ADR-020-aplicar-residence-film-e-study-a-mesma-cena.md) e [ADR-030](../../ADRs/ADR-030-incorporar-codigo-e-recursos-em-html-unico-com-esbuild.md). | Manter comparação e abertura direta. Dados compartilhados ainda exigem um oráculo externo.
Melhorar • verificação e diagnóstico | Em [Sage](../../architecture3.md) as poses passaram antes do box. Na [falha gráfica](../../gate1-initial/architecture.md) o apartamento desapareceu sem invalidar a busca. | Condicionar publicação a sondas internas, imagem útil e programas válidos. Mais tempo de teste, menor risco de aprovar um resultado vazio.
Reconsiderar • luz e materiais | [O parecer visual](../../visual-current.md) aponta vidro pouco convincente e luz uniforme. A solução já reúne campo, sonda, sombra e parcelas locais. | Comparar pares controlados antes de acrescentar novas correções por coordenada. Ganho visual permanece hipótese.
Substituir • referências posicionais em nova planta | [scene.js](../../scene.js#L58-L103) indexa contribuições e [app.js](../../app.js#L148-L155) indexa tomadas. A mesma mudança física passa por dois programas. | Migrar para referências estáveis e derivar parâmetros repetidos reduziria o custo de reordenação. Para uma única versão congelada o investimento pode não compensar.
Investigar • tempo, retenção e portabilidade | [Resultados](../../performance-release.md) são de um Max. Grupo de cinco intervalos lentos em Residence e crescimento de heap têm explicações incompletas. | Medir no Pro e em sessão longa antes de escolher otimização. Separar captura e medição reduz um possível fator de confusão.
Melhorar • rastreabilidade de publicação | [Histórico](../../REPORT.md) preserva R9 e a retomada de R8. Scripts de cópia e nomes repetidos não demonstram autoria ou ordem completa. | Manifesto por pacote com origem e checksums facilitaria recompor aceitação. Não reconstruir retrospectivamente commits inexistentes.

## Juízo sobre tecnologia e fronteiras

O [plano](../../PLAN.md) apresenta justificativa contextual suficiente para WebGL 2. O julgamento de adequação vem da disponibilidade observada e do funcionamento offline, sem prova de superioridade sobre outra API. As fronteiras mais fortes são arquivo de modelo, página compilada e automação externa. A mais fraca é o interior de scene.js, que reúne autoria de móveis, geração de caixa, construção de materiais e iluminação. Essa coesão por apartamento facilita ajustes locais mas penaliza evolução por componente.

O acoplamento mais difícil de justificar para outra planta é manter a posição da mesa simultaneamente na geometria e nos cálculos de luz e sombra. Para este cenário a primeira melhoria seria fazer a mudança descrita em [M1](14-evolution-guide.md) com um teste de equivalência, não iniciar por uma reescrita geral do motor. A documentação pode ser aprovada enquanto permanecem os limites de [Q2 e Q4](11-quality-attributes.md).

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](16-glossary.md)
