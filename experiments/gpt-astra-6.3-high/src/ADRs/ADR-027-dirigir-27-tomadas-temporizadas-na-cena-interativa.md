# ADR-027 · Dirigir 27 tomadas temporizadas na cena interativa

**Estado** Accepted · **Impacto** Alto · **Domínio** Tour

## Significância arquitetural

Tempo controlado por ambiente. A escolha afeta imagem, interação, desempenho.

## Contexto

Todos os ambientes devem aparecer com movimentos deliberados e controles de reprodução.

## Critérios de decisão

[brief.md:351-366](evidencias/brief.md#L351-L366) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Se for necessário explicar circulação, acrescentar trechos contínuos pelos corredores.

## Decisão observada

Distribuir 108 segundos nominais por pesos, mover a câmera dentro de cada pose e usar cortes e escurecimentos entre conjuntos. A função aceita outra duração para testes.

## Fundamentação

**Inferida retrospectivamente.** A cobertura dirigida é compatível com a tarefa. Não há registro de comparação com caminho contínuo.

## Concessões

Tempo controlado por ambiente. Em contrapartida, cortes não comprovam travessia física e dt limitado pode alongar reprodução. 

## Consequências e validação

**Parcial.** 6.495 posições passaram pelo teste horizontal técnico. Cinco tomadas começam e cinco terminam com fade. A crítica apontou repetição entre 48 e 56 s do filme.

**Risco residual ou de reintrodução R027.** Amostragem de trajetória e crítica de ritmo. Gatilho para revisão — editar ordem de zonas ou duração.

## Evidências

`app.js:37-93` · `app.js:147-161` · `app.js:220-225` · [technical-current.md](evidencias/technical-current.md) · [visual-current.md](evidencias/visual-current.md) · [ux-current.md](evidencias/ux-current.md)

## Reversibilidade

**Difícil** (estimativa de engenharia). Redefinir trajetórias, teste de colisão e captura. Comparar todas as transições. 

## Relações

- [ADR-022](ADR-022-compartilhar-camera-em-orbita-caminhada-e-voo.md) viabiliza esta decisão · câmera e projeção (direta)
- [ADR-023](ADR-023-resolver-caminhada-com-disco-e-retangulos-por-eixo.md) viabiliza esta decisão · predicado e estado de colisão (direta)
- [ADR-026](ADR-026-coordenar-modulos-mutaveis-por-um-ciclo-de-quadro-unico.md) viabiliza esta decisão · coordenação pelo cliente (direta)
- viabiliza [ADR-032](ADR-032-medir-percursos-de-60-s-por-estilo-com-relogios-separados.md) · função de tomada (direta)
- viabiliza [ADR-035](ADR-035-capturar-a-aplicacao-em-galeria-filme-amostrado-e-demonstracao-de-controles.md) · função de tomada (direta)
- viabiliza [ADR-047](ADR-047-usar-secoes-dirigidas-com-recorte-e-destino-explicito.md) · função de tomada (direta)
- [ADR-038](ADR-038-representar-zonas-por-limites-retangulares-e-poses-ordenadas.md) viabiliza esta decisão · índices e limites (direta)

## Avaliação retrospectiva

A cobertura e os comandos atendem à demonstração. Os cortes repetitivos sacrificam parte da orientação espacial. **Recomendação.** Preservar para apresentação.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Baixa. Inferida retrospectivamente no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Média. Evidência de conjunto ou inspeção de código, sem teste causal isolado.
