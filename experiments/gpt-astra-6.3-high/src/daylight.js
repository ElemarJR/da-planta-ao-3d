// Bake a 2-D visibility field from the traced full-height partitions.
// RGB encodes energy, east-west and north-south direction. Alpha stores openness.
import * as T from 'three'
import m from './model.json'
export function daylight(){
 const w=368,h=547,buf=new Uint8Array(w*h*4),tau=Math.PI*2,n=64
 const edges=new Uint8Array(736*1094)
 for(let [a,c,t,l,r,k] of [...m.openings,...m.walls]){
 if(['glass','pass','door'].includes(k))continue
 for(let q=l;q<r;q++)for(let u=-1;u<=1;u++){
 const idx=a==='x'?q+736*(c+u):c+u+736*q
 edges[idx]=k==='window'||k==='slider'?2:1
 }
 }
 const rays=Array.from({length:n},(_,i)=>[Math.cos(tau*i/n),Math.sin(tau*i/n)])
 for(let z=0;z<h;z++)for(let x=0;x<w;x++){
 let light=0,dx=0,dz=0,occlusion=0
 for(let i=0;i<n;i++){
 let a=rays[i][0],b=rays[i][1],u=x*2,v=z*2
 for(let l=0;l<122;l++){
 u+=a*2;v+=b*2
 if(u<0||v<0||u>735||v>1093)break
 let type=edges[(u|0)+736*(v|0)]
 if(type){
 if(type===2){let f=1/(1+l*l*.00032);dx+=a*f;dz+=b*f;light+=f}
 else if(l<15)occlusion+=(15-l)/15
 break
 }
 }
 }
 let j=4*(z*w+x)
 buf[j]=Math.min(255,light*13);buf[j+1]=Math.max(0,Math.min(255,128+dx*6));buf[j+2]=Math.max(0,Math.min(255,128+dz*6));buf[j+3]=255-Math.min(200,occlusion*6)
 }
 const map=new T.DataTexture(buf,w,h,T.RGBAFormat)
 map.generateMipmaps=true;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.needsUpdate=true
 return map
}
