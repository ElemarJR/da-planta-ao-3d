# Guia de requisitos, riscos e lacunas

## Matriz de requisitos
[trace.csv](trace.csv) reproduz as 694 linhas não vazias e não titulares de [brief.md](../brief.md), inclusive prioridades, tabelas, cabeçalhos de listas e critérios. Os títulos ficam na coluna Seção. Não são 694 requisitos distintos. O código L corresponde ao número físico de linha. As duas colunas finais transcrevem pistas de [matrix.csv](../matrix.csv) quando presentes. O estado legado é agregado e pode divergir do alcance da análise atual. As colunas de contribuição e risco são associações retrospectivas. A situação pode ser a do teste que contém o requisito, sem criar alegação de aprovação linha por linha.

**Sem mecanismo dedicado ou sem suporte demonstrado.** Não identifiquei cadeia de pós-processamento própria de Film nem interpolador de exposição (194–195). A vista Axon é perspectiva, sem isometria ortográfica comprovada (278). A seleção de uma única parede e o comando individual de toda fonte decorativa não estão estabelecidos (279, 310, 316). A aplicação não apresenta regulador automático de qualidade (379–381, condicional). Nenhuma dessas lacunas autoriza alterar o brief. As opções C++ e servidor local eram facultativas. A falta de cotas impede calcular a tolerância de 1%. A ausência de registro integral também impede certificar isolamento histórico dos avaliadores, ordem completa de planejamento e entrega de todos os auxiliares. As linhas de autonomia são obrigações de processo, sem garantia arquitetural verificável.

Cada ADR tem ligação com um objetivo ou qualidade. O suporte de 048 e 049 é indireto, por repetibilidade e rastreabilidade. A missão não exige expor a API de teste ao usuário nem prescreve substituir texto por script. As nove políticas anteriores registram tentativas, sem crédito adicional para requisitos de R16.

## Como ler os riscos
[risks.csv](risks.csv) usa um ID por origem primária, incluindo riscos de reintrodução. O [mapa](map.md) e as associações abaixo indicam origens conjuntas. Gravidade alta se puder invalidar a primeira prioridade, impedir uso ou publicação, perder um requisito obrigatório central ou falsear aceitação. Média para regressão localizada ou custo operacional. Não há frequência de exposição para probabilidades numéricas. Uma falha já observada não implica probabilidade futura conhecida. Quando a coluna de mitigação cita apenas um teste ou documento, ele permite detecção ou comunicação, sem remover a causa.

Grupo | Origens principais | Natureza e providência
---|---|---
Escala e contrato | 001, 004, 038, 039 | Premissas conscientes, dívida de modelagem inferida. Recalibrar com cota e extrair exceções antes da próxima planta.
Exposição gráfica | 006, 011, 015, 017, 042 | Falha acidental de compilação corrigida. Verificar link e conteúdo por estilo antes de publicar.
Qualidade e liberdade de câmera | 008, 010, 012–015, 019, 020, 047 | Déficit observado de imagem e aproximações declaradas. Testar pares de movimento além da galeria.
Acesso e interação | 014, 021–025, 041, 045 | Omissões passadas corrigidas nos casos exercitados. Reavaliar seleção, luz por acessório e colisão em poses intermediárias.
Pacing e retenção | 028, 029, 032, 033 | Máquina diferente, intervalo inicial e memória de longo prazo. Repetir em equipamento alvo antes de aceitar desempenho.
Procedência e publicação | 030, 036, 049 | Permissão pública incerta e histórico incompleto. Conferir direitos e travar manifesto antes de divulgar.
Independência das provas | 005, 026, 031, 034, 035, 048 | Oráculos parcialmente compartilhados. Complementar busca e captura manual com testes de resultado e entrada humana.

O risco deliberadamente assumido mais claro é usar aproximações declaradas em [assumptions.md](../assumptions.md) e [design.md](../design.md), como a escala e a paralaxe limitada. Não encontrei registro que prove uma decisão formal de adiar o pagamento de dívida técnica. Atribuir intencionalidade ao erro de shader, à omissão de colisores ou à divergência de rótulos seria indevido. Os acoplamentos e a fragilidade de edição são diagnósticos retrospectivos.
