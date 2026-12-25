// Demonstration films: shots are played on the live application, one simulated frame at a time.
import {V,clamp,mix,smooth} from '../gl.js';
const D2R=Math.PI/180,ez=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
const cr=(a,b,c,d,t)=>{const q=t*t,k=q*t;return a.map((_,i)=>.5*(2*b[i]+(c[i]-a[i])*t+(2*a[i]-5*b[i]+4*c[i]-d[i])*q+(3*b[i]-a[i]-3*c[i]+d[i])*k))};
// smooth path through key poses at even speed; angles are unwrapped first
export function path(P,ang){const q=P.map(p=>[...p]);for(let i=1;i<q.length;i++)for(const k of ang)while(Math.abs(q[i][k]-q[i-1][k])>180)q[i][k]+=q[i][k]<q[i-1][k]?360:-360;const n=q.length-1,g=j=>j<0?q[0].map((v,k)=>2*v-q[1][k]):j>n?q[n].map((v,k)=>2*v-q[n-1][k]):q[j];const raw=u=>{if(!n)return q[0];const x=clamp(u,0,1)*n,i=Math.min(n-1,x|0);return cr(g(i-1),g(i),g(i+1),g(i+2),x-i)};const N=n*24||1,L=[0];let a=raw(0);for(let i=1;i<=N;i++){const b=raw(i/N);let s=0;for(let k=0;k<b.length;k++)s+=((b[k]-a[k])*(ang.includes(k)?.9:k===2?40:1))**2;L.push(L[i-1]+Math.sqrt(s));a=b}const T=L[N];return u=>{if(T<1e-6)return raw(0);const x=clamp(u,0,1)*T;let i=1;while(i<N&&L[i]<x)i++;return raw((i-1+(x-L[i-1])/Math.max(1e-6,L[i]-L[i-1]))/N)}}
export class Reel{
  constructor(app){this.app=app;this.view=[1600,900]}
  // everything back to a known state, instantly
  base(s){const A=this.app,R=A.R,st=A.st,n=A.nav,D=A.D;A.tour.on=false;A.tour.playing=false;A.tourModel=0;A.fade=0;A.cmp=false;A.cmpM='swipe';A.swipe=.5;A.blend=.5;n.ortho=false;n.fly=null;n.k={};n.vel=[0,0,0];A.hiddenW.clear();A.autoWalls=A.pickWalls=false;A.over3=0;A.cutH=2.9;A.cutO=2.3;A.ceil=s.ceil||'auto';A.dims=!!s.dims;A.hi=null;A.target=null;A.expo=s.expo||1;
    for(const d of D.dyn)st.dynT[d.key]=st.dynG[d.key]=d.open?1:0;if(s.covers===0)for(const d of A.covers())st.dynT[d.key]=st.dynG[d.key]=0;for(const k in s.doors||{})st.dynT['door:'+k]=st.dynG['door:'+k]=s.doors[k];
    const off=s.lightsOff;for(let i=0;i<st.fx.length;i++)st.fx[i]=A.fxT[i]=off===true||off&&off.includes(D.fixtures[i].id)?0:1;A.fxG=false;st.furn=s.furn===0?0:1;st.hour=st.hourT=s.h||9.6;st.lamp=-1;R.wallD.fill(1);R.dirty.walls=R.dirty.relight=R.dirty.shadow=true;A.applyDyn(true);A.cover();A.mode=s.m||'photo';const orb=!!(s.o||s.cmp);
    Object.assign(R.sm,{model:A.mode==='model'?1:0,cine:A.mode==='cine'?1:0,orbit:orb?1:0,open:orb&&A.ceil!=='on'?1:0});A.foc=3;A.ui.open=false;A.ui.planOpen=true;A.plan.m='orig';A.ui.sync()}
  pose(p,fov){const n=this.app.nav,q=this.app.px(p[0],p[1]);n.mode='free';n.fly=null;n.pos=[q[0],p[2],q[1]];n.yaw=n.ty=p[3]*D2R;n.pitch=n.tp=p[4]*D2R;n.fov=n.fovT=p[5]||fov||60;n.vel=[0,0,0]}
  orb(o){const n=this.app.nav;n.mode='orbit';const t=this.app.px(o[3],o[4]);Object.assign(n.orb,{az:o[0]*D2R,el:clamp(o[1]*D2R,.05,1.5705),d:o[2],t:[t[0],o[5]||.5,t[1]]});Object.assign(n.orbT,n.orb,{t:[...n.orb.t]})}
  begin(s){const A=this.app;this.s=s;this.t=0;this.ei=0;if(!s.cont)this.base(s);this.pf=s.p&&path(s.p,[3,4]);this.of=s.o&&path(s.o,[0,1]);if(s.cmp){A.cmp=true;A.nav.ortho=true;A.nav.mode='orbit';A.cmpM=s.cmp}if(s.walk){const p=s.walk,q=A.px(p[0],p[1]);A.nav.mode='walk';A.nav.fly=null;A.nav.pos=[q[0],1.62,q[1]];A.nav.yaw=A.nav.ty=p[2]*D2R;A.nav.pitch=A.nav.tp=(p[3]||-4)*D2R;A.nav.fov=A.nav.fovT=62}
    if(s.tour!==undefined){A.nav.mode='walk';A.tour.start({t:s.tour})}this.g=s.gen&&s.gen(A,this);if(this.g)this.g.next();if(s.on)s.on(A,this);this.cam(0);if(!s.cont||s.settle)this.settle()}
  settle(){const A=this.app,R=A.R,f=R.q.faces;if(this.dry)return;A.frame(0,true);A.requeue();let k=0;R.q.faces=24;while(R.probeQ.length&&R.sm.model<.9&&k++<60)A.frame(0);A.frame(0,true);R.q.faces=f}
  cam(t){const s=this.s,u=clamp(t/s.d,0,1),e=s.lin?u:mix(u,ez(u),s.ease??.55);if(this.pf)this.pose(this.pf(e),s.fov);if(this.of)this.orb(this.of(e))}
  // advances the scene by dt and draws it
  step(dt){const A=this.app,s=this.s;this.t+=dt;const t=this.t;while(s.ev&&this.ei<s.ev.length&&s.ev[this.ei][0]<=t)s.ev[this.ei++][1](A,this);for(const[a,b,f]of s.rm||[])if(t>=a&&t<=b+dt)f(clamp((t-a)/(b-a),0,1),A,this);if(this.g)this.g.next(dt);this.cam(t);A.frame(dt);return t<s.d-dt*.5}
}
// ------------------------------------------------------------------ helpers used by the shot lists
export const door=(id,v)=>A=>{A.st.dynG['door:'+id]=v},covers=v=>A=>A.covers().forEach(d=>A.st.dynG[d.key]=v),mode=m=>A=>A.setMode(m),light=(id,v)=>A=>A.setFx(A.D.fixtures.findIndex(f=>f.id===id),v),lights=v=>A=>A.allLights(v),furn=v=>A=>A.setFurn(v),hour=(a,b)=>(u,A)=>A.setHour(mix(a,b,u),true),cut=(a,b)=>(u,A)=>{A.cutH=mix(a,b,ez(u))},over=(a,b)=>(u,A)=>{A.over3=mix(a,b,ez(u))};
