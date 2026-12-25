# Decisões e confirmação na revisão

Para revisores. Cada linha aponta à coleção preservada e à fonte de confronto. A datação da motivação é a classificação do registro, distinta da confirmação da escolha. Rejected e Superseded referem-se a revisões anteriores. O bloco da matriz indica a responsabilidade equivalente na leitura atual. [Matriz completa](trace.csv) · [Lacunas](discrepancies.md)

|ID|Estado|Motivação|Evidência do mecanismo|
|---|---|---|---|
|[ADR-001](../../../ADRs/ADR-001-manter-pixels-da-imagem-e-estimar-45-px-por-metro.md)|Accepted|Documentada à época|[escala](../../../assumptions.md)|
|[ADR-002](../../../ADRs/ADR-002-representar-o-primeiro-tracado-com-25-zonas-e-30-aberturas.md)|Rejected|Desconhecida|[rejeição](../../../architecture1.md)|
|[ADR-003](../../../ADRs/ADR-003-delimitar-nucleo-fechado-terraco-aberto-e-acessos-revisados.md)|Accepted|Corroborada pela execução|[limites](../../../architecture4.md)|
|[ADR-004](../../../ADRs/ADR-004-gerar-um-contrato-json-ortogonal-em-python.md)|Accepted|Documentada à época|[contrato](../../../model.py#L72-L77)|
|[ADR-005](../../../ADRs/ADR-005-validar-em-projecoes-e-mascaras-antes-do-acabamento.md)|Accepted|Documentada à época|[máscara](../../../verify.py)|
|[ADR-006](../../../ADRs/ADR-006-usar-three-js-sobre-webgl-2-no-chrome.md)|Accepted|Documentada à época|[backend](../../../PLAN.md#L1)|
|[ADR-007](../../../ADRs/ADR-007-fundir-malhas-estaticas-por-grupo-e-material.md)|Accepted|Inferida retrospectivamente|[fusão](../../../scene.js#L704-L708)|
|[ADR-008](../../../ADRs/ADR-008-construir-moveis-e-equipamentos-por-familias-de-malhas-em-javascript.md)|Accepted|Inferida retrospectivamente|[mobiliário](../../../scene.js#L363-L435)|
|[ADR-009](../../../ADRs/ADR-009-gerar-os-padroes-da-baseline-exclusivamente-em-canvas.md)|Superseded|Desconhecida|[padrões](../../../history/baseline/assets.md)|
|[ADR-010](../../../ADRs/ADR-010-combinar-fotos-e-normais-locais-com-texturas-geradas.md)|Accepted|Inferida retrospectivamente|[mapas](../../../atmosphere.js#L1-L15)|
|[ADR-011](../../../ADRs/ADR-011-estender-materiais-fisicos-por-substituicoes-em-glsl.md)|Accepted|Inferida retrospectivamente|[shader](../../../scene.js#L35-L58)|
|[ADR-012](../../../ADRs/ADR-012-combinar-sol-horario-hemisferio-pmrem-e-sombras-em-cache.md)|Accepted|Corroborada pela execução|[sombras](../../../scene.js#L704-L740)|
|[ADR-013](../../../ADRs/ADR-013-calcular-um-campo-bidimensional-de-luz-natural-na-partida.md)|Accepted|Inferida retrospectivamente|[luz-natural](../../../daylight.js)|
|[ADR-014](../../../ADRs/ADR-014-vincular-luminarias-a-zonas-e-somar-contribuicoes-analiticas.md)|Accepted|Inferida retrospectivamente|[luminárias](../../../scene.js#L686-L703)|
|[ADR-015](../../../ADRs/ADR-015-amostrar-profundidade-opaca-para-oclusao-em-tela.md)|Accepted|Inferida retrospectivamente|[profundidade](../../../atmosphere.js#L16-L61)|
|[ADR-016](../../../ADRs/ADR-016-eleger-apenas-o-refletor-mais-proximo-na-r6.md)|Superseded|Desconhecida|[exclusividade](../../../history/r6/mirrors.js)|
|[ADR-017](../../../ADRs/ADR-017-unir-espelhos-do-spa-e-habilitar-reflexoes-elegiveis-sem-recursao.md)|Accepted|Corroborada pela execução|[reflexos](../../../mirrors.js)|
|[ADR-018](../../../ADRs/ADR-018-usar-um-panorama-equiretangular-na-linha-r4r8.md)|Superseded|Desconhecida|[panorama](../../../history/r8/atmosphere.js#L13-L14)|
|[ADR-019](../../../ADRs/ADR-019-compor-baia-parque-e-torres-em-camadas-diurnas-e-noturnas.md)|Accepted|Corroborada pela execução|[paralaxe](../../../harbor.js)|
|[ADR-020](../../../ADRs/ADR-020-aplicar-residence-film-e-study-a-mesma-cena.md)|Accepted|Documentada à época|[tratamentos](../../../scene.js#L717-L740)|
|[ADR-021](../../../ADRs/ADR-021-expor-cortes-globais-e-teto-separado-sobre-uma-base.md)|Accepted|Documentada à época|[cortes](../../../app.js#L28-L35)|
|[ADR-022](../../../ADRs/ADR-022-compartilhar-camera-em-orbita-caminhada-e-voo.md)|Accepted|Inferida retrospectivamente|[câmera](../../../app.js#L97-L109)|
|[ADR-023](../../../ADRs/ADR-023-resolver-caminhada-com-disco-e-retangulos-por-eixo.md)|Accepted|Inferida retrospectivamente|[colisão](../../../geometry.js#L14-L19)|
|[ADR-024](../../../ADRs/ADR-024-animar-folhas-e-tecidos-por-escala-e-sincronizar-o-bloqueio-da-porta.md)|Accepted|Corroborada pela execução|[folha](../../../app.js#L137-L146)|
|[ADR-025](../../../ADRs/ADR-025-sobrepor-raster-svg-e-plano-3d-no-mesmo-registro.md)|Accepted|Inferida retrospectivamente|[registro](../../../app.js#L110-L128)|
|[ADR-026](../../../ADRs/ADR-026-coordenar-modulos-mutaveis-por-um-ciclo-de-quadro-unico.md)|Accepted|Inferida retrospectivamente|[ciclo](../../../app.js#L218-L227)|
|[ADR-027](../../../ADRs/ADR-027-dirigir-27-tomadas-temporizadas-na-cena-interativa.md)|Accepted|Inferida retrospectivamente|[tomadas](../../../app.js#L147-L161)|
|[ADR-028](../../../ADRs/ADR-028-oferecer-resolucao-manual-1x-ou-2x-por-eixo.md)|Accepted|Desconhecida|[resolução](../../../regression/quality.txt)|
|[ADR-029](../../../ADRs/ADR-029-aguardar-recursos-gerenciados-e-aquecer-poses-antes-de-liberar-a-cena.md)|Accepted|Corroborada pela execução|[aquecimento](../../../app.js#L211-L217)|
|[ADR-030](../../../ADRs/ADR-030-incorporar-codigo-e-recursos-em-html-unico-com-esbuild.md)|Accepted|Documentada à época|[incorporação](../../../build.mjs)|
|[ADR-031](../../../ADRs/ADR-031-testar-o-modelo-implantado-com-busca-sondas-e-comandos-reais.md)|Accepted|Documentada à época|[implantação](../../../gate1.cjs)|
|[ADR-032](../../../ADRs/ADR-032-medir-percursos-de-60-s-por-estilo-com-relogios-separados.md)|Accepted|Documentada à época|[relógios](../../../benchmark.mjs)|
|[ADR-033](../../../ADRs/ADR-033-acompanhar-retencao-apos-coleta-e-contar-recursos-em-rotas-repetidas.md)|Accepted|Inferida retrospectivamente|[retenção](../../../check-retention.mjs)|
|[ADR-034](../../../ADRs/ADR-034-submeter-revisoes-a-quatro-avaliacoes-sem-herdar-aprovacao.md)|Accepted|Documentada à época|[rodadas](../../../cycle.sh)|
|[ADR-035](../../../ADRs/ADR-035-capturar-a-aplicacao-em-galeria-filme-amostrado-e-demonstracao-de-controles.md)|Accepted|Documentada à época|[mídia](../../../capture.mjs)|
|[ADR-036](../../../ADRs/ADR-036-registrar-origens-e-distribuir-o-aviso-do-three-junto-ao-pacote.md)|Accepted|Inferida retrospectivamente|[procedência](../../../assets.md)|
|[ADR-037](../../../ADRs/ADR-037-disparar-o-aquecimento-da-r4-sem-esperar-a-imagem-assincrona.md)|Superseded|Desconhecida|[ordem](../../../history/r4/app.js#L166-L178)|
|[ADR-038](../../../ADRs/ADR-038-representar-zonas-por-limites-retangulares-e-poses-ordenadas.md)|Accepted|Desconhecida|[identidade](../../../model.py#L44-L76)|
|[ADR-039](../../../ADRs/ADR-039-extrudar-a-casca-no-cliente-com-convencoes-verticais.md)|Accepted|Inferida retrospectivamente|[elevações](../../../scene.js#L162-L209)|
|[ADR-040](../../../ADRs/ADR-040-organizar-interiores-modernistas-por-materiais-recorrentes-e-identidades-de-quartos.md)|Accepted|Documentada à época|[interiores](../../../design.md)|
|[ADR-041](../../../ADRs/ADR-041-sincronizar-mobiliario-visivel-colisoes-e-mapa-de-contato.md)|Accepted|Corroborada pela execução|[visibilidade](../../../app.js#L167)|
|[ADR-042](../../../ADRs/ADR-042-combinar-mapas-de-contato-do-piso-e-sombras-analiticas-na-mesa.md)|Accepted|Inferida retrospectivamente|[contato](../../../scene.js#L104-L131)|
|[ADR-043](../../../ADRs/ADR-043-construir-predios-procedurais-ao-redor-da-baseline.md)|Superseded|Desconhecida|[volumes](../../../history/baseline/scene.js#L287-L296)|
|[ADR-044](../../../ADRs/ADR-044-transladar-a-caixa-inteira-durante-o-fechamento-parcial-inicial.md)|Superseded|Desconhecida|[pivô](../../../history/baseline/technical.md)|
|[ADR-045](../../../ADRs/ADR-045-combinar-painel-dom-lista-por-tipo-e-acao-por-proximidade.md)|Accepted|Inferida retrospectivamente|[comandos](../../../app.js#L129-L136)|
|[ADR-046](../../../ADRs/ADR-046-elevar-a-camera-e-retirar-teto-nas-tomadas-compactas-de-r8.md)|Superseded|Desconhecida|[tomada-alta](../../../history/r8/app.js#L36-L65)|
|[ADR-047](../../../ADRs/ADR-047-usar-secoes-dirigidas-com-recorte-e-destino-explicito.md)|Accepted|Corroborada pela execução|[seção](../../../app.js#L36-L78)|
|[ADR-048](../../../ADRs/ADR-048-expor-controle-de-quadro-e-inspecao-no-cliente-distribuido.md)|Accepted|Inferida retrospectivamente|[controle](../../../app.js#L227)|
|[ADR-049](../../../ADRs/ADR-049-preservar-versoes-em-diretorios-e-retomar-r8-para-r10.md)|Accepted|Corroborada pela execução|[linhagem](../../../REPORT.md)|
|[ADR-050](../../../ADRs/ADR-050-excluir-a-cobertura-do-grupo-que-projeta-sombras-na-r12.md)|Superseded|Desconhecida|[teto](../../../history/r12/scene.js#L588)|
