# ADR-022 · Compartilhar câmera em órbita, caminhada e voo

**Estado** Accepted · **Impacto** Alto · **Domínio** Navegação

## Significância arquitetural

Troca sem reconstruir cena. A escolha afeta fidelidade, interação, desempenho.

## Contexto

Os modos exigem restrições distintas e recuperação de posição.

## Critérios de decisão

[brief.md:229-283](evidencias/brief.md#L229-L283) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Usar projeção ortográfica própria se a vista superior precisar medir sem paralaxe.

## Decisão observada

OrbitControls governa Model. Walk fixa olho em 72 na entrada, Fly libera altura e colisão. O retorno pode reposicionar. O passo do quadro limita dt a 40 ms. Arrasto e bloqueio de ponteiro orientam a vista.

## Fundamentação

**Inferida retrospectivamente.** PLAN.md documenta a atribuição da navegação a app.js. A hipótese de que a câmera única facilitaria a continuidade é retrospectiva.

## Concessões

Troca sem reconstruir cena. Em contrapartida, risco de herdar zoom e recorte de uma tomada. 

## Consequências e validação

**Parcial.** UX verificou combinações, ponteiro e destinos em Chrome. Gestos físicos de trackpad continuam sem teste.

**Risco residual ou de reintrodução R022.** Retorno para pose livre e restauração de parâmetros. Gatilho para revisão — trocar dispositivo ou observar salto de câmera.

## Evidências

[PLAN.md:5](evidencias/PLAN.md#L5) · `app.js:12-14` · `app.js:94-109` · `app.js:174-193` · `app.js:220-225` · [README.md](evidencias/README.md) · [ux-current.md](evidencias/ux-current.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Separar controladores e transferir projeção e pose. Repetir saídas de seção e retorno de Fly. 

## Relações

- [ADR-001](ADR-001-manter-pixels-da-imagem-e-estimar-45-px-por-metro.md) viabiliza esta decisão · escala e eixos (direta)
- [ADR-006](ADR-006-usar-three-js-sobre-webgl-2-no-chrome.md) viabiliza esta decisão · interfaces gráficas ou contexto WebGL (direta)
- viabiliza [ADR-027](ADR-027-dirigir-27-tomadas-temporizadas-na-cena-interativa.md) · câmera e projeção (direta)
- viabiliza [ADR-047](ADR-047-usar-secoes-dirigidas-com-recorte-e-destino-explicito.md) · câmera e projeção (direta)
- [ADR-026](ADR-026-coordenar-modulos-mutaveis-por-um-ciclo-de-quadro-unico.md) viabiliza esta decisão · coordenação pelo cliente (direta)
- [ADR-047](ADR-047-usar-secoes-dirigidas-com-recorte-e-destino-explicito.md) entra em tensão com esta decisão · recorte dirigido não corresponde ao passeio comum (inferida)
- [ADR-019](ADR-019-compor-baia-parque-e-torres-em-camadas-diurnas-e-noturnas.md) entra em tensão com esta decisão · paralaxe limitada em voo (inferida)

## Avaliação retrospectiva

A continuidade de uso foi observada no desktop. O limite temporal protege o tamanho do passo mas pode perder tempo de simulação. **Recomendação.** Preservar a câmera, separar políticas.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
