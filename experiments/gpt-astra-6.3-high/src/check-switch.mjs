import {chromium} from 'playwright'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const trials=[]
for(let n=0;n<3;n++){
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const page=await browser.newPage({offline:true,viewport:{width:1920,height:1080}})
  await page.goto(new URL('index.html',import.meta.url).href)
  await page.waitForTimeout(1500)
  trials.push(await page.evaluate(async()=>{
   const report=[]
   for(let id of ['nav1','styles1','styles2','styles0','styles1','styles2']){
    await new Promise(r=>setTimeout(r,350))
    const tick=()=>new Promise(requestAnimationFrame)
    const t0=await tick()
    document.getElementById(id).click()
    const t1=await tick(),t2=await tick()
    report.push({id,intervals:[t1-t0,t2-t1]})
   }
   return report
  }))
 }finally{await browser.close()}
}
console.log(JSON.stringify({sha256:createHash('sha256').update(readFileSync('index.html')).digest('hex'),trials},null,2))
