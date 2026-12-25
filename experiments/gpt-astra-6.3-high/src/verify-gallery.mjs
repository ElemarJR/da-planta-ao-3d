import {chromium} from 'playwright'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const digest=file=>createHash('sha256').update(readFileSync(file)).digest('hex')
const b=await chromium.launch({channel:'chrome'})
try{
 const page=await b.newPage({offline:true,viewport:{width:1440,height:900}})
 const errors=[],external=[]
 page.on('pageerror',err=>errors.push(String(err)))
 page.on('request',req=>{if(!req.url().startsWith('file:'))external.push(req.url().slice(0,120))})
 await page.goto(new URL('gallery.html',import.meta.url).href)
 const checked=[]
 for(let k=0;k<3;k++){
  await page.locator('button').nth(k).click()
  for(let j=0;j<3;j++){
   await page.selectOption('#pose',{index:j})
   const urls=await page.locator('#grid img').evaluateAll(list=>list.map(el=>el.getAttribute('src')))
   assert.equal(urls.length,27)
   for(let i=0;i<27;i++)assert.equal(urls[i],'gallery/'+[k,j,i].join('-')+'.jpg')
   const sample=await page.evaluate(async()=>{
    const result=[]
    for(let index of [0,8,18,26]){
     const menu=document.getElementById('room')
     menu.selectedIndex=index
     menu.dispatchEvent(new Event('change'))
     const hero=document.querySelector('#hero')
     await hero.decode()
     result.push([hero.getAttribute('src'),hero.naturalWidth,hero.naturalHeight])
    }
    return result
   })
   for(let [i,f] of sample.entries())assert.deepEqual(f,[urls[[0,8,18,26][i]],2560,1440])
   checked.push({mode:k,pose:j,paths:urls.length,sample})
  }
 }
 assert.deepEqual(errors,[])
 assert.deepEqual(external,[])
 console.log(JSON.stringify({gallery:digest('gallery.html'),app:digest('index.html'),errors,external,checked},null,2))
}finally{await b.close()}
