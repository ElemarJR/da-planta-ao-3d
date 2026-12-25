import {blocked,doors,obstacles} from './geometry.js'
import m from './model.json' with {type:'json'}
export function reach(){
 for(let f of [true,false]){
 const seen=new Set([225+700*736])
 for(let i of seen)for(let j of [i+736,i-736,i-1,i+1])if(!seen.has(j)&&j>=0&&j<736*1094&&!blocked(j%736,Math.floor(j/736),f))seen.add(j)
 console.log(f,seen.size,seen.has(0),m.rooms.filter(({pose:[x,z]})=>!seen.has(z*736+x)).map(o=>o.name))
 }
}
reach()
