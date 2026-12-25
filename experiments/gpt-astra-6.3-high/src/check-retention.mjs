import {chromium} from 'playwright'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({offline:true,viewport:{width:1920,height:1080}})
 const cdp=await page.context().newCDPSession(page)
 const data={sha256:createHash('sha256').update(readFileSync('index.html')).digest('hex'),runs:[],errors:[]}
 page.on('pageerror',err=>data.errors.push(err.message))
 await page.goto(new URL('index.html',import.meta.url).href)
 await page.evaluate(()=>{api.manual(true);api.navigation(1,24)})
 for(let i=0;i<Number(process.argv[2]||10);i++){
  const counters=await page.evaluate(async()=>{
   const a=api
   for(let frame=0;frame<243;frame++){
    await new Promise(requestAnimationFrame)
    if(frame%81===0)a.treatment(frame/81)
    if(frame%81===9||frame%81===54)document.getElementById('furn').click()
    if(frame%81===18||frame%81===63)document.getElementById('sun').click()
    a.shot(frame/243*60,60);a.animate(1/60);a.ui();a.render()
   }
   return {...a.r.info.memory,programs:a.r.info.programs.length}
  })
  await cdp.send('HeapProfiler.collectGarbage')
  data.runs.push({...counters,...await cdp.send('Runtime.getHeapUsage'),...await cdp.send('Memory.getDOMCounters')})
 }
 console.log(JSON.stringify(data,null,2))
}finally{await browser.close()}
