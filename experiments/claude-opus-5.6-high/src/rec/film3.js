// Film 3: long takes for background. Same route by day and into the night, then the application's own cinematic tour.
import {oneTake} from './onetake.js';import {hour} from './reel.js';
export const FILM3=[
{b:'A',n:'Caminhada sem cortes por todos os cômodos, de manhã',d:170,gen:oneTake,h:9.6},
{b:'B',n:'Mesma caminhada, cinematográfico, da tarde para a noite',d:170,gen:oneTake,m:'cine',h:16.6,rm:[[4,150,hour(16.6,20.4)]]},
{b:'C',n:'Passeio cinematográfico da aplicação, completo',d:'tour',tour:0,h:9.6},
];
