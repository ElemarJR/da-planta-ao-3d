import {chromium} from 'playwright'
import fs from 'node:fs'
import {execSync} from 'node:child_process'
import {createHash} from 'node:crypto'
const bundle=fs.readFileSync('index.html')
const browser=await chromium.launch({channel:'chrome',args:['--enable-precise-memory-info']})
try{
 const page=await browser.newPage({viewport:{width:1920,height:1080},offline:true})
 const data={date:new Date(),sha256:createHash('sha256').update(bundle).digest('hex'),bytes:bundle.length,system:execSync('sw_vers; sysctl machdep.cpu.brand_string hw.memsize').toString(),chrome:browser.version(),errors:[],console:[],requests:[],runs:[]}
 page.on('pageerror',e=>data.errors.push(e.stack))
 page.on('console',m=>data.console.push(m.text().slice(0,500)))
 page.on('request',r=>data.requests.push(r.url().split('/').pop().slice(0,80)))
 await page.addInitScript(()=>{
  window.shaderStats={compileShader:0,linkProgram:0}
  for(let k in shaderStats){
   const p=WebGL2RenderingContext.prototype,fn=p[k]
   p[k]=function(...a){shaderStats[k]++;return fn.apply(this,a)}
  }
 })
 await page.goto(new URL('./index.html',import.meta.url).href)
 data.startup=await page.evaluate(async()=>{
  api.manual(true)
  await document.getElementById('src').decode()
  api.render()
  await new Promise(requestAnimationFrame)
  await new Promise(requestAnimationFrame)
  const gl=api.r.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
  return {ready:performance.now(),load:performance.getEntriesByType('navigation')[0].loadEventEnd,renderer:ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),attributes:gl.getContextAttributes(),gpuTimer:!!gl.getExtension('EXT_disjoint_timer_query_webgl2'),shaderStats}
 })
 console.log(data.startup)
 const cdp=await page.context().newCDPSession(page)
 async function memory(){
  await cdp.send('HeapProfiler.collectGarbage')
  return await cdp.send('Runtime.getHeapUsage')
 }
 for(let mode=0;mode<3;mode++){
  const run={mode}
  for(let duration of [6000,60000,6000]){
   const sweep=await page.evaluate(async({mode,duration})=>{
    const a=api,gl=a.r.getContext(),ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
    a.treatment(mode);a.navigation(1,24);a.time(14)
    const list=['Door','Light','Curtain','Blind'].map(name=>a.things[Array.from(document.querySelector('#objects').options).findIndex(o=>o.text.includes(name))]).filter(Boolean)
    const events=list.flatMap((o,i)=>[0,1].map(j=>[3000+i*13000+j*3500,()=>a.operate(o)]))
    events.push([31000,()=>a.time(21)],[53000,()=>a.time(14)])
    events.sort(([x],[y])=>x-y)
    const pending=[],frames=[],samples=[],actions=[]
    function drain(){
     if(!ext||!pending.length)return
     const disjoint=gl.getParameter(ext.GPU_DISJOINT_EXT)
     while(pending.length&&(disjoint||gl.getQueryParameter(pending[0][0],gl.QUERY_RESULT_AVAILABLE))){
      const [q,row]=pending.shift()
      if(!disjoint)row[3]=gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6
      gl.deleteQuery(q)
     }
    }
    const tick=()=>new Promise(requestAnimationFrame)
    let start=await tick(),last=start,prior=null,priorWall=null
    const before={...shaderStats}
    for(;;){
     let stamp=prior?await tick():start,wall=performance.now(),dt=stamp-last,t=stamp-start
     if(prior){prior[1]=dt;prior[4]=wall-priorWall}
     drain()
     if(t>=duration)break
     const row=[t,null,null,null,null],s=t*60000/duration
     const q=ext&&gl.createQuery()
     if(q)gl.beginQuery(ext.TIME_ELAPSED_EXT,q)
     const now=performance.now()
     while(events.length&&events[0][0]<=s){actions.push([events[0][0],s]);events.shift()[1]()}
     a.shot(s/1000,60);a.animate(Math.min(.04,dt/1000));a.ui();a.render()
     row[2]=performance.now()-now
     if(q){gl.endQuery(ext.TIME_ELAPSED_EXT);pending.push([q,row])}
     if(t>=samples.length*1000)samples.push([t,performance.memory.usedJSHeapSize,...a.cam.position.toArray()])
     frames.push(row);prior=row;last=stamp;priorWall=wall
    }
    for(let i=0;i<60&&pending.length;i++){await tick();drain()}
    return {duration,before,after:shaderStats,buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],memory:a.r.info.memory,programs:a.r.info.programs.length,actions,samples,frames}
   },{duration,mode})
   function stats(i){
    const v=sweep.frames.map(row=>row[i]).filter(Number.isFinite).sort((a,b)=>a-b),n=v.length
    if(!n)return null
    const p=f=>v[Math.ceil(n*f)-1],mean=v.reduce((a,b)=>a+b,0)/n
    return {n,mean,p50:p(.5),p95:p(.95),p99:p(.99),max:p(1),over50:v.filter(x=>x>50).length,fps:i===1?1000/mean:undefined}
   }
   sweep.stats={raf:stats(1),cpu:stats(2),gpu:stats(3),wall:stats(4)}
   sweep.afterGC=await memory()
   run[duration===60000?'main':run.warm?'repeat':'warm']=sweep
   console.log(mode,duration,sweep.stats.raf,sweep.afterGC.usedSize)
  }
  data.runs.push(run)
  fs.writeFileSync(process.argv[2]||'benchmark-local.json',JSON.stringify(data))
 }
}finally{await browser.close()}
