# Gate 4 · Utilidade para manutenção e evolução

**Aprovado para a referência avaliada.** Cinco cenários, 24 de 25 implicações de alto impacto antecipadas (96%), seis de seis invariantes críticos identificados. Duas sugestões menores de precisão. Nenhuma dependência ausente que torne insegura a intervenção descrita.

## Separação das etapas e critério

A primeira entrega foi [impact.md](impact.md), SHA-256 7ab5276b4f3285a95e7195e84860319a665c4beb6e6ff613bf3d6e762d9c83af. Recebi acesso à implementação em seguida. Conferi fontes atuais, amostras históricas e rotinas de teste por leitura estática. HTML local com SHA-256 5a7dc309f5248e3a55e628f99d50057a76cd1fccf31d8b85e1888c637ef3df41. Não executei alterações representativas nem medi o desempenho de soluções hipotéticas.

Reconstruí os caminhos da entrada até a verificação. A unidade de contagem é uma consequência que, se ignorada, pode invalidar a geometria, uma interação, a imagem, a medição ou o pacote. Agrupei ocorrências equivalentes de uma mesma consequência, sem contar arquivos, ADRs ou testes como pontos extras. Cada item numerado abaixo integra o denominador. Para receber crédito, a previsão correspondente precisava apontar a consequência e o mecanismo ou ponto de intervenção. Uma referência genérica à necessidade de testes não basta. Caminhos a seguir relativos a outputs. Os capítulos 05–07 e 14 orientaram a localização, o capítulo 11 orientou a aceitação.

## IMP-01 · Raster e slider · 5/6

1. **Sim.** model.py:16–21 fixa o vão entre 271 e 403. Os trechos contíguos precisam fechar o vão antigo e respeitar o contorno da varanda.
2. **Sim.** model.py:72–77, daylight.js:7–23 e scene.js:46 confirmam unidade, stride da grade e normalização no shader. Preservar o registro lógico evita relocalizar todos os pontos. Mudar a grade exigiria migrar esses consumidores.
3. **Não creditado.** model.py:77–83 cria uma imagem fixa e chama Image.blend com o PNG aberto diretamente. Só transformar coordenadas não resolve a incompatibilidade de dimensões no gerador. A previsão propôs a transformação, sem localizar esta condição de falha de produção. Gerar uma cópia normalizada para a mistura ou projetar nas dimensões da entrada. É falha explícita, anterior à entrega, coberta pelo ensaio de regeneração proposto.
4. **Sim.** shell.html:9 e app.js:119–124,200 repetem o registro em viewBox, clique, SVG, plano e indicador. build.mjs:4 incorpora o raster separadamente.
5. **Sim.** scene.js:174–187,202–208 e geometry.js:7–18 separam guarda, aparência e bloqueio. A condição de guarda depende das coordenadas. Na parede horizontal de z=960, mudar apenas os extremos próximos de 337 não basta para ativá-la. A revisão é preventiva.
6. **Sim.** route.mjs:5–7 usa origem fixa. gate1.cjs:10–19 parte da pose de Salon e lê o modelo implantado com obstáculos. Estes testes têm alcances diferentes. ux-slider.js:2–9 complementa a busca com ações reais, mas fixa a zona 26 e doors[1].

## IMP-02 · Quarto estilo · 5/5

1. **Sim.** app.js:14–27 separa labels e modes. As abas são criadas dinamicamente. A inspeção do contêiner no shell é suficiente se ele acomodar o quarto botão.
2. **Sim.** scene.js:39,177–187,207,706 distingue glass e frost, funde por material e exclui apenas glass da projeção de sombra e o inclui na lista de transparentes. Aplicar o mesmo tratamento a todas as janelas exigiria uma decisão adicional.
3. **Sim.** scene.js:717–735 reatribui mapas, rugosidade e iluminação. A opacidade originalmente criada em mat precisará ser restaurada se passar a variar. app.js:219 decide reflexos e fundo em conjunto com light.
4. **Sim.** app.js:212–216 aquece parte das combinações. history/r4/app.js:171–178 iniciava diretamente o ciclo. check-switch.mjs:13–19 enumera botões que não cobririam o quarto estilo.
5. **Sim.** capture.mjs:42–45 tem limites separados de estilo e vista. benchmark.mjs:36 e check-retention.mjs:15–17 limitam o universo a três estilos. Alterar o índice errado pode gerar mais vistas sem testar a variante.

## IMP-03 · Giro · 5/5

1. **Sim.** geometry.js:7–13 admite apenas door e slider como móveis. Um novo tipo não reconhecido cria bloqueio fixo. scene.js:202–208 ancora o grupo na primeira extremidade.
2. **Sim.** app.js:137–145 e geometry.js:17 fazem a folha desaparecer visual e fisicamente no fim. A mesma condição de colisão está em history/r4/geometry.js:17. Uma folha aberta de giro ainda ocupa espaço.
3. **Sim.** app.js:141,221–225 protege só o fechamento no retângulo original e atualiza o movimento antes da folha. É preciso avaliar o arco nas duas direções e o disco já movido.
4. **Sim.** app.js:121–136,209 expõe o desenho do vão, interação por objeto e ação coletiva por prefixo. O ponto de seleção precisa permanecer alcançável e coerente com a nova folha.
5. **Sim.** app.js:31–34,142–144 acopla corte, visibilidade e atualização de sombras. gate1.cjs:17 verifica portas abertas pelo valor de progresso. O valor máximo deixaria de provar ausência de obstáculo lateral, justificando repetir busca e sondas.

## IMP-04 · Pré-passe · 5/5

1. **Sim.** atmosphere.js:17–26 mantém um único alvo com DepthTexture e dimensões do buffer. Um fator alternativo precisa ser aplicado também à comparação de tamanho antes da realocação.
2. **Sim.** atmosphere.js:39–54 usa uBuffer em gl_FragCoord, raio e deslocamentos. Usar ali diretamente o tamanho reduzido deslocaria a amostragem em tela.
3. **Sim.** O laço de 28 leituras está definido em atmosphere.js e é executado pelo shader de scene.js:110 fora do reflexo. O custo por fragmento principal não cai automaticamente.
4. **Sim.** app.js:219, atmosphere.js:27–38 e mirrors.js:23–29 mostram exclusão de objetos, retorno à tela e guarda de reflexão. A restauração de visibilidade dos omitidos força true. Não há salvamento universal de estado.
5. **Sim.** benchmark.mjs:36–77 separa os modos, consulta extensão e agenda a volta ao dia em 53 s. check-retention.mjs e check-switch.mjs tratam riscos adicionais. Manter o perfil original é necessário para a comparação.

## IMP-05 · WebP e segundo navegador · 4/4

1. **Sim.** build.mjs:3 embute todo o diretório, com JPEG como alternativa a PNG. atmosphere.js:3–15 resolve chaves por prefixo. A migração exige compatibilizar nome e MIME e retirar duplicatas da seleção.
2. **Sim.** harbor.js:6,13–17,50–52 usa dimensões e alfa para compor as torres. O alfa é essencial. atmosphere.js:5–15 distingue cor, normais e comportamento nas bordas.
3. **Sim.** app.js:212–216 depende do gerenciador de carga. check-embedded.mjs:20–35 decodifica e compara sufixos e bytes, sem validar o MIME explicitamente. Sua enumeração já aceita novas extensões. Convém acrescentar a asserção de tipo e conferir falhas.
4. **Sim.** check-embedded.mjs:6–9 e benchmark.mjs:6–9,40 dependem de Chrome ou do hospedeiro. cidade-package.py:3–6 exige hash atualizado. O navegador adicional precisa de ensaio próprio sem rede e de resultados identificados por ambiente.

## Invariantes confrontados

ID | Previsão e confirmação | Resultado
---|---|---
I1 | IMP-01 mantém registro, escala interpretada e identidade de zonas. model.py:72–83 e app.js:119–124 | Presente
I2 | IMP-01/03 alinham passagem, folha, disco e sombras inclusive no meio do percurso, respeitadas as exceções de Fly e corte. geometry.js:14–18 e app.js:137–145 | Presente
I3 | IMP-02 mantém geometria, pose e interações ao trocar estilo sem chamar navigation. app.js:26–27 | Presente
I4 | IMP-03/04 pedem comandos reais e medição da mesma cena, com a regra I4 referida na previsão. app.js:221–227 separa avanço manual de avanço automático | Presente
I5 | IMP-05 mantém visita local, procedência e vínculo do pacote à prova. build.mjs:3–4 e cidade-package.py:3–6 | Presente
I6 | IMP-02/04/05 preservam perfil explícito, resolução e nova avaliação por estilo e ambiente. benchmark.mjs:6–9,36–44 e briefing | Presente

## Parecer prático

A referência permite iniciar pelo proprietário de cada dado no capítulo 05, investigar a ordem de atualização no 06 e localizar representações divergentes no 07. A sequência de produção dos capítulos 08–09 separa geração, incorporação e ensaio. Isso ajudou a distinguir o tratamento de imagem do controle de câmera e o custo do alvo do custo de amostragem. As decisões e os riscos dos capítulos 12–14 permitem justificar alternativas e planejar regressões sem afirmar que a solução proposta já funciona.

**Melhorias menores.** Em M1 explicitar a igualdade de dimensões no blend e mencionar o índice literal de ux-slider.js, que deveria ser conferido pelo tipo após alterar a ordem. A primeira lacuna perde um ponto por poder interromper a produção. A segunda é localizada e já contemplada pela migração de sondas. Nenhum invariante crítico faltou. Não encontrei orientação materialmente enganosa. A aprovação trata da utilidade da documentação para planejar mudanças, sem reavaliar a qualidade do produto.
