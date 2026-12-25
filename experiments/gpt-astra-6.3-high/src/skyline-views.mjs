import {chromium} from 'playwright'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const b=await chromium.launch({channel:'chrome'})
try {
 const p=await b.newPage({offline:true,viewport:{width:1920,height:1080}})
 const audit={sha256:createHash('sha256').update(fs.readFileSync('index.html')).digest('hex'),shots:[],errors:[]}
 p.on('pageerror',e=>audit.errors.push(String(e)))
 await p.goto(new URL('index.html',import.meta.url).href)
 await p.waitForSelector('#loading',{state:'detached'})
 fs.mkdirSync('views',{recursive:true})
 for(let [name,i,cam] of [
  ['bay',26,[354,984,61,354,1100,52]],
  ['bridge',26,[360,987,55,280,1092,47]],
  ['dining',21,[536,879,64,627,809,51]],
  ['suite',0,[240,120,69,333,120,51]],
  ['park',9,[143,461,64,57,511,53]],
  ['terrace',26,[320,985,53,414,1022,33]]
 ]){
 for(let hour of [14,21]){
 let {url,blocked}=await p.evaluate(([i,cam,hour])=>{
 api.manual(true);api.navigation(1,i);api.treatment(0);api.time(hour);api.animate(1)
 let [x,z,y,u,v,h]=cam
 api.cam.position.set(x,y,z);api.cam.lookAt(u,h,v)
 api.resize(2560,1440);api.render()
 return {url:api.r.domElement.toDataURL('image/jpeg',.95).split(',')[1],blocked:inspectModel.blocked(x,z)}
 },[i,cam,hour])
 const path='views/'+name+'-'+hour+'.jpg'
 fs.writeFileSync(path,Buffer.from(url,'base64'));audit.shots.push({path,i,cam,hour,blocked})
 }}
 console.log(JSON.stringify(audit,null,2))
 assert.equal(audit.errors.length,0)
}finally{await b.close()}
