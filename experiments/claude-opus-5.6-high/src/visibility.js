// Room visibility through doors and windows (2D portals). Drastically cuts the geometry drawn from inside the residence.
const TAU=Math.PI*2;
export class Visibility{
  constructor(D,nav){this.D=D;this.nav=nav;const P=this.P={};const add=(a,b,seg,test)=>{(P[a]=P[a]||[]).push({to:b,seg,test});(P[b]=P[b]||[]).push({to:a,seg,test})};const Z=id=>{const r=D.rooms.find(q=>q.id===id);return r?r.group||r.id:id};
    const seg=(r,ax)=>ax==='x'?[r[0],(r[1]+r[3])/2,r[2],(r[1]+r[3])/2]:[(r[0]+r[2])/2,r[1],(r[0]+r[2])/2,r[3]];
    for(const d of D.doors)add(Z(d.zones[0]),Z(d.zones[1]),seg(d.rect,d.axis),d.leaf==='glass'?null:'door:'+d.id);
    const out={W18:'terrace',W03:'balcony1',W04:'balcony2',W05:'balcony3',W12:'tech',W10:'tech',W11:'tech',W13:'tech'};for(const w of D.windows){const s=seg(w.rect,w.axis);add(Z(w.zone),'ext',s,null);if(out[w.id])add(Z(w.zone),out[w.id],s,null)}
    for(const z of['terrace','balcony1','balcony2','balcony3','tech'])(P[z]=P[z]||[]).push({to:'ext',seg:null});this.set=new Set()}
  // zones visible from (x,z) standing in zone; T = door openness table
  from(zone,x,z,T,depth=9){const V=this.set;V.clear();V.add('ext');const go=(q,a,b,dep,path)=>{V.add(q);if(!dep)return;for(const p of this.P[q]||[]){if(path.includes(p.to)||p.to==='core')continue;if(p.test&&!(T[p.test]>.004))continue;if(!p.seg){V.add(p.to);continue}
        const dx=(p.seg[0]+p.seg[2])/2-x,dz=(p.seg[1]+p.seg[3])/2-z;if(Math.hypot(p.seg[0]-x,p.seg[1]-z)+Math.hypot(p.seg[2]-x,p.seg[3]-z)<Math.hypot(p.seg[0]-p.seg[2],p.seg[1]-p.seg[3])+.35){go(p.to,a,b,dep-1,[...path,q]);continue}
        const c=Math.atan2(dz,dx);let u=Math.atan2(p.seg[1]-z,p.seg[0]-x)-c,v=Math.atan2(p.seg[3]-z,p.seg[2]-x)-c;const w=k=>k>Math.PI?k-TAU:k<-Math.PI?k+TAU:k;u=w(u);v=w(v);let lo=c+Math.min(u,v)-.02,hi=c+Math.max(u,v)+.02;if(b-a<TAU-.01){let sh=0;const m=(a+b)/2;while(lo+sh-m>Math.PI)sh-=TAU;while(lo+sh-m<-Math.PI)sh+=TAU;lo=Math.max(lo+sh,a);hi=Math.min(hi+sh,b);if(lo>=hi)continue}
        go(p.to,lo,hi,dep-1,[...path,q])}};go(zone,-Math.PI,Math.PI,depth,[]);return V}
  near(zone,T){const V=new Set(['ext',zone]);for(const p of this.P[zone]||[])if(!p.test||T[p.test]>.004)V.add(p.to);return V}
}
export const zoneOfCell=c=>c.startsWith('social')?'social':c;
