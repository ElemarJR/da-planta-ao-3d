# ADR-036 · Registrar origens e distribuir o aviso do Three junto ao pacote

**Estado** Accepted · **Impacto** Médio · **Domínio** Entrega

## Significância arquitetural

Procedência consultável. A escolha afeta distribuição, manutenção, auditabilidade.

## Contexto

O uso e a distribuição dos ativos dependem da origem. A planta conserva atribuição visível.

## Critérios de decisão

[brief.md:42-46](evidencias/brief.md#L42-L46) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Antes de publicação externa exigir comprovação de direitos ou substituir a referência.

## Decisão observada

Distinguir mapas declarados CC0, cidade gerada por IA, geometrias do projeto, biblioteca MIT e imagem fornecida. Incluir o aviso no ZIP.

## Fundamentação

**Inferida retrospectivamente.** A política é compatível com a exigência de licença, sem parecer de direitos específico.

## Concessões

Procedência consultável. Em contrapartida, um inventário não concede permissão pública para a planta. 

## Consequências e validação

**Parcial.** O arquivo e o teste confirmam inclusão técnica. Não há autorização independente de redistribuição da planta nem auditoria jurídica.

**Risco residual ou de reintrodução R036.** Aviso de licença e ressalva no registro. Gatilho para revisão — planejar divulgação pública.

## Evidências

[assets.md](evidencias/assets.md) · `THREE-LICENSE` · `package-lock.json` · `Forma-offline.zip` · `embedded.json`

## Reversibilidade

**Moderada** (estimativa de engenharia). Substituir imagem e vistas derivadas ou registrar permissão. Conferir cópias e créditos. 

## Relações

- [ADR-030](ADR-030-incorporar-codigo-e-recursos-em-html-unico-com-esbuild.md) viabiliza esta decisão · artefato local testado ou inventariado (direta)
- condiciona [ADR-030](ADR-030-incorporar-codigo-e-recursos-em-html-unico-com-esbuild.md) · procedência limita redistribuição (inferida)

## Avaliação retrospectiva

A trilha atende auditoria de origem. A incerteza de redistribuição permanece relevante mesmo com lançamento local funcional. **Recomendação.** Manter a trilha.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
