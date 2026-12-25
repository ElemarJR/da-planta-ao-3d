import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'})
try{
 const page=await b.newPage({offline:true,viewport:{width:1500,height:950}})
 const errors=[]
 page.on('pageerror',err=>errors.push(String(err)))
 await page.goto(new URL('compare.html',import.meta.url).href)
 async function check(){
  return page.evaluate(async()=>Promise.all(Array.from(document.images,async n=>{await n.decode();return [n.getAttribute('src'),n.naturalWidth,n.naturalHeight]})))
 }
 const initial=await check()
 assert.deepEqual(initial.map(a=>a[0]),['history/r8/gallery/0-0-26.jpg','gallery/0-0-26.jpg'])
 await page.screenshot({path:'../work/compare-test.jpg',quality:86})
 await page.selectOption('#style',{index:1})
 await page.selectOption('#pose',{index:1})
 await page.click('#next')
 const pairs=[]
 for(let i=1;i<=12;i++){
  await page.locator('article select').first().selectOption({index:i})
  const pair=await check()
  assert.deepEqual(pair.map(a=>a[0]),['history/r'+(i+3)+'/gallery/1-1-0.jpg','gallery/1-1-0.jpg'])
  pairs.push(pair)
 }
 assert.deepEqual(errors,[])
 console.log(JSON.stringify({initial,pairs,errors},null,2))
}finally{await b.close()}
