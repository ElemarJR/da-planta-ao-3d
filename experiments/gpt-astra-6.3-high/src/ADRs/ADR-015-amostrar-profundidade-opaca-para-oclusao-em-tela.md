# ADR-015 · Amostrar profundidade opaca para oclusão em tela

**Estado** Accepted · **Impacto** Alto · **Domínio** Luz

## Significância arquitetural

Contato dependente da geometria visível. A escolha afeta imagem, desempenho, manutenção.

## Contexto

A oclusão deve acompanhar móveis e mudanças de câmera.

## Critérios de decisão

[brief.md:162-182](evidencias/brief.md#L162-L182) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Se houver halos, comparar oclusão em espaço do mundo para elementos fixos.

## Decisão observada

Reusar alvo de profundidade redimensionável e amostrar 28 vezes por fragmento que executa obscurance no passe principal. Remover céu, sobreposição e transparências pertinentes do pré-passe.

## Fundamentação

**Inferida retrospectivamente.** Acompanhar a vista sem pré-calcular todas as configurações é hipótese.

## Concessões

Contato dependente da geometria visível. Em contrapartida, custo por pixel e ausência de oclusores fora da tela. 

## Consequências e validação

**Parcial.** Auditoria de código confirmou o passe padrão. Falta medição isolada e avaliação de bordas em trajetos arbitrários.

**Risco residual ou de reintrodução R015.** Alvo reutilizado e exclusão durante reflexos. Gatilho para revisão — observar halos ou aumento do tempo de GPU.

## Evidências

`atmosphere.js:16-61` · `app.js:219` · `scene.js:110` · [technical-current.md](evidencias/technical-current.md) · [design.md](evidencias/design.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Substituir alvo e leitura no shader. Revalidar espelhos, bordas e máxima resolução. 

## Relações

- [ADR-006](ADR-006-usar-three-js-sobre-webgl-2-no-chrome.md) viabiliza esta decisão · interfaces gráficas ou contexto WebGL (direta)
- [ADR-011](ADR-011-estender-materiais-fisicos-por-substituicoes-em-glsl.md) viabiliza esta decisão · integração dos cálculos no material (direta)
- viabiliza [ADR-017](ADR-017-unir-espelhos-do-spa-e-habilitar-reflexoes-elegiveis-sem-recursao.md) · sinalizador de passagem refletida (direta)
- [ADR-028](ADR-028-oferecer-resolucao-manual-1x-ou-2x-por-eixo.md) viabiliza esta decisão · dimensões do alvo (direta)

## Avaliação retrospectiva

O passe atende ao objetivo de contato em tela. Não há prova de que o custo compense em toda resolução. **Recomendação.** Manter sob medição.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
