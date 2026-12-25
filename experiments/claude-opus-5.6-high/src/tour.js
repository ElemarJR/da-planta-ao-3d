// Cinematic walkthrough on the live scene. Camera and gaze follow separate centripetal splines; doors open ahead of the camera.
import {V,clamp,mix,smooth} from './gl.js';
// [x,y,height, lookx,looky,lookheight] in plan px; "cut" starts a new shot with a dissolve through black
const SHOTS=[
 {p:[[410,762,1.55,420,940,1.2],[425,800,1.5,470,900,1.1],[470,850,1.45,600,800,1.05],[510,905,1.4,640,780,1.05]],s:.62},
 {p:[[505,905,1.42,300,850,.9],[455,930,1.42,240,840,.9],[360,928,1.42,160,820,1.0],[268,905,1.4,120,775,1.1],[262,830,1.42,140,860,.9]],s:.66},
 {p:[[330,925,1.45,340,1030,.95],[338,948,1.45,340,1060,1.0],[338,982,1.5,350,1100,.9],[318,982,1.5,430,1040,.7]],s:.5},
 {p:[[520,885,1.45,640,800,.9],[512,800,1.4,640,690,1.0],[525,735,1.42,655,640,1.05],[538,640,1.45,640,590,1.1],[540,575,1.5,640,520,1.0],[548,530,1.5,690,520,1.05]],s:.66},
 {p:[[540,505,1.5,540,400,1.3],[541,455,1.5,540,360,1.3],[552,385,1.5,590,330,1.2],[572,338,1.5,430,325,1.1],[480,338,1.5,360,325,1.1],[395,338,1.5,280,320,1.1],[330,338,1.5,228,340,1.2]],s:.8},
 {p:[[486,622,1.5,300,620,1.2],[430,622,1.5,290,622,1.2],[340,624,1.5,270,640,1.1],[262,632,1.5,226,520,1.3],[229,570,1.5,228,380,1.35],[228,420,1.5,228,240,1.35]],s:.8},
 {p:[[228,248,1.5,228,120,1.3],[228,190,1.5,250,100,1.2],[230,130,1.5,330,130,.8],[245,75,1.45,350,140,.75],[330,72,1.4,345,170,.7],[420,85,1.42,330,150,.8]],s:.6},
 {p:[[455,168,1.5,450,260,1.2],[455,205,1.5,350,240,1.0],[448,232,1.5,300,240,1.0],[462,229,1.5,520,215,1.0],[500,229,1.5,530,170,.8],[520,228,1.48,560,280,1.2]],s:.6},
 {p:[[190,291,1.5,100,240,.8],[168,290,1.45,100,215,.7],[158,300,1.45,90,190,.8]],s:.36},
 {p:[[190,461,1.5,100,510,.8],[168,464,1.45,105,540,.7],[160,470,1.45,110,560,.8]],s:.36},
 {p:[[190,657,1.5,100,700,.8],[168,660,1.45,105,735,.7],[160,668,1.45,120,760,.8]],s:.36},
 {p:[[158,612,1.5,120,610,1.0],[146,611,1.5,90,605,1.1]],s:.22},
 {p:[[228,748,1.5,275,745,1.2],[240,745,1.5,300,745,1.25],[258,745,1.5,300,752,1.25]],s:.34},
 {p:[[560,890,1.4,440,850,1.0],[590,860,1.8,400,840,.8],[640,850,2.3,380,820,.5]],s:.5,night:1},
 {p:[[760,1150,9,380,640,0],[700,1250,14,375,580,0],[560,1330,19,378,545,0],[381,1100,27,380,546,0]],s:6.5,model:1}];
const cr=(a,b,c,d,t)=>{const t2=t*t,t3=t2*t;return a.map((_,i)=>.5*((2*b[i])+(-a[i]+c[i])*t+(2*a[i]-5*b[i]+4*c[i]-d[i])*t2+(-a[i]+3*b[i]-3*c[i]+d[i])*t3))};
export class Tour{
  constructor(app){this.app=app;this.on=false;this.playing=false;this.t=0;const P=(x,y)=>app.px(x,y);this.shots=SHOTS.map(s=>{const q=s.p.map(a=>{const e=P(a[0],a[1]),l=P(a[3],a[4]);return[e[0],a[2],e[1],l[0],a[5],l[1]]});const n=q.length-1;const N=n*24,L=[0],at=u=>{const x=clamp(u,0,1)*n,i=Math.min(n-1,x|0),f=x-i;const g=j=>j<0?q[0].map((v,k)=>2*v-q[1][k]):j>n?q[n].map((v,k)=>2*v-q[n-1][k]):q[j];return cr(g(i-1),g(i),g(i+1),g(i+2),f)};let a=at(0);for(let i=1;i<=N;i++){const b=at(i/N);L.push(L[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])+.10*Math.hypot(b[3]-a[3],b[4]-a[4],b[5]-a[5]));a=b}const len=L[N];return{...s,at:x=>{x=clamp(x,0,1)*len;let lo=0,hi=N;while(hi-lo>1){const m=lo+hi>>1;L[m]<=x?lo=m:hi=m}return at((lo+(x-L[lo])/Math.max(1e-6,L[hi]-L[lo]))/N)},dur:Math.max(4.2,len/s.s)}});this.total=this.shots.reduce((a,s)=>a+s.dur,0);this.scale=1}
  start(o={}){const A=this.app;if(this.on&&!this.playing){this.playing=true;A.ui.sync();return}A.nav.ortho=false;if(A.nav.mode==='orbit'){A.nav.mode='walk';A.nav.fly=null}this.save={hour:A.st.hourT,lamp:A.st.lampAuto};this.on=true;this.playing=true;this.t=o.t||0;this.scale=o.dur?this.total/o.dur:1;this.bench=o.bench;this.idx=-1;this.tick(0);A.ui.sync()}
  pause(){if(this.on){this.playing=!this.playing;if(!this.playing){this.sm=null}this.app.ui.sync()}}
  stop(silent){if(!this.on)return;const A=this.app,p=this.pose;this.on=false;this.playing=false;A.fade=0;A.tourModel=0;const n=A.nav;if(p){n.pos=[p.pos[0],1.62,p.pos[2]];n.yaw=n.ty=Math.atan2(p.dir[0],-p.dir[2]);n.pitch=n.tp=clamp(Math.asin(p.dir[1]),-.4,.4);const r=n.roomAt(n.pos[0],n.pos[2]);if(!r||!r.navigable){const s=n.start();n.pos=[...s.pos];n.yaw=n.ty=s.yaw;n.pitch=n.tp=s.pitch}else n.pos=n.free_(n.pos[0],n.pos[2])}if(this.save){A.setHour(this.save.hour)}if(!silent)A.ui.sync();else A.ui.sync()}
  tick(dt){if(!this.on)return;const A=this.app;if(this.playing)this.t+=dt*this.scale;if(this.t>=this.total){if(this.bench){this.done=true;this.t=this.total-1e-3}else{this.stop();return}}
    let t=this.t,i=0;while(i<this.shots.length-1&&t>=this.shots[i].dur){t-=this.shots[i].dur;i++}const s=this.shots[i];if(i!==this.idx){this.idx=i;A.snapExp=true;if(s.night&&!this.bench)A.setHour(19.6,true);else if(this.save&&!s.night&&!s.model&&this.idx===0)A.setHour(this.save.hour,true);A.tourModel=s.model?1:0;if(s.model&&!this.bench)A.setHour(16.4,true)}
    const u=t/s.dur,e=u*.72+.28*(u*u*(3-2*u)),q=s.at(e);const pos=[q[0],q[1],q[2]],dir=V.norm([q[3]-q[0],q[4]-q[1],q[5]-q[2]]);this.pose={pos,dir,up:Math.abs(dir[1])>.985?[0,0,-1]:s.model?V.norm([0,1-smooth(.6,.98,-dir[1]),-smooth(.6,.98,-dir[1])]):[0,1,0],fov:s.model?40:58};const b=Math.min(.45,s.dur*.1);A.fade=Math.max(i===0&&!this.bench?0:1-t/b,1-(s.dur-t)/b*(i===this.shots.length-1?1:1),0);if(i===this.shots.length-1)A.fade=Math.max(1-t/b,0);
    for(const d of A.nav.doors){if(d.id==='D28'||d.id==='D29')continue;const dx=d.hinge[0]-pos[0],dz=d.hinge[1]-pos[2];if(dx*dx+dz*dz<9&&A.st.dynG[d.key]<1&&d.id!=='D20')A.st.dynG[d.key]=1}this.shot=i}
}
