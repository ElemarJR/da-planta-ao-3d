import {chromium} from 'playwright'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
const browser=await chromium.launch({channel:'chrome'})
try{
const page=await browser.newPage({offline:true,viewport:{width:960,height:540}})
await page.goto(new URL('index.html',import.meta.url).href)
const data={sha256:createHash('sha256').update(fs.readFileSync('index.html')).digest('hex'),trials:[]}
for(const x of [521.4,521.6]){
 const trial=await page.evaluate(x=>{
 const a=api
 a.manual(true);a.navigation(1,2);a.cam.position.set(x,72,239);a.cam.lookAt(x,61,289)
 const fn=a.r.render,log=[]
 a.r.render=function(s,c){
  if(s.isScene&&s.children.length>5){
   const found=[]
   s.traverse(m=>{if(m.isReflector&&m.visible)found.push(m.position.toArray())})
   log.push({buffer:this.getRenderTarget()?.width||this.domElement.width,mirrors:found})
  }
  return fn.call(this,s,c)
 }
 a.render();a.r.render=fn
 return {x,blocked:inspectModel.blocked(x,239),log,url:a.r.domElement.toDataURL('image/jpeg',.92)}
 },x)
 fs.writeFileSync('mirrors-'+x+'.jpg',Buffer.from(trial.url.split(',')[1],'base64'))
 delete trial.url;data.trials.push(trial)
}
console.log(JSON.stringify(data,null,2))
}finally{await browser.close()}
