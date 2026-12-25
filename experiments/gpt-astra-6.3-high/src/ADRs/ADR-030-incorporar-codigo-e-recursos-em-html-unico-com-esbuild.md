# ADR-030 · Incorporar código e recursos em HTML único com esbuild

**Estado** Accepted · **Impacto** Alto · **Domínio** Entrega

## Significância arquitetural

Abertura direta em disco. A escolha afeta distribuição, carga e tamanho, manutenção.

## Contexto

A demonstração precisa abrir sem rede e sem instalação.

## Critérios de decisão

[brief.md:30-48](evidencias/brief.md#L30-L48) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para atualização frequente considerar ativos versionados servidos localmente.

## Decisão observada

Compilar app.js com módulos e ASSETS, converter materiais e planta em dados base64 e inserir no shell. Distribuir HTML com instruções e licença no ZIP.

## Fundamentação

**Documentada à época.** O plano prevê bundle Node e o procedimento de abertura direta confirma a estratégia offline. A seleção do formato base64 não foi comparada.

## Concessões

Abertura direta em disco. Em contrapartida, reempacotamento integral e custo de decodificação. 

## Consequências e validação

**Teste delimitado.** A auditoria reproduziu bytes e viu só a requisição local. HTML 19.782.278 bytes, ZIP 14.533.649. O ambiente de compilação pode precisar de npm online.

**Risco residual ou de reintrodução R030.** Reprodução de bytes e teste sem rede. Gatilho para revisão — mudar qualquer recurso incorporado.

## Evidências

[PLAN.md:1](evidencias/PLAN.md#L1) · `build.mjs:1-4` · `package-lock.json` · `index.html` · `Forma-offline.zip` · [technical-current.md](evidencias/technical-current.md) · `embedded.json` · [REPORT.md](evidencias/REPORT.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Rever URLs, origem local e instruções. Testar pacote extraído sem rede. 

## Relações

- viabiliza [ADR-031](ADR-031-testar-o-modelo-implantado-com-busca-sondas-e-comandos-reais.md) · artefato local testado ou inventariado (direta)
- viabiliza [ADR-032](ADR-032-medir-percursos-de-60-s-por-estilo-com-relogios-separados.md) · artefato local testado ou inventariado (direta)
- viabiliza [ADR-035](ADR-035-capturar-a-aplicacao-em-galeria-filme-amostrado-e-demonstracao-de-controles.md) · artefato local testado ou inventariado (direta)
- viabiliza [ADR-036](ADR-036-registrar-origens-e-distribuir-o-aviso-do-three-junto-ao-pacote.md) · artefato local testado ou inventariado (direta)
- [ADR-036](ADR-036-registrar-origens-e-distribuir-o-aviso-do-three-junto-ao-pacote.md) condiciona esta decisão · procedência limita redistribuição (inferida)
- [ADR-029](ADR-029-aguardar-recursos-gerenciados-e-aquecer-poses-antes-de-liberar-a-cena.md) entra em tensão com esta decisão · prontidão após decodificação (inferida)

## Avaliação retrospectiva

A distribuição direta cumpre a meta de execução no ambiente avaliado. O tamanho adicional é aceitável para essa prioridade. **Recomendação.** Manter para demonstração portátil.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Alta. Documentada à época no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
