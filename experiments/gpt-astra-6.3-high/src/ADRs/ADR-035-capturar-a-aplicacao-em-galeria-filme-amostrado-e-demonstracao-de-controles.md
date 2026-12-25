# ADR-035 · Capturar a aplicação em galeria, filme amostrado e demonstração de controles

**Estado** Accepted · **Impacto** Médio · **Domínio** Evidência

## Significância arquitetural

Comparação repetível. A escolha afeta imagem, interação, auditabilidade.

## Contexto

A avaliação inclui imagens e movimento além de testes interativos.

## Critérios de decisão

[brief.md:966-994](evidencias/brief.md#L966-L994) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para julgar fluidez adicionar capturas ao vivo com telemetria.

## Decisão observada

Controlar poses no Chrome, capturar quadros e codificar com FFmpeg. A demonstração usa screencast CDP. O filme de 60 s amostra o percurso nominal de 108 s.

## Fundamentação

**Documentada à época.** O plano reserva Playwright e FFmpeg para evidência. O motivo de cada reenquadramento é parcial.

## Concessões

Comparação repetível. Em contrapartida, ângulos semelhantes podem esconder defeitos e vídeo não mede cadência real. 

## Consequências e validação

**Parcial.** Nove folhas de 27 zonas foram revistas. Na zona 16 duas tomadas partem do mesmo ponto. O parecer ressalva cobertura angular.

**Risco residual ou de reintrodução R035.** Amostras extras e inspeção técnica das poses. Gatilho para revisão — duas vistas repetirem o mesmo eixo.

## Evidências

[PLAN.md:1](evidencias/PLAN.md#L1) · `capture.mjs` · `film.sh` · `demo.mjs` · `video-check.txt` · [REPORT.md:79-81](evidencias/REPORT.md#L79-L81) · [technical-current.md](evidencias/technical-current.md) · [visual-current.md](evidencias/visual-current.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Recriar calendário de poses, encoder e galeria. Comparar duração e diversidade. 

## Relações

- [ADR-027](ADR-027-dirigir-27-tomadas-temporizadas-na-cena-interativa.md) viabiliza esta decisão · função de tomada (direta)
- [ADR-030](ADR-030-incorporar-codigo-e-recursos-em-html-unico-com-esbuild.md) viabiliza esta decisão · artefato local testado ou inventariado (direta)
- viabiliza [ADR-034](ADR-034-submeter-revisoes-a-quatro-avaliacoes-sem-herdar-aprovacao.md) · revisão visual por amostras (direta)
- [ADR-048](ADR-048-expor-controle-de-quadro-e-inspecao-no-cliente-distribuido.md) viabiliza esta decisão · controle e inspeção no navegador (direta)

## Avaliação retrospectiva

A cobertura ajuda a revisão visual, mas cortes muito próximos reduzem o alcance da evidência. **Recomendação.** Manter amostragem com metadados.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Alta. Documentada à época no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
