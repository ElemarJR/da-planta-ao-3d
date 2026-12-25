# Decisões e confirmação na revisão

Para revisores. Cada linha identifica uma decisão da revisão original e aponta para a evidência correspondente. A datação da motivação é a classificação do registro, distinta da confirmação da escolha. Rejected e Superseded referem-se a revisões anteriores. O bloco da matriz indica a responsabilidade equivalente na leitura atual. [Matriz completa](trace.csv) · [Lacunas](discrepancies.md)

|ID|Estado|Motivação|Evidência do mecanismo|
|---|---|---|---|
|<a id="adr-001"></a>ADR-001|Accepted|Documentada à época|[escala](../../../assumptions.md)|
|<a id="adr-002"></a>ADR-002|Rejected|Desconhecida|[rejeição](../../../architecture1.md)|
|<a id="adr-003"></a>ADR-003|Accepted|Corroborada pela execução|[limites](../../../architecture4.md)|
|<a id="adr-004"></a>ADR-004|Accepted|Documentada à época|[contrato](../../../model.py#L72-L77)|
|<a id="adr-005"></a>ADR-005|Accepted|Documentada à época|[máscara](../../../verify.py)|
|<a id="adr-006"></a>ADR-006|Accepted|Documentada à época|[backend](../../../PLAN.md#L1)|
|<a id="adr-007"></a>ADR-007|Accepted|Inferida retrospectivamente|[fusão](../../../scene.js#L704-L708)|
|<a id="adr-008"></a>ADR-008|Accepted|Inferida retrospectivamente|[mobiliário](../../../scene.js#L363-L435)|
|<a id="adr-009"></a>ADR-009|Superseded|Desconhecida|[padrões](../../../history/baseline/assets.md)|
|<a id="adr-010"></a>ADR-010|Accepted|Inferida retrospectivamente|[mapas](../../../atmosphere.js#L1-L15)|
|<a id="adr-011"></a>ADR-011|Accepted|Inferida retrospectivamente|[shader](../../../scene.js#L35-L58)|
|<a id="adr-012"></a>ADR-012|Accepted|Corroborada pela execução|[sombras](../../../scene.js#L704-L740)|
|<a id="adr-013"></a>ADR-013|Accepted|Inferida retrospectivamente|[luz-natural](../../../daylight.js)|
|<a id="adr-014"></a>ADR-014|Accepted|Inferida retrospectivamente|[luminárias](../../../scene.js#L686-L703)|
|<a id="adr-015"></a>ADR-015|Accepted|Inferida retrospectivamente|[profundidade](../../../atmosphere.js#L16-L61)|
|<a id="adr-016"></a>ADR-016|Superseded|Desconhecida|[exclusividade](../../../history/r6/mirrors.js)|
|<a id="adr-017"></a>ADR-017|Accepted|Corroborada pela execução|[reflexos](../../../mirrors.js)|
|<a id="adr-018"></a>ADR-018|Superseded|Desconhecida|[panorama](../../../history/r8/atmosphere.js#L13-L14)|
|<a id="adr-019"></a>ADR-019|Accepted|Corroborada pela execução|[paralaxe](../../../harbor.js)|
|<a id="adr-020"></a>ADR-020|Accepted|Documentada à época|[tratamentos](../../../scene.js#L717-L740)|
|<a id="adr-021"></a>ADR-021|Accepted|Documentada à época|[cortes](../../../app.js#L28-L35)|
|<a id="adr-022"></a>ADR-022|Accepted|Inferida retrospectivamente|[câmera](../../../app.js#L97-L109)|
|<a id="adr-023"></a>ADR-023|Accepted|Inferida retrospectivamente|[colisão](../../../geometry.js#L14-L19)|
|<a id="adr-024"></a>ADR-024|Accepted|Corroborada pela execução|[folha](../../../app.js#L137-L146)|
|<a id="adr-025"></a>ADR-025|Accepted|Inferida retrospectivamente|[registro](../../../app.js#L110-L128)|
|<a id="adr-026"></a>ADR-026|Accepted|Inferida retrospectivamente|[ciclo](../../../app.js#L218-L227)|
|<a id="adr-027"></a>ADR-027|Accepted|Inferida retrospectivamente|[tomadas](../../../app.js#L147-L161)|
|<a id="adr-028"></a>ADR-028|Accepted|Desconhecida|[resolução](../../../regression/quality.txt)|
|<a id="adr-029"></a>ADR-029|Accepted|Corroborada pela execução|[aquecimento](../../../app.js#L211-L217)|
|<a id="adr-030"></a>ADR-030|Accepted|Documentada à época|[incorporação](../../../build.mjs)|
|<a id="adr-031"></a>ADR-031|Accepted|Documentada à época|[implantação](../../../gate1.cjs)|
|<a id="adr-032"></a>ADR-032|Accepted|Documentada à época|[relógios](../../../benchmark.mjs)|
|<a id="adr-033"></a>ADR-033|Accepted|Inferida retrospectivamente|[retenção](../../../check-retention.mjs)|
|<a id="adr-034"></a>ADR-034|Accepted|Documentada à época|[rodadas](../../../cycle.sh)|
|<a id="adr-035"></a>ADR-035|Accepted|Documentada à época|[mídia](../../../capture.mjs)|
|<a id="adr-036"></a>ADR-036|Accepted|Inferida retrospectivamente|[procedência](../../../assets.md)|
|<a id="adr-037"></a>ADR-037|Superseded|Desconhecida|[ordem](../../../history/r4/app.js#L166-L178)|
|<a id="adr-038"></a>ADR-038|Accepted|Desconhecida|[identidade](../../../model.py#L44-L76)|
|<a id="adr-039"></a>ADR-039|Accepted|Inferida retrospectivamente|[elevações](../../../scene.js#L162-L209)|
|<a id="adr-040"></a>ADR-040|Accepted|Documentada à época|[interiores](../../../design.md)|
|<a id="adr-041"></a>ADR-041|Accepted|Corroborada pela execução|[visibilidade](../../../app.js#L167)|
|<a id="adr-042"></a>ADR-042|Accepted|Inferida retrospectivamente|[contato](../../../scene.js#L104-L131)|
|<a id="adr-043"></a>ADR-043|Superseded|Desconhecida|[volumes](../../../history/baseline/scene.js#L287-L296)|
|<a id="adr-044"></a>ADR-044|Superseded|Desconhecida|[pivô](../../../history/baseline/technical.md)|
|<a id="adr-045"></a>ADR-045|Accepted|Inferida retrospectivamente|[comandos](../../../app.js#L129-L136)|
|<a id="adr-046"></a>ADR-046|Superseded|Desconhecida|[tomada-alta](../../../history/r8/app.js#L36-L65)|
|<a id="adr-047"></a>ADR-047|Accepted|Corroborada pela execução|[seção](../../../app.js#L36-L78)|
|<a id="adr-048"></a>ADR-048|Accepted|Inferida retrospectivamente|[controle](../../../app.js#L227)|
|<a id="adr-049"></a>ADR-049|Accepted|Corroborada pela execução|[linhagem](../../../REPORT.md)|
|<a id="adr-050"></a>ADR-050|Superseded|Desconhecida|[teto](../../../history/r12/scene.js#L588)|
