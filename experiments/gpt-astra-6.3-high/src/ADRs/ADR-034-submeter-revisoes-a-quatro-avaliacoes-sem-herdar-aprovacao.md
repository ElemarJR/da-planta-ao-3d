# ADR-034 · Submeter revisões a quatro avaliações sem herdar aprovação

**Estado** Accepted · **Impacto** Alto · **Domínio** Processo

## Significância arquitetural

Falhas ficam rastreáveis. A escolha afeta fidelidade, imagem, interação, desempenho, auditabilidade.

## Contexto

A aceitação separa fidelidade, imagem, uso e desempenho. O pedido posterior reforçou a repetição das verificações.

## Critérios de decisão

[brief.md:543-575](evidencias/brief.md#L543-L575) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para medir pequenas diferenças usar também pares cegos do mesmo enquadramento.

## Decisão observada

Arquivar pareceres por versão, manter falhas e repetir testes e avaliações. O script reúne verificações mas não emite sozinho o juízo independente.

## Fundamentação

**Documentada à época.** Plano e registros exigem conservar falhas e reavaliar o que mudou.

## Concessões

Falhas ficam rastreáveis. Em contrapartida, variação subjetiva e custo de repetir a bateria. 

## Consequências e validação

**Parcial.** R15 Study obteve 9 e R16 8,975. Em R16 arquitetura e UX passaram, imagem falhou e desempenho alvo segue pendente. Nem toda mudança intermediária tem cadeia integral de comandos.

**Risco residual ou de reintrodução R034.** Pareceres separados e histórico. Gatilho para revisão — mudar versão ou juiz.

## Evidências

[PLAN.md:2-7](evidencias/PLAN.md#L2-L7) · [REPORT.md](evidencias/REPORT.md) · `cycle.sh` · [history/r15/visual-current.md](evidencias/history/r15/visual-current.md) · [visual-current.md](evidencias/visual-current.md) · [technical-current.md](evidencias/technical-current.md) · [gate1-initial/architecture.md](evidencias/gate1-initial/architecture.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Migrar pareceres, limiares e identidades de build. Conferir rastros de reprovação. 

## Relações

- [ADR-031](ADR-031-testar-o-modelo-implantado-com-busca-sondas-e-comandos-reais.md) viabiliza esta decisão · evidência de regressão (direta)
- [ADR-035](ADR-035-capturar-a-aplicacao-em-galeria-filme-amostrado-e-demonstracao-de-controles.md) viabiliza esta decisão · revisão visual por amostras (direta)
- [ADR-049](ADR-049-preservar-versoes-em-diretorios-e-retomar-r8-para-r10.md) viabiliza esta decisão · arquivos das rodadas (direta)

## Avaliação retrospectiva

O processo respeitou as prioridades ao manter a reprovação apesar da entrega utilizável. A variação perto do limite exige preservar os números sem arredondamento. **Recomendação.** Preservar os quatro julgamentos.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Alta. Documentada à época no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
