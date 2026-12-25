import {chromium} from 'playwright'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const browser=await chromium.launch({channel:'chrome'})
try{
const page=await browser.newPage({offline:true})
await page.goto(new URL('index.html',import.meta.url).href)
const result=await page.evaluate(()=>{
 const a=api,{doors,blocked}=inspectModel
 a.manual(true)
 let scene
 const original=a.r.render
 a.r.render=function(s,c){if(s.isScene&&s.children.length>5)scene=s;return original.call(this,s,c)}
 a.navigation(1,24)
 function sample(){
  a.render()
  const t=a.r.info.memory.textures
  const pixels=new Uint8Array(4)
  let canvas
  scene.traverse(o=>{
   if(o.isMesh&&o.material.isMeshStandardMaterial){
    const s={uniforms:{},fragmentShader:'',vertexShader:''}
    o.material.onBeforeCompile(s)
    if(s.uniforms.contact)canvas=s.uniforms.contact.value.image
   }
  })
  const p=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data
  let sum=0;for(let i=0;i<p.length;i+=4)sum+=p[i]
  return {sum,t}
 }
 const toggle=()=>document.querySelector('#furn').click()
 const furnished=sample();toggle();const bare=sample();toggle();const restored=sample()
 let tests=0,errors=[]
 for(let d of doors){
  let [axis,c,t,l,h]=d.rect
  let x=axis==='x'?l+10:c,z=axis==='z'?l+10:c
  if(blocked(x,z,false))continue
  tests++
  d.open=false;a.animate(.5/1.65)
  if(!blocked(x,z,false))errors.push(d.rect)
  d.open=true;a.animate(1)
 }
 return {furnished,bare,restored,tests,errors}
})
console.log(JSON.stringify({sha256:createHash('sha256').update(readFileSync('index.html')).digest('hex'),result},null,2))
}finally{await browser.close()}
