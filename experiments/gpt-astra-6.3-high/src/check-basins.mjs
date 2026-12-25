import {chromium} from 'playwright'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {build} from 'esbuild'
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({offline:true})
 await page.goto(new URL('index.html',import.meta.url).href)
 const code=await build({stdin:{contents:"export {Raycaster,Vector3} from 'three'",resolveDir:process.cwd()},bundle:true,globalName:'probe',format:'iife',write:false,minify:true})
 await page.addScriptTag({content:code.outputFiles[0].text})
 const samples=await page.evaluate(()=>{
  const a=api
  a.manual(true);a.navigation(1,24)
  let scene
  const fn=a.r.render
  a.r.render=function(s,c){if(c===a.cam&&s.isScene&&s.background)scene=s;return fn.call(this,s,c)}
  a.render()
  const {Raycaster,Vector3}=probe,meshes=[]
  scene.traverseVisible(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial)meshes.push(o)})
  return [[272,304],[344,304],[396,306],[446,306],[595,594]].map(([x,z])=>{
   const y=x===595?42:41
   const height=(dx,dz)=>new Raycaster(new Vector3(x+dx,y+1,z+dz),new Vector3(0,-1,0),0,14).intersectObjects(meshes,false)[0]?.point.y
   return {x,z,nominal:y,stone:height(3,7.5),bowl:height(3,1),drain:height(.3,.1)}
  })
 })
 console.log(JSON.stringify({sha256:createHash('sha256').update(readFileSync('index.html')).digest('hex'),samples},null,2))
}finally{await browser.close()}
