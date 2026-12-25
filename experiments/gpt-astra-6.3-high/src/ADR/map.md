# Como as escolhas se conectam
Cada seta aponta do habilitador ao consumidor. Linhas pontilhadas são pressões inferidas. A numeração corresponde ao [catálogo](catalog.md). O [grafo integral](graph.json) registra pares, natureza e razão. As âncoras são pontos de entrada. Para localizar uma conexão use também a seção de evidência dos dois registros.

~~~mermaid
flowchart LR
 A[001 pixels] --> J[004 JSON]
 B[003 limites] --> J
 J --> V[005 projeção]
 J --> C[023 colisão]
 J --> X[039 casca]
 X -. regras verticais dispersas .-> J
 J --> Z[038 zonas]
 Z --> P[025 mapa]
 Z --> T[027 tour]
 C --> T
 G[006 WebGL2] --> S[011 material]
 G --> M[007 lotes]
 X --> M
 S --> L[014 iluminação]
 S --> O[015 oclusão]
 O --> R[017 reflexos]
 L -. granularidade .-> U[045 painel]
 K[026 cliente] --> N[022 câmera]
 K --> U
 K --> E[020 estilos]
 E --> W[029 aquecimento]
 N --> T
 T --> Q[047 seções]
 Q -. cortes .-> N
 F[019 exterior] -. paralaxe .-> N
 K --> I[048 API]
 I --> D[031 testes]
 I --> H[032 tempos]
 I --> Y[035 captura]
 T --> H
 T --> Y
 D --> A4[034 avaliações]
 Y --> A4
 HTML[030 HTML] --> D
 HTML --> H
~~~

## Políticas substituídas
Aqui a seta significa passagem do anterior ao sucessor, invertendo a relação “substitui” do JSON.

~~~text
002 → 003  limites        009 → 010  mapas         016 → 017  espelhos
043 → 018 → 019  entorno  037 → 029  prontidão     044 → 024  portas
046 → 047  seções         050 → 012  sombra do teto
~~~

A base espacial reúne 001, 004 e 038. A ordem de zonas é um gargalo compartilhado por luz, visita e tomadas. O conjunto 006, 011, 015 e 017 compartilha o estado gráfico. Um programa inválido alcança muitos objetos. Os controles 026 e 048 se reforçam com 031, 032 e 035, mas um erro na câmera compartilhada pode contaminar tanto a apresentação quanto sua prova. O modo de captura manual exige complementar a API com comandos reais.
