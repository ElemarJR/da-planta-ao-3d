# 12 · Decisões como sistema

Para arquitetos que precisam antecipar o alcance de uma alteração. O [índice cruzado](evidence/decisions.md) permite partir de qualquer número e ver mecanismo, requisito, prioridade, componente e prova.

![Mapa seletivo das decisões que condicionam outras escolhas](diagrams/F17.svg)

[F17 · Fonte e interpretação](diagrams/README.md)

## A cadeia espacial

[ADR-001](evidence/decisions.md#adr-001) fixa um registro sem comprovar escala absoluta. [ADR-004](evidence/decisions.md#adr-004) permite que [ADR-005](evidence/decisions.md#adr-005) teste a base antes da cena. A identidade por posição de [ADR-038](evidence/decisions.md#adr-038) chega à visita, à luz e ao percurso. A vantagem é repetir coordenadas em vários consumidores. O perigo é que a mesma interpretação errada apareça coerente em todos. A [inversão do vidro de Sage](../../architecture4.md) ilustra como a inspeção de equipamentos complementou a visita a uma pose. A autoridade vertical permanece repartida com [ADR-039](evidence/decisions.md#adr-039).

## A cadeia gráfica

[ADR-006](evidence/decisions.md#adr-006) viabiliza a combinação de malhas de [ADR-007](evidence/decisions.md#adr-007) e de extensão dos materiais de [ADR-011](evidence/decisions.md#adr-011). As soluções de [ADR-012](evidence/decisions.md#adr-012) a [ADR-015](evidence/decisions.md#adr-015) misturam cálculo prévio, iluminação por região e sinais dependentes da câmera. A vista de [ADR-019](evidence/decisions.md#adr-019) e os reflexos de [ADR-017](evidence/decisions.md#adr-017) não oferecem cobertura uniforme em todas as posições. O agrupamento de materiais torna viável aplicar [ADR-020](evidence/decisions.md#adr-020) em conjunto, mas cria uma superfície de falha ampla. Uma edição localizada em sombras da mesa atingiu a renderização de muitos elementos quando o compilador rejeitou cast. O [registro da correção](../../ux-current.md) identifica castDir.

## A cadeia de experiência e prova

A coordenação em [ADR-026](evidence/decisions.md#adr-026) permite que câmera, porta e interface usem o mesmo estado. [ADR-023](evidence/decisions.md#adr-023) e [ADR-024](evidence/decisions.md#adr-024) condicionam a credibilidade do movimento. A planta de [ADR-025](evidence/decisions.md#adr-025) dá uma segunda forma de conferir posição. O passeio [ADR-027](evidence/decisions.md#adr-027) reaproveita a cena, mas corta entre poses e usa seções de [ADR-047](evidence/decisions.md#adr-047). Congelar o avanço em [ADR-048](evidence/decisions.md#adr-048) beneficia a captura [ADR-035](evidence/decisions.md#adr-035) e a medição [ADR-032](evidence/decisions.md#adr-032). Esse caminho também pode ocultar erro de entrada. O valor de [ADR-034](evidence/decisions.md#adr-034) é combinar provas que falham de maneiras diferentes.

**Meu juízo de impacto.** Se fosse preciso proteger primeiro cinco contratos, escolheria o registro e a escala (001), o contrato geométrico (004), a família de renderização (006), a cena comum (020) e o predicado de passagem (023). A seleção decorre de quantos consumidores e critérios seriam afetados. O processo de verificação (034) torna detectáveis falhas nesses contratos, especialmente quando os testes compartilham o código da aplicação.

## Políticas que perderam vigência

Antes → depois | Alcance da mudança e evidência
---|---
002 → 003 | A hipótese geométrica inicial foi rejeitada. [Correções de aberturas e limites](../../architecture2.md).
009 → 010 e 043 → 018 → 019 | Da geração local de padrões ao híbrido e dos prédios ao panorama e às camadas. [Registro inicial](../../history/baseline/assets.md) e [atual](../../assets.md). A substituição não mede ganho isolado.
016 → 017 | O refletor exclusivo de [R6](../../history/r6/mirrors.js) perdeu espaço para elegibilidade múltipla e geometria conjunta do spa.
037 → 029 | A ordem anterior de aquecimento não impediu a pausa. [T3](../../history/r4/technical-current.md).
044 → 024 | O [colisor inteiro deslocado](../../ux1.md) cedeu ao segmento que encolhe.
046 → 047 | O [teto removido em R8](../../history/r8/app.js#L36-L65) não descreve o recorte atual.
050 → 012 | [R12](../../history/r12/scene.js#L588) excluía a cobertura da sombra e [R13](../../history/r13/scene.js#L628) eliminou a exclusão. Não isola a causa de todas as manchas.

Os registros são posteriores à implementação. A classe de motivação não é uma nota de correção. A existência de um commit, de uma disputa de bibliotecas medida ou de justificativa deliberada para cada valor não pode ser deduzida de código. O [registro de discrepâncias](evidence/discrepancies.md) separa as divergências, as lacunas de ADR e os resultados desconhecidos.

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](13-risks-and-technical-debt.md)
