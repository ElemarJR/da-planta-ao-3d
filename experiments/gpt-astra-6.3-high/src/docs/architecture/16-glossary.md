# 16 · Glossário de leitura

Para quem está entrando no projeto. Os nomes abaixo distinguem conceitos próximos que aparecem com sentidos diferentes no código e nos pareceres.

Termo | Sentido local e relação | Ver
---|---|---
ADR | Registro de decisão arquitetural. Accepted indica adoção observada, não aprovação do produto. | [Decisões](12-architectural-decisions.md)
ANGLE e Metal | Camada de tradução gráfica e backend Apple observados no Chrome ensaiado. Não são dependências a instalar pelo visitante. | [Entrega](09-deployment-view.md)
API manual | Funções de window.api que permitem conduzir a cena e suspender avanço automático. inspectModel expõe dados e predicado. | [S8](06-runtime-view.md)
Asset | Recurso visual incorporado ou produzido na sessão. Distinguir imagem de origem, textura na GPU e malha. | [Produção](08-production-pipeline.md)
BIM | Modelagem de informação da construção. O JSON desta experiência não constitui um modelo BIM certificado. | [Dados](07-data-and-domain-model.md)
Bounds e pose | Retângulo de referência e ponto com alvo. O primeiro serve à seleção, o segundo à câmera. | [Dados](07-data-and-domain-model.md)
Build e digest | Arquivo compilado e sua impressão SHA-256. Um parecer só vale no escopo da versão identificada. | [Entrega](09-deployment-view.md)
Canvas, DOM e SVG | Superfície de desenho, árvore de elementos da página e representação vetorial da planta. O desenho 2D não é o grafo 3D. | [Blocos](05-building-blocks.md)
CDP | Chrome DevTools Protocol. Canal usado pelo ensaio para memória e pelo screencast para quadros. | [Produção](08-production-pipeline.md)
Cena e casca | Scene contém grupos, luz e suporte. shell em JS é grupo geométrico. shell.html é o molde do documento. | [Blocos](05-building-blocks.md)
Colisor e loose | Caixa que participa do bloqueio horizontal. A marca loose condiciona a participação à mobília ativa. | [S3](06-runtime-view.md)
Corte e seção | Corte global altera a casca. Seção dirigida usa câmera, plano próximo e destino. Nenhum comprova passagem de uma pessoa. | [S7](06-runtime-view.md)
Campo de luz | Textura de direção, energia e abertura derivada da planta. É diferente do mapa de sombras e do contato do piso. | [Contratos](10-crosscutting-concepts.md)
Gate | Critério independente de aceitação. Os quatro gates originais avaliam o produto. Os da referência avaliam os documentos. | [Qualidade](11-quality-attributes.md)
GLSL e WebGL 2 | Linguagem dos programas de GPU e API gráfica do navegador. Uma ligação inválida pode não produzir exceção JavaScript. | [S2](06-runtime-view.md)
H, XZ e pxPerM | Altura nominal em unidades do desenho, plano horizontal e estimativa de pixels por metro. | [Dados](07-data-and-domain-model.md)
Model, Walk e Fly | Políticas de navegação. Model designa órbita e inspeção, não o JSON nem o estilo Study. | [S3](06-runtime-view.md)
near | Distância do plano próximo da câmera. A seção pode descartar o primeiro plano e afetar elegibilidade de reflexo. | [S7](06-runtime-view.md)
open e value | Intenção booleana e progresso numérico. Nos tecidos a escala alvo aberta é 0,13. Na porta aberta value vale 1. | [S5](06-runtime-view.md)
PMREM e ACES | Ambiente pré-filtrado usado como sonda e curva de mapeamento tonal do Three. Não constituem simulação solar do terreno. | [B9](05-building-blocks.md)
rAF, FPS e p99 | requestAnimationFrame agenda o quadro. FPS é calculado pelo inverso da média. p99 é o percentil 99 da série especificada. | [Tempos](11-quality-attributes.md)
Residence, Film e Study | Tratamentos visuais. Film também é o tratamento escolhido para o vídeo de 60 s, que é outro artefato. | [Estilos](06-runtime-view.md)
run e segment | Trecho axial serializado e função que o transforma em retângulo. Um registro de abertura não corresponde sempre a uma porta. | [Dados](07-data-and-domain-model.md)
Tour | Sequência de 27 tomadas com duração interativa nominal de 108 s. A versão instrumental usa 60 s. | [S7](06-runtime-view.md)
UV e normal | Coordenadas de amostragem da textura e direção de superfície. O mapa de normal modifica a aparência, não o bloqueio. | [B7](05-building-blocks.md)
VRAM | Memória gráfica. Os contadores do motor não medem sua ocupação integral. | [Q8](11-quality-attributes.md)
Whitebox | Base simplificada validada por projeções e cortes antes do detalhamento. Não confundir com Study. | [Produção](08-production-pipeline.md)
Zona | Entrada de rooms, inclusive subespaços de banho e usos em áreas abertas. 27 zonas não significam 27 recintos fechados. | [Dados](07-data-and-domain-model.md)

[Guia](README.md) · [Provas](evidence/inventory.md)
