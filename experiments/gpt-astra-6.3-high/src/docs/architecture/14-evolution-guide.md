# 14 · Como evoluir a solução

Para quem prepara uma alteração e seu plano de teste. Todo este capítulo é prospectivo. Complexidade é estimativa qualitativa de abrangência, sem previsão de horas.

## Invariantes a proteger

- I1 • Um registro espacial rastreável. O contrato mantém eixos, unidade explícita, orientação, intervalos crescentes e separação entre observação e hipótese.
- I2 • Visível, bloqueado e iluminado precisam concordar com o estado anunciado. Uma janela não vira passagem. Fly e cortes são exceções explícitas. Verificar também área ocupada durante animação.
- I3 • Trocar tratamento preserva geometria, posição e estado de interação. Ao sair de seção, recuperar destino, projeção e entrada. Mudar de navegação pode reposicionar.
- I4 • Uma cena deve servir à visita e à prova. Um relógio conduz o quadro por vez. Testar acesso real e imagem além da API.
- I5 • Arquivo local completo, procedência preservada, identidade vinculada a cada ensaio. Não importar dependências de rede na visita.
- I6 • Comparar qualidade no perfil anunciado. Nunca reduzir resolução silenciosamente nem transferir aprovação entre builds, estilos ou chips.

## M1 · Trocar a planta ou mover o vão da varanda

**Alta.** I1–I5, R1, R2, R4 e R12. Comece por [B1](../../model.py#L1-L76), registre escala, contorno, intervalos e origem. Para mover a slider de z960, revise também mobiliário próximo e a regra de guarda em [B7](../../scene.js#L172-L201). Um trecho classificado como guarda pode ficar errado sem mudar de tipo. Repita projeção, cortes e inspeção antes de detalhar.

O [gerador](../../model.py#L77-L83) mistura a planta RGB com uma projeção de 736 × 1094 pixels. Image.blend exige dimensões iguais. Se a entrada mudar, normalize uma cópia com a transformação usada no traçado ou gere a projeção nas dimensões de entrada. A [sonda da varanda](../../ux-slider.js#L2-L9) fixa a zona 26 e doors[1]. Após reordenar, confira a identidade da zona e localize a folha por tipo e posição antes de testar.

Preserve a correspondência semântica de rooms. Migre poses, índices de shot, hold e path, sectionRoom, luzes especiais, decoração e destinos nas sondas. Para outra resolução, procure 736, 1094, 368, 547 e divisores de 45 em app, daylight, scene, verify, route e gate1. Revise o atlas de contato de 1200, o enquadramento, o pedestal e o alvo solar. Confirme o novo raster em B4. Se surgirem paredes inclinadas, o contrato axial não basta. Versione o esquema, adapte segment, malhas, limites, ray casting da luz, SVG, verificação e colisão juntos. Não aproxime um vão diagonal com uma caixa sem testar sua folga.

Compare exterior inacessível, escadas de recuo, posições e equipamentos internos, vãos abertos e fechados. Recalcule quantidade esperada de zonas e capturas, incluindo o literal “27 spaces”, asserções do benchmark e a sonda de documentação. Atualize permissões, dimensões, fotos e critérios da nova entrada. [ADR-001](../../ADRs/ADR-001-manter-pixels-da-imagem-e-estimar-45-px-por-metro.md), [ADR-004](../../ADRs/ADR-004-gerar-um-contrato-json-ortogonal-em-python.md), [ADR-023](../../ADRs/ADR-023-resolver-caminhada-com-disco-e-retangulos-por-eixo.md), [ADR-038](../../ADRs/ADR-038-representar-zonas-por-limites-retangulares-e-poses-ordenadas.md) e [ADR-039](../../ADRs/ADR-039-extrudar-a-casca-no-cliente-com-convencoes-verticais.md).

## M2 · Acrescentar um tratamento ou alterar o vidro

**Alta.** I2–I6, R3, R5 e R6. Comece em [mat e onBeforeCompile](../../scene.js#L35-L141). Para vidro reveja opacity, depthWrite, cadastro em transparent, exclusão no pré-passe e sombra. Para um quarto estilo, estenda labels, treatment, style, light, uniforms e as condições de cidade e reflexo em render. Não reutilize nav como índice de estilo. Preserve câmera, portas parcialmente abertas, lâmpadas e tecido.

Inclua variante no aquecimento quando pertinente. Audite os laços fixos de três estilos em captura, relatórios, galeria, UX, retenção e benchmark. Teste ligações WebGL e inspecione imagem real, bancada dupla, água, passagem dia/noite e cortes. Compare as nove combinações atuais e todas as novas. Refaça os pareceres por estilo e os tempos. Trocar o motor é ainda mais amplo. O JSON pode permanecer, mas câmera, controles, materiais, passes, alvos, sondas e consultas GPU dependem do backend. [ADR-006](../../ADRs/ADR-006-usar-three-js-sobre-webgl-2-no-chrome.md), [ADR-011](../../ADRs/ADR-011-estender-materiais-fisicos-por-substituicoes-em-glsl.md), [ADR-015](../../ADRs/ADR-015-amostrar-profundidade-opaca-para-oclusao-em-tela.md), [ADR-017](../../ADRs/ADR-017-unir-espelhos-do-spa-e-habilitar-reflexoes-elegiveis-sem-recursao.md) e [ADR-020](../../ADRs/ADR-020-aplicar-residence-film-e-study-a-mesma-cena.md).

## M3 · Mudar a porta ou criar modo de navegação

**Alta.** I1–I4, R4 e R11. Para folha articulada, o campo value linear de [animate](../../app.js#L137-L146) e o segmento de [blocked](../../geometry.js#L14-L19) precisam passar a representar a mesma rotação. Defina pivô e volume varrido. Mantenha a proteção quando o usuário ocupa o vão. Conserve a distinção entre door, slider, tecido e passagem. Revise point, label, F, seleção coletiva, orientação no mapa e atualização de sombras.

Se criar outro controle, revise navigation, move, orbit.enabled, chaves de altura e visibilidade, recuperação de ponteiro e reset. Os testes condicionais usam tanto valores exatos quanto a verdade lógica de nav. Um novo valor não nulo pode acionar movimento ou reflexos indevidos. Verifique retorno de Fly e seção, pausa, fechamentos em 0%, 50% e 100%, as duas pontas, bloqueio com mobília e alternância de estilo. Repita comandos reais e busca. [ADR-022](../../ADRs/ADR-022-compartilhar-camera-em-orbita-caminhada-e-voo.md), [ADR-023](../../ADRs/ADR-023-resolver-caminhada-com-disco-e-retangulos-por-eixo.md), [ADR-024](../../ADRs/ADR-024-animar-folhas-e-tecidos-por-escala-e-sincronizar-o-bloqueio-da-porta.md) e [ADR-045](../../ADRs/ADR-045-combinar-painel-dom-lista-por-tipo-e-acao-por-proximidade.md).

## M4 · Reduzir custo de GPU ou prolongar a sessão

**Média para um passe, alta para mudar o ciclo.** I2–I6, R3, R7 e R8. Reproduza primeiro o perfil [B12](../../benchmark.mjs#L36-L92) isolado, especialmente a volta ao dia em 53 s. Registre rAF, chegada, CPU e GPU separadamente. Se o custo acompanhar resolução, compare uma variável por vez em prepass, obscurance e seleção de refletores. Verifique resize, dimensões de alvos, textura compartilhada, restauração de estado aninhado e invalidação de sombras. Não confunda tempo de compilação inicial com custo sustentado.

Em equipamento inferior, identifique explicitamente o perfil alternativo e preserve o de referência. Refaça [trocas](../../check-switch.mjs), passagens de retenção, inspeção lateral, bordas de oclusão e as três rotas principais. Se introduzir múltiplas sessões, inventarie materiais e alvos compartilhados antes de descartar, remova callbacks e teste perda de contexto. Não há prova de liberação completa hoje. [ADR-012](../../ADRs/ADR-012-combinar-sol-horario-hemisferio-pmrem-e-sombras-em-cache.md), [ADR-015](../../ADRs/ADR-015-amostrar-profundidade-opaca-para-oclusao-em-tela.md), [ADR-017](../../ADRs/ADR-017-unir-espelhos-do-spa-e-habilitar-reflexoes-elegiveis-sem-recursao.md), [ADR-028](../../ADRs/ADR-028-oferecer-resolucao-manual-1x-ou-2x-por-eixo.md), [ADR-029](../../ADRs/ADR-029-aguardar-recursos-gerenciados-e-aquecer-poses-antes-de-liberar-a-cena.md), [ADR-032](../../ADRs/ADR-032-medir-percursos-de-60-s-por-estilo-com-relogios-separados.md) e [ADR-033](../../ADRs/ADR-033-acompanhar-retencao-apos-coleta-e-contar-recursos-em-rotas-repetidas.md).

## M5 · Adotar novo formato de textura ou navegador

**Média a alta.** I4–I6, R9 e R12. [B4](../../build.mjs) trata todo arquivo que não termina em .png como JPEG. [B8](../../atmosphere.js#L1-L15) escolhe extensão pelo nome towers. Mude ambos e o verificador de incorporação. Defina MIME, espaço de cor, normais, UV, dimensões e licença. Um decodificador adicional precisa ser incorporado. Teste falha de carga, prontidão, primeira troca, memória e qualidade dos materiais.

Para novo navegador, confira WebGL 2 em file, decodificação, fullscreen, pointer lock e eventos. O launcher channel chrome, CDP, chamadas de macOS e o encoder de vídeo não são interfaces universais. Adapte os instrumentos sem atribuir falsos tempos GPU quando a extensão faltar. Refaça build em cópia limpa, teste ZIP extraído sem rede, verifique requisições, licenças e hash. Mantenha o ensaio oficial no alvo original. [ADR-006](../../ADRs/ADR-006-usar-three-js-sobre-webgl-2-no-chrome.md), [ADR-010](../../ADRs/ADR-010-combinar-fotos-e-normais-locais-com-texturas-geradas.md), [ADR-030](../../ADRs/ADR-030-incorporar-codigo-e-recursos-em-html-unico-com-esbuild.md) e [ADR-036](../../ADRs/ADR-036-registrar-origens-e-distribuir-o-aviso-do-three-junto-ao-pacote.md).

## M6 · Persistir preferências ou reforçar a validação

**Média.** I1–I5, R2 e R10. Hoje restore recarrega a página. Persistir hora ou estilo exigiria chave versionada por modelo, valores válidos, fallback se o armazenamento local estiver indisponível e limpeza explícita na restauração. Reaplique pelo controlador após aquecimento. Não reative uma pose dentro de móvel restaurado. Teste sessão nova, defaults, armazenamento vedado e migração de índices. Para endurecer a validação, acrescente um oráculo que compare contorno renderizado e raster sem reusar blocked. Use como casos negativos a imagem vazia inicial e a omissão de caixa. [ADR-026](../../ADRs/ADR-026-coordenar-modulos-mutaveis-por-um-ciclo-de-quadro-unico.md), [ADR-031](../../ADRs/ADR-031-testar-o-modelo-implantado-com-busca-sondas-e-comandos-reais.md) e [ADR-048](../../ADRs/ADR-048-expor-controle-de-quadro-e-inspecao-no-cliente-distribuido.md).

## Publicação da mudança

Antes de alterar, registre entrada, digest e falha reproduzível. Para decisão transversal nova, reserve o próximo identificador livre na coleção vigente, registre alternativas realmente ensaiadas e explique a evidência. Se substituir uma política, ligue ambos os registros e conserve o anterior. Atualize visões, exemplos, diagramas, matrizes, critérios e riscos no mesmo conjunto de mudanças. Execute [as verificações documentais](tools/README.md) e compare o hash de referência. Um novo hash exige revisar evidência antes de atualizar a identidade registrada. Execute os quatro gates do produto para alterações significativas e preserve reprovações. Volte ao último pacote identificado se houver regressão impeditiva.

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](15-architecture-assessment.md)
