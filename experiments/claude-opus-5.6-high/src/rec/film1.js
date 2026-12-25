// Film 1: follows the talk. b = block, d = seconds. p = [plan x, plan y, eye height, heading, pitch, fov], o = [azimuth, elevation, distance, target x, target y, target height]
import {door,covers,mode,light,lights,furn,hour,cut,over} from './reel.js';
const W=370,C=545;
export const FILM1=[
// 01 opening
{b:'01',n:'Living',d:5,p:[[478,942,1.5,-60,-4],[425,925,1.45,-68,-5]]},
{b:'01',n:'Jantar',d:5,p:[[498,905,1.5,52,-5],[522,850,1.4,66,-6]]},
{b:'01',n:'Espaço gourmet',d:5,p:[[512,745,1.45,50,-5],[552,738,1.4,34,-6]]},
{b:'01',n:'Suíte master',d:5,p:[[432,80,1.5,240,-8],[395,84,1.4,232,-9]]},
{b:'01',n:'Terraço',d:5,p:[[270,1022,1.5,62,-6],[300,1004,1.45,72,-6]]},
{b:'01',n:'Sala de TV',d:5,p:[[262,905,1.45,-58,-5],[236,880,1.4,-66,-6]]},
// 02 from plan to 3D
{b:'02',n:'Planta original em tela cheia',d:7,cmp:'blend',m:'photo',o:[[0,90,28.4,368,547,.1],[0,90,26.8,368,547,.1]],on:A=>{A.blend=1}},
{b:'02',n:'Paredes sobem da planta',d:11,m:'model',furn:0,o:[[0,89.9,34,368,547,.1],[8,72,32,368,547,.3],[34,46,29,368,547,.5]],on:A=>{A.over3=1;A.cutH=.03},rm:[[2,9.5,cut(.03,2.84)],[7.5,10.5,over(1,.0)]]},
{b:'02',n:'Mobília e materiais sobem',d:9,m:'photo',o:[[34,46,29,368,547,.5],[60,42,27,368,547,.5]],on:A=>{A.cutH=.03},rm:[[.6,7,cut(.03,2.84)]]},
{b:'02',n:'Descida sobre o apartamento',d:4,p:[[560,1210,9.5,-32,-38,50],[505,1060,5.2,-34,-31,54],[478,985,3.05,-46,-20,58]]},
{b:'02',n:'Chegada ao living',d:3,p:[[476,948,1.75,-55,-7,60],[456,933,1.58,-60,-4,60]]},
// 03 running live in the browser
{b:'03',n:'Caminhada contínua: living, TV, ala íntima e suíte 2',d:33,ease:.25,p:[[470,935,1.6,-72,-4],[380,930,1.6,-80,-4],[285,905,1.6,-60,-5],[262,850,1.6,-88,-4],[245,805,1.6,-25,-3],[228,772,1.6,0,-3],[228,735,1.6,0,-3],[228,660,1.6,2,-3],[228,560,1.6,-2,-3],[227,478,1.6,-38,-4],[205,462,1.6,-88,-5],[170,461,1.6,-118,-7],[158,455,1.6,-150,-8]]},
{b:'03',n:'Entrada na cozinha',d:11,ease:.3,p:[[545,660,1.6,-6,-4],[541,600,1.6,2,-4],[541,560,1.6,30,-6],[546,530,1.6,72,-9],[556,515,1.6,112,-9]]},
{b:'03',n:'Giro livre de 360 graus no living',d:11,ease:.4,p:[[440,900,1.6,-60,-3],[440,900,1.6,30,-6],[440,900,1.6,120,6],[440,900,1.6,210,-10],[440,900,1.6,300,-3]]},
// 04 fidelity to the plan
{b:'04',n:'Comparação com cortina: planta e modelo',d:15,cmp:'swipe',m:'model',o:[[0,90,27.6,368,547,.1],[0,90,27.6,368,547,.1]],on:A=>{A.swipe=.03},rm:[[.8,5.6,(u,A)=>{A.swipe=.24+.50*(u*u*(3-2*u))}],[5.6,10,(u,A)=>{A.swipe=.74-.48*(u*u*(3-2*u))}],[10,14.4,(u,A)=>{A.swipe=.26+.24*(u*u*(3-2*u))}]]},
{b:'04',n:'Detalhe: suítes e corredor',d:10,cmp:'blend',m:'photo',o:[[0,90,11.5,175,400,.1],[0,90,11.5,175,560,.1]],rm:[[.5,4,(u,A)=>{A.blend=1-u}],[5.5,9,(u,A)=>{A.blend=u*.9}]],on:A=>{A.blend=1}},
{b:'04',n:'Detalhe: cozinha, serviço e gourmet',d:10,cmp:'blend',m:'photo',o:[[0,90,11.5,560,430,.1],[0,90,11.5,560,650,.1]],rm:[[1,5,(u,A)=>{A.blend=u*.95}],[6,9.4,(u,A)=>{A.blend=.95*(1-u)}]],on:A=>{A.blend=0}},
{b:'04',n:'Maquete vista de cima gira sobre a planta',d:10,m:'model',o:[[0,89.9,32,368,547,.1],[-30,52,30,368,547,.4]],on:A=>{A.over3=.9;A.cutH=1.1},rm:[[5,9,over(.9,.35)]]},
// 05 plan overlaid on the 3D, inferred heights
{b:'05',n:'Planta projetada no piso do modelo',d:12,m:'photo',o:[[30,40,22,330,640,.3],[-25,36,20,330,520,.3]],on:A=>{A.cutH=1.2},rm:[[1,4,over(0,.85)],[8.5,11.5,over(.85,0)]]},
{b:'05',n:'Planta no piso, vista de dentro',d:9,p:[[462,930,1.6,-62,-24],[410,915,1.6,-70,-26],[360,900,1.6,-60,-22]],rm:[[1,3,over(0,.8)],[6.4,8.6,over(.8,0)]]},
{b:'05',n:'Altura das paredes: corte subindo e descendo',d:11,m:'model',o:[[-38,34,24,360,600,.6],[-8,30,23,360,560,.6]],on:A=>{A.cutH=2.84},rm:[[.8,5,cut(2.84,.5)],[5.6,10.2,cut(.5,2.84)]]},
// 06 interior design close-ups
{b:'06',n:'Tecidos do sofá e almofadas',d:5,p:[[372,912,1.15,64,-20,42],[384,900,1.1,72,-22,40]]},
{b:'06',n:'Mesa de centro em madeira',d:5,p:[[458,930,1.35,-40,-29,40],[449,919,1.25,-41,-32,38]]},
{b:'06',n:'Mesa posta',d:5,p:[[551,789,1.42,124,-31,38],[561,797,1.34,124,-33,36]]},
{b:'06',n:'Pedra verde do gourmet',d:5,p:[[574,672,1.42,4,-5,42],[577,656,1.38,7,-6,40]]},
{b:'06',n:'Balcão gourmet',d:5,p:[[660,704,1.38,-42,-26,40],[646,690,1.34,-36,-28,38]]},
{b:'06',n:'Bancada da cozinha',d:5,p:[[604,506,1.38,92,-22,42],[622,512,1.34,98,-24,40]]},
{b:'06',n:'Painel ripado e arte',d:5,p:[[250,880,1.35,-32,-5,46],[230,862,1.3,-26,-6,44]]},
{b:'06',n:'Cama da master',d:5,p:[[342,84,1.35,176,-24,44],[322,92,1.28,170,-26,42]]},
{b:'06',n:'Bancada dupla da master',d:5,p:[[557,226,1.5,238,-19,62],[551,230,1.45,246,-20,60]]},
{b:'06',n:'Cuba dourada do lavabo',d:5,p:[[256,738,1.5,94,-19,62],[260,741,1.42,102,-22,56]]},
{b:'06',n:'Closet',d:5,p:[[330,240,1.5,86,-5,58],[362,240,1.45,88,-6,58]]},
{b:'06',n:'Estar do terraço',d:5,p:[[330,1010,1.4,70,-14,46],[346,1004,1.35,76,-16,44]]},
// 07 good from any angle
{b:'07',n:'Volta ao redor do jantar',d:14,ease:.35,p:[[512,765,1.5,112,-10],[505,850,1.45,82,-10],[540,915,1.4,48,-10],[615,925,1.4,4,-10],[680,900,1.45,-44,-10]]},
{b:'07',n:'Câmera rente ao chão',d:6,p:[[300,936,.32,-52,4,62],[276,922,.34,-58,3,62]]},
{b:'07',n:'Câmera junto ao teto',d:6,p:[[490,790,2.45,-140,-26,64],[455,800,2.4,-128,-27,64]]},
{b:'07',n:'Por trás do balcão gourmet',d:7,p:[[690,640,1.25,-120,-5],[684,700,1.3,-96,-5],[670,745,1.35,-70,-5]]},
// 08 three looks, one model
{b:'08',n:'Fotorrealista',d:7,p:[[490,790,1.5,-150,-6],[440,800,1.45,-136,-7]]},
{b:'08',n:'Cinematográfico, mesmo movimento',d:7,m:'cine',h:17.6,p:[[490,790,1.5,-150,-6],[440,800,1.45,-136,-7]]},
{b:'08',n:'Maquete, mesmo movimento',d:7,m:'model',p:[[490,790,1.5,-150,-6],[440,800,1.45,-136,-7]]},
{b:'08',n:'Troca ao vivo durante a caminhada',d:16,ease:.25,p:[[500,905,1.55,55,-5],[515,840,1.5,60,-6],[525,770,1.5,40,-6],[540,745,1.5,20,-6],[585,748,1.5,-20,-7]],ev:[[3.5,mode('cine')],[7,mode('model')],[10.5,mode('photo')],[13.4,mode('cine')]]},
{b:'08',n:'Suíte 3 nos três modos',d:13,p:[[166,656,1.5,-138,-7],[156,648,1.45,-126,-8]],ev:[[4,mode('cine')],[8.5,mode('model')]]},
{b:'08',n:'Maquete inteira',d:8,m:'model',o:[[40,40,29,368,547,.5],[75,34,28,368,547,.5]]},
// 09 walking with collisions
{b:'09',n:'Anda, esbarra na mesa e desliza até o sofá',d:12,walk:[472,944,-42,-16],gen:function*(A){let t=0;const n=A.nav;while(true){t+=yield;n.k.KeyW=t<4.4||(t>5.6&&t<9.6)?1:0;const T=(t<4.6?-42:20)*Math.PI/180;n.ty+=(T-n.ty)*.05}}},
{b:'09',n:'Porta fechada bloqueia; aberta, deixa passar',d:14,doors:{D10:0},walk:[228,500,-4,-4],gen:function*(A){let t=0;const n=A.nav,g=(v,a)=>v*Math.PI/180;while(true){t+=yield;n.k.KeyW=(t>.5&&t<1.35)||(t>2.9&&t<5)||(t>7.2&&t<9.6)?1:0;const T=t<1.2?-4:-88;n.ty+=(g(T)-n.ty)*.07;if(t>9.4)n.ty+=(g(-140)-n.ty)*.08;if(t>5.2)A.st.dynG['door:D10']=1}}},
// 10 free camera
{b:'10',n:'Sobe, atravessa o teto e olha de cima',d:12,ease:.4,p:[[455,930,1.6,-58,-4],[440,915,2.2,-58,-14],[430,905,4.2,-52,-34],[400,960,8,-30,-46],[380,1040,12,-8,-46]]},
{b:'10',n:'Atravessa paredes em linha reta',d:12,m:'photo',lin:1,p:[[90,700,1.5,3,-4],[100,500,1.5,1,-4],[108,300,1.5,8,-4],[170,150,1.5,40,-5],[260,110,1.5,78,-6]]},
{b:'10',n:'Voo por fora da fachada',d:11,ease:.4,h:16.6,ceil:'on',expo:.82,p:[[900,1010,3.2,-62,-10],[840,860,2.4,-72,-7],[815,700,2.2,-92,-6],[850,520,3.4,-112,-12]]},
// 11 architectural model
{b:'11',n:'Volta completa na maquete',d:16,m:'model',lin:1,o:[[30,38,30,368,547,.5],[150,34,29,368,547,.5],[270,36,29,368,547,.5],[390,40,30,368,547,.5]]},
{b:'11',n:'Retirada do teto',d:10,m:'model',ceil:'on',o:[[28,48,27,368,547,.5],[44,46,26,368,547,.5]],on:A=>{A.cutH=2.9},ev:[[2.6,A=>{A.ceil='off';A.cutH=2.84}],[7,mode('photo')]],rm:[[3,6.6,cut(2.84,2.0)]]},
{b:'11',n:'Paredes da frente se escondem sozinhas',d:11,m:'model',o:[[20,24,24,368,547,.5],[80,24,24,368,547,.5],[140,26,25,368,547,.5]],ev:[[1.2,A=>{A.autoWalls=true}]]},
{b:'11',n:'De cima para isométrica',d:9,m:'photo',o:[[0,89.9,34,368,547,.2],[0,89.9,33,368,547,.2],[42,46,29,368,547,.5]]},
// 12 doors
{b:'12',n:'Porta da suíte fecha e abre',d:7,p:[[112,452,1.5,86,-5],[124,455,1.5,86,-5]],ev:[[1,door('D10',0)],[3.8,door('D10',1)]]},
{b:'12',n:'Porta do lavabo',d:6.5,p:[[222,748,1.5,86,-5,64],[226,747,1.5,84,-5,64]],doors:{D16:0},ev:[[1.2,door('D16',1)]]},
{b:'12',n:'Porta de correr do closet',d:6.5,p:[[452,130,1.5,176,-6],[455,145,1.5,178,-7]],doors:{D04:0},ev:[[1.2,door('D04',1)]]},
{b:'12',n:'Todas as portas ao mesmo tempo',d:9,m:'model',o:[[0,72,24,300,480,.5],[10,66,22,300,470,.5]],on:A=>{A.cutH=2.35},ev:[[1.4,A=>A.allDoors(0)],[5,A=>A.allDoors(1)]]},
// 13 individual lights
{b:'13',n:'Living: cada luminária por vez',d:13,h:20.3,p:[[300,935,1.5,24,-4],[318,925,1.45,30,-5]],ev:[[1.2,light('lamp_side',0)],[2.4,light('lamp_console',0)],[3.6,light('down_hall',0)],[4.8,light('cove_social_0',0)],[6,light('pend_dining',0)],[7.2,light('lamp_side',1)],[8.4,light('lamp_console',1)],[9.6,light('pend_dining',1)],[10.6,light('cove_social_0',1)],[11.4,light('down_hall',1)]]},
{b:'13',n:'Jantar e gourmet',d:10,h:20.3,p:[[500,900,1.5,55,-4],[515,885,1.45,52,-5]],lightsOff:['pend_dining','pend_gourmet','gour_led','cove_social_1','down_dining'],ev:[[1.2,light('pend_dining',1)],[2.8,light('pend_gourmet',1)],[4.4,light('gour_led',1)],[6,light('cove_social_1',1)],[7.6,light('down_dining',1)]]},
{b:'13',n:'Master: abajures e cabeceira',d:11,h:20.6,p:[[392,76,1.45,-160,-10],[372,84,1.4,-168,-11]],lightsOff:['lamp_mbed_l','lamp_mbed_r','head_led','cove_master_0','down_master'],ev:[[1.2,light('lamp_mbed_l',1)],[2.8,light('lamp_mbed_r',1)],[4.4,light('head_led',1)],[6,light('cove_master_0',1)],[8.4,light('cove_master_0',0)],[9.4,light('head_led',0)]]},
// 14 curtains and blinds
{b:'14',n:'Cortinas da sala de TV',d:10,p:[[262,900,1.5,-62,-4],[250,890,1.5,-62,-4]],ev:[[1,covers(0)],[5.6,covers(1)]]},
{b:'14',n:'Cortinas da master',d:9,p:[[450,157,1.5,-53,-6],[443,153,1.5,-53,-6]],ev:[[.8,covers(0)],[5,covers(1)]]},
// 15 time of day
{b:'15',n:'Living do amanhecer à noite',d:18,h:6.2,p:[[480,943,1.5,-60,-4],[462,937,1.5,-62,-4]],rm:[[1,16.5,hour(6.2,20.6)]]},
{b:'15',n:'Jantar com vista para a cidade',d:14,h:15.5,p:[[500,765,1.5,112,-5],[512,772,1.5,108,-5]],rm:[[1,12.5,hour(15.5,20.4)]]},
{b:'15',n:'Sol entrando na master',d:12,h:7,p:[[232,140,1.5,96,-8],[236,132,1.5,100,-8]],rm:[[.8,11,hour(7,18.4)]]},
{b:'15',n:'Terraço ao entardecer',d:11,h:16.4,p:[[425,965,1.5,-118,-7],[415,970,1.5,-116,-7]],rm:[[.6,10,hour(16.4,19.8)]]},
// 16 furnished and empty
{b:'16',n:'Living: mobiliado, vazio, mobiliado',d:10,p:[[478,942,1.5,-60,-4],[450,934,1.5,-62,-4]],ev:[[3,furn(false)],[7,furn(true)]]},
{b:'16',n:'Suíte 1: mobiliada e vazia',d:8,p:[[165,292,1.5,-44,-6],[158,288,1.5,-46,-7]],ev:[[2.6,furn(false)],[5.6,furn(true)]]},
{b:'16',n:'Apartamento inteiro: vazio e mobiliado',d:11,m:'photo',furn:0,o:[[0,62,27,368,547,.4],[20,56,26,368,547,.4]],on:A=>{A.cutH=2.3},ev:[[3.4,furn(true)],[7.4,furn(false)],[9,furn(true)]]},
// 17 measurements
{b:'17',n:'Medidas de todos os ambientes',d:11,m:'model',dims:1,o:[[0,89.9,22,300,420,.1],[0,89.9,22,440,700,.1]],on:A=>{A.cutH=1.2}},
{b:'17',n:'Medidas dentro da cozinha',d:7,dims:1,p:[[524,502,1.6,126,-18,66],[530,506,1.6,120,-18,66]]},
{b:'17',n:'Medidas dentro da suíte 3',d:7,dims:1,p:[[168,660,1.6,-138,-18,66],[162,656,1.6,-132,-18,66]]},
// 18 automatic tour
{b:'18',n:'Passeio cinematográfico automático',d:62,tour:0,m:'cine',h:16.8},
// 19 geometry first, beauty later
{b:'19',n:'Só geometria: paredes a partir da planta',d:10,m:'model',furn:0,o:[[-20,60,28,368,547,.4],[14,44,26,368,547,.5]],on:A=>{A.over3=.9;A.cutH=.03},rm:[[1,8.4,cut(.03,2.84)]]},
{b:'19',n:'Caminhada no modelo sem mobília',d:12,m:'model',furn:0,ease:.3,p:[[505,900,1.55,-72,-4],[420,900,1.55,-80,-4],[330,880,1.55,-76,-4],[250,860,1.55,-60,-4]]},
{b:'19',n:'Mesma cena: geometria, materiais, mobília, luz',d:19,m:'model',furn:0,p:[[478,942,1.5,-60,-4],[440,930,1.45,-64,-5]],ev:[[4,mode('photo')],[8.6,furn(true)],[13.6,mode('cine')]],rm:[[14,18.4,hour(9.6,18.2)]]},
{b:'19',n:'Jantar e gourmet: de bloco a ambiente pronto',d:13,m:'model',furn:0,p:[[690,755,1.5,-150,-6],[660,770,1.45,-138,-7]],ev:[[3.4,mode('photo')],[7.4,furn(true)]]},
// 20 secondary rooms get the same care
{b:'20',n:'Bancada da suíte master',d:6,p:[[553,224,1.5,236,-18,66],[547,230,1.45,250,-19,66]]},
{b:'20',n:'Banheira',d:6,p:[[548,253,1.5,312,-18,68],[541,246,1.45,322,-19,68]]},
{b:'20',n:'Lavabo',d:6,p:[[256,738,1.5,88,-15,70],[260,742,1.45,106,-18,70]]},
{b:'20',n:'Escritório',d:6,p:[[231,624,1.5,104,-17,70],[236,628,1.45,94,-17,68]]},
{b:'20',n:'Café da ala íntima',d:6,p:[[233,293,1.5,140,-10,62],[244,303,1.45,130,-11,62]]},
{b:'20',n:'Galeria da rouparia',d:6,p:[[308,630,1.5,82,-4,64],[345,627,1.5,84,-4,64]]},
{b:'20',n:'Cozinha de serviço',d:6,p:[[566,360,1.5,322,-9,64],[552,352,1.45,314,-10,64]]},
{b:'20',n:'Banheiro da suíte 2',d:6,p:[[150,427,1.5,330,-15,70],[146,421,1.45,318,-15,70]]},
{b:'20',n:'Banheiro da suíte 3',d:6,p:[[155,602,1.5,222,-15,70],[151,607,1.45,232,-15,70]]},
// 21 the four reviewers
{b:'21',n:'Auditor: planta, cotas e corte',d:12,m:'model',dims:1,o:[[0,89.9,13,150,430,.1],[0,89.9,13,190,300,.1]],on:A=>{A.over3=.75;A.cutH=1.2}},
{b:'21',n:'Crítico visual: luz e materiais',d:10,m:'cine',h:17.8,p:[[262,800,1.45,-125,-6],[240,822,1.4,-112,-7]]},
{b:'21',n:'Experiência: cortinas e luz respondem',d:13,h:18.2,p:[[450,157,1.5,-53,-6],[443,151,1.5,-58,-6]],ev:[[1,covers(0)],[5,light('cove_master_0',0)],[6.2,light('cove_master_0',1)],[7.6,covers(1)],[11,light('lamp_mbed_r',0)],[12,light('lamp_mbed_r',1)]]},
{b:'21',n:'Técnico: giro rápido e troca de modos',d:12,ease:.2,p:[[430,880,1.6,-60,-4],[430,880,1.6,60,-5],[430,880,1.6,180,-5],[430,880,1.6,300,-4],[430,880,1.6,420,-5]],ev:[[4,mode('cine')],[7.6,mode('model')],[10,mode('photo')]]},
// 22 closing
{b:'22',n:'Noite: living',d:6,m:'cine',h:20.4,p:[[478,942,1.5,-60,-4],[440,930,1.45,-66,-5]]},
{b:'22',n:'Noite: jantar e cidade',d:6,m:'cine',h:20.4,p:[[500,770,1.45,112,-5],[520,790,1.4,102,-6]]},
{b:'22',n:'Noite: gourmet',d:6,m:'cine',h:20.4,p:[[690,740,1.45,-52,-6],[668,738,1.4,-44,-7]]},
{b:'22',n:'Noite: master',d:6,m:'cine',h:20.4,p:[[430,80,1.45,240,-8],[402,86,1.4,232,-9]]},
{b:'22',n:'Noite: terraço',d:6,m:'cine',h:20.4,p:[[280,1012,1.5,64,-6],[302,1000,1.45,72,-6]]},
{b:'22',n:'Noite: suíte 3',d:6,m:'cine',h:20.4,p:[[166,656,1.5,-138,-7],[152,648,1.45,-124,-8]]},
{b:'22',n:'Entardecer até a janela',d:11,m:'photo',h:17.7,ease:.4,p:[[470,770,1.6,112,-4],[540,800,1.6,96,-3],[600,765,1.6,70,-3],[668,752,1.6,62,-4]]},
{b:'22',n:'Do apartamento à maquete e de volta à planta',d:20,m:'photo',o:[[40,36,17,400,800,.6],[28,46,26,368,600,.5],[6,72,31,368,547,.3],[0,89.9,33,368,547,.1],[0,89.9,33,368,547,.1]],on:A=>{A.cutH=2.84},ev:[[7,mode('model')]],rm:[[10.5,15.5,cut(2.84,.03)],[11,14.5,over(0,1)]]},
];
