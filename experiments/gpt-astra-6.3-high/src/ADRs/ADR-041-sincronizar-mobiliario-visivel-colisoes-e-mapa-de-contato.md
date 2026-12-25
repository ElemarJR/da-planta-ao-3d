# ADR-041 · Sincronizar mobiliário visível, colisões e mapa de contato

**Estado** Accepted · **Impacto** Alto · **Domínio** Cliente

## Significância arquitetural

Troca sem regenerar casca. A escolha afeta fidelidade, imagem, interação, manutenção.

## Contexto

A configuração vazia mantinha sombras residuais no achado T1.

## Critérios de decisão

[brief.md:305-328](evidencias/brief.md#L305-L328) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para editor de layout derivar os três estados de entidades declarativas.

## Decisão observada

Manter móveis em grupo, ignorar caixas loose ao ocultar, trocar máscara e recuperar posição livre quando necessário. Marcenaria fixa continua em cena.

## Fundamentação

**Corroborada pela execução.** O teste T1 liga a segunda máscara à remoção do resíduo. A classificação de itens fixos é interpretativa.

## Concessões

Troca sem regenerar casca. Em contrapartida, uma nova peça pode entrar em só duas das três representações. 

## Consequências e validação

**Teste delimitado.** A soma vermelha mudou de 933512944 para 981953337 e voltou. As cadeiras bloquearam apenas com mobília. Isso não verifica cada acessório.

**Risco residual ou de reintrodução R041.** Teste de alternância de mapa e de bloqueio. Gatilho para revisão — objeto oculto bloquear passagem ou deixar marca.

## Evidências

`app.js:28-35` · `app.js:167` · `scene.js:161` · `scene.js:360-362` · `geometry.js:15-18` · [technical-current.md](evidencias/technical-current.md) · [ux-current.md](evidencias/ux-current.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Derivar grupo, máscara e caixa de um cadastro comum. Repetir alternância sobre posições ocupadas. 

## Relações

- [ADR-007](ADR-007-fundir-malhas-estaticas-por-grupo-e-material.md) viabiliza esta decisão · grupos de malhas (direta)
- [ADR-023](ADR-023-resolver-caminhada-com-disco-e-retangulos-por-eixo.md) viabiliza esta decisão · predicado e estado de colisão (direta)
- viabiliza [ADR-042](ADR-042-combinar-mapas-de-contato-do-piso-e-sombras-analiticas-na-mesa.md) · máscara dependente da configuração (direta)

## Avaliação retrospectiva

A correção reconcilia estado visível e físico nos casos testados. A obrigação de cadastrar cada peça em vários lugares continua onerosa. **Recomendação.** Manter a operação conjunta.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Média. Corroborada pela execução no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
