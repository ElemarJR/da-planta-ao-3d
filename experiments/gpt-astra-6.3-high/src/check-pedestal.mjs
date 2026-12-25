import {chromium} from 'playwright'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({offline:true,viewport:{width:960,height:540}})
 const data={sha256:createHash('sha256').update(readFileSync('index.html')).digest('hex'),errors:[]}
 page.on('pageerror',e=>data.errors.push(e.message))
 await page.goto(new URL('index.html',import.meta.url).href)
 data.rows=await page.evaluate(()=>{
  const a=api,rows=[],gl=a.r.getContext()
  a.manual(true)
  const original=a.r.render
  let sky,base
  a.r.render=function(s,c){
   if(c===a.cam&&s.isScene&&s.background){
    sky=s.children.find(o=>o.material?.uniforms?.sunlight)
    base=s.children.find(o=>o.children.some(child=>child.geometry?.type==='ExtrudeGeometry'))
   }
   return original.call(this,s,c)
  }
  for(let mode=0;mode<3;mode++){
   a.treatment(mode)
   for(let nav of [0,1,2,0]){
    a.navigation(nav,nav?26:null);a.render()
    rows.push({mode,nav,base:base.visible,sky:sky.visible})
    if(nav!==2)continue
    for(let hour of [14,21])for(let t of [0,1]){
     a.time(hour)
     a.cam.position.set(360,210,540)
     let az=(t-.661)*Math.PI
     a.cam.lookAt(360-100*Math.sin(az),210,540+100*Math.cos(az))
     const get=()=>{a.render();const p=new Uint8Array(240*120*4);gl.readPixels(360,210,240,120,gl.RGBA,gl.UNSIGNED_BYTE,p);return p}
     const before=get(),u=sky.material.uniforms[hour===14?'lightTower':'darkTower'],old=u.value
     u.value=null
     const blank=get()
     u.value=old
     const after=get()
     let changed=0,restored=0
     for(let j=0;j<before.length;j+=4){
      if(before[j]!==blank[j]||before[j+1]!==blank[j+1]||before[j+2]!==blank[j+2])changed++
      if(before[j]===after[j]&&before[j+1]===after[j+1]&&before[j+2]===after[j+2])restored++
     }
     rows.push({mode,nav,hour,t,changed,restored,total:before.length/4})
    }
   }
  }
  return rows
 })
 console.log(JSON.stringify(data,null,2))
}finally{await browser.close()}
