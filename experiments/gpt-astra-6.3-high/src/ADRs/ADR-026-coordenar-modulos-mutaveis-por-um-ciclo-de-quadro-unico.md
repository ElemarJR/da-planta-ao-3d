# ADR-026 · Coordenar módulos mutáveis por um ciclo de quadro único

**Estado** Accepted · **Impacto** Alto · **Domínio** Cliente

## Significância arquitetural

Estado comum entre controles. A escolha afeta interação, desempenho, manutenção.

## Contexto

Cena, colisões e interface precisam observar os mesmos comandos.

## Critérios de decisão

[brief.md:520-542](evidencias/brief.md#L520-L542) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para segundo apartamento introduzir fábrica de sessão isolada.

## Decisão observada

A importação monta cena e acumula obstáculos. app conserva estado de navegação e tratamento. requestAnimationFrame alterna percurso e movimento e atualiza animação, painel e desenho quando manual está desligado.

## Fundamentação

**Inferida retrospectivamente.** Compartilhar referências parece evitar sincronização externa. Não há comparação de frameworks.

## Concessões

Estado comum entre controles. Em contrapartida, ordem de importação crítica e testes dependentes de efeitos globais. 

## Consequências e validação

**Parcial.** Regressão sem exceções nas combinações. Não há prova de criação de múltiplas instâncias independentes.

**Risco residual ou de reintrodução R026.** Restauração por recarga e testes de combinação. Gatilho para revisão — carregar outro modelo na mesma página.

## Evidências

`app.js:1-27` · `app.js:218-227` · `scene.js:12-15` · `scene.js:143-161` · `scene.js:704-708` · `geometry.js:1-13` · `regression/final.json` · [ux-current.md](evidencias/ux-current.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Extrair inicialização explícita e ciclo descartável. Testar reinício e duplicação de obstáculos. 

## Relações

- viabiliza [ADR-020](ADR-020-aplicar-residence-film-e-study-a-mesma-cena.md) · coordenação pelo cliente (direta)
- viabiliza [ADR-022](ADR-022-compartilhar-camera-em-orbita-caminhada-e-voo.md) · coordenação pelo cliente (direta)
- viabiliza [ADR-024](ADR-024-animar-folhas-e-tecidos-por-escala-e-sincronizar-o-bloqueio-da-porta.md) · coordenação pelo cliente (direta)
- viabiliza [ADR-027](ADR-027-dirigir-27-tomadas-temporizadas-na-cena-interativa.md) · coordenação pelo cliente (direta)
- viabiliza [ADR-028](ADR-028-oferecer-resolucao-manual-1x-ou-2x-por-eixo.md) · coordenação pelo cliente (direta)
- viabiliza [ADR-045](ADR-045-combinar-painel-dom-lista-por-tipo-e-acao-por-proximidade.md) · coordenação pelo cliente (direta)
- viabiliza [ADR-048](ADR-048-expor-controle-de-quadro-e-inspecao-no-cliente-distribuido.md) · coordenação pelo cliente (direta)

## Avaliação retrospectiva

O estado compartilhado atende uma sessão, à custa de preparação implícita difícil de verificar ao ampliar a aplicação. **Recomendação.** Manter um ciclo.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
