import {chromium} from 'playwright'
import {readdirSync,mkdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
let target=process.argv[2]
let b=await chromium.launch({channel:'chrome'})
try {
 const p=await b.newPage({offline:true,viewport:{width:1050,height:850}})
 const paths=readdirSync('diagrams').filter(f=>f.endsWith('.svg'))
 assert.equal(paths.length,17)
 if(target)mkdirSync(target,{recursive:true})
 for(let f of paths){
  await p.goto(pathToFileURL(resolve('diagrams',f)).href)
  const problems=await p.evaluate(()=>{
   const nodes=Array.from(document.querySelectorAll('text')),w=document.querySelector('svg').viewBox.baseVal.width
   let output=[]
   for(let el of nodes){let r=el.getBBox()
    if(r.x<0||r.x+r.width>w)output.push(el.textContent)
    if(el.previousElementSibling?.tagName==='rect'&&el.previousElementSibling.hasAttribute('rx')&&r.width>el.previousElementSibling.getBBox().width-10)output.push(el.textContent)
    for(let other of nodes.slice(0,nodes.indexOf(el))){let q=other.getBBox()
     if(Math.min(q.x+q.width,r.x+r.width)>Math.max(q.x,r.x)&&Math.min(q.y+q.height,r.y+r.height)>Math.max(q.y,r.y))output.push(el.textContent)}
   }
   return output
  })
  if(problems.length){console.log(f,problems);process.exitCode=1}
  if(target)await p.locator('svg').first().screenshot({path:resolve(target,f+'.png')})
 }
 console.log(paths.length,'SVGs')
}finally{await b.close()}
