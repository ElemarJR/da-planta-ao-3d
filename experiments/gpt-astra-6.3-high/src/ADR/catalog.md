# Catálogo de decisões

Impacto alto para estrutura, prioridades centrais, custo transversal ou dependências extensas. Médio para efeito significativo localizado. Baixo seria periférico e reversível. Nenhuma linha baixa foi aceita. Estado Accepted indica adoção observada, inclusive implícita. Não significa que passou no teste. As indicações de confiança seguem existência, razão histórica, alternativas e efeitos. A verificação abaixo é do produto e tem os limites do respectivo registro. [Índice tabular completo](catalog.csv) · [Critérios e escopo](reconciliation.md)

|Registro|Decisão|Domínio|Estado|Impacto|Atributos|Confiança|Reversão|Verificação|
|---|---|---|---|---|---|---|---|---|
|[ADR-001](records/ADR-001.md)|Manter pixels da imagem e estimar 45 px por metro|Modelo|Accepted|Alto|fidelidade, interação, auditabilidade|Alta / Alta / Não verificada / Alta|Difícil|Parcial|
|[ADR-002](records/ADR-002.md)|Representar o primeiro traçado com 25 zonas e 30 aberturas|Modelo|Rejected|Alto|fidelidade, interação, auditabilidade|Alta / Não verificada / Não verificada / Alta|Moderada|Histórica|
|[ADR-003](records/ADR-003.md)|Delimitar núcleo fechado, terraço aberto e acessos revisados|Modelo|Accepted|Alto|fidelidade, interação, manutenção|Alta / Média / Média / Alta|Difícil|Teste delimitado|
|[ADR-004](records/ADR-004.md)|Gerar um contrato JSON ortogonal em Python|Modelo|Accepted|Alto|fidelidade, interação, manutenção, auditabilidade|Alta / Alta / Não verificada / Média|Difícil|Parcial|
|[ADR-005](records/ADR-005.md)|Validar em projeções e máscaras antes do acabamento|Validação|Accepted|Alto|fidelidade, auditabilidade, manutenção|Alta / Alta / Não verificada / Média|Moderada|Teste delimitado|
|[ADR-006](records/ADR-006.md)|Usar Three.js sobre WebGL 2 no Chrome|Motor|Accepted|Alto|imagem, desempenho, distribuição|Alta / Alta / Média / Média|Difícil|Teste delimitado|
|[ADR-007](records/ADR-007.md)|Fundir malhas estáticas por grupo e material|Motor|Accepted|Alto|imagem, desempenho, manutenção|Alta / Baixa / Não verificada / Média|Difícil|Parcial|
|[ADR-008](records/ADR-008.md)|Construir móveis e equipamentos por famílias de malhas em JavaScript|Interiores|Accepted|Alto|fidelidade, imagem, manutenção|Alta / Baixa / Não verificada / Média|Difícil|Parcial|
|[ADR-009](records/ADR-009.md)|Gerar os padrões da baseline exclusivamente em Canvas|Materiais|Superseded|Médio|imagem, carga e tamanho|Alta / Não verificada / Não verificada / Média|Moderada|Histórica|
|[ADR-010](records/ADR-010.md)|Combinar fotos e normais locais com texturas geradas|Materiais|Accepted|Alto|imagem, distribuição, carga e tamanho|Alta / Baixa / Não verificada / Média|Moderada|Parcial|
|[ADR-011](records/ADR-011.md)|Estender materiais físicos por substituições em GLSL|Motor|Accepted|Alto|imagem, desempenho, manutenção|Alta / Baixa / Não verificada / Alta|Difícil|Parcial|
|[ADR-012](records/ADR-012.md)|Combinar sol horário, hemisfério, PMREM e sombras em cache|Luz|Accepted|Alto|imagem, desempenho, manutenção|Alta / Média / Não verificada / Média|Difícil|Parcial|
|[ADR-013](records/ADR-013.md)|Calcular um campo bidimensional de luz natural na partida|Luz|Accepted|Alto|fidelidade, imagem, desempenho|Alta / Baixa / Não verificada / Média|Moderada|Parcial|
|[ADR-014](records/ADR-014.md)|Vincular luminárias a zonas e somar contribuições analíticas|Luz|Accepted|Alto|imagem, interação, manutenção|Alta / Baixa / Não verificada / Média|Difícil|Parcial|
|[ADR-015](records/ADR-015.md)|Amostrar profundidade opaca para oclusão em tela|Luz|Accepted|Alto|imagem, desempenho, manutenção|Alta / Baixa / Não verificada / Média|Moderada|Parcial|
|[ADR-016](records/ADR-016.md)|Eleger apenas o refletor mais próximo na R6|Reflexos|Superseded|Médio|imagem, desempenho|Alta / Não verificada / Não verificada / Alta|Moderada|Histórica|
|[ADR-017](records/ADR-017.md)|Unir espelhos do spa e habilitar reflexões elegíveis sem recursão|Reflexos|Accepted|Alto|imagem, desempenho, manutenção|Alta / Média / Média / Média|Moderada|Parcial|
|[ADR-018](records/ADR-018.md)|Usar um panorama equiretangular na linha R4–R8|Exterior|Superseded|Médio|imagem, carga e tamanho|Alta / Não verificada / Não verificada / Média|Moderada|Histórica|
|[ADR-019](records/ADR-019.md)|Compor baía, parque e torres em camadas diurnas e noturnas|Exterior|Accepted|Alto|imagem, interação, desempenho, carga e tamanho|Alta / Média / Não verificada / Média|Difícil|Parcial|
|[ADR-020](records/ADR-020.md)|Aplicar Residence, Film e Study à mesma cena|Estilos|Accepted|Alto|fidelidade, imagem, interação|Alta / Alta / Não verificada / Alta|Difícil|Parcial|
|[ADR-021](records/ADR-021.md)|Expor cortes globais e teto separado sobre uma base|Maquete|Accepted|Médio|fidelidade, imagem, interação|Alta / Alta / Não verificada / Média|Moderada|Parcial|
|[ADR-022](records/ADR-022.md)|Compartilhar câmera em órbita, caminhada e voo|Navegação|Accepted|Alto|fidelidade, interação, desempenho|Alta / Baixa / Não verificada / Média|Difícil|Parcial|
|[ADR-023](records/ADR-023.md)|Resolver caminhada com disco e retângulos por eixo|Navegação|Accepted|Alto|fidelidade, interação, desempenho|Alta / Baixa / Não verificada / Alta|Difícil|Parcial|
|[ADR-024](records/ADR-024.md)|Animar folhas e tecidos por escala e sincronizar o bloqueio da porta|Navegação|Accepted|Alto|fidelidade, interação, manutenção|Alta / Média / Média / Alta|Moderada|Teste delimitado|
|[ADR-025](records/ADR-025.md)|Sobrepor raster, SVG e plano 3D no mesmo registro|Planta|Accepted|Alto|fidelidade, interação, auditabilidade|Alta / Baixa / Não verificada / Média|Difícil|Parcial|
|[ADR-026](records/ADR-026.md)|Coordenar módulos mutáveis por um ciclo de quadro único|Cliente|Accepted|Alto|interação, desempenho, manutenção|Alta / Baixa / Não verificada / Média|Difícil|Parcial|
|[ADR-027](records/ADR-027.md)|Dirigir 27 tomadas temporizadas na cena interativa|Tour|Accepted|Alto|imagem, interação, desempenho|Alta / Baixa / Não verificada / Média|Difícil|Parcial|
|[ADR-028](records/ADR-028.md)|Oferecer resolução manual 1× ou 2× por eixo|Desempenho|Accepted|Médio|imagem, desempenho|Alta / Não verificada / Não verificada / Alta|Fácil|Parcial|
|[ADR-029](records/ADR-029.md)|Aguardar recursos gerenciados e aquecer poses antes de liberar a cena|Desempenho|Accepted|Alto|interação, desempenho, carga e tamanho|Alta / Média / Média / Alta|Moderada|Teste delimitado|
|[ADR-030](records/ADR-030.md)|Incorporar código e recursos em HTML único com esbuild|Entrega|Accepted|Alto|distribuição, carga e tamanho, manutenção|Alta / Alta / Não verificada / Alta|Difícil|Teste delimitado|
|[ADR-031](records/ADR-031.md)|Testar o modelo implantado com busca, sondas e comandos reais|Validação|Accepted|Alto|fidelidade, interação, auditabilidade|Alta / Alta / Não verificada / Média|Moderada|Teste delimitado|
|[ADR-032](records/ADR-032.md)|Medir percursos de 60 s por estilo com relógios separados|Validação|Accepted|Alto|desempenho, auditabilidade|Alta / Alta / Não verificada / Alta|Moderada|Parcial|
|[ADR-033](records/ADR-033.md)|Acompanhar retenção após coleta e contar recursos em rotas repetidas|Validação|Accepted|Médio|desempenho, auditabilidade|Alta / Baixa / Não verificada / Alta|Fácil|Parcial|
|[ADR-034](records/ADR-034.md)|Submeter revisões a quatro avaliações sem herdar aprovação|Processo|Accepted|Alto|fidelidade, imagem, interação, desempenho, auditabilidade|Alta / Alta / Não verificada / Alta|Moderada|Parcial|
|[ADR-035](records/ADR-035.md)|Capturar a aplicação em galeria, filme amostrado e demonstração de controles|Evidência|Accepted|Médio|imagem, interação, auditabilidade|Alta / Alta / Não verificada / Média|Moderada|Parcial|
|[ADR-036](records/ADR-036.md)|Registrar origens e distribuir o aviso do Three junto ao pacote|Entrega|Accepted|Médio|distribuição, manutenção, auditabilidade|Alta / Baixa / Não verificada / Média|Moderada|Parcial|
|[ADR-037](records/ADR-037.md)|Disparar o aquecimento da R4 sem esperar a imagem assíncrona|Desempenho|Superseded|Médio|interação, desempenho, carga e tamanho|Alta / Não verificada / Não verificada / Alta|Fácil|Histórica|
|[ADR-038](records/ADR-038.md)|Representar zonas por limites retangulares e poses ordenadas|Modelo|Accepted|Alto|fidelidade, interação, manutenção|Alta / Não verificada / Não verificada / Média|Difícil|Parcial|
|[ADR-039](records/ADR-039.md)|Extrudar a casca no cliente com convenções verticais|Modelo|Accepted|Alto|fidelidade, imagem, manutenção|Alta / Baixa / Não verificada / Média|Difícil|Parcial|
|[ADR-040](records/ADR-040.md)|Organizar interiores modernistas por materiais recorrentes e identidades de quartos|Interiores|Accepted|Alto|imagem, manutenção|Alta / Alta / Não verificada / Média|Moderada|Parcial|
|[ADR-041](records/ADR-041.md)|Sincronizar mobiliário visível, colisões e mapa de contato|Cliente|Accepted|Alto|fidelidade, imagem, interação, manutenção|Alta / Média / Não verificada / Alta|Moderada|Teste delimitado|
|[ADR-042](records/ADR-042.md)|Combinar mapas de contato do piso e sombras analíticas na mesa|Luz|Accepted|Médio|imagem, desempenho, manutenção|Alta / Baixa / Não verificada / Média|Moderada|Parcial|
|[ADR-043](records/ADR-043.md)|Construir prédios procedurais ao redor da baseline|Exterior|Superseded|Médio|imagem, desempenho|Alta / Não verificada / Não verificada / Média|Moderada|Histórica|
|[ADR-044](records/ADR-044.md)|Transladar a caixa inteira durante o fechamento parcial inicial|Navegação|Superseded|Médio|fidelidade, interação|Média / Não verificada / Não verificada / Alta|Moderada|Histórica|
|[ADR-045](records/ADR-045.md)|Combinar painel DOM, lista por tipo e ação por proximidade|Cliente|Accepted|Médio|interação, manutenção|Alta / Baixa / Não verificada / Média|Moderada|Parcial|
|[ADR-046](records/ADR-046.md)|Elevar a câmera e retirar teto nas tomadas compactas de R8|Tour|Superseded|Médio|imagem, interação|Alta / Não verificada / Não verificada / Média|Moderada|Histórica|
|[ADR-047](records/ADR-047.md)|Usar seções dirigidas com recorte e destino explícito|Tour|Accepted|Alto|fidelidade, imagem, interação|Alta / Média / Não verificada / Alta|Moderada|Parcial|
|[ADR-048](records/ADR-048.md)|Expor controle de quadro e inspeção no cliente distribuído|Validação|Accepted|Médio|interação, manutenção, auditabilidade|Alta / Baixa / Não verificada / Média|Moderada|Parcial|
|[ADR-049](records/ADR-049.md)|Preservar versões em diretórios e retomar R8 para R10|Processo|Accepted|Médio|manutenção, auditabilidade|Alta / Média / Não verificada / Média|Moderada|Parcial|
|[ADR-050](records/ADR-050.md)|Excluir a cobertura do grupo que projeta sombras na R12|Luz|Superseded|Médio|imagem, desempenho|Alta / Não verificada / Não verificada / Média|Moderada|Histórica|
