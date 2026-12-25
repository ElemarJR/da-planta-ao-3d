# 05 · Unidades e componentes

Para desenvolvedores que precisam decidir onde alterar uma regra. B1–B4 são processos ou famílias de ferramentas. B5–B11 vivem na mesma página. B12–B13 observam ou comandam a página de fora. Em F04, Chrome devolve séries e imagens a Node. Os scripts Node gravam JSON e JPEG no disco. As interfaces abaixo são nomes do código, não APIs públicas versionadas.

![Unidades executáveis e artefatos de passagem](diagrams/F04.svg)

[F04 · Fonte e interpretação](diagrams/README.md)

## Produção

Bloco e contrato | O que possui, exige e entrega | Limite, falha e qualidade
---|---|---
B1 [model.py](../../model.py#L1-L87) • run, h, v | Python e Pillow usam coordenadas codificadas e raster para gerar model.json, projeção, mistura e corte. Possui as sequências autorais. | Verifica fim crescente por segmento, sem inferir escala automaticamente. Traçado errado propaga erro Q1. [ADR-004](evidence/decisions.md#adr-004).
B2 [verify.py](../../verify.py), [sections.py](../../sections.py), [route.mjs](../../route.mjs) | Transformam dados em máscaras, vistas e conjuntos alcançáveis. Usam Pillow ou o predicado JS de B6. | Não validam todos os móveis de B7. Uma máscara sem obstáculo pode aceitar passagem falsa. Q1, [ADR-005](evidence/decisions.md#adr-005).
B3 [Mapas](../../materials/) e [aquisição histórica](../../assets.md) | Cor, normais e imagens da cidade ficam no disco. O auxiliar histórico precisa de rede, curl e nomes da API. O inventário registra procedência. | Não decide onde aplicar UV. Mudança de nomes rompe B8. Q2, Q5, [ADR-010](evidence/decisions.md#adr-010) e [ADR-036](evidence/decisions.md#adr-036).
B4 [build.mjs](../../build.mjs) e [publicação](../../../work/publish.sh) | Node e esbuild leem módulos, modelo, shell e B3. Injetam dados, produzem HTML. O script histórico copia artefatos e empacota. | Não gera o JSON nem garante compilação GLSL. Pode publicar modelo desatualizado. Q5, [ADR-030](evidence/decisions.md#adr-030) e [ADR-049](evidence/decisions.md#adr-049).

## Cliente

![Dependências diretas do controlador e da representação espacial](diagrams/F05.svg)

[F05 · Fonte e interpretação](diagrams/README.md)

**B5 • Estado e interface.** [app.js 9–35,97–210](../../app.js#L97-L210) liga elementos de [shell.html](../../shell.html) à câmera, OrbitControls, índices, hora, corte, seleção, teclas e relógio. navigation muda política, treatment muda estilo e operate muda intenção. ui lê pose e atualiza DOM. O mapa recebe os mesmos segmentos de B6. O controlador não calcula luz por fragmento. Um ID ausente no shell ou uma zona renumerada pode interromper comandos. Q3, [ADR-026](evidence/decisions.md#adr-026) e [ADR-045](evidence/decisions.md#adr-045).

**B6 • Contrato de circulação.** [geometry.js](../../geometry.js) importa JSON e expõe H, segment, block, obstacles, doors, hits, blocked. As caixas estruturais nascem durante a importação. B7 acrescenta caixas e grupos de folhas. B5 fornece posição e configuração. O predicado não conhece altura, DOM ou aparência. Deixar de passar o estado de móveis testa a configuração errada. Q1 e Q3, [ADR-023](evidence/decisions.md#adr-023) e [ADR-024](evidence/decisions.md#adr-024).

**B7 • Construção e grupos.** [scene.js 143–210](../../scene.js#L143-L210) aplica transformações, UV e cores. solid registra caixa e marca de contato. O módulo mantém base, shell, roof, furniture e wallArt, referências às lâmpadas e tecidos, materiais e objetos transparentes. O laço [704–708](../../scene.js#L704-L708) funde por grupo e material e limpa os lotes. Detalhes de cama, bancada e assento têm dimensões próprias. Uma primitiva desenhada sem caixa não bloqueia automaticamente. A geometria fundida não conserva uma entidade editável por cadeira. Q1, Q2, Q4, [ADR-007](evidence/decisions.md#adr-007), [ADR-008](evidence/decisions.md#adr-008) e [ADR-041](evidence/decisions.md#adr-041).

![Como materiais, iluminação e passes dividem trabalho](diagrams/F06.svg)

[F06 · Fonte e interpretação](diagrams/README.md)

**B8 • Textura e profundidade.** [atmosphere.js](../../atmosphere.js) transforma ASSETS em texturas, mantém DepthTexture, alvo, vetores e uniformes ambient. prepass usa uma lista de exclusão de B7, material de profundidade e dimensões do buffer real. Restaura o fundo e força os omitidos a visíveis. Não guarda a visibilidade anterior de cada item. Adicionar um omitido que já estava invisível pode surpreender o chamador. Q2 e Q4, [ADR-015](evidence/decisions.md#adr-015).

**B9 • Material e luz.** [daylight.js](../../daylight.js) entrega um DataTexture à cena. [scene.js 33–141](../../scene.js#L33-L141) estende MeshStandardMaterial por onBeforeCompile. [init, style e light](../../scene.js#L713-L740) usam o renderizador de B5, trocam mapas e parâmetros de sol, sonda, lâmpadas e névoa. O campo não recebe estado móvel. Alterar o número ou ordem de pontos sem revisar o shader afeta áreas específicas. Q2, [ADR-011](evidence/decisions.md#adr-011) a [ADR-014](evidence/decisions.md#adr-014) e [ADR-042](evidence/decisions.md#adr-042).

**B10 • Reflexo.** [mirrors.js](../../mirrors.js) oferece install a B7 e selectMirror a B5. Mantém a lista de Reflector, atribui alvo por superfície criada, consulta câmera e altera o sinal reflected de B8. A proteção de reentrada e a restauração em finally evitam reflexos recursivos entre os registrados. Não há promessa de continuidade em todo ângulo. Q2 e Q4, [ADR-017](evidence/decisions.md#adr-017).

**B11 • Apresentação externa.** [harbor.js](../../harbor.js) recebe imagens de B8 via B7 e retorna a malha de fundo com uniformes. [pedestal.js](../../pedestal.js) extruda o perímetro para o suporte. light e render controlam quando aparecem. O primeiro não fornece edifícios exploráveis e o segundo não é piso do apartamento. Q2, [ADR-019](evidence/decisions.md#adr-019) e [ADR-021](evidence/decisions.md#adr-021).

## Observação e controle

**B12 • Teste e medição.** [gate1.cjs](../../gate1.cjs), [ux.cjs](../../ux.cjs) e [benchmark.mjs](../../benchmark.mjs) controlam Chrome via Playwright, guardam traços, tempos e capturas. A interface de B5 expõe pose, relógio manual, objetos e comandos em window.api e o modelo em inspectModel. Um teste de pose pode contornar os controles que deveria avaliar. Usar também entradas reais. Q1, Q3, Q4, [ADR-031](evidence/decisions.md#adr-031), [ADR-032](evidence/decisions.md#adr-032) e [ADR-048](evidence/decisions.md#adr-048).

**B13 • Mídia e relatórios.** [capture.mjs](../../capture.mjs), [demo.mjs](../../demo.mjs), [gallery.py](../../gallery.py) e [compare.py](../../compare.py) consomem o HTML ou capturas e geram JPEG, fluxo para vídeo e índices. Não são parte do orçamento de quadro da página, embora concorrência possa afetar o hospedeiro. Q2 e Q7, [ADR-035](evidence/decisions.md#adr-035).

## Dependências que o desenho de módulos esconde

Não se identificou ciclo de importação entre os módulos locais do cliente. Existe, porém, realimentação de estado. B6 cria portas, B7 instala group nos mesmos registros, B5 altera value e B6 o lê na consulta seguinte. Importar B6 isoladamente deixa incompleta a lista de móveis. B7 também decide forma, efeito de luz e bloqueio. Isso explica por que corrigir uma bancada pode exigir revisão espacial, gráfica e de tempo. Veja [porta em movimento](06-runtime-view.md) e [invariantes de mudança](14-evolution-guide.md).

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](06-runtime-view.md)
