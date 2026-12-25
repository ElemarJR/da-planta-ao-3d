# Gate 3 — Respostas independentes antes do confronto

Leitura documental da R16 corrigida. As referências numéricas remetem aos capítulos do [guia](../../README.md), F às figuras e ADR ao [índice de decisões](../decisions.md). Todas as perguntas se aplicam. Fundamentais 1–10, 12–15, 17 e 20. Esta etapa registra a interpretação do revisor, sem inspeção da implementação ou dos ensaios originais.

1. **Qual problema resolve?** Demonstrar que se pode interpretar uma planta 2D e entregar uma visita 3D em tempo real cuja correspondência espacial possa ser conferida por terceiros. A fidelidade tem prioridade sobre o acabamento. A entrega contempla um apartamento específico. (Brief, Mission e Priorities, 01, 03 P1–P3.)

2. **Qual estratégia organiza a solução?** Fixar um registro geométrico verificável antes do detalhamento, empacotar dados e código, construir uma cena no navegador e variar sua apresentação por estado. A automação observa esse mesmo produto. (04, F01, ADR-004, 020, 026, 030.)

3. **Onde termina o sistema?** A aplicação é a página compilada. Recebe eventos e devolve painel, planta e canvas. Chrome intermedeia dispositivos, contexto gráfico e GPU. Autoria, aquisição externa, construção, ensaios e mídia ficam fora da visita. A planta embutida pode ser recuperada pelo destinatário. (02, F02, 09.)

4. **Quais são os blocos?** Há quatro unidades de produção B1–B4, sete módulos ou conjuntos de funções na mesma página B5–B11 e dois consumidores de observação B12–B13. As dependências de importação coexistem com referências mutáveis compartilhadas. (05, F04–F06.)

5. **Quem responde por quê?** B1 gera o traçado, B2 verifica a base, B3 fornece ativos locais e B4 monta e publica a entrega. B5 coordena estado, câmera, comandos e desenho. B6 decide passagem. B7 constrói malhas e registra volumes. B8 prepara texturas e profundidade. B9 calcula luz e trata materiais. B10 seleciona e protege reflexões. B11 produz entorno e pedestal. B12 testa e mede. B13 captura e organiza mídia e relatórios. (05, Produção, Cliente e Observação.)

6. **Como a planta vira aplicação?** A interpretação explícita em Python produz JSON, projeção, mistura e corte. Máscaras e buscas ajudam a revisar acessos. O desenho revisado alimenta a construção procedural de casca e interiores escrita em JS. O build incorpora o modelo, a planta, os ativos e os módulos. Ao abrir, o cliente cria os volumes. A revisão testa a página resultante antes da distribuição. (08, F10, ADR-003–005, 008.)

7. **O que tem autoridade?** O pedido rege aceitação. O raster rege alinhamento. O traçado editável está em model.py e model.json fixa os dados horizontais consumidos pela revisão. O cliente define elevações, peças e estado transitório. O HTML identificado por hash determina a versão ensaiada. Projeções, vídeos e máscaras documentam aspectos parciais. (Guia, 07, F08, 09.)

8. **Como se transforma a geometria?** Na grade 736 × 1094, X cresce à direita e Z para baixo, com Y vertical ascendente. Estimam-se 45 px/m e H de 128,25 unidades. Contorno, pilares, núcleos, 93 trechos de parede, 42 aberturas e 27 zonas ordenadas guiam a construção. Eixo, constante, espessura e extremos viram centro e dimensões por média e diferença. O piso usa (x,−z) e rotação de −π/2 em X. Volumes recebem convenções verticais. Malhas estáticas são fundidas por grupo e material. Folhas preservam pivôs. (07, 05 B7, ADR-039.)

9. **Como começa a sessão?** A avaliação dos módulos dispara carga de imagens, cria registros, constrói malhas, acrescenta colisores de móveis e calcula luz estática. O controlador cria renderizador, câmera e controles. A planta tem decodificação própria. Após carga gerenciada, há aquecimento de Walk, vistas internas e Study, retorno a Residence em Model, retirada do indicador e agendamento do ciclo. (06 S1, F11, ADR-029.)

10. **Como nasce um quadro?** O callback agenda o próximo e retorna se o controle for manual. Caso contrário, limita o passo a 40 ms, aplica tomada ou movimento, anima objetos, atualiza interface e desenha. Um pré-passe sem reflexos e com exclusões de transparência gera profundidade para oclusão. O desenho principal pode disparar reflexões aninhadas sem recursão em Walk/Fly, fora de Study e sob condições de corte, direção e distância. (06 S2, F12, ADR-015, 017, 026.)

11. **Como se integram navegação e ações?** A câmera alterna órbita, caminhada com disco de raio 8 e testes X depois Z, e voo livre. Clicar no mapa escolhe zona por limites e conduz à pose. A interface reflete posição e direção. Lista ou ação contextual mudam intenção. O avanço da folha modifica a passagem e a ocupação impede fechamento em Walk. O passeio assume a câmera e a seção mantém destino próprio. (06 S3–S5 e S7, F13–F15.)

12. **Como funcionam os estilos?** A troca reaplica materiais e iluminação sem reiniciar a navegação. Residence usa resposta física aproximada, Film altera sol, névoa e contraste, Study retira mapas de materiais tratados e dispensa cidade e reflexos. A maquete orbital, os cortes e o teto têm controles distintos do estilo. (06 S2 e S6, 07, ADR-020–022.)

13. **Como se preserva coerência?** Segmentos comuns alimentam mapa, volumes e bloqueio. No vão de 271 a 403, meio curso deixa a folha até 337 e a caixa acompanha, enquanto o SVG mostra o vão inteiro. Visibilidade dos móveis soltos, colisão e contato usam a mesma configuração. Cortes visuais preservam barreiras. Sobreposição, busca mobiliada, imagens e ações reais ajudam a detectar desvios. (07, 10, 08, ADR-024, 025, 041.)

14. **Como construir e distribuir?** Resolver dependências com npm ci, regenerar e validar o JSON se o traçado mudou e executar node build.mjs. O esbuild e o script integram módulos, dados e imagens ao shell. Verificar o HTML identificado por hash e distribuir index.html no ZIP com START.txt e THREE-LICENSE. A compilação isolada não atualiza o traçado. (08, 09, R12, ADR-030, 036.)

15. **O que é necessário na visita?** Chrome com JavaScript, DOM, WebGL 2 e ambiente gráfico compatível. Three 0.188.0 e auxiliares já vêm incorporados, assim como os recursos visuais. Abrir o arquivo extraído dispensa servidor, rede, Python, Node e Playwright. (09, F09, ADR-006.)

16. **Quais mecanismos sustentam qualidade?** Projeções e sondas dão suporte à fidelidade. Materiais físicos estendidos, campo de luz, sombras e reflexos dão suporte à imagem. Estado comum favorece interação. Fusão, invalidação de sombras, seleção de passes e aquecimento distribuem custo. HTML único facilita abertura. Relógios distintos, contadores e capturas permitem verificar limites. O parecer visual ficou abaixo da meta em todos os estilos. (03, 10, 11 Q1–Q8, F16.)

17. **Quais decisões são fundamentais?** Registro em pixels e contrato ortogonal (001, 004) sustentam geometria e auditoria. Three/WebGL 2 e cena compartilhada (006, 020) sustentam apresentação. Câmera, colisão, folha e ciclo comuns (022–024, 026) unem gesto e resposta. HTML autocontido e reavaliação por revisão (030, 034) ligam distribuição à prova. (12, F17, ADRs indicadas.)

18. **Quais concessões pesam mais?** Coordenadas e índices específicos simplificam uma planta e encarecem a próxima. Fundir reduz a granularidade de edição. Compartilhar materiais amplia o alcance de falhas GLSL. O campo pré-calculado não acompanha cortinas. Incorporar ativos e aquecer vistas aumenta tamanho e espera inicial em troca de autonomia e menor pausa na primeira visita. (04, 10, 15.)

19. **Quais são os riscos principais?** Medidas inferidas, referências posicionais frágeis, JSON desatualizado, colisão divergente, falha gráfica invisível à busca, qualidade visual insuficiente, retenção prolongada incerta e direitos sobre recursos incorporados. A medição no M3 Max não certifica o M3 Pro solicitado. (13 R1–R10 e R12, 11 Q2 e Q4, 15.)

20. **O que preservar nas mudanças?** Manter registro, unidades, orientação e identidade semântica das zonas. Sincronizar geometria, barreiras, contatos e iluminação respeitando exceções de voo e corte. Preservar câmera e interação ao trocar estilo e restaurar projeção e destino ao sair de seção. Usar uma cena e um relógio ativo por vez, testar imagem e gestos, preservar autonomia local e procedência, vincular resultados à versão, perfil gráfico e máquina efetivamente ensaiados. (14 I1–I6 e M1, 10.)
