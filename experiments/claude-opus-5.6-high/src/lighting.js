// Time of day, sky, lamps and curtain state -> uniforms. Sun formula mirrors tools/baker/baker.cpp (north = plan down, lat 23.5 S).
import {V,clamp,mix,smooth} from './gl.js';
export const KEYS=[6.6,8,9.5,11,13,14.5,16,17.4];
export function sunDir(h){const la=-23.5*Math.PI/180,de=-8*Math.PI/180,H=(h-12)*15*Math.PI/180,s=Math.sin(la)*Math.sin(de)+Math.cos(la)*Math.cos(de)*Math.cos(H),no=Math.cos(la)*Math.sin(de)-Math.sin(la)*Math.cos(de)*Math.cos(H),ea=-Math.cos(de)*Math.sin(H);return V.norm([-ea,s,no])}
const lerp3=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
export function kelvin(k){const t=k/100;let r=255,g=t<=66?99.47*Math.log(t)-161.12:288.12*Math.pow(t-60,-.0755),b=t>=66?255:t<=19?0:138.52*Math.log(t-10)-305.04;const L=v=>Math.pow(clamp(v,0,255)/255,2.2);const c=[L(r),L(g),L(b)],l=.2126*c[0]+.7152*c[1]+.0722*c[2];return lerp3(c.map(v=>v/l),[1,1,1],.70)}
export function daylight(h){ // returns everything the shaders need for hour h (0..24)
  const d=sunDir(h),e=d[1],up=smooth(-.02,.10,e),day=smooth(-.18,.16,e),gold=smooth(.55,.03,e)*smooth(-.20,.02,e),night=1-smooth(-.20,-.02,e);
  const sc=lerp3([1,.965,.90],[1,.50,.20],Math.pow(gold,1.2)),sun=sc.map(v=>v*mix(14,46,smooth(.03,.55,e))*up);
  const zen=lerp3(lerp3([.0022,.0036,.0085],[.30,.52,1.05],day).map((v,i)=>v*(i<3?1:1)),[.36,.40,.72],gold*.8*day),hor=lerp3(lerp3([.012,.012,.018],[1.35,1.55,1.75],day),[1.75,1.08,.72],gold*.85*day),glow=[2.6,1.05,.34].map(v=>v*gold*smooth(-.16,.05,e));
  const k=mix(1,7.2,1);const zen2=zen.map(v=>v*k),hor2=hor.map(v=>v*k),gl2=glow.map(v=>v*k);
  const sky=lerp3(zen2,hor2,.55).map((v,i)=>v*1.55+gl2[i]*.12);
  return{h,uSun:d[1]>0?d:V.norm([d[0],Math.max(d[1],.0),d[2]]),dir:d,uSunE:sun,uSunCol:sc.map(v=>v*60*Math.max(up,.02)),uSkyE:lerp3(sky,[1,1,1].map((_,i)=>(.2126*sky[0]+.7152*sky[1]+.0722*sky[2])*[1.02,1,.98][i]),.62*(1-gold*.30)),uSkyZen:zen2,uSkyHor:hor2,uSkyGlow:gl2,uHaze:lerp3(hor2,gl2,.12).map((v,i)=>v*mix(.36,.8,night)*[.94,1,1.08][i]),uNight:night,uCloud:.05,w:keyW(h),day,gold,night}}
function keyW(h){const w=new Float32Array(8);const c=clamp(h,KEYS[0],KEYS[7]);for(let i=0;i<7;i++)if(c>=KEYS[i]&&c<=KEYS[i+1]){const t=(c-KEYS[i])/(KEYS[i+1]-KEYS[i]);w[i]=1-t;w[i+1]=t;break}return w}
// default lamp levels for a time of day: lamps come up as daylight falls
export const lampCurve=h=>{const d=daylight(h);return mix(1,.42,d.day)};
