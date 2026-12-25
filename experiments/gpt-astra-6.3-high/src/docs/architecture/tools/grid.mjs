// Diagnostic only. Repeat gate1.cjs with and without a row guard and a marked seed.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
const b=await chromium.launch({channel:'chrome'})
try{
 const url=new URL('../../../index.html',import.meta.url)
 const p=await b.newPage({offline:true,viewport:{width:1600,height:1400}})
 await p.goto(url.href)
 await p.waitForFunction(()=>window.api&&!document.querySelector('#loading'))
 const runs=await p.evaluate(()=>{
  api.manual(true)
  const {m,doors,blocked}=inspectModel
  if(!doors.every(d=>d.value===1))throw Error('Doors not open')
  const w=736,h=1094,[x,z]=m.rooms.find(r=>r.name==='Salon').pose,start=x+z*w
  return [false,true].map(guard=>{
   const seen=new Uint8Array(w*h),q=[start]
   if(guard)seen[start]=2
   for(let i=0;i<q.length;i++)for(let n of [q[i]+1,q[i]-1,q[i]+w,q[i]-w]){
    if(n<0||n>=seen.length||seen[n])continue
    if(guard&&Math.abs(n%w-q[i]%w)>1)continue
    seen[n]=1
    if(!blocked(n%w,Math.floor(n/w),true)){seen[n]=2;q.push(n)}
   }
   return {guard,queue:q.length,distinct:new Set(q).size,originOccurrences:q.filter(a=>a===start).length,rooms:m.rooms.filter(r=>seen[r.pose[0]+r.pose[1]*w]===2).length}
  })
 })
 console.log(JSON.stringify({hash:createHash('sha256').update(readFileSync(url)).digest('hex'),runs},null,2))
 assert.equal(runs[0].queue,196670);assert.equal(runs[0].distinct,runs[1].distinct)
}finally{await b.close()}
