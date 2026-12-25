# ADR-006 · Usar Three.js sobre WebGL 2 no Chrome

**Estado** Accepted · **Impacto** Alto · **Domínio** Motor

## Significância arquitetural

Execução local demonstrada. A escolha afeta imagem, desempenho, distribuição.

## Contexto

A preferência era WebGPU com alternativa justificada. Na página em branco da sondagem faltou navigator.gpu.

## Critérios de decisão

[brief.md:32-46](evidencias/brief.md#L32-L46) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

WebGPU era a preferência do brief (linha 37). PLAN.md registra navigator.gpu ausente na página em branco e a justificativa para WebGL2. Benefício esperado além da preferência e testes equivalentes não documentados. A observação não prova indisponibilidade geral.

## Alternativa retrospectiva

Com suporte comprovado comparar uma implementação WebGPU sob o mesmo percurso.

## Decisão observada

Instanciar WebGLRenderer e usar Three 0.188.0, com OrbitControls e consultas de tempo disponíveis no contexto avaliado.

## Fundamentação

**Documentada à época.** O plano cita contexto offline conhecido, malhas fundidas e temporização de GPU.

## Concessões

Execução local demonstrada. Em contrapartida, dependência do backend e das extensões disponíveis. 

## Consequências e validação

**Teste delimitado.** Chrome 159 com ANGLE Metal no Max abriu offline. Não estabelece suporte nos demais navegadores nem superioridade de API.

**Risco residual ou de reintrodução R006.** Sondagem de contexto e benchmark no navegador. Gatilho para revisão — mudar browser, driver ou backend.

## Evidências

[PLAN.md:1](evidencias/PLAN.md#L1) · `package.json` · `package-lock.json` · `app.js:4-12` · [technical-current.md:1-9](evidencias/technical-current.md#L1-L9) · `benchmark.mjs:36-44`

## Reversibilidade

**Difícil** (estimativa de engenharia). Portar materiais, passes, controles e consultas. Revalidar cada tratamento e tempo. 

## Relações

- viabiliza [ADR-007](ADR-007-fundir-malhas-estaticas-por-grupo-e-material.md) · interfaces gráficas ou contexto WebGL (direta)
- viabiliza [ADR-011](ADR-011-estender-materiais-fisicos-por-substituicoes-em-glsl.md) · interfaces gráficas ou contexto WebGL (direta)
- viabiliza [ADR-012](ADR-012-combinar-sol-horario-hemisferio-pmrem-e-sombras-em-cache.md) · interfaces gráficas ou contexto WebGL (direta)
- viabiliza [ADR-015](ADR-015-amostrar-profundidade-opaca-para-oclusao-em-tela.md) · interfaces gráficas ou contexto WebGL (direta)
- viabiliza [ADR-017](ADR-017-unir-espelhos-do-spa-e-habilitar-reflexoes-elegiveis-sem-recursao.md) · interfaces gráficas ou contexto WebGL (direta)
- viabiliza [ADR-022](ADR-022-compartilhar-camera-em-orbita-caminhada-e-voo.md) · interfaces gráficas ou contexto WebGL (direta)
- viabiliza [ADR-032](ADR-032-medir-percursos-de-60-s-por-estilo-com-relogios-separados.md) · interfaces gráficas ou contexto WebGL (direta)

## Avaliação retrospectiva

A execução local confirma viabilidade. A preferência por WebGPU foi tratada com evidência de um único ambiente. **Recomendação.** Repetir a sondagem por ambiente.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Alta. Documentada à época no escopo explicitado acima.
- Alternativas — Média. Contraste registrado, sem matriz completa de opções.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
