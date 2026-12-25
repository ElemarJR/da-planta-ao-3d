import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
const mirrors=[]
const temp=new T.Vector3(), forward=new T.Vector3()
export function install(group,x,y,z,w,h,axis,water=false){
 const surface=new Reflector(h?new T.PlaneGeometry(w,h):new T.CircleGeometry(w,48),{textureWidth:512,textureHeight:512,multisample:0,clipBias:.002,color:water?0x5d9297:0x999999})
 if(water){surface.material.transparent=true;surface.material.fragmentShader=surface.material.fragmentShader.replace("color ), 1.0 );","color ), 0.37 );");surface.renderOrder=2}
 surface.position.set(x,y,z)
 surface.rotation[water?'x':'y']=axis
 group.add(surface)
 mirrors.push(surface)
 surface.visible=false
}
export function selectMirror(cam,allow){
 cam.getWorldDirection(forward)
 let best=null,dist=130
 for(let a of mirrors){
 a.visible=false
 if(!allow)continue
 temp.subVectors(a.position,cam.position)
 const depth=temp.dot(forward)
 if(depth<0||depth<temp.length()*.48)continue
 if(temp.length()<dist){best=a;dist=temp.length()}
 }
 if(best)best.visible=true
}
