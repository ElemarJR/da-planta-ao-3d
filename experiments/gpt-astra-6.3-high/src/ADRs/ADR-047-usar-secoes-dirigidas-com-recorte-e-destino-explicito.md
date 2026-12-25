# ADR-047 · Usar seções dirigidas com recorte e destino explícito

**Estado** Accepted · **Impacto** Alto · **Domínio** Tour

## Significância arquitetural

Leitura de recintos estreitos. A escolha afeta fidelidade, imagem, interação.

## Contexto

Na R10 nove seções indicavam o recinto da câmera em vez do assunto.

## Critérios de decisão

[brief.md:351-366](evidencias/brief.md#L351-L366) · [prioridades originais](evidencias/brief.md#L13-L28).

## Alternativas consideradas durante a execução

Não foi localizada evidência de uma comparação deliberada entre alternativas. A sequência de implementações não estabelece que tenham sido avaliadas em paralelo.

## Alternativa retrospectiva

Para demonstração estrita de exploração substituir cortes por vistas reproduzíveis em Walk.

## Decisão observada

Guardar sectionRoom, usar near e zoom por tomada e manter teto ao entrar na seção em Walk. Limitar vista urbana e reflexos por near. Ao sair recuperar o destino. A descrição de teto removido em design.md não vale como regra final.

## Fundamentação

**Corroborada pela execução.** O comentário indica atravessar a divisória em primeiro plano. R11 documenta correção de orientação.

## Concessões

Leitura de recintos estreitos. Em contrapartida, aparência que não se reproduz necessariamente na exploração livre, em tensão com a restrição da linha 48. 

## Consequências e validação

**Parcial.** As nove saídas Walk passaram na R11. Em R16 permanece corte menor na moldura de Powder. Não há certificação de equivalência ótica com Walk.

**Risco residual ou de reintrodução R047.** Nome de seção e testes de saída. Gatilho para revisão — alterar plano próximo ou contexto de tomada.

## Evidências

`app.js:36-78` · `app.js:97-108` · `app.js:195-200` · `app.js:219` · [history/r10/ux-current.md](evidencias/history/r10/ux-current.md) · [history/r11/ux-current.md](evidencias/history/r11/ux-current.md) · [ux-current.md](evidencias/ux-current.md) · [design.md](evidencias/design.md)

## Reversibilidade

**Moderada** (estimativa de engenharia). Redefinir poses, zoom, contexto de UI e efeitos por tomada. Repetir saída para cada modo. 

## Relações

- substitui [ADR-046](ADR-046-elevar-a-camera-e-retirar-teto-nas-tomadas-compactas-de-r8.md) · sucessão de política, sem inferir ensaio comparativo (documental)
- [ADR-022](ADR-022-compartilhar-camera-em-orbita-caminhada-e-voo.md) viabiliza esta decisão · câmera e projeção (direta)
- [ADR-027](ADR-027-dirigir-27-tomadas-temporizadas-na-cena-interativa.md) viabiliza esta decisão · função de tomada (direta)
- entra em tensão com [ADR-022](ADR-022-compartilhar-camera-em-orbita-caminhada-e-voo.md) · recorte dirigido não corresponde ao passeio comum (inferida)

## Avaliação retrospectiva

A correção do destino protege orientação. O recorte ainda deve ser distinguido de uma posição acessível sem artifício. **Recomendação.** Manter identificação explícita.

## Confiança na evidência

- Existência — Alta. Escolha identificável nos artefatos citados.
- Motivação — Média. Corroborada pela execução no escopo explicitado acima.
- Alternativas — Não verificada. Falta registro de deliberação.
- Consequências — Alta. Resultado específico registrado em auditoria ou medição.
