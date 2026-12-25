console.log(JSON.stringify(await p.evaluate(()=>{
 const {blocked,m,doors}=inspectModel
 return [true,false].map(f=>{
 const ix=(x,z)=>Math.round(x)+736*Math.round(z),seen=new Set([ix(...m.rooms[24].pose)])
 for(let i of seen)for(let j of [i+736,i-736,i-1,i+1])if(!seen.has(j)&&j>=0&&j<736*1094&&!blocked(j%736,Math.floor(j/736),f))seen.add(j)
 const gates=doors.map(d=>{let [ax,c,t,a,b]=d.rect,u=(a+b)/2,hit=()=>ax==='x'?blocked(u,c,f):blocked(c,u,f);let o=hit();d.value=0;let s=hit();d.value=1;return [o,s]})
 return {f,cells:seen.size,escape:seen.has(0),unreachable:m.rooms.filter(r=>!seen.has(ix(...r.pose))).map(r=>r.name),gates}
 })
})))
