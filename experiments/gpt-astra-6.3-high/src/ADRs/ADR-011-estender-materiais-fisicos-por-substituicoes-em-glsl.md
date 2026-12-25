# ADR-011 · Estender materiais físicos por substituições em GLSL

**Estado** Accepted · **Impacto** Alto · **Domínio** Motor

## Significância arquitetural

Flexibilidade de iluminação. A escolha afeta imagem, desempenho, manutenção.

## Contexto

Vidro, realces e oclusão coexistem com materiais padrão do motor.

## Critérios de decisão

[brief.md:162-182](evidencias/brief.md#L162-L182) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para atualizações frequentes comparar uma camada explícita de materiais.

## Decisão observada

Injetar atributos e cálculos em onBeforeCompile de MeshStandardMaterial. Vidro usa transparência e escrita de profundidade desligada.

## Fundamentação

**Inferida retrospectivamente.** Reutilizar o sombreamento padrão enquanto se alteram parcelas locais parece vantajoso. O motivo original não está registrado.

## Concessões

Flexibilidade de iluminação. Em contrapartida, dependência dos trechos internos do motor e risco de falha global. 

## Consequências e validação

**Parcial.** O identificador reservado cast deixou apenas a base no teste inicial R16. Com castDir os 30 programas da sondagem ligaram. Não houve prova de falha por atualização do motor.

**Risco residual ou de reintrodução R011.** Verificação de programas e capturas da cena. Gatilho para revisão — trocar versão do motor ou editar GLSL.

## Evidências

`scene.js:35-58` · `scene.js:119-141` · `scene.js:717-727` · `regression/initial-shader-error.txt` · [gate1-initial/architecture.md](evidencias/gate1-initial/architecture.md) · [technical-current.md](evidencias/technical-current.md) · `motion-water.json`

## Reversibilidade

**Difícil** (estimativa de engenharia). Portar extensões, uniformes e testes. Validar ligações e imagens em todos os estilos. 

## Relações

- [ADR-006](ADR-006-usar-three-js-sobre-webgl-2-no-chrome.md) viabiliza esta decisão · interfaces gráficas ou contexto WebGL (direta)
- [ADR-010](ADR-010-combinar-fotos-e-normais-locais-com-texturas-geradas.md) viabiliza esta decisão · texturas de superfície (direta)
- viabiliza [ADR-013](ADR-013-calcular-um-campo-bidimensional-de-luz-natural-na-partida.md) · integração dos cálculos no material (direta)
- viabiliza [ADR-014](ADR-014-vincular-luminarias-a-zonas-e-somar-contribuicoes-analiticas.md) · integração dos cálculos no material (direta)
- viabiliza [ADR-015](ADR-015-amostrar-profundidade-opaca-para-oclusao-em-tela.md) · integração dos cálculos no material (direta)
- viabiliza [ADR-042](ADR-042-combinar-mapas-de-contato-do-piso-e-sombras-analiticas-na-mesa.md) · integração dos cálculos no material (direta)

## Avaliação retrospectiva

A extensão atende à direção artística, mas a falha mostrou como um efeito de mesa ameaça a própria leitura da arquitetura. **Recomendação.** Isolar o contrato com o motor.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
