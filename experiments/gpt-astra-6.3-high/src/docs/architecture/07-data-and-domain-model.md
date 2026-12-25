# 07 · O modelo e suas representações

Para quem altera medidas, circulação ou poses. O ponto de partida é a imagem. Os nomes de cômodo e as dimensões métricas são interpretações. A autoridade depende da pergunta feita.

![Entidades de domínio e identidades durante a sessão](diagrams/F07.svg)

[F07 · Fonte e interpretação](diagrams/README.md)

## Um modelo por apartamento

O [registro serializado](../../model.json) é um objeto JSON, sem classe Apartment ou identificador global. Há 18 vértices de outline, 93 trechos de walls, 42 entradas de openings, 5 retângulos de cores, 13 de columns e 27 entradas ordenadas de rooms. O dado persistente é o arquivo gerado e depois incorporado. O cliente não o regrava. [model.py 1–76](../../model.py#L1-L76) é o lugar de editar o traçado antes de regenerar.

Origem no canto superior esquerdo. X cresce para a direita, Z para baixo e Y para cima no espaço 3D. A altura nominal H = 2,85 × 45 = 128,25 unidades. O olho de Walk a 72 equivale nominalmente a 1,60 m. Os controles operam em valores fracionários. A busca de conectividade amostra centros inteiros. A precisão de duas casas de metres é de apresentação, não de levantamento.

## Do intervalo ao volume

Exemplo literal do registro em ordem de índice. A primeira linha é a única slider e a segunda é rooms[24].

~~~json
["x",960,14,271,403,"slider"]
~~~

~~~json
{"name":"Salon","bounds":[260,771,489,950],"pose":[387,934,355,833],"metres":[5.09,3.98]}
~~~

O eixo identifica o sentido do comprimento. Seguem coordenada constante, espessura, começo, fim e tipo. [geometry.js 3–5](../../geometry.js#L3-L5) transforma em centro e dimensões, trocando os eixos para trechos Z.

~~~js
return axis==='x'?[(a+b)/2+offset,c,b-a,t]:[c,(a+b)/2+offset,t,b-a]
~~~

Na varanda o centro é (337,960), com comprimento 132 e espessura 14. Com value 0,5, a extremidade bloqueada termina em 403 − 0,5 × 132 = 337. No [teste](evidence/probe.json) os pontos (285,960) e (388,960) responderam respectivamente bloqueado e livre. O raio de 8 também considera proximidade da borda. O SVG conserva o vão completo enquanto a malha e a caixa mudam. Essa diferença é intencional na leitura do desenho, não necessariamente erro de sincronização.

![Da representação persistente aos derivados que perdem informação](diagrams/F08.svg)

[F08 · Fonte e interpretação](diagrams/README.md)

## Donos da informação e limites de transformação

Conceito | Representação e identidade | Origem, transformação e invariante
---|---|---
Fonte e medidas | [plan.png](../../plan.png), pxPerM e height | Registro visível governa XZ. Escala por camas, portas e bancadas em [assumptions.md](../../assumptions.md). Sem orientação solar real.
Zona | rooms[i], name, bounds, pose, metres | B1 deriva extensões por diferenças divididas por 45. pose contém origem XZ e alvo XZ. Não é centroide. Bounds podem se sobrepor. Não há lista explícita de adjacências.
Barreiras | walls, openings e caixas [x0,z0,x1,z1] | B6 ignora pass, cria registros móveis de door e slider e bloqueia demais segmentos. Vidros e frentes de elevador continuam barreiras. Núcleos não se tornam salas visitáveis.
Casca e piso | outline, malhas de B7 | [slab](../../scene.js#L162-L185) usa (x,−z) e rotação −π/2 em X. Piso e cobertura usam perímetro. Faixa de madeira tem polígono próprio. Peitoril de janela usa 61 para comprimento inferior a 80 e 7 nos demais. A elevação é inferida.
Móveis e contato | grupos e caixas de sessão | solid acrescenta block e sombra ao construir a cena. loose depende do grupo corrente. Detalhe visível sem solid pode não ter caixa. A fusão perde endereçamento individual.
Peças móveis | referência de objeto em doors ou shades | B6 cria portas com rect, open e value. B7 anexa group e cria tecidos. B5 anima por eixo. A ordem em things também governa seleção por número.
Materiais e ativos | chave de material, vertex colors, texturas, mats | B3 fornece imagens, B8 decodifica, B7 grava UV por normal e escala. B9 ajusta materiais. O mapa projetado não recupera a topologia anterior à fusão.
Luzes e reflexos | vetor de quatro componentes por zona e lista de superfícies | XYZ localiza contribuição e W governa peso. Há tratamentos especiais por índice. O par do spa compartilha um refletor. Não há identidade persistente por lâmpada decorativa.
Câmera e apresentação | instância PerspectiveCamera, mode, nav, idx, sectionRoom | B5 conserva estado transitório. mode 0/1/2 significa Residence/Film/Study. nav 0/1/2 significa Model/Walk/Fly. Um índice não substitui o outro.
Evidência | digest do HTML, amostras, capturas e pareceres | B12 e B13 persistem observações, nunca estado a restaurar. Um registro sem digest exige conferência de versão adicional.

## O que pode passar despercebido

Recalcular (489−260)/45 confirma 5,09 para Salon. Não verifica o desenho contra o apartamento real. A projeção detecta alinhamento, a busca prova acessibilidade amostrada, e a imagem confirma o que foi renderizado. Mudar a sequência de rooms mantendo os mesmos retângulos pode preservar todos os totais e ainda redirecionar uma luz ou a câmera. Conferir nomes e destinos, além das contagens. Ver [ADR-001](../../ADRs/ADR-001-manter-pixels-da-imagem-e-estimar-45-px-por-metro.md), [ADR-004](../../ADRs/ADR-004-gerar-um-contrato-json-ortogonal-em-python.md), [ADR-038](../../ADRs/ADR-038-representar-zonas-por-limites-retangulares-e-poses-ordenadas.md), [ADR-039](../../ADRs/ADR-039-extrudar-a-casca-no-cliente-com-convencoes-verticais.md) e [mudança M1](14-evolution-guide.md).

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](08-production-pipeline.md)
