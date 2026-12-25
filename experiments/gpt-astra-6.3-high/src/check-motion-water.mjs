import {chromium} from 'playwright'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({offline:true,viewport:{width:960,height:540}})
 const data={sha256:createHash('sha256').update(readFileSync('index.html')).digest('hex'),errors:[]}
 page.on('pageerror',e=>data.errors.push(e.message))
 await page.addInitScript(()=>{
  const gl=WebGL2RenderingContext.prototype,fn=gl.shaderSource
  window.links=[];window.tableSources=0
  const link=gl.linkProgram
  gl.linkProgram=function(program){
   const result=link.call(this,program)
   const linked=this.getProgramParameter(program,this.LINK_STATUS)
   links.push({linked,log:linked?'':this.getProgramInfoLog(program)})
   return result
  }
  window.waterShaders=[];window.harborShaders=[]
  gl.shaderSource=function(shader,src){
   if(src.includes('vec4 sharpen(sampler2D plate'))harborShaders.push({taps:(src.match(/texture2D[(]plate/g)||[]).length,calls:(src.match(/sharpen[(]/g)||[]).length-1})
   if(src.includes('vec2 glassPos=')&&src.includes('vec2 castDir='))window.tableSources++
   if(src.includes('176.*p.x+42.*p.y'))waterShaders.push({distortion:src.includes('p+.00175*r'),opacity:src.includes('0.46')})
   return fn.apply(this,arguments)
  }
 })
 await page.goto(new URL('index.html',import.meta.url).href)
 const code=readFileSync('app.js','utf8')
 const path=JSON.parse(code.match(/const path=(\[[\d,]+\])/)[1])
 data.result=await page.evaluate(path=>{
  const a=api,gl=a.r.getContext(),fn=a.r.render,proof=[],shots=[]
  let water,reflection=0
  a.manual(true);a.navigation(1,24)
  a.r.render=function(s,c){
   if(s.isScene&&c===a.cam&&s.background)s.traverse(o=>{if(o.isReflector&&o.material.transparent)water=o})
   if(this.getRenderTarget()?.width===768)reflection++
   return fn.call(this,s,c)
  }
  function frame(){
   a.render()
   const p=new Uint8Array(960*540*4)
   gl.readPixels(0,0,960,540,gl.RGBA,gl.UNSIGNED_BYTE,p)
   return p
  }
  for(let mode=0;mode<3;mode++){
   a.treatment(mode);a.pose(2,0,0,true);reflection=0
   const before=frame(),draws=reflection,visible=water.visible
   const m=water.material
   m.visible=false
   const off=frame()
   m.visible=true
   const back=frame()
   let changed=0,unrestored=0
   for(let j=0;j<before.length;j+=4){
    if(before[j]!==off[j]||before[j+1]!==off[j+1]||before[j+2]!==off[j+2])changed++
    if(before[j]!==back[j]||before[j+1]!==back[j+1]||before[j+2]!==back[j+2])unrestored++
   }
   proof.push({mode,draws,visible,changed,unrestored})
  }
  a.treatment(0)
  const hold=i=>i===2?1.6:[3,4,5,6,8,10,12,17,23].includes(i)?.68:[0,24,25,21,7].includes(i)?1.64:1
  const scale=108/path.reduce((s,i)=>s+hold(i),0)
  let start=0
  for(let id of path){
   const span=scale*hold(id)
   let previous=null,maxStep=0,blocked=0,fade=[]
   const n=Math.ceil(span*60)
   for(let j=0;j<n;j++){
    a.shot(start+span*(j+.5)/n)
    const p=a.cam.position
    if(j===0||j===n-1)fade.push(+document.querySelector('#fade').style.opacity)
    if(previous)maxStep=Math.max(maxStep,p.distanceTo(previous))
    previous=p.clone()
    if(inspectModel.blocked(p.x,p.z))blocked++
   }
   shots.push({id,n,blocked,maxStep,fade})
   start+=span
  }
  return {links,tableSources,waterShaders,harborShaders,proof,shots}
 },path)
 console.log(JSON.stringify(data,null,2))
}finally{await browser.close()}
