# 12 · Decisões como sistema

Para arquitetos que precisam antecipar o alcance de uma alteração. Os [50 registros existentes](../../ADRs/) contêm argumentos e evidências por decisão. O [índice cruzado](evidence/decisions.md) permite partir de qualquer número e ver mecanismo, requisito, prioridade, componente e prova.

![Mapa seletivo das decisões que condicionam outras escolhas](diagrams/F17.svg)

[F17 · Fonte e interpretação](diagrams/README.md)

## A cadeia espacial

[ADR-001](../../ADRs/ADR-001-manter-pixels-da-imagem-e-estimar-45-px-por-metro.md) fixa um registro sem comprovar escala absoluta. [ADR-004](../../ADRs/ADR-004-gerar-um-contrato-json-ortogonal-em-python.md) permite que [ADR-005](../../ADRs/ADR-005-validar-em-projecoes-e-mascaras-antes-do-acabamento.md) teste a base antes da cena. A identidade por posição de [ADR-038](../../ADRs/ADR-038-representar-zonas-por-limites-retangulares-e-poses-ordenadas.md) chega à visita, à luz e ao percurso. A vantagem é repetir coordenadas em vários consumidores. O perigo é que a mesma interpretação errada apareça coerente em todos. A [inversão do vidro de Sage](../../architecture4.md) ilustra como a inspeção de equipamentos complementou a visita a uma pose. A autoridade vertical permanece repartida com [ADR-039](../../ADRs/ADR-039-extrudar-a-casca-no-cliente-com-convencoes-verticais.md).

## A cadeia gráfica

[ADR-006](../../ADRs/ADR-006-usar-three-js-sobre-webgl-2-no-chrome.md) viabiliza a combinação de malhas de [ADR-007](../../ADRs/ADR-007-fundir-malhas-estaticas-por-grupo-e-material.md) e de extensão dos materiais de [ADR-011](../../ADRs/ADR-011-estender-materiais-fisicos-por-substituicoes-em-glsl.md). As soluções de [ADR-012](../../ADRs/ADR-012-combinar-sol-horario-hemisferio-pmrem-e-sombras-em-cache.md) a [ADR-015](../../ADRs/ADR-015-amostrar-profundidade-opaca-para-oclusao-em-tela.md) misturam cálculo prévio, iluminação por região e sinais dependentes da câmera. A vista de [ADR-019](../../ADRs/ADR-019-compor-baia-parque-e-torres-em-camadas-diurnas-e-noturnas.md) e os reflexos de [ADR-017](../../ADRs/ADR-017-unir-espelhos-do-spa-e-habilitar-reflexoes-elegiveis-sem-recursao.md) não oferecem cobertura uniforme em todas as posições. O agrupamento de materiais torna viável aplicar [ADR-020](../../ADRs/ADR-020-aplicar-residence-film-e-study-a-mesma-cena.md) em conjunto, mas cria uma superfície de falha ampla. Uma edição localizada em sombras da mesa atingiu a renderização de muitos elementos quando o compilador rejeitou cast. O [registro da correção](../../ux-current.md) identifica castDir.

## A cadeia de experiência e prova

A coordenação em [ADR-026](../../ADRs/ADR-026-coordenar-modulos-mutaveis-por-um-ciclo-de-quadro-unico.md) permite que câmera, porta e interface usem o mesmo estado. [ADR-023](../../ADRs/ADR-023-resolver-caminhada-com-disco-e-retangulos-por-eixo.md) e [ADR-024](../../ADRs/ADR-024-animar-folhas-e-tecidos-por-escala-e-sincronizar-o-bloqueio-da-porta.md) condicionam a credibilidade do movimento. A planta de [ADR-025](../../ADRs/ADR-025-sobrepor-raster-svg-e-plano-3d-no-mesmo-registro.md) dá uma segunda forma de conferir posição. O passeio [ADR-027](../../ADRs/ADR-027-dirigir-27-tomadas-temporizadas-na-cena-interativa.md) reaproveita a cena, mas corta entre poses e usa seções de [ADR-047](../../ADRs/ADR-047-usar-secoes-dirigidas-com-recorte-e-destino-explicito.md). Congelar o avanço em [ADR-048](../../ADRs/ADR-048-expor-controle-de-quadro-e-inspecao-no-cliente-distribuido.md) beneficia a captura [ADR-035](../../ADRs/ADR-035-capturar-a-aplicacao-em-galeria-filme-amostrado-e-demonstracao-de-controles.md) e a medição [ADR-032](../../ADRs/ADR-032-medir-percursos-de-60-s-por-estilo-com-relogios-separados.md). Esse caminho também pode ocultar erro de entrada. O valor de [ADR-034](../../ADRs/ADR-034-submeter-revisoes-a-quatro-avaliacoes-sem-herdar-aprovacao.md) é combinar provas que falham de maneiras diferentes.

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
