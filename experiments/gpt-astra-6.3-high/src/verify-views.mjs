import {chromium} from 'playwright'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'})
try{
const data=JSON.parse(fs.readFileSync('views.json'))
assert.equal(data.shots.length,12)
assert(data.shots.every(x=>!x.blocked))
for(let [width,height] of [[1440,960],[390,844]]){
 const p=await b.newPage({offline:true,viewport:{width,height}})
 p.on('pageerror',e=>{throw e})
 await p.goto(new URL('vistas.html',import.meta.url).href)
 for(let index=0;index<6;index++){
  await p.selectOption('#room',{index})
  let ok=await p.evaluate(async()=>{await Promise.all([...document.images].map(i=>i.decode()));return document.documentElement.scrollWidth<=innerWidth&&[...document.images].every(i=>i.naturalWidth===2560&&i.naturalHeight===1440)})
  assert(ok)
  for(let value of [100,0,50]){
   await p.click('[data-v="'+value+'"]')
   assert.equal(await p.locator('input').inputValue(),String(value))
  }
  if(index===0)await p.screenshot({path:'../work/view-'+width+'.jpg',fullPage:true})
 }
 await p.close()
 console.log(width,'passed all 6 views in day, night and comparison')
}
}finally{await b.close()}
