// Navigation proof on the shipped collision model: flood-fills walkable space from the entry with all doors open and reports every room.
import {build} from 'esbuild';import fs from 'fs';
await build({entryPoints:['src/nav.js'],bundle:true,format:'esm',outfile:'/tmp/nav.mjs'});
globalThis.addEventListener=()=>{};globalThis.document={addEventListener(){}};
const {Nav,VIEWS}=await import('/tmp/nav.mjs');const D=JSON.parse(fs.readFileSync('build/scene_rt.json'));
const app={D,st:{furn:+(process.argv[2]??1),dynT:{}},R:{wallD:new Float32Array(256).fill(1)},px:(x,y)=>[(x-380)*D.coords.m_per_px,(y-540)*D.coords.m_per_px],tour:{},ui:{}};for(const d of D.dyn)app.st.dynT[d.key]=1;
const n=new Nav(D,{addEventListener(){}},app);const s=.05,seen=new Set(),q=[];const k=(i,j)=>i*10000+j;const p0=app.px(455,930);const ok=(i,j)=>n.clear([i*s,1.6,j*s],app.st);const a=[Math.round(p0[0]/s),Math.round(p0[1]/s)];q.push(a);seen.add(k(...a));const rooms={};let out=0;
while(q.length){const[i,j]=q.pop();const r=n.roomAt(i*s,j*s);if(r)rooms[r.id]=(rooms[r.id]||0)+1;else out++;for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]]){const c=k(i+x,j+y);if(!seen.has(c)&&Math.abs(i+x)*s<12&&Math.abs(j+y)*s<15&&ok(i+x,j+y)){seen.add(c);q.push([i+x,j+y])}}}
let bad=0;for(const r of D.rooms.filter(r=>r.navigable)){const a=(rooms[r.id]||0)*s*s;const v=VIEWS[r.id];const p=v&&app.px(v[0],v[1]);const vo=p?n.clear([p[0],1.6,p[1]],app.st):null;const f=p?n.free_(p[0],p[1]):null;const vr=f&&n.roomAt(f[0],f[2])?.id;if(!a||vr!==r.id)bad++;console.log((a?'ok  ':'FAIL')+` ${r.id.padEnd(13)} walkable ${a.toFixed(2)} m2 of ${r.area_m2}  arrival ${vo?'clear':'adjusted -> '+vr}`)}
console.log('cells outside any room (door thresholds):',out,' problems:',bad);process.exit(bad?1:0);
