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

Compare exterior inacessível, escadas de recuo, posições e equipamentos internos, vãos abertos e fechados. Recalcule quantidade esperada de zonas e capturas, incluindo o literal “27 spaces”, asserções do benchmark e a sonda de documentação. Atualize permissões, dimensões, fotos e critérios da nova entrada. [ADR-001](evidence/decisions.md#adr-001), [ADR-004](evidence/decisions.md#adr-004), [ADR-023](evidence/decisions.md#adr-023), [ADR-038](evidence/decisions.md#adr-038) e [ADR-039](evidence/decisions.md#adr-039).

## M2 · Acrescentar um tratamento ou alterar o vidro

**Alta.** I2–I6, R3, R5 e R6. Comece em [mat e onBeforeCompile](../../scene.js#L35-L141). Para vidro reveja opacity, depthWrite, cadastro em transparent, exclusão no pré-passe e sombra. Para um quarto estilo, estenda labels, treatment, style, light, uniforms e as condições de cidade e reflexo em render. Não reutilize nav como índice de estilo. Preserve câmera, portas parcialmente abertas, lâmpadas e tecido.

Inclua variante no aquecimento quando pertinente. Audite os laços fixos de três estilos em captura, relatórios, galeria, UX, retenção e benchmark. Teste ligações WebGL e inspecione imagem real, bancada dupla, água, passagem dia/noite e cortes. Compare as nove combinações atuais e todas as novas. Refaça os pareceres por estilo e os tempos. Trocar o motor é ainda mais amplo. O JSON pode permanecer, mas câmera, controles, materiais, passes, alvos, sondas e consultas GPU dependem do backend. [ADR-006](evidence/decisions.md#adr-006), [ADR-011](evidence/decisions.md#adr-011), [ADR-015](evidence/decisions.md#adr-015), [ADR-017](evidence/decisions.md#adr-017) e [ADR-020](evidence/decisions.md#adr-020).

## M3 · Mudar a porta ou criar modo de navegação

**Alta.** I1–I4, R4 e R11. Para folha articulada, o campo value linear de [animate](../../app.js#L137-L146) e o segmento de [blocked](../../geometry.js#L14-L19) precisam passar a representar a mesma rotação. Defina pivô e volume varrido. Mantenha a proteção quando o usuário ocupa o vão. Conserve a distinção entre door, slider, tecido e passagem. Revise point, label, F, seleção coletiva, orientação no mapa e atualização de sombras.

Se criar outro controle, revise navigation, move, orbit.enabled, chaves de altura e visibilidade, recuperação de ponteiro e reset. Os testes condicionais usam tanto valores exatos quanto a verdade lógica de nav. Um novo valor não nulo pode acionar movimento ou reflexos indevidos. Verifique retorno de Fly e seção, pausa, fechamentos em 0%, 50% e 100%, as duas pontas, bloqueio com mobília e alternância de estilo. Repita comandos reais e busca. [ADR-022](evidence/decisions.md#adr-022), [ADR-023](evidence/decisions.md#adr-023), [ADR-024](evidence/decisions.md#adr-024) e [ADR-045](evidence/decisions.md#adr-045).

## M4 · Reduzir custo de GPU ou prolongar a sessão

**Média para um passe, alta para mudar o ciclo.** I2–I6, R3, R7 e R8. Reproduza primeiro o perfil [B12](../../benchmark.mjs#L36-L92) isolado, especialmente a volta ao dia em 53 s. Registre rAF, chegada, CPU e GPU separadamente. Se o custo acompanhar resolução, compare uma variável por vez em prepass, obscurance e seleção de refletores. Verifique resize, dimensões de alvos, textura compartilhada, restauração de estado aninhado e invalidação de sombras. Não confunda tempo de compilação inicial com custo sustentado.

Em equipamento inferior, identifique explicitamente o perfil alternativo e preserve o de referência. Refaça [trocas](../../check-switch.mjs), passagens de retenção, inspeção lateral, bordas de oclusão e as três rotas principais. Se introduzir múltiplas sessões, inventarie materiais e alvos compartilhados antes de descartar, remova callbacks e teste perda de contexto. Não há prova de liberação completa hoje. [ADR-012](evidence/decisions.md#adr-012), [ADR-015](evidence/decisions.md#adr-015), [ADR-017](evidence/decisions.md#adr-017), [ADR-028](evidence/decisions.md#adr-028), [ADR-029](evidence/decisions.md#adr-029), [ADR-032](evidence/decisions.md#adr-032) e [ADR-033](evidence/decisions.md#adr-033).

## M5 · Adotar novo formato de textura ou navegador

**Média a alta.** I4–I6, R9 e R12. [B4](../../build.mjs) trata todo arquivo que não termina em .png como JPEG. [B8](../../atmosphere.js#L1-L15) escolhe extensão pelo nome towers. Mude ambos e o verificador de incorporação. Defina MIME, espaço de cor, normais, UV, dimensões e licença. Um decodificador adicional precisa ser incorporado. Teste falha de carga, prontidão, primeira troca, memória e qualidade dos materiais.

Para novo navegador, confira WebGL 2 em file, decodificação, fullscreen, pointer lock e eventos. O launcher channel chrome, CDP, chamadas de macOS e o encoder de vídeo não são interfaces universais. Adapte os instrumentos sem atribuir falsos tempos GPU quando a extensão faltar. Refaça build em cópia limpa, teste ZIP extraído sem rede, verifique requisições, licenças e hash. Mantenha o ensaio oficial no alvo original. [ADR-006](evidence/decisions.md#adr-006), [ADR-010](evidence/decisions.md#adr-010), [ADR-030](evidence/decisions.md#adr-030) e [ADR-036](evidence/decisions.md#adr-036).

## M6 · Persistir preferências ou reforçar a validação

**Média.** I1–I5, R2 e R10. Hoje restore recarrega a página. Persistir hora ou estilo exigiria chave versionada por modelo, valores válidos, fallback se o armazenamento local estiver indisponível e limpeza explícita na restauração. Reaplique pelo controlador após aquecimento. Não reative uma pose dentro de móvel restaurado. Teste sessão nova, defaults, armazenamento vedado e migração de índices. Para endurecer a validação, acrescente um oráculo que compare contorno renderizado e raster sem reusar blocked. Use como casos negativos a imagem vazia inicial e a omissão de caixa. [ADR-026](evidence/decisions.md#adr-026), [ADR-031](evidence/decisions.md#adr-031) e [ADR-048](evidence/decisions.md#adr-048).

## Publicação da mudança

Antes de alterar, registre entrada, digest e falha reproduzível. Para decisão transversal nova, reserve o próximo identificador livre na coleção vigente, registre alternativas realmente ensaiadas e explique a evidência. Se substituir uma política, ligue ambos os registros e conserve o anterior. Atualize visões, exemplos, diagramas, matrizes, critérios e riscos no mesmo conjunto de mudanças. Execute [as verificações documentais](tools/README.md) e compare o hash de referência. Um novo hash exige revisar evidência antes de atualizar a identidade registrada. Execute os quatro gates do produto para alterações significativas e preserve reprovações. Volte ao último pacote identificado se houver regressão impeditiva.

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](15-architecture-assessment.md)
