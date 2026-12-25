# ADR-023 · Resolver caminhada com disco e retângulos por eixo

**Estado** Accepted · **Impacto** Alto · **Domínio** Navegação

## Significância arquitetural

Teste reusável e deslizamento junto à parede. A escolha afeta fidelidade, interação, desempenho.

## Contexto

Conectividade e bloqueio de mobiliário precisam acompanhar a planta.

## Critérios de decisão

[brief.md:233-254](evidencias/brief.md#L233-L254) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para desníveis adotar volumes tridimensionais e teste de varredura.

## Decisão observada

Testar disco de raio 8 contra caixas alinhadas e segmentos de portas. Aplicar X e Z sucessivamente e condicionar móveis à visibilidade. Fly ignora os testes.

## Fundamentação

**Inferida retrospectivamente.** Reaproveitar a geometria horizontal na busca parece conveniente. A escolha exata do raio é desconhecida.

## Concessões

Teste reusável e deslizamento junto à parede. Em contrapartida, volumes aproximados sem altura e dependência de cadastro. 

## Consequências e validação

**Parcial.** R8 corrigiu floreira e duas mesas omitidas. R16 contou 206 obstáculos e 196.670 posições conectadas. O closet exige manobra precisa.

**Risco residual ou de reintrodução R023.** Sondas de acesso, busca e teste de direção. Gatilho para revisão — novo móvel invadir passagem.

## Evidências

`geometry.js:6-19` · `scene.js:161` · `scene.js:437-440` · `app.js:187-193` · [architecture-current.md](evidencias/architecture-current.md) · [history/r8/ux-current.md](evidencias/history/r8/ux-current.md) · [ux-current.md](evidencias/ux-current.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Trocar predicado, volumes e busca. Testar móveis ligados e desligados, portas parciais e becos. 

## Relações

- [ADR-004](ADR-004-gerar-um-contrato-json-ortogonal-em-python.md) viabiliza esta decisão · dados do modelo (direta)
- [ADR-008](ADR-008-construir-moveis-e-equipamentos-por-familias-de-malhas-em-javascript.md) viabiliza esta decisão · cadastro por solid (direta)
- viabiliza [ADR-024](ADR-024-animar-folhas-e-tecidos-por-escala-e-sincronizar-o-bloqueio-da-porta.md) · predicado e estado de colisão (direta)
- viabiliza [ADR-027](ADR-027-dirigir-27-tomadas-temporizadas-na-cena-interativa.md) · predicado e estado de colisão (direta)
- viabiliza [ADR-031](ADR-031-testar-o-modelo-implantado-com-busca-sondas-e-comandos-reais.md) · predicado e estado de colisão (direta)
- viabiliza [ADR-041](ADR-041-sincronizar-mobiliario-visivel-colisoes-e-mapa-de-contato.md) · predicado e estado de colisão (direta)
- [ADR-001](ADR-001-manter-pixels-da-imagem-e-estimar-45-px-por-metro.md) condiciona esta decisão · escala altera raio físico (inferida)

## Avaliação retrospectiva

A circulação foi demonstrada dentro do modelo aproximado. O caminho estreito torna a margem de erro relevante para a primeira prioridade. **Recomendação.** Preservar para piso único.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
