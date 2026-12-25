import {chromium} from 'playwright'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({offline:true,viewport:{width:1920,height:1080}})
 const data={sha256:createHash('sha256').update(readFileSync('index.html')).digest('hex'),errors:[]}
 page.on('pageerror',e=>data.errors.push(e.message))
 await page.goto(new URL('index.html',import.meta.url).href)
 data.rows=await page.evaluate(()=>{
  const a=api,rows=[],gl=a.r.getContext()
  a.manual(true)
  const original=a.r.render
  let status
  a.r.render=function(s,c){
   if(c===a.cam&&s.isScene&&s.background){
    const v=s.children.find(o=>o.material?.uniforms?.sunlight)
    status={visible:v.visible,sun:v.material.uniforms.sunlight.value,cinema:v.material.uniforms.cinema.value,background:s.background.getHexString()}
   }
   return original.call(this,s,c)
  }
  for(let mode=0;mode<3;mode++){
   a.treatment(mode);a.navigation(1,26)
   for(let hour of [14,17,18,21,6,7,14]){
    a.time(hour);a.cam.position.set(340,72,1000);a.cam.lookAt(340,72,1080);a.render()
    const pixels=[]
    for(let x of [480,960,1440]){
     const p=new Uint8Array(4)
     gl.readPixels(x,540,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p)
     pixels.push(Array.from(p))
    }
    rows.push({mode,hour,...status,pixels})
   }
  }
  return rows
 })
 console.log(JSON.stringify(data,null,2))
}finally{await browser.close()}
