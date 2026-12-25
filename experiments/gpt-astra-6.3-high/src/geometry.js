import m from './model.json' with {type:'json'}
export const H=m.height*m.pxPerM, obstacles=[],doors=[]
export function segment([axis,c,t,a,b],offset=0){
 return axis==='x'?[(a+b)/2+offset,c,b-a,t]:[c,(a+b)/2+offset,t,b-a]
}
export function block(x,z,w,d,loose=false){obstacles.push({x,z,w,d,loose})}
for(let rect of [...m.walls,...m.openings]){
 let k=rect[5]
 if(k==='pass')continue
 if(k==='door'||k==='slider')doors.push({rect,open:true,value:1})
 else block(...segment(rect))
}
for(let [a,b,c,d] of [...m.cores,...m.columns])block((a+c)/2,(b+d)/2,c-a,d-b)
export function hits(x,z,a,b,w,d,r=8){return Math.max(0,Math.abs(x-a)-w/2)**2+Math.max(0,Math.abs(z-b)-d/2)**2<r*r}
export function blocked(x,z,furnished=true){
 for(let o of obstacles) if((!o.loose||furnished)&&hits(x,z,o.x,o.z,o.w,o.d))return true
 for(let door of doors)if(door.value<1&&hits(x,z,...segment(door.rect.map((v,i)=>i===4?v-door.value*(v-door.rect[3]):v))))return true
 return false
}
