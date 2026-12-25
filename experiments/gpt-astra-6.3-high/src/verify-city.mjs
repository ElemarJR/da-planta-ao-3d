import {chromium} from 'playwright'
import {execFileSync} from 'node:child_process'
import {mkdirSync,mkdtempSync, readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
mkdirSync('../work',{recursive:true})
const dir=mkdtempSync('../work/offline-city-')
execFileSync('unzip',['-qq','Forma-Cidade.zip','-d',dir])
const audit={sha256:createHash('sha256').update(readFileSync(dir+'/index.html')).digest('hex'),errors:[],external:[]}
assert.equal(audit.sha256,JSON.parse(readFileSync('views.json')).sha256)
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({offline:true,viewport:{width:1366,height:768}})
 p.on('pageerror',e=>audit.errors.push(e.message))
 p.on('request',r=>{if(/^https?:/.test(r.url()))audit.external.push(r.url())})
 await p.goto(pathToFileURL(resolve('junction.html')).href)
 audit.detail=await p.evaluate(()=>Promise.all([...document.images].map(async i=>{await i.decode();return i.naturalWidth})))
 assert.deepEqual(audit.detail,[2560,2560,2560,2560])
 await p.screenshot({path:'../work/tower-compare.jpg',fullPage:true})
 await p.goto(pathToFileURL(resolve(dir,'vistas.html')).href)
 for(let i=0;i<6;i++){
 await p.selectOption('#room',{index:i})
 await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())))
 }
 const bounds=await p.locator('input').boundingBox()
 await p.mouse.move(bounds.x+bounds.width/2,bounds.y+100);await p.mouse.down()
 await p.mouse.move(bounds.x+bounds.width*.76,bounds.y+100,{steps:15});await p.mouse.up()
 audit.slider=Number(await p.locator('input').inputValue())
 assert(Math.abs(audit.slider-76)<3)
 await p.click('a[href="index.html"]')
 await p.waitForSelector('#loading',{state:'detached'})
 audit.gl=await p.evaluate(()=>{
 api.manual(true);api.navigation(1,26);api.time(21);api.render()
 return api.r.getContext().getError()
 })
 assert.equal(audit.gl,0)
 assert(!audit.errors.length&&!audit.external.length)
 console.log(JSON.stringify(audit,null,2))
}finally{await b.close()}
