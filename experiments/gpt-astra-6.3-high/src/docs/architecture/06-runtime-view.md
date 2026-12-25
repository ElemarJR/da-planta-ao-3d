# 06 · O que acontece durante uma visita

Para depurar a página ou interpretar uma captura. Os cenários seguem a R16 corrigida com WebGL 2 disponível. Os códigos B remetem aos [componentes](05-building-blocks.md). Salvo indicação, o estado vive na página e a recuperação completa recarrega o documento.

## S1 · Do arquivo ao primeiro controle

![Inicialização da página e trabalho anterior à interação](diagrams/F11.svg)

[F11 · Fonte e interpretação](diagrams/README.md)

Ao abrir o arquivo, os módulos incorporados iniciam carregamento de imagens em B8 e constroem o registro em B6. B7 consome esses objetos ao ser avaliado, cria malhas, calcula iluminação estática e registra volumes de móveis. B5 instancia WebGLRenderer, anexa o canvas, chama init(r) e só depois cria a câmera e liga os controles. A imagem base da planta tem sua própria promessa de decodificação, que marca a textura para atualização.

[O callback do gerenciador](../../app.js#L211-L217) percorre Walk, poses internas e Study, retorna a Residence em Model, remove o indicador e agenda frame. Não há desenho explícito de cada combinação possível. O primeiro ensaio de R4 podia iniciar trabalho antes da imagem assíncrona e atrasar a entrada em Walk. A versão de [ADR-029](../../ADRs/ADR-029-aguardar-recursos-gerenciados-e-aquecer-poses-antes-de-liberar-a-cena.md) põe o aquecimento atrás da carga gerenciada. Falha de decodificação da planta, contexto indisponível ou programa inválido não têm recuperação específica demonstrada. Verificar erros do navegador e o artefato em disco antes de repetir a abertura.

## S2 · O quadro crítico

Trecho literal de [app.js 220–225](../../app.js#L220-L225), depois da assinatura de frame.

~~~js
requestAnimationFrame(frame);if(manual)return
let dt=Math.min(.04,(now-last)/1000);last=now
if(playing){if(!paused)elapsed+=dt;shot(elapsed);if(elapsed>=108)stop()}
else if(nav)move(dt)
animate(dt);ui();render()
~~~

O próximo callback já fica agendado. Em manual o cliente retorna sem avançar o relógio. Em uso normal, dt em segundos é limitado a 0,04. Uma pausa longa não produz um salto proporcional, mas o tempo de passeio pode atrasar. O movimento lê as portas antes de animate atualizar as folhas daquele quadro. ui deriva o destino e a dica antes do desenho. A ordem é importante ao reproduzir uma regressão com a API.

![Passes de uma vista e reflexão condicional](diagrams/F12.svg)

[F12 · Fonte e interpretação](diagrams/README.md)

[B5 retira o plano e a cidade e desativa refletores](../../app.js#L219). B8 ajusta o alvo ao buffer, esconde a lista de vidro, substitui o material por profundidade e desliga temporariamente sombras. Após desenhar, devolve o alvo à tela, o fundo, a lista e a configuração. A passagem principal usa a profundidade para 28 amostras por execução de obscurance. [O shader](../../scene.js#L104-L110) pula esse termo durante o reflexo.

A vista urbana depende primeiro de estar fora de Model e Study e depois de near menor que 27. B10 só é habilitado em Walk ou Fly, fora de Study, com paredes inteiras e near menor que 20. Filtra direção e distância inferior a 160, sem exigir que a câmera esteja dentro do contorno. Cada elegível visível pode chamar uma passagem aninhada. A bancada dupla compartilha uma geometria, a água perturba a amostra com funções fixas. O finally restaura o sinal de reflexão e os demais refletores. O pré-passe não oferece a mesma guarda contra exceções. Um erro gráfico pode deixar o quadro inválido mesmo com UI responsiva. [ADR-015](../../ADRs/ADR-015-amostrar-profundidade-opaca-para-oclusao-em-tela.md), [ADR-017](../../ADRs/ADR-017-unir-espelhos-do-spa-e-habilitar-reflexoes-elegiveis-sem-recursao.md) e [ADR-019](../../ADRs/ADR-019-compor-baia-parque-e-torres-em-camadas-diurnas-e-noturnas.md).

## S3 · Trocar controle e mover

Em [navigation](../../app.js#L97-L109) a troca solta o ponteiro, limpa teclas e arrasto, restaura near 0,6 e zoom 1 e seleciona o campo de visão. Model habilita órbita, reinicia a vista com corte e desliga teto. Plan e Axon são poses da câmera de perspectiva. Walk entra com teto e altura 72. Fly permite Q/E, ignora colisões e inicia sem teto. A passagem Fly → Walk pode usar pose do índice atual se a câmera estiver bloqueada, acima de H ou fora do contorno. Uma seleção explícita tem precedência.

Em [move](../../app.js#L187-L193), teclas definem vetor horizontal relativo ao ângulo da câmera. A velocidade base é 67 unidades por segundo e com Shift é 160. O máximo horizontal por atualização normal é 6,4 unidades. Testa primeiro X, depois Z com o X já aceito. Esse deslizamento por eixo não é varredura contínua. Walk usa disco de raio 8 contra caixas. Fly contorna ambos os testes. Perda de foco limpa teclas e arrasto. Reset volta à pose de referência ou à maquete. [ADR-022](../../ADRs/ADR-022-compartilhar-camera-em-orbita-caminhada-e-voo.md) e [ADR-023](../../ADRs/ADR-023-resolver-caminhada-com-disco-e-retangulos-por-eixo.md).

## S4 · Selecionar na planta e manter a orientação

O clique no retângulo do mapa é normalizado para a grade original. [nearest](../../app.js#L110-L128) minimiza distância aos limites das zonas. Em empate vence a primeira. visit interrompe o passeio, entra em Walk no destino e recolhe o painel ampliado. Na volta, ui lê posição e vetor de direção da câmera, limita o ponteiro a uma margem de 20 unidades e usa sectionRoom se aplicável. Em Model o índice selecionado não é atualizado por proximidade. Off plan compara o retângulo inteiro da imagem, não a poligonal do apartamento. Se um limite ambíguo escolher a zona vizinha, a lista permite escolha explícita. A mistura controla opacidades complementares do SVG e da textura de piso. A perspectiva pode deslocar elementos altos. [ADR-025](../../ADRs/ADR-025-sobrepor-raster-svg-e-plano-3d-no-mesmo-registro.md) e [ADR-038](../../ADRs/ADR-038-representar-zonas-por-limites-retangulares-e-poses-ordenadas.md).

## S5 · Acionar a porta da varanda

![Comando, animação e consulta de passagem](diagrams/F13.svg)

[F13 · Fonte e interpretação](diagrams/README.md)

A lista entrega um objeto de things. Alternativamente, fora de Model, passeio e seção, ui calcula alvo por distância e direção, com penalidade para luz e restrições adicionais de altura e sentido em Fly. F troca o alvo atual sem consulta de linha de visão. O botão coletivo usa o primeiro termo do rótulo para achar o tipo. Em [operate e animate](../../app.js#L129-L146), open é intenção. value é progresso. Em condições normais varia até 1,65 por segundo. Tecidos mudam escala entre 1 e 0,13. Apenas portas entram no predicado de bloqueio.

![Transições da folha com proteção de ocupação](diagrams/F14.svg)

[F14 · Fonte e interpretação](diagrams/README.md)

O fechamento em Walk consulta o vão inteiro. Se o disco o ocupa, a intenção volta para aberta e a atualização daquela folha termina nesse passo. O painel se retrai por escala a partir do pivô. A caixa encurta pela mesma fração. Ao abrir totalmente, a folha fica oculta. A proteção não se aplica em Fly. Testar também meio curso, pois endpoints corretos não teriam detectado o defeito histórico [T2](../../technical-current.md#L16) de [ADR-044](../../ADRs/ADR-044-transladar-a-caixa-inteira-durante-o-fechamento-parcial-inicial.md). Ver o [exemplo numérico](07-data-and-domain-model.md) e [ADR-024](../../ADRs/ADR-024-animar-folhas-e-tecidos-por-escala-e-sincronizar-o-bloqueio-da-porta.md).

## S6 · Estilo, hora, mobília e cortes

Com cena pronta, treatment aplica style e illuminate sem chamar navigation. [style](../../scene.js#L717-L727) ajusta mapa, normal, cor e rugosidade. Study suprime mapas dos materiais tratados. [light](../../scene.js#L728-L740) deriva intensidade do ciclo senoidal diário, posição solar, névoa e mistura urbana. Film usa parâmetros próprios. Um comando de luz altera o peso da fonte e a emissão, com parcelas locais no shader. O botão de sol alterna 14 e 21 horas a partir desses horários. O controle contínuo da interface fornece a hora. A atualização sinaliza sombra nova, sem refazer o campo de luz. Não há garantia de variação suave entre horas.

Ao remover móveis, [B5](../../app.js#L165-L168) troca a visibilidade do grupo, usa o mesmo booleano para blocked e pede a máscara correspondente via visibility. Ao restaurar em posição bloqueada em Walk, tenta pose da zona. A marcenaria fixa permanece. Cortar paredes altera visibilidade ou escala vertical de malhas elegíveis, não a estrutura de colisão. Se uma barreira parecer invisível, restaurar paredes e verificar loose antes de alterar o traçado. [ADR-020](../../ADRs/ADR-020-aplicar-residence-film-e-study-a-mesma-cena.md), [ADR-021](../../ADRs/ADR-021-expor-cortes-globais-e-teto-separado-sobre-uma-base.md) e [ADR-041](../../ADRs/ADR-041-sincronizar-mobiliario-visivel-colisoes-e-mapa-de-contato.md).

## S7 · Passeio e seções

![Controle de reprodução e destinos na saída](diagrams/F15.svg)

[F15 · Fonte e interpretação](diagrams/README.md)

[Tour](../../app.js#L147-L161) inicia em Walk, usa path, pesos de hold e posição normalizada para escolher uma das 27 tomadas. A pose varia durante a tomada. Os limites usam cortes e alguns escurecimentos, sem simular caminhada entre portas. Em pausa o relógio da tomada para, mas shot ainda é chamada e animate pode continuar. O botão de parada volta a Model. O fim automático chama stop sem a chamada adicional a navigation(0). Selecionar um destino interrompe o percurso.

Nas [nove seções](../../app.js#L36-L78), near e zoom favorecem o assunto. A câmera pode estar em zona vizinha. sectionRoom preserva a identidade apresentada e a troca para Walk pode recuperar o destino, correção observada na [R11](../../history/r11/ux-current.md). A saída restaura projeção. sectionShot é uma condição de apresentação dentro do percurso, não outro modo de navegação. [ADR-027](../../ADRs/ADR-027-dirigir-27-tomadas-temporizadas-na-cena-interativa.md) e [ADR-047](../../ADRs/ADR-047-usar-secoes-dirigidas-com-recorte-e-destino-explicito.md).

## S8 · Medir, interromper e encerrar

B12 habilita manual, comanda shot, animate, ui e render e coleta intervalos [por relógio](11-quality-attributes.md). A coleta termina com dados e fechamento do navegador em finally. Erros de console devem ser lidos no registro, não inferidos apenas do código de saída. A página do visitante permanece ativa até recarregar ou fechar. O gerador PMREM é descartado depois da criação da sonda. O alvo de profundidade é reutilizado. Não se encontrou rotina do cliente para descartar e reinstanciar uma sessão inteira em outra planta. Trocar estilo não encerra a sessão. [ADR-032](../../ADRs/ADR-032-medir-percursos-de-60-s-por-estilo-com-relogios-separados.md), [ADR-033](../../ADRs/ADR-033-acompanhar-retencao-apos-coleta-e-contar-recursos-em-rotas-repetidas.md) e [ADR-048](../../ADRs/ADR-048-expor-controle-de-quadro-e-inspecao-no-cliente-distribuido.md).

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](07-data-and-domain-model.md)
