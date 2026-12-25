import {chromium} from 'playwright'
import {readFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
const html=readFileSync('index.html')
const data={sha256:createHash('sha256').update(html).digest('hex'),images:[],requests:[],errors:[]}
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({offline:true,viewport:{width:1920,height:1080}})
 page.on('pageerror',e=>data.errors.push(e.message))
 page.on('request',r=>data.requests.push(r.url().slice(0,16)))
 await page.addInitScript(()=>{
  window.images=[]
  const create=document.createElementNS.bind(document)
  document.createElementNS=(...args)=>{
   const e=create(...args)
   if(e instanceof HTMLImageElement)images.push(e)
   return e
  }
 })
 await page.goto(new URL('index.html',import.meta.url).href)
 const names=['plan.png',...readdirSync('materials').map(f=>'materials/'+f)]
 const checks=await page.evaluate(async()=>{
  api.navigation(1,24)
  const list=[document.getElementById('src'),...images]
  await Promise.all(list.map(e=>e.decode()))
  api.render()
  return list.map(e=>({suffix:e.src.slice(-80),width:e.naturalWidth,height:e.naturalHeight}))
 })
 for(let f of names){
  const bytes=readFileSync(f)
  const encoded=bytes.toString('base64')
  const result=checks.find(c=>c.suffix===encoded.slice(-80))
  data.images.push({f,bytes:bytes.length,embedded:html.includes(encoded),decoded:!!result,width:result?.width,height:result?.height})
 }
 console.log(JSON.stringify(data,null,2))
}finally{await browser.close()}
