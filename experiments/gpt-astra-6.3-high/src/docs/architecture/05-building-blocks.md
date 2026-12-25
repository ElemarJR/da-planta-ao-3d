# 05 · Unidades e componentes

Para desenvolvedores que precisam decidir onde alterar uma regra. B1–B4 são processos ou famílias de ferramentas. B5–B11 vivem na mesma página. B12–B13 observam ou comandam a página de fora. Em F04, Chrome devolve séries e imagens a Node. Os scripts Node gravam JSON e JPEG no disco. As interfaces abaixo são nomes do código, não APIs públicas versionadas.

![Unidades executáveis e artefatos de passagem](diagrams/F04.svg)

[F04 · Fonte e interpretação](diagrams/README.md)

## Produção

Bloco e contrato | O que possui, exige e entrega | Limite, falha e qualidade
---|---|---
B1 [model.py](../../model.py#L1-L87) • run, h, v | Python e Pillow usam coordenadas codificadas e raster para gerar model.json, projeção, mistura e corte. Possui as sequências autorais. | Verifica fim crescente por segmento, sem inferir escala automaticamente. Traçado errado propaga erro Q1. [ADR-004](../../ADRs/ADR-004-gerar-um-contrato-json-ortogonal-em-python.md).
B2 [verify.py](../../verify.py), [sections.py](../../sections.py), [route.mjs](../../route.mjs) | Transformam dados em máscaras, vistas e conjuntos alcançáveis. Usam Pillow ou o predicado JS de B6. | Não validam todos os móveis de B7. Uma máscara sem obstáculo pode aceitar passagem falsa. Q1, [ADR-005](../../ADRs/ADR-005-validar-em-projecoes-e-mascaras-antes-do-acabamento.md).
B3 [Mapas](../../materials/) e [aquisição histórica](../../history/r15/fetch.py) | Cor, normais e imagens da cidade ficam no disco. O auxiliar histórico precisa de rede, curl e nomes da API. O inventário registra procedência. | Não decide onde aplicar UV. Mudança de nomes rompe B8. Q2, Q5, [ADR-010](../../ADRs/ADR-010-combinar-fotos-e-normais-locais-com-texturas-geradas.md) e [ADR-036](../../ADRs/ADR-036-registrar-origens-e-distribuir-o-aviso-do-three-junto-ao-pacote.md).
B4 [build.mjs](../../build.mjs) e [publicação](../../../work/publish.sh) | Node e esbuild leem módulos, modelo, shell e B3. Injetam dados, produzem HTML. O script histórico copia artefatos e empacota. | Não gera o JSON nem garante compilação GLSL. Pode publicar modelo desatualizado. Q5, [ADR-030](../../ADRs/ADR-030-incorporar-codigo-e-recursos-em-html-unico-com-esbuild.md) e [ADR-049](../../ADRs/ADR-049-preservar-versoes-em-diretorios-e-retomar-r8-para-r10.md).

## Cliente

![Dependências diretas do controlador e da representação espacial](diagrams/F05.svg)

[F05 · Fonte e interpretação](diagrams/README.md)

**B5 • Estado e interface.** [app.js 9–35,97–210](../../app.js#L97-L210) liga elementos de [shell.html](../../shell.html) à câmera, OrbitControls, índices, hora, corte, seleção, teclas e relógio. navigation muda política, treatment muda estilo e operate muda intenção. ui lê pose e atualiza DOM. O mapa recebe os mesmos segmentos de B6. O controlador não calcula luz por fragmento. Um ID ausente no shell ou uma zona renumerada pode interromper comandos. Q3, [ADR-026](../../ADRs/ADR-026-coordenar-modulos-mutaveis-por-um-ciclo-de-quadro-unico.md) e [ADR-045](../../ADRs/ADR-045-combinar-painel-dom-lista-por-tipo-e-acao-por-proximidade.md).

**B6 • Contrato de circulação.** [geometry.js](../../geometry.js) importa JSON e expõe H, segment, block, obstacles, doors, hits, blocked. As caixas estruturais nascem durante a importação. B7 acrescenta caixas e grupos de folhas. B5 fornece posição e configuração. O predicado não conhece altura, DOM ou aparência. Deixar de passar o estado de móveis testa a configuração errada. Q1 e Q3, [ADR-023](../../ADRs/ADR-023-resolver-caminhada-com-disco-e-retangulos-por-eixo.md) e [ADR-024](../../ADRs/ADR-024-animar-folhas-e-tecidos-por-escala-e-sincronizar-o-bloqueio-da-porta.md).

**B7 • Construção e grupos.** [scene.js 143–210](../../scene.js#L143-L210) aplica transformações, UV e cores. solid registra caixa e marca de contato. O módulo mantém base, shell, roof, furniture e wallArt, referências às lâmpadas e tecidos, materiais e objetos transparentes. O laço [704–708](../../scene.js#L704-L708) funde por grupo e material e limpa os lotes. Detalhes de cama, bancada e assento têm dimensões próprias. Uma primitiva desenhada sem caixa não bloqueia automaticamente. A geometria fundida não conserva uma entidade editável por cadeira. Q1, Q2, Q4, [ADR-007](../../ADRs/ADR-007-fundir-malhas-estaticas-por-grupo-e-material.md), [ADR-008](../../ADRs/ADR-008-construir-moveis-e-equipamentos-por-familias-de-malhas-em-javascript.md) e [ADR-041](../../ADRs/ADR-041-sincronizar-mobiliario-visivel-colisoes-e-mapa-de-contato.md).

![Como materiais, iluminação e passes dividem trabalho](diagrams/F06.svg)

[F06 · Fonte e interpretação](diagrams/README.md)

**B8 • Textura e profundidade.** [atmosphere.js](../../atmosphere.js) transforma ASSETS em texturas, mantém DepthTexture, alvo, vetores e uniformes ambient. prepass usa uma lista de exclusão de B7, material de profundidade e dimensões do buffer real. Restaura o fundo e força os omitidos a visíveis. Não guarda a visibilidade anterior de cada item. Adicionar um omitido que já estava invisível pode surpreender o chamador. Q2 e Q4, [ADR-015](../../ADRs/ADR-015-amostrar-profundidade-opaca-para-oclusao-em-tela.md).

**B9 • Material e luz.** [daylight.js](../../daylight.js) entrega um DataTexture à cena. [scene.js 33–141](../../scene.js#L33-L141) estende MeshStandardMaterial por onBeforeCompile. [init, style e light](../../scene.js#L713-L740) usam o renderizador de B5, trocam mapas e parâmetros de sol, sonda, lâmpadas e névoa. O campo não recebe estado móvel. Alterar o número ou ordem de pontos sem revisar o shader afeta áreas específicas. Q2, [ADR-011](../../ADRs/ADR-011-estender-materiais-fisicos-por-substituicoes-em-glsl.md) a [ADR-014](../../ADRs/ADR-014-vincular-luminarias-a-zonas-e-somar-contribuicoes-analiticas.md) e [ADR-042](../../ADRs/ADR-042-combinar-mapas-de-contato-do-piso-e-sombras-analiticas-na-mesa.md).

**B10 • Reflexo.** [mirrors.js](../../mirrors.js) oferece install a B7 e selectMirror a B5. Mantém a lista de Reflector, atribui alvo por superfície criada, consulta câmera e altera o sinal reflected de B8. A proteção de reentrada e a restauração em finally evitam reflexos recursivos entre os registrados. Não há promessa de continuidade em todo ângulo. Q2 e Q4, [ADR-017](../../ADRs/ADR-017-unir-espelhos-do-spa-e-habilitar-reflexoes-elegiveis-sem-recursao.md).

**B11 • Apresentação externa.** [harbor.js](../../harbor.js) recebe imagens de B8 via B7 e retorna a malha de fundo com uniformes. [pedestal.js](../../pedestal.js) extruda o perímetro para o suporte. light e render controlam quando aparecem. O primeiro não fornece edifícios exploráveis e o segundo não é piso do apartamento. Q2, [ADR-019](../../ADRs/ADR-019-compor-baia-parque-e-torres-em-camadas-diurnas-e-noturnas.md) e [ADR-021](../../ADRs/ADR-021-expor-cortes-globais-e-teto-separado-sobre-uma-base.md).

## Observação e controle

**B12 • Teste e medição.** [gate1.cjs](../../gate1.cjs), [ux.cjs](../../ux.cjs) e [benchmark.mjs](../../benchmark.mjs) controlam Chrome via Playwright, guardam traços, tempos e capturas. A interface de B5 expõe pose, relógio manual, objetos e comandos em window.api e o modelo em inspectModel. Um teste de pose pode contornar os controles que deveria avaliar. Usar também entradas reais. Q1, Q3, Q4, [ADR-031](../../ADRs/ADR-031-testar-o-modelo-implantado-com-busca-sondas-e-comandos-reais.md), [ADR-032](../../ADRs/ADR-032-medir-percursos-de-60-s-por-estilo-com-relogios-separados.md) e [ADR-048](../../ADRs/ADR-048-expor-controle-de-quadro-e-inspecao-no-cliente-distribuido.md).

**B13 • Mídia e relatórios.** [capture.mjs](../../capture.mjs), [demo.mjs](../../demo.mjs), [gallery.py](../../gallery.py) e [compare.py](../../compare.py) consomem o HTML ou capturas e geram JPEG, fluxo para vídeo e índices. Não são parte do orçamento de quadro da página, embora concorrência possa afetar o hospedeiro. Q2 e Q7, [ADR-035](../../ADRs/ADR-035-capturar-a-aplicacao-em-galeria-filme-amostrado-e-demonstracao-de-controles.md).

## Dependências que o desenho de módulos esconde

Não se identificou ciclo de importação entre os módulos locais do cliente. Existe, porém, realimentação de estado. B6 cria portas, B7 instala group nos mesmos registros, B5 altera value e B6 o lê na consulta seguinte. Importar B6 isoladamente deixa incompleta a lista de móveis. B7 também decide forma, efeito de luz e bloqueio. Isso explica por que corrigir uma bancada pode exigir revisão espacial, gráfica e de tempo. Veja [porta em movimento](06-runtime-view.md) e [invariantes de mudança](14-evolution-guide.md).

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](06-runtime-view.md)
