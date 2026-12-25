import {Hand} from './hand.js';import {Reel} from './reel.js';import {FILM1} from './film1.js';import {FILM2} from './film2.js';import {FILM3} from './film3.js';import {Studio} from './studio.js';
window.__films={1:FILM1,2:FILM2,3:FILM3};window.__Reel=Reel;window.__Studio=Studio;window.__Hand=Hand;
const go=()=>{if(window.app&&app.ready){window.studio=new Studio(app,window.__films)}else setTimeout(go,200)};go();
