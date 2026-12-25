# Forma · Residence 04 — da planta baixa à última versão da aplicação

Este é o histórico de como construí o apartamento 3D a partir da imagem fornecida, quais decisões tomei, como testei o resultado e em que ponto o desenvolvimento parou. Reconstituí a sequência a partir da conversa, do código, das versões arquivadas e dos pareceres originais. Onde há várias tentativas da mesma etapa, identifico o resultado de cada uma. Os links funcionam dentro da pasta completa do projeto.

**O desenvolvimento da aplicação parou na R16 corrigida.** Quando você disse “Está ótimo agora” e pediu uma demonstração, passei a trabalhar nos vídeos. A R16 funcionava offline, tinha os 27 destinos acessíveis e havia passado pelas avaliações de arquitetura e navegação. Faltavam a aprovação visual simultânea dos três estilos e a validação no computador especificado no prompt.

A interrupção explícita registrada depois disso aconteceu durante a preparação da demonstração. Essa distinção importa para entender o que chegou a ser desenvolvido e o que ainda estava em produção. Registro os dois momentos na [seção 12](#12-onde-o-trabalho-parou).

[Prompt integral](brief.md) · [Planta original](plan.png) · [Aplicação R16](index.html) · [Comparação entre versões](compare.html) · [Relatório de verificação](REPORT.md)

## 1. Transformei o prompt em um plano de execução

O [pedido original](brief.md), em inglês, começava com esta missão.

> Transform the provided architectural floor plan into an exceptionally beautiful, fully navigable, real-time 3D apartment experience that runs in a web browser.

O objetivo era que uma pessoa pudesse reconhecer a planta, entrar no apartamento, olhar em qualquer direção, alternar acabamentos e verificar a relação entre o desenho e o espaço construído. O resultado precisava continuar coerente quando o visitante saísse dos enquadramentos escolhidos para a apresentação.

Primeiro, extraí a ordem de prioridade estabelecida no prompt. Em caso de conflito, eu deveria preservar a arquitetura, depois a qualidade estética, a navegação, o desempenho, a facilidade de distribuição e, por último, o tempo de carregamento e o tamanho do pacote. Uma passagem estreita, por exemplo, precisava ser resolvida ajustando o móvel, a câmera ou a colisão antes de considerar qualquer alteração na leitura da parede.

Separei o trabalho em quatro frentes de verificação independente.

| Frente | Pergunta que precisava ser respondida | Evidência prevista |
|---|---|---|
| Arquitetura | O apartamento corresponde à imagem e permite chegar aos espaços identificados? | Planta registrada, projeções, cortes, medidas e testes de acesso |
| Qualidade visual | Cada estilo funciona nos ambientes principais e secundários, parado e em movimento? | Imagens e gravações avaliadas sem acesso ao código ou às justificativas da implementação |
| Experiência de uso | O visitante consegue se orientar, caminhar e operar os objetos? | Ações no navegador, mudanças de estado, percursos e testes de colisão |
| Engenharia | A aplicação funciona localmente e mantém os limites de desempenho? | Reconstrução do HTML, execução offline, registros de tempo, memória e erros |

O [plano inicial](PLAN.md) registra a sequência. A [matriz de requisitos](matrix.csv) relaciona os itens do prompt aos arquivos de implementação, testes, evidências e pendências. Ela permite conferir o que foi atendido mesmo quando uma avaliação global ficou em aberto.

## 2. Testei o ambiente antes de escolher a tecnologia

O prompt dava preferência ao WebGPU e permitia outras tecnologias de navegador. Na sondagem inicial, o Chrome em execução sem janela expôs WebGL 2, aceleração Metal via ANGLE e consultas de tempo da GPU. Na página em branco usada para essa sondagem, `navigator.gpu` estava indisponível. Essa observação vale para a configuração testada.

Escolhi Three.js com WebGL 2 para ter uma base que eu conseguia executar, medir e distribuir localmente. Dividi as responsabilidades da seguinte forma.

| Ferramenta | Uso efetivo |
|---|---|
| Python e Pillow | Descrição da planta, projeções, sobreposições, cortes, máscaras de acesso e folhas de contato |
| JavaScript e Three.js | Geometria, materiais, câmeras, iluminação, colisões, interação e animação |
| HTML, CSS e SVG | Interface, mapa, desenho vetorial, indicação de posição e medidas |
| Node.js e esbuild | Empacotamento do código, bibliotecas e recursos em um único HTML |
| Playwright e Chrome | Execução offline, testes dos controles, capturas e medições |
| FFmpeg e FFprobe | Codificação e conferência dos vídeos usados como evidência |

A construção ocorreu diretamente nesses arquivos. Não precisei de Blender, AutoCAD ou SketchUp. O prompt autorizava ferramentas auxiliares em C++, mas a etapa de geometria foi resolvida com Python e JavaScript. As dependências de desenvolvimento ficaram registradas em [package.json](package.json) e [package-lock.json](package-lock.json).

## 3. Interpretei a imagem e registrei as hipóteses

A entrada era uma [planta mobiliada de 736 × 1094 pixels](plan.png). Havia sombras, móveis cobrindo encontros de paredes, símbolos pequenos e uma marca sobre o núcleo central. Faltavam uma escala gráfica legível, cotas numéricas confiáveis, orientação geográfica e vistas verticais.

Fiz uma leitura visual e codifiquei os trechos em coordenadas da imagem. Isso foi uma reconstrução específica desta planta. O programa final abre esse apartamento e não contém um importador automático de plantas arbitrárias.

### 3.1. Fixei um sistema de coordenadas

Mantive a origem no canto superior esquerdo da imagem. O eixo X cresce para a direita, Z cresce para baixo na planta e Y representa altura na cena. Uma unidade horizontal do modelo corresponde a um pixel da imagem. Assim, pude comparar pontos do desenho e da aplicação sem redimensionar cada ambiente separadamente.

Usei como referências camas com cerca de 90 pixels de comprimento, portas com 30 a 40 pixels e bancadas próximas de 25 pixels de profundidade. Adotei **45 pixels por metro**, pé-direito de **2,85 m**, altura de porta de **2,20 m** e câmera de caminhada a **1,60 m**. Por exemplo, a câmera fica a 72 unidades do piso, pois 1,60 × 45 = 72.

Na suíte principal, o retângulo de referência vai de (206, 51) a (478, 185). A diferença é 272 × 134 pixels, equivalente a aproximadamente 6,04 × 2,98 m na escala adotada. O retângulo é uma referência de largura e profundidade. As áreas abertas podem ter referências sobrepostas.

**A tolerância de 1% do prompt aplicava-se às cotas explícitas.** Como não encontrei nenhuma legível, não havia observações que permitissem calcular esse erro. Recalcular as medidas do modelo confirma a consistência da conversão. A exatidão física da escala continua sem uma referência externa.

### 3.2. Registrei a interpretação espacial

- Na parte superior, identifiquei a suíte principal, o closet e o conjunto de banho com banheira, compartimentos sanitários e chuveiros.
- Na lateral esquerda, tracei três suítes ligadas pelo corredor longitudinal. Os pequenos avanços foram interpretados como proteções das janelas.
- No centro, interpretei os volumes cinza e os retângulos marcados com cruzes como núcleo comum, poços e elevadores. Mantive esses volumes inacessíveis.
- No lado direito, distingui a área de serviço, o dormitório de apoio, seu banheiro, a cozinha e a copa.
- Na parte inferior, separei ambientes de estar e jantar pelo mobiliário. A projeção inferior foi interpretada como varanda aberta com guarda-corpo de vidro e acesso de correr.

Onde faltava o desenho das folhas, inferi portas de correr. Onde faltavam elevações, estimei peitoris, alturas dos vãos, espessuras e acabamentos. O [registro de hipóteses](assumptions.md) documenta os pontos sujeitos a revisão.

## 4. Construí e corrigi o modelo geométrico

### 4.1. Criei uma fonte comum para o apartamento

Escrevi [model.py](model.py) para descrever o contorno e as sequências de paredes. Cada trecho registra eixo, coordenada fixa, espessura, início, fim e tipo. Em uma mesma linha, pude alternar parede, janela, passagem, porta e vidro.

Um exemplo está na parede superior. Registrei uma faixa horizontal em Z = 41, com espessura de 21 pixels. Ela começa em X = 196, tem parede até 237, janela até 449 e volta a ter parede até 483. O gerador verifica se os limites avançam e separa as partes opacas das aberturas.

O resultado foi o [model.json](model.json). Na versão final há 18 vértices no contorno, 93 segmentos de parede, 13 pilares, cinco volumes de núcleo e 42 registros de aberturas ou elementos associados. Estes últimos incluem 13 janelas, 13 portas, um acesso deslizante à varanda, oito passagens, cinco painéis de vidro e duas frentes de elevador.

Cada um dos 27 destinos recebeu nome, limites de referência, posição inicial da câmera, direção de observação e medidas estimadas. A contagem inclui subdivisões, como os boxes do banho principal. A mesma descrição alimenta a construção, o mapa, as colisões e os testes.

### 4.2. Verifiquei a geometria antes do acabamento

Gerei uma [projeção em planta](projection.png), uma [sobreposição com a imagem original](overlay.png), um [corte na linha 450](section450.png) e [cortes adicionais](sections.png). Isso permitiu procurar erros de alinhamento sem depender de uma vista em perspectiva.

No [teste de conectividade em Python](verify.py), criei uma máscara com o perímetro e os obstáculos, reservei espaço para o raio de oito pixels do visitante e preenchi a área alcançável a partir de (225, 700). Depois, [route.mjs](route.mjs) percorreu a grade com a função de colisão do projeto, avançando pelas quatro direções vizinhas.

O primeiro modelo simplificado **foi reprovado**. A [primeira auditoria](architecture1.md) examinou 25 zonas. Corrigi as janelas laterais, separei os compartimentos do banho principal, fechei as frentes de elevador, ajustei divisórias dos boxes e revi o limite externo da área de serviço. A [reavaliação](architecture2.md) registrou 27 zonas, 54 extensões recalculadas e 42 registros de aberturas. O modelo simplificado foi liberado para detalhamento.

### 4.3. Repeti a auditoria com os móveis instalados

A primeira cena mobiliada revelou por que testar apenas os destinos era insuficiente. Os 27 pontos selecionáveis estavam conectados, mas uma verificação dentro do box da suíte Sage, em (76, 405), falhou. A posição do vidro e o espaço ocupado pelo vaso impediam a passagem. A auditoria também identificou só uma cuba na bancada do banho principal, onde a imagem indicava duas.

Reposicionei a meia divisória de vidro de Sage, recuperei a passagem e acrescentei a segunda cuba. Repeti o teste dentro dos boxes e comparei as capturas da cena com a planta. A [reprovação da cena mobiliada](architecture3.md) e a [nova aprovação](architecture4.md) preservam esse ciclo. A partir daí, mantive verificações específicas para os seis espaços de chuveiro.

## 5. Transformei o traçado em uma cena 3D

Em [geometry.js](geometry.js), converti os segmentos em centros, larguras e profundidades. Registrei obstáculos fixos, obstáculos associados aos móveis removíveis e a parte ocupada por cada porta. O teste de colisão mede a distância entre o centro do visitante e o ponto mais próximo do retângulo do obstáculo.

Em [scene.js](scene.js), construí os volumes em camadas. Primeiro vieram piso e teto recortados pelo contorno, paredes, pilares e núcleos. Depois vieram vãos, esquadrias, vidros, portas, guarda-corpos e elementos fixos. Por fim, modelei mobiliário, objetos, louças, metais, tecidos e luminárias.

Usei caixas com cantos arredondados, cilindros, superfícies de revolução e malhas deformadas por vértices. Uma peça de louça, por exemplo, pode ser construída girando o perfil de sua seção em torno de um eixo. Já no edredom, desloquei os vértices de uma superfície subdividida para criar dobras, espessura, bainha e queda nas laterais da cama.

Agrupei geometrias compatíveis por material e grupo de cena para reduzir chamadas de desenho. Mantive separadas as peças que precisavam mudar de estado, como folhas, cortinas e luminárias. Essa divisão também permite retirar a mobília sem apagar paredes ou armários tratados como embutidos.

A [direção de interiores](design.md) combinou madeira na circulação íntima, piso mineral na área social, tecidos claros e acentos em verde, argila e azul. A identidade dos quartos foi evoluindo por meio das cabeceiras, das roupas de cama, da arte e da iluminação. O [inventário de recursos](assets.md) identifica o que foi modelado, gerado ou incorporado de fontes externas.

## 6. Implementei três apresentações do mesmo modelo

| Estilo | Tratamento |
|---|---|
| **Residence** | Materiais com resposta à luz, mapas de cor e relevo, iluminação diurna, sombras de contato e reflexos seletivos |
| **Film** | Direção de luz mais dramática, tons quentes nas luminárias, distância mais fria e contraste maior |
| **Study** | Materiais simplificados de maquete, tons de marfim e madeira, fundo neutro e ênfase nos cortes e volumes |

A troca altera materiais e iluminação na cena carregada, preservando a posição da câmera. Isso permite comparar, por exemplo, a mesma mesa nos três estilos. Separadamente, o visitante escolhe uma das três formas de navegação. Testei as nove combinações.

Acrescentei à renderização um campo de luz calculado a partir das aberturas, uma passagem de profundidade para escurecer contatos, máscaras de sombra com e sem móveis e contribuições locais de luminárias. [daylight.js](daylight.js), [atmosphere.js](atmosphere.js) e [mirrors.js](mirrors.js) registram essas partes da solução final. Várias delas foram introduzidas nas revisões descritas adiante.

Esses recursos têm limites. O campo de luz é uma aproximação da planta estática. Uma persiana em movimento não recalcula toda a iluminação indireta. A reflexão planar escolhe superfícies elegíveis por posição e ângulo, e a oclusão baseada na tela perde informação fora da câmera.

## 7. Liguei a cena aos controles e ao passeio

Construí a interface em [shell.html](shell.html) e o comportamento em [app.js](app.js).

1. **Model.** Adicionei órbita, deslocamento lateral, zoom, planta, vista axonométrica, controle do teto e alternância entre paredes inteiras, reduzidas ou ocultas.
2. **Walk.** Fixei a altura dos olhos e tratei deslocamentos em X e Z separadamente. O visitante pode deslizar ao longo de um obstáculo e para diante de uma parede, porta fechada ou móvel.
3. **Fly.** Liberei a altura e a passagem pelos obstáculos para inspeção. As teclas Q e E permitem descer e subir.
4. **Planta interativa.** Sobrepus um desenho SVG à imagem original. Converti os cliques do painel para as coordenadas do desenho. O marcador acompanha a posição e a orientação da câmera. Incluí seleção por ambiente, comparação ampliada, controle de mistura, projeção da imagem sobre o piso e consulta de medidas.
5. **Objetos.** Associei portas, cortinas, persianas e luzes ao painel e à operação por proximidade com F. Vinculei a posição visível das folhas ao espaço efetivamente bloqueado. Acrescentei controles para mobiliário, horário e alternância dia/noite.
6. **Passeio.** Ordenei 27 tomadas em uma sequência de 108 segundos. Defini posição, alvo, movimento e permanência de cada tomada. Nos espaços apertados, usei vistas de seção. Ao sair do passeio, a navegação deve voltar ao ambiente correto com a configuração normal de câmera.

A [primeira revisão de uso](ux1.md) identificou que a folha animada encurtava enquanto a colisão deslocava um painel inteiro. Isso podia bloquear o lado errado durante a abertura. Também encontrou uma cortina da varanda classificada como segunda porta. Corrigi os dois comportamentos e submeti as ações a [novo teste](ux2.md).

## 8. Empacotei a aplicação e estabeleci a primeira referência

O [build.mjs](build.mjs) usa esbuild para reunir o código e a biblioteca 3D, converte os recursos da pasta de materiais em dados incorporados e insere o código e a planta no HTML. O arquivo abre diretamente no Chrome. A compilação exige ferramentas de desenvolvimento, mas o uso da versão pronta dispensa servidor e conexão com a internet.

A primeira rodada visual encontrou uma exportação preta, superfícies que cintilavam por ocupar o mesmo plano, enquadramentos de banho pouco informativos, folhas de plantas aparentemente suspensas e cubas pouco convincentes. Refiz a exportação, separei superfícies coincidentes, reposicionei câmeras, modelei hastes e revi louças, estofados e iluminação.

Nas [duas primeiras avaliações](history/baseline/visual.md), as notas de Residence, Film e Study passaram de **5,15 / 5,35 / 6,10** para **5,70 / 5,90 / 6,70**. A [primeira entrega consolidada](history/baseline/REPORT.md) alcançou **6,20 / 6,60 / 7,35**. O HTML dessa entrega tinha 1.690.222 bytes.

Preservei esses nomes porque o arquivo histórico distingue as primeiras avaliações da entrega consolidada e passa então a identificar as versões por R4, R5 e assim por diante. Não atribuí uma numeração retrospectiva às tentativas anteriores.

## 9. Como conduzi as revisões de qualidade

Você pediu que eu continuasse refinando os três estilos até cada um chegar a 9,0 em avaliação independente, preservando fidelidade e desempenho. A partir daí, tratei cada mudança relevante como uma nova versão a ser verificada.

O ciclo reunia uma nova compilação, testes de arquitetura e acesso, testes de navegação e controles, capturas, avaliação visual e medições técnicas. Parte dessas tarefas rodou em paralelo. O [script do ciclo](cycle.sh) registra a sequência automatizada. Os avaliadores também executaram verificações próprias. Em caso de erro, preservei os resultados disponíveis e repeti os testes sobre a compilação corrigida.

Para a revisão visual, gerei três enquadramentos para cada um dos 27 destinos nos três estilos. Isso produziu **243 imagens principais por galeria**, além de vistas gerais, ângulos extras e gravações. Usei capturas de 2560 × 1440 para os quadros da galeria. A crítica recebeu o material renderizado e avaliou cada estilo segundo sua finalidade.

A nota ponderada usa 20% de estética, 20% de iluminação e sombras, 15% de materiais, 15% de mobiliário e detalhe, 15% de composição, 10% de coerência e 5% de estabilidade temporal. A aprovação exigia simultaneamente média de pelo menos 9,0, nenhuma categoria abaixo de 8,0 e nenhuma deficiência substancial ou problema acima de menor. A mesma versão precisava satisfazer os requisitos nos três estilos.

### R4 e R5 — materiais e custo da primeira entrada

**R4.** Incorporei mapas fotográficos de superfície, um panorama urbano e sombreamento de contato baseado em profundidade. A leitura dos materiais melhorou, mas apareceu um atraso ao entrar na cena pela primeira vez. Uma repetição acelerada de Study registrou 83,3 ms. Mantive a distinção entre esse teste e o percurso normal de 60 segundos. [Auditoria técnica da R4](history/r4/technical-current.md).

**R5.** Mudei o aquecimento da renderização para depois da decodificação das texturas e corrigi a folga da câmera no chuveiro principal. O teste de Residence ainda registrou um intervalo de 50,0 ms na medição principal e cerca de 64 ms entre chegadas de callbacks. Isso motivou a análise separada das duas séries de tempo. [Auditoria técnica da R5](history/r5/technical-current.md).

### R6 e R7 — reflexos, luz e colisões

**R6.** Acrescentei reflexos planares e detalhei os ambientes molhados. A revisão encontrou uma troca abrupta entre os espelhos da bancada dupla quando a câmera cruzava o ponto médio. Houve também uma tentativa interrompida de abertura do navegador durante as verificações. A execução foi retomada e as evidências da repetição foram preservadas. [Crítica da R6](history/r6/visual-current.md).

**R7.** Reuni os dois painéis de espelho em uma única passagem de reflexão e retirei dela a oclusão calculada para a câmera principal. Comparei imagens de lados opostos do ponto de troca. Também trabalhei nos caixilhos e no campo de luz diurna. Uma caminhada pela varanda revelou outro problema. Era possível entrar no espaço ocupado pelo vaso retangular e pelas mesas laterais. [Verificação dos reflexos](mirror-check.json) e [revisão de navegação da R7](history/r7/ux-current.md).

### R8 e R9 — correções na varanda e identidade dos quartos

**R8.** Registrei os obstáculos das duas mesas e da jardineira. Repeti as aproximações com e sem os móveis. Adicionei roupa de cama contínua com queda nas bordas, luz local nas cabeceiras, realces próximos às janelas e tomadas elevadas para banheiros apertados. A [R8 arquivada](history/r8/index.html) se tornou o ponto de retomada escolhido por você.

**R9.** Experimentei cabeceiras, quadros, luminárias e roupas de cama distintos. Separei estrado, colchão e tecidos da cama de apoio. Simplifiquei o pendente da mesa e criei uma versão noturna do panorama com janelas iluminadas. Os novos enquadramentos dos ambientes pequenos ainda isolavam detalhes e escondiam o contexto. As três notas caíram em relação à R8. Preservei a [avaliação da R9](history/r9/visual-current.md).

### R10 e R11 — retomada da R8 e substituição da paisagem

Você pediu explicitamente que eu continuasse a partir da R8 e depois especificou a necessidade de uma vista externa de uma cidade moderna. **A R10 partiu da R8 arquivada.** A R9 continuou disponível para comparação. Essa mudança explica por que a sequência numérica não corresponde a uma cadeia simples de alterações acumuladas.

**R10.** Substituí a paisagem anterior por uma baía urbana com torres, ponte, embarcações e iluminação noturna. Revi os tecidos, alinhei o pendente e a luz com a mesa e alterei as câmeras dos banheiros. Ao sair de nove vistas de seção, o sistema selecionava o espaço mais próximo da câmera em vez daquele que estava sendo mostrado. Por exemplo, uma vista de um compartimento sanitário podia voltar como “Spa”. A [revisão comparativa com a R8](history/r10/ux-current.md) documentou a regressão.

**R11.** Passei a guardar a identidade do ambiente mostrado pela câmera de seção e a recuperá-la ao sair. Ajustei o plano de corte da câmera, o banco do closet e os espelhos. Criei um segundo panorama, com parque e canal, para que as janelas opostas tivessem outra paisagem. A composição ainda deixava visível uma junção entre as duas regiões. [Crítica da R11](history/r11/visual-current.md).

### R12 e R13 — profundidade externa e correção da iluminação interna

**R12.** Incorporei torres em uma camada mais próxima para cobrir as junções e produzir deslocamento aparente maior que o do horizonte. Reposicionei chuveiros e comandos, ajustei a luz das bancadas e acrescentei uma base à maquete. A revisão apontou luz atravessando o teto, cubas com pouca profundidade e sobreposição dos controles com o modelo em telas menores. [Crítica da R12](history/r12/visual-current.md).

**R13.** Fiz o teto projetar sombras quando a cobertura está presente. Abri recortes nas bancadas e modelei cinco cubas abaixo do tampo. A verificação lançou raios de cima para baixo para conferir os rebaixos. Diferenciei os objetos das mesas de centro, refinei as dobras dos tecidos, estreitei o banco do closet e ampliei o enquadramento da maquete. Repeti a navegação pelos dois lados do banco e conferi as vistas Plan e Axon em 1366 × 768. [Teste das cubas](history/r13/basins.json) e [teste de navegação](history/r13/ux-current.md).

### R14 e R15 — detalhes em primeiro plano e ritmo de câmera

**R14.** Prolonguei a torneira da banheira até o piso e modelei sua base. Acrescentei parede frisada, prateleira e distorção no reflexo da água. Trabalhei nos pés de poltronas, almofadas, tapetes e luz localizada. Reenquadrei o chuveiro, o quarto de apoio e a entrada. Substituí os escurecimentos entre tomadas próximas por cortes diretos e reservei as transições escuras para mudanças de seção. [Avaliação da R14](history/r14/visual-current.md).

**R15.** Separei a base das taças do espaço dos talheres. Modelei haste, bojo, borda, volume do vinho, dentes dos garfos e lâminas das facas. Ajustei a luz do lavabo e os enquadramentos dos compartimentos menores. Apliquei contraste local à paisagem e gravei um percurso lateral na varanda para observar a separação entre o primeiro plano e a cidade.

Study atingiu **9,00** nessa avaliação. Residence e Film ficaram abaixo do corte. A análise em resolução nativa revelou uma varanda semitransparente projetada no céu, à esquerda da torre curva. O defeito aparecia tanto nas imagens quanto em movimento. [Parecer da R15](history/r15/visual-current.md).

### R16 — correção da cidade, falha de compilação e recuperação

Localizei a varanda duplicada na faixa em que os dois panoramas se misturavam. Estreitei essa faixa, comparei os mesmos pixels às 14h e às 21h e repeti o movimento lateral. A [comparação ampliada entre R15 e R16](junction.html) mostra o antes e o depois. Também alterei a incidência do sol, acrescentei sombras de contato aos lugares da mesa, diferenciei as poltronas da varanda e revi três enquadramentos de banho.

A primeira compilação da R16, identificada por `df52feff`, apresentou uma falha crítica. Um trecho de código executado pela GPU usava `cast`, uma palavra reservada em GLSL. O navegador não conseguiu compilar o programa gráfico e as capturas arquitetônicas mostraram apenas a base da maquete. Os dados de conectividade continuavam disponíveis. Sozinhos, eles não provavam que o apartamento estava visível.

Interrompi os processos que ainda produziam capturas inválidas, preservei o [parecer de falha](gate1-initial/architecture.md) e o [registro do erro](regression/initial-shader-error.txt), renomeei o identificador para `castDir` e recompilei. Reiniciei as quatro verificações sobre a versão `5a7dc309`. O diagnóstico WebGL confirmou a ligação bem-sucedida dos 30 programas gráficos inspecionados. Os três estilos voltaram a exibir a cena. A [auditoria de arquitetura](architecture-current.md) repetiu os testes de acesso e a [auditoria de uso](ux-current.md) repetiu as operações no navegador.

O resultado externo é uma cidade fictícia. Gerei as imagens de dia e de noite da baía, do parque e das torres para este projeto. Em [harbor.js](harbor.js), projetei as imagens em torno da câmera e dei às torres uma resposta maior à translação do observador. Há paralaxe limitada. As fachadas não têm interiores exploráveis, os barcos e os rastros na água permanecem fixos e o modo Study mantém o fundo de estúdio. A [comparação de seis vistas](vistas.html) e o [teste lateral](lateral.mp4) permitem conferir esses limites.

## 10. Histórico das notas independentes

As primeiras duas linhas vêm do [parecer visual inicial](history/baseline/visual.md). As demais levam ao parecer de cada entrega. Mantive a precisão publicada por cada avaliador, inclusive quando uma diferença pequena muda a decisão.

| Avaliação | Residence | Film | Study |
|---|---:|---:|---:|
| Primeira avaliação | 5,15 | 5,35 | 6,10 |
| Segunda avaliação | 5,70 | 5,90 | 6,70 |
| [Entrega inicial](history/baseline/visual-release.md) | 6,20 | 6,60 | 7,35 |
| [R4](history/r4/visual-current.md) | 6,25 | 6,45 | 7,35 |
| [R5](history/r5/visual-current.md) | 6,38 | 6,55 | 7,68 |
| [R6](history/r6/visual-current.md) | 6,60 | 6,975 | 7,55 |
| [R7](history/r7/visual-current.md) | 6,40 | 6,60 | 7,85 |
| [R8](history/r8/visual-current.md) | 7,10 | 7,28 | 8,33 |
| [R9](history/r9/visual-current.md) | 6,78 | 7,05 | 7,90 |
| [R10](history/r10/visual-current.md) | 7,25 | 7,60 | 7,75 |
| [R11](history/r11/visual-current.md) | 7,65 | 7,925 | 8,70 |
| [R12](history/r12/visual-current.md) | 7,25 | 7,425 | 8,65 |
| [R13](history/r13/visual-current.md) | 7,35 | 7,50 | 8,50 |
| [R14](history/r14/visual-current.md) | 7,35 | 7,55 | 8,10 |
| [R15](history/r15/visual-current.md) | 7,90 | 8,10 | 9,00 |
| [R16](visual-current.md) | 7,925 | 8,125 | 8,975 |

Os pareceres são julgamentos de imagens e movimentos, sujeitos à variação entre avaliadores. A tabela mostra inclusive as quedas. Na R16, Study recebeu 9 em estética, luz, materiais, mobiliário e estabilidade, 8,5 em composição e 9,5 em coerência. A média ponderada foi **8,975**, faltando **0,025**. A aprovação isolada da R15 permanece no histórico e não é transferida à R16. A cidade recebeu **8,5/10** separadamente.

## 11. O que verifiquei na última versão

### Arquitetura e uso

- O [teste da versão executada](regression/gate1.json) confirmou a correspondência do modelo carregado com o JSON. Com móveis e portas abertas, a grade continha 206 obstáculos registrados e 196.670 posições conectadas. Os 27 destinos e os seis boxes estavam acessíveis.
- A [regressão do navegador](regression/final.json) cobriu as nove combinações de estilo e navegação. Testei também as 14 portas operáveis, passagens mobiliadas e vazias, nove saídas de seção e aproximações aos assentos da varanda.
- A avaliação de uso amostrou 38.880 posições do passeio em diferentes estados de portas. Permaneceram uma passagem que exige direção cuidadosa no closet e um pequeno corte de enquadramento no lavabo. Gestos em um trackpad físico não foram verificados.

### Desempenho e estabilidade

Rodei o [benchmark](benchmark.mjs) no Chrome 159 em modo headless, macOS 14.4.1, Apple M3 Max com 128 GiB. Para cada estilo, usei resolução de 1920 × 1080, seis segundos de aquecimento, 60 segundos de percurso com dez operações programadas e uma repetição acelerada de seis segundos. A auditoria recalculou as estatísticas a partir dos [dados brutos](benchmark-release.json).

| Estilo | FPS médio | Média por quadro | Percentil 99 | Máximo |
|---|---:|---:|---:|---:|
| Residence | 59,919 | 16,689 ms | 16,8 ms | 33,4 ms |
| Film | 60,002 | 16,666 ms | 16,8 ms | 16,8 ms |
| Study | 60,002 | 16,666 ms | 16,8 ms | 16,8 ms |

Os limites eram média de até 16,7 ms, percentil 99 de até 25 ms e nenhum quadro acima de 50 ms em regime estável. No M3 Max, os três estilos ficaram dentro desses valores. Em Residence, cinco intervalos entre 33,2 e 33,4 ms ocorreram logo após a volta à luz diurna. A causa exata ficou em aberto.

As medições usam os tempos de animação do navegador. A apresentação física no monitor e a estabilidade de memória em uso prolongado continuam sem comprovação. O [parecer técnico](technical-current.md) também distingue o tempo da GPU do intervalo entre chamadas do navegador. O prompt original especificava **M3 Pro**. O equipamento disponível era um **M3 Max**. Embora a transcrição posterior mencione o Max, preservei o critério do pedido que orientou a construção.

### Distribuição

O [HTML final](index.html) tem 19.782.278 bytes. A reconstrução independente produziu um arquivo idêntico. O identificador SHA-256 completo é `5a7dc309f5248e3a55e628f99d50057a76cd1fccf31d8b85e1888c637ef3df41`.

O [ZIP só da aplicação](Forma-offline.zip) contém `index.html`, `THREE-LICENSE` e `START.txt`. Extraí o pacote em outra pasta, comparei o HTML com a versão avaliada, abri o arquivo localmente com a rede desativada, selecionei a varanda e alterei o horário. A verificação terminou sem requisições externas nem erro WebGL. O código-fonte separado e os relatórios permanecem na pasta de desenvolvimento.

## 12. Onde o trabalho parou

**Fim da implementação.** A última alteração da aplicação foi a correção da R16. Depois da apresentação dos resultados, você aprovou o estado do apartamento para demonstração e mudou o pedido para a produção de vídeo. Não houve uma nova rodada de desenvolvimento da aplicação após essa mudança de objetivo. A falha de compilação da R16 já tinha sido resolvida.

**Situação formal naquele ponto.** A arquitetura havia sido aprovada na resolução da fonte e a navegação havia sido aprovada no Chrome de desktop. A avaliação visual continuava abaixo da meta. A avaliação técnica permanecia pendente no hardware exigido. Eu encerrei a etapa de implementação sem obter aprovação nos quatro critérios. A indisponibilidade do M3 Pro impedia a certificação técnica, e o trabalho visual ainda tinha correções possíveis.

**Interrupção posterior.** Na etapa de vídeo, você pediu uma demonstração pura das funcionalidades, ampliou a duração desejada para cerca de 12 minutos e ressaltou a importância da animação completa. A conversa foi interrompida enquanto eu preparava as sequências. Algumas gravações continuaram em segundo plano. Na retomada, encontrei sete segmentos já codificados, incluindo os 108 segundos do passeio. Aproveitei esses arquivos e completei a montagem. A interrupção da conversa não corresponde a uma versão perdida do apartamento.

**Depois da retomada.** Entreguei a [demonstração de 12 minutos](Demonstracao-12min.mp4), o [passeio integral](Passeio-completo-01m48.mp4), os [destaques de 90 segundos](Destaques-90s.mp4) e o [mapa de tempos](Mapa-de-tempos.html). A sequência de 04:47 a 06:35 do vídeo longo contém os mesmos 3.240 quadros decodificados do passeio separado. A preparação desses materiais e a conferência do ZIP não alteraram o modelo 3D.

### O que ficou para uma eventual continuação

O ponto de partida é a R16 corrigida. O [último parecer visual](visual-current.md) indica onde concentrar a próxima revisão.

1. Comparar a entrada de luz na suíte e na sala de jantar com a incidência mais definida observada no quarto lateral.
2. Melhorar a resposta óptica das taças, do difusor da luminária e dos tecidos em primeiro plano. Conferir as mudanças de vários ângulos.
3. Rever o enquadramento da área de serviço, a presença do núcleo na vista superior do corredor e a repetição de compartimentos sanitários no fim do passeio.
4. Repetir a avaliação visual independente dos três estilos sobre uma mesma versão e os testes de arquitetura, interação e desempenho. Investigar os cinco intervalos mais longos depois da troca de horário e executar o roteiro no M3 Pro.

A [comparação de revisões](compare.html), o [histórico de desempenho](history/performance.md) e as [instruções de reprodução](README.md) permitem retomar o trabalho mantendo as evidências originais.
