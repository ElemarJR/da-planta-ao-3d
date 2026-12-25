// Operates the real interface with a visible pointer: every click goes to the real button, slider or object.
import {V,M,clamp} from '../gl.js';import {I} from '../i18n.js';I.l='pt';
const ez=u=>u*u*(3-2*u);
export class Hand{
  constructor(app,view){this.A=app;this.W=view;this.x=view[0]*.55;this.y=view[1]*.6;this.down=0;this.show=true;this.ring=0}
  txt(k,root){const t=I.t(k);const all=[...(root||this.A.ui.root).querySelectorAll('button,summary')];return all.find(b=>b.textContent.trim()===t&&b.offsetParent)||all.find(b=>b.textContent.trim().startsWith(t)&&b.offsetParent)}
  rng(k){return[...this.A.ui.root.querySelectorAll('.rng')].find(w=>w.offsetParent&&w.firstChild.textContent.trim()===I.t(k)).querySelector('input')}
  box(e){const b=e.getBoundingClientRect(),o=this.A.ui.root.getBoundingClientRect();return[b.left-o.left,b.top-o.top,b.width,b.height]}
  hover(){const p=[this.x,this.y];this.A.cursor=p}
  *wait(s){let t=0;while(t<s)t+=yield}
  *to(x,y,d){const a=[this.x,this.y],D=Math.hypot(x-a[0],y-a[1]);d=d??clamp(.35+D/1500,.4,1.1);let t=0;while(t<d){t+=yield;const u=ez(clamp(t/d,0,1));this.x=a[0]+(x-a[0])*u;this.y=a[1]+(y-a[1])*u-Math.sin(u*Math.PI)*D*.03;this.hover()}}
  *press(f){yield*this.wait(.18);this.down=1;this.ring=1;yield*this.wait(.12);f&&f();this.down=0;yield*this.wait(.25)}
  *click(k,root){const e=typeof k==='string'?this.txt(k,root):k;if(!e){console.error('no target',k);return}const m=e.closest('.more');if(m){const b=this.box(e),q=this.box(m);const goal=clamp(m.scrollTop+b[1]-q[1]-q[3]*.45,0,m.scrollHeight),s0=m.scrollTop;if(b[1]<q[1]+6||b[1]+b[3]>q[1]+q[3]-6){let t=0;while(t<.5){t+=yield;m.scrollTop=s0+(goal-s0)*ez(clamp(t/.5,0,1))}}}const b=this.box(e);yield*this.to(b[0]+Math.min(b[2]*.5,60),b[1]+b[3]*.5);yield*this.press(()=>e.click())}
  *slide(k,v,d=2){const i=typeof k==='string'?this.rng(k):k,b=this.box(i),lo=+i.min,hi=+i.max,X=q=>b[0]+7+(b[2]-14)*(q-lo)/(hi-lo),v0=+i.value;yield*this.to(X(v0),b[1]+b[3]/2);yield*this.wait(.15);this.down=1;let t=0;while(t<d){t+=yield;const q=v0+(v-v0)*ez(clamp(t/d,0,1));i.value=q;i.dispatchEvent(new Event('input',{bubbles:true}));this.x=X(q)}this.down=0;yield*this.wait(.15)}
  // mouse look, orbit or pan by dragging in the view
  *drag(dx,dy,d=2){const n=this.A.nav;if(this.x<420||this.x>1320||this.y<160||this.y>700)yield*this.to(870-dx*.3,420-dy*.3);this.down=1;let t=0,u0=0;while(t<d){t+=yield;const u=ez(clamp(t/d,0,1)),ax=dx*(u-u0),ay=dy*(u-u0);u0=u;this.x+=ax;this.y+=ay;if(n.mode==='orbit'){n.orbT.az-=ax*.0052;n.orbT.el=clamp(n.orbT.el+ay*.0045,.06,1.5705)}else n.look(-ax*.9,-ay*.9);this.hover()}this.down=0}
  *keys(k,s){for(const q of k)this.A.nav.k[q]=1;yield*this.wait(s);for(const q of k)this.A.nav.k[q]=0}
  *room(id){const A=this.A,c=A.ui.pcv,b=this.box(c),r=A.D.rooms.find(q=>q.id===id),p=A.plan.P(...r.anchor),x=b[0]+A.plan.ox+p[0]*A.plan.k,y=b[1]+A.plan.oy+p[1]*A.plan.k,o=A.ui.root.getBoundingClientRect(),ev=()=>({clientX:this.x+o.left,clientY:this.y+o.top});yield*this.to(x,y);c.onpointermove(ev());yield*this.wait(.5);yield*this.press(()=>c.onclick(ev()));c.onpointerleave()}
  proj(p){const q=M.pt(this.A.cam.vp,p);return[(q[0]*.5+.5)*this.W[0],(.5-q[1]*.5)*this.W[1]]}
  *world(p){const q=this.proj(p);yield*this.to(q[0],q[1]);yield*this.wait(.45);yield*this.press(()=>this.A.click({clientX:this.x,clientY:this.y},0))}
  *door(id,h=1.05){const A=this.A,l=A.nav.leaf(A.nav.doors.find(d=>d.id===id),A.st.dynT['door:'+id]),L=A.nav.doors.find(d=>d.id===id).L*.6;yield*this.world([l.h[0]+l.u[0]*L,h,l.h[1]+l.u[1]*L])}
  *lamp(id){const f=this.A.D.fixtures.find(q=>q.id===id);yield*this.world(f.anchor)}
  after(dt,k){const A=this.A;this.ring=Math.max(0,this.ring-dt*2.6);if(k%4===0)A.target=A.cmp||A.tour.on||!this.show?null:A.describe(A.pick())}
}
