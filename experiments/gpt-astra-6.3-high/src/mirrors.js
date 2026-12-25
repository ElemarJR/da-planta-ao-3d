import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import {ambient} from './atmosphere.js'
const mirrors=[]
const temp=new T.Vector3(), forward=new T.Vector3()
export function install(group,x,y,z,w,h,axis,water=false){
 let shape=h?new T.PlaneGeometry(w,h):new T.CircleGeometry(w,64)
 if(h&&x===538)return
 if(h&&x===505){
 x=521.5
 shape=mergeGeometries([shape.clone().translate(-16.5,0,0),shape.translate(16.5,0,0)])
 }
 const surface=new Reflector(shape,{textureWidth:768,textureHeight:768,multisample:2,clipBias:.002,color:water?0x5d9297:0x999999})
 if(water){surface.material.transparent=true;surface.material.fragmentShader=surface.material.fragmentShader.replace("color ), 1.0 );","color ), 0.46 );").replace("vec4 base = texture2DProj( tDiffuse, vUv );",`
 vec2 p=vUv.xy/vUv.w;
 vec2 r=vec2(sin(176.*p.x+42.*p.y)+sin(79.*p.y),cos(91.*p.x+223.*p.y)+cos(371.*p.y));
 vec4 base=texture2D(tDiffuse,p+.00175*r);
 base.rgb+=vec3(.25,.45,.49)*pow(abs(r.x*r.y)*.25,5.);
 `);surface.renderOrder=2}
 const draw=surface.onBeforeRender
 surface.onBeforeRender=function(...args){
 if(ambient.reflected.value)return
 ambient.reflected.value=1
 const others=mirrors.filter(m=>m.visible&&m!==surface)
 others.forEach(o=>o.visible=false)
 try{draw.apply(surface,args)}finally{
 others.forEach(o=>o.visible=true)
 ambient.reflected.value=0
 }
 }
 surface.position.set(x,y,z)
 surface.rotation[water?'x':'y']=axis
 group.add(surface)
 mirrors.push(surface)
 surface.visible=false
}
export function selectMirror(cam,allow){
 cam.getWorldDirection(forward)
 let dist=160
 for(let a of mirrors){
 a.visible=false
 if(!allow)continue
 temp.subVectors(a.position,cam.position)
 const depth=temp.dot(forward)
 if(depth<0||depth<temp.length()*.48)continue
 if(temp.length()<dist)a.visible=true
 }

}
