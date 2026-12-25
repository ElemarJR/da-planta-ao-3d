import {chromium} from 'playwright'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({offline:true,viewport:{width:1920,height:1080}})
 await page.goto(new URL('index.html',import.meta.url).href)
 const data={sha256:createHash('sha256').update(readFileSync('index.html')).digest('hex'),errors:[]}
 page.on('pageerror',e=>data.errors.push(e.message))
 data.rows=await page.evaluate(()=>{
  const a=api,rows=[]
  a.manual(true)
  function record(id){
   a.render()
   const gl=a.r.getContext()
   rows.push({id,near:a.cam.near,far:a.cam.far,projectionNear:a.cam.projectionMatrix.elements[14]/(a.cam.projectionMatrix.elements[10]-1),zoom:a.cam.zoom,roof:document.querySelector('#roof').classList.contains('on'),bulbs:a.things.filter(o=>o.bulb?.visible).length,buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight]})
  }
  for(let i=0;i<3;i++){
   a.treatment(i);a.navigation(1,24)
   record('initial')
   for(let j of [8,10,12,17,23,3,4,5,6,24]){
    a.pose(j,0,0,true)
    record(j);a.pose(24,0,0,true);record('after-'+j)
   }
   a.pose(8,0,0,true);a.navigation(2);record('fly');a.navigation(1,24);a.pose(8,0,0,true);a.navigation(0);record('model')
   a.navigation(1,24);record('walk')
  }
  return rows
 })
 console.log(JSON.stringify(data,null,2))
}finally{await browser.close()}
