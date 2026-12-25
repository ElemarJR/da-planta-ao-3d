# ADR-028 · Oferecer resolução manual 1× ou 2× por eixo

**Estado** Accepted · **Impacto** Médio · **Domínio** Desempenho

## Significância arquitetural

Resolução explícita e quatro vezes os pixels no máximo. A escolha afeta imagem, desempenho.

## Contexto

A missão exige qualidade máxima e admite adaptação quando apropriada.

## Critérios de decisão

[brief.md:367-387](evidencias/brief.md#L367-L387) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Se o alvo falhar medir adaptação explícita sem alterar a geometria nem mascarar a referência.

## Decisão observada

Dimensionar o buffer pela janela e dobrar ambos os eixos por comando. Não aparece controlador automático no ciclo observado.

## Fundamentação

**Desconhecida.** O critério para dispensar adaptação automática não está documentado.

## Concessões

Resolução explícita e quatro vezes os pixels no máximo. Em contrapartida, risco de sobrecarga em telas amplas. 

## Consequências e validação

**Parcial.** Teste registrou 1920 × 1080, 3840 × 2160 e retorno. O benchmark padrão não valida fluidez máxima. Janelas pequenas podem ficar abaixo de 1080p.

**Risco residual ou de reintrodução R028.** Leitura do buffer nos dois perfis. Gatilho para revisão — trocar monitor ou demonstrar em 2×.

## Evidências

`app.js:9-19` · `app.js:168` · `regression/quality.txt` · [technical-current.md](evidencias/technical-current.md) · [performance-release.md](evidencias/performance-release.md)

## Reversibilidade

**Fácil** (estimativa de engenharia). Alterar resize e alvo de profundidade. Testar buffers, nitidez e custo. 

## Relações

- [ADR-026](ADR-026-coordenar-modulos-mutaveis-por-um-ciclo-de-quadro-unico.md) viabiliza esta decisão · coordenação pelo cliente (direta)
- viabiliza [ADR-015](ADR-015-amostrar-profundidade-opaca-para-oclusao-em-tela.md) · dimensões do alvo (direta)
- entra em tensão com [ADR-032](ADR-032-medir-percursos-de-60-s-por-estilo-com-relogios-separados.md) · medição padrão não cobre 2× (inferida)

## Avaliação retrospectiva

O seletor respeita a transparência de qualidade. A resolução mínima precisa ser aferida na janela usada. **Recomendação.** Conservar o comando.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Não verificada. Desconhecida no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
