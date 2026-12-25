# Gate 4 · Previsões de manutenção antes da inspeção

Leitura independente do briefing, das decisões e da referência, sobretudo capítulos 05–09, 11, 13 e 14. As identificações abaixo fixam hipóteses para confronto posterior. Não abri a implementação, os resultados dos ensaios nem os demais pareceres. Os nomes e números da versão atual vêm da documentação. Os desenhos de mudança e os testes são propostas.

## IMP-01 · Alterar a resolução da planta e deslocar a porta da varanda

**Impacto alto.** Suponho o mesmo apartamento e redimensionamento uniforme. Começaria em B1, model.py, pela correspondência entre plan.png e o sistema XZ. Preservaria a grade lógica de 736 × 1094 e os 45 px/m estimados mediante transformação explícita entre grade e pixels novos. Uma mudança de proporção exige descobrir recorte ou deformação antes de aceitar o registro. Se a grade também mudar, converter em conjunto perímetro, caixas, vãos, poses, alturas, mobiliário, velocidade, raio de Walk e limiares de renderização. Revisaria centros 368 e 547, atlas de contato, campo de luz, sol, pedestal e enquadramento.

**Dependências e riscos.** Em openings localizar a única slider em z=960, x de 271 a 403. Recompor os intervalos vizinhos em ordem, fechar a posição antiga com o elemento correto e verificar o critério de guarda de scene.js. O novo vão deve liberar a circulação sem atravessar mobília nem tornar a guarda transitável. Seguir model.json até geometry.js, scene.js, daylight.js e app.js, inclusive mapa SVG, textura, clique e indicador. Preservar a ordem das 27 zonas para luzes, tomadas, seções e destinos. Conferir a entrada do raster em build.mjs. Aplicam-se I1–I5 e ADR-001, 003–005, 023–025, 038, 039 e 041.

**Como tentar refutar.** Regenerar o modelo antes do HTML. Sobrepor projeção e raster em cantos afastados e no vão, conferir cortes e clicar nas duas margens do mapa. Revisar grade e origem da inundação de verify.py, route.mjs e gate1.cjs. Testar em Walk com móveis, de ambos os lados, o vão antigo, o novo e as extremidades, em 0%, 50% e 100%. Comparar caixa prevista com malha visível. Repetir a busca dos 27 destinos e seis boxes. Uma busca que reutiliza blocked pode reproduzir seu erro.

## IMP-02 · Quarto estilo com destaque para vidro

**Impacto alto.** Em B5 estender shell.html, rótulos e treatment para mode=3 sem alterar nav. Em B7/B9 começar por mat, onBeforeCompile, style e light em scene.js. Identificar vidros por material antes de mudar opacidade, rugosidade, mapas ou escrita de profundidade. Conservar parâmetros originais para a volta ao estilo anterior. A fusão por material pode propagar uma alteração a outras superfícies. Manter as mesmas aberturas e caixas.

**Dependências e riscos.** Conferir transparent e a exclusão do pré-passe em atmosphere.js, sombras, ordem de transparências e uniformes de reflexo. Uma peça inicialmente oculta pode reaparecer após o passe. Definir explicitamente em render quando cidade e refletores participam, respeitando cortes e a guarda de mirrors.js. Incluir a variante no aquecimento, API, captura, galeria, comparação, testes e relatórios que enumeram três estilos. I2–I6, ADR-007, 011, 015, 017, 019, 020, 029 e 035. Registrar a extensão de 020.

**Como tentar refutar.** Percorrer as 12 combinações de tratamento e navegação. Dentro de cada navegação alternar ida e volta com câmera fixa, porta a meio curso, tecido e lâmpada alterados. Comparar quadros antes e depois, inclusive através de duas lâminas contra o céu, à noite, em seção, na bancada dupla e junto à água. Verificar erros de shader, halos, sombras, reflexos recursivos e travessia indevida de janela. Repetir avaliação visual e percurso de 60 s por estilo.

## IMP-03 · Folha de giro

**Impacto alto.** Definir em B1 e B6 um caso articulado com lado da dobradiça, sentido e ângulo limite. Preservar o comportamento dos demais tipos. Em scene.js montar o grupo em torno do batente, com largura constante e fora da fusão estática. Em app.js, operate muda a intenção e animate transforma value em ângulo. Aberta a 90°, a folha continua visível e pode bloquear a lateral. Substituir para esse caso a retração descrita na ADR-024 e revisar ADR-004, 007, 022, 023, 026 e 045. Proteger I1–I4.

**Dependências e riscos.** Compartilhar pivô e ângulo com geometry.js. Transformar o centro do disco de raio 8 para coordenadas locais da folha e testar a caixa nessa base. Uma caixa alinhada ao mundo pode bloquear o canto livre. Como move antecede animate, validar a área varrida até o próximo ângulo contra a posição já atualizada, nas duas direções. Impedir esmagamento, inclusive fora do vão, e conferir batente e móveis. Rever point, F, rótulo e ação coletiva, SVG do vão, sombra em cache e limites da iluminação estática.

**Como tentar refutar.** Para eixos X e Z testar a dobradiça, a ponta e o arco intermediário de ambos os lados. Confrontar uma previsão geométrica independente com imagem e Walk a 0%, 50% e 100%. Inverter o comando em movimento, ocupar o arco, alternar estilo e voltar de Fly. Usar lista, tecla e comando coletivo. Repetir conectividade com mobiliário e confirmar que slider, pass e tecidos conservaram suas funções.

## IMP-04 · Pré-passe em equipamento mais lento

**Impacto médio se limitado ao alvo de profundidade.** Partiria de benchmark.mjs e isolaria o custo de B8 prepass em atmosphere.js. As 28 leituras de obscurance pertencem ao passe principal em B9. Reduzir o alvo pode deixar esse custo praticamente intacto. Experimentaria um perfil explícito com metade de cada dimensão do alvo e buffer final inalterado. Compararia separadamente uma variante com menos leituras. Não antecipo ganho mensurado.

**Dependências e riscos.** Em app.js conferir render, resize e alternância 1×/2×. Separar resolução de saída usada para normalizar coordenadas da escala de texel da DepthTexture. Reutilizar o alvo e restaurar material, visibilidades anteriores, fundo, alvo e sombras mesmo em falha. Respeitar reflected nos passes de mirrors.js. I2–I6 e ADR-012, 015, 017, 028, 029, 032 e 033. Evitar perda de detalhes finos, halos em bordas e realocações por quadro.

**Como tentar refutar.** Comparar original e variante no mesmo equipamento, sem concorrência, após aquecimento, com rotas idênticas por estilo e atenção à volta ao dia em 53 s. Separar rAF, chegada, CPU e GPU quando disponível. Conferir movimento lateral, vidro, contatos, água, redimensionamento, primeira troca e retenção. Repetir no alvo original Chrome/M3 Pro em pelo menos 1920 × 1080, 60 s por estilo, média ≤16,7 ms, p99 ≤25 ms e máximo estável ≤50 ms. Relatar o equipamento lento separadamente.

## IMP-05 · Cidade em WebP e navegador adicional

**Impacto médio a alto.** Em B3 inventariar quatro JPEGs e dois PNGs urbanos. Manter originais fora da seleção de empacotamento e registrar origem, parâmetros de conversão, licença e digest. Preservar dimensões, canais alfa das torres quando presentes, espaço de cor e UV. Deixar planta e mapas de superfície intactos. Em B4 build.mjs reconhecer image/webp. Em B8 atmosphere.js substituir a dedução da extensão por towers por associação explícita de nomes e formatos. Verificar chaves ASSETS, consumidores scene.js e harbor.js, verificador de incorporação e pacote da cidade.

**Dependências e riscos.** Validar decodificação no segundo navegador escolhido antes de anunciar suporte. Se exigir recurso auxiliar, incluí-lo localmente. Conferir prontidão e erro de carregamento antes do aquecimento. Separar as dependências de Playwright, Chrome/CDP, consultas de tempo e captura nativa dos requisitos da página. I4–I6, ADR-006, 010, 019, 029, 030, 032 e 036. Arquivos menores não garantem queda de memória gráfica.

**Como tentar refutar.** Em cópia limpa gerar HTML e ZIP, conferir avisos, hash, nomes, MIME e conteúdo efetivamente decodificado. Abrir após extração em file sem rede nos dois navegadores. Conferir WebGL 2, console, requisições, primeira entrada em Walk, tela cheia, captura do ponteiro e teclado. Em Walk e Fly comparar recortes de torres, horizonte e transição dia/noite. Model e Study podem ocultar uma falha. Injetar uma imagem inválida em cópia de teste. Medir partida, retenção e rotas em cada alvo, marcando dados indisponíveis quando faltar instrumentação.

## Critério comum

Vincular mudanças e resultados ao hash de cada HTML. Repetir os quatro gates nas alterações significativas, preservar resultados adversos e atualizar decisões e documentação. Nenhuma previsão aqui constitui aprovação ou medição.
