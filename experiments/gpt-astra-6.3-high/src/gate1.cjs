const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
const p=await b.newPage({viewport:{width:1600,height:1400}})
await p.context().setOffline(true)
await p.goto('file://'+process.cwd()+'/index.html')
await p.waitForFunction(()=>window.inspectModel&&window.api)
let data=await p.evaluate(()=>{
const {m,doors,blocked,obstacles}=inspectModel
let w=736,start=m.rooms.find(r=>r.name==='Salon').pose,q=[start[0]+w*start[1]],seen=new Uint8Array(w*1094)
for(let i=0;i<q.length;i++)for(let n of [q[i]+1,q[i]-1,q[i]+w,q[i]-w]){
 if(n<0||n>=seen.length||seen[n])continue
 seen[n]=1
 if(!blocked(n%w,Math.floor(n/w),true)){seen[n]=2;q.push(n)}
}
return {staffShower:seen[678+390*w]===2,modelMatches:JSON.stringify(m),showers:[350,405,604].map(z=>seen[76+z*w]===2),chrome:navigator.userAgent,open:doors.every(d=>d.value===1),obstacles:obstacles.length,reached:q.length,rooms:m.rooms.map(({name,pose:[x,z],bounds:[a,b,c,d]})=>{let pixels=0;for(let j=b;j<=d;j++)for(let i=a;i<=c;i++)pixels+=+(seen[i+j*w]===2);return {name,x,z,reachable:seen[x+z*w]===2,pixels}})}
})
data.modelMatches=data.modelMatches===JSON.stringify(JSON.parse(fs.readFileSync('model.json')));console.log(data);fs.writeFileSync('gate1.json',JSON.stringify(data,null,2))
for(let [name,x,z,h] of [['overview',366,542,910],['spa',542,215,180],['kitchen',579,533,260],['west',134,471,315],['lifts',367,742,150]]){
let src=await p.evaluate(([x,z,h])=>{api.manual(true);api.treatment(0);api.cam.position.set(x,h,z+.01);api.cam.lookAt(x,0,z);api.render();return api.r.domElement.toDataURL('image/jpeg',.91)},[x,z,h])
fs.writeFileSync('audit-'+name+'.jpg',Buffer.from(src.split(',')[1],'base64'))
}
}finally{await b.close()}})()
