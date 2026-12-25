# ADR-031 · Testar o modelo implantado com busca, sondas e comandos reais

**Estado** Accepted · **Impacto** Alto · **Domínio** Validação

## Significância arquitetural

Alcance verificável na versão distribuída. A escolha afeta fidelidade, interação, auditabilidade.

## Contexto

O arquivo publicado precisa representar o mesmo projeto que os scripts leem.

## Critérios de decisão

[brief.md:601-646](evidencias/brief.md#L601-L646) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Acrescentar um oráculo independente de silhueta quando a geometria mudar.

## Decisão observada

Abrir offline, comparar modelo, explorar vizinhos na grade de colisão e verificar boxes, vãos e entradas de UI. Associar a capturas e inspeção visual.

## Fundamentação

**Documentada à época.** O plano exige confronto posterior ao detalhe e testes exploratórios.

## Concessões

Alcance verificável na versão distribuída. Em contrapartida, o próprio predicado da aplicação pode repetir um erro. 

## Consequências e validação

**Teste delimitado.** Sage exigiu sonda adicional. No primeiro R16 a conectividade passou com imagem inválida. A revisão corrigida confirmou os ambientes.

**Risco residual ou de reintrodução R031.** Capturas auditadas e diagnóstico WebGL. Gatilho para revisão — busca passar com cena vazia.

## Evidências

[PLAN.md:3-6](evidencias/PLAN.md#L3-L6) · `cycle.sh` · `gate1.cjs` · `ux.cjs` · [architecture3.md](evidencias/architecture3.md) · [architecture-current.md](evidencias/architecture-current.md) · [ux-current.md](evidencias/ux-current.md) · `regression/gate1.json`

## Reversibilidade

**Moderada** (estimativa de engenharia). Migrar integração do navegador preservando posições de referência. Reintroduzir casos negativos. 

## Relações

- [ADR-023](ADR-023-resolver-caminhada-com-disco-e-retangulos-por-eixo.md) viabiliza esta decisão · predicado e estado de colisão (direta)
- [ADR-024](ADR-024-animar-folhas-e-tecidos-por-escala-e-sincronizar-o-bloqueio-da-porta.md) viabiliza esta decisão · testes de porta (direta)
- [ADR-030](ADR-030-incorporar-codigo-e-recursos-em-html-unico-com-esbuild.md) viabiliza esta decisão · artefato local testado ou inventariado (direta)
- viabiliza [ADR-034](ADR-034-submeter-revisoes-a-quatro-avaliacoes-sem-herdar-aprovacao.md) · evidência de regressão (direta)
- [ADR-048](ADR-048-expor-controle-de-quadro-e-inspecao-no-cliente-distribuido.md) viabiliza esta decisão · controle e inspeção no navegador (direta)
- [ADR-005](ADR-005-validar-em-projecoes-e-mascaras-antes-do-acabamento.md) condiciona esta decisão · duas etapas de alcance (inferida)

## Avaliação retrospectiva

A fidelidade depende também da imagem. A falha de shader torna inadequado aprovar só pela busca. **Recomendação.** Manter os testes.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Alta. Documentada à época no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
