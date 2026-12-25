// Run from docs/architecture. Read-only offline smoke test, not a benchmark.
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
const url=new URL('../../../index.html', import.meta.url)
const browser=await chromium.launch({channel:'chrome'})
try {
 const page=await browser.newPage({offline:true, viewport:{width:1366,height:768}})
 const errors=[],requests=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error') errors.push(m.text().slice(0,160))})
 page.on('request',r=>requests.push(r.url()===url.href?'index.html':new URL(r.url()).protocol))
 await page.goto(url.href)
 await page.waitForFunction(()=>window.api&&!document.getElementById('loading'))
 const checks=await page.evaluate(()=>{
  const a=window.api,{m,blocked,doors,obstacles}=window.inspectModel
  a.manual(true)
  a.navigation(1,24)
  const pos=()=>a.cam.position.toArray()
  const d=doors.find(d=>d.rect[5]==='slider')
  const test=()=>[d.open,d.value,blocked(285,960),blocked(388,960)]
  const states=[test()]
  a.operate(d,false);a.animate(.5/1.65);states.push(test())
  const positions=[]
  for(let mode=0;mode<3;mode++){a.treatment(mode);a.render();positions.push([mode,...pos(),d.value])}
  a.animate(1);states.push(test())
  a.operate(d,true);a.animate(1);states.push(test())
  const materialStates=[]
  for(let k=0;k<3;k++){materialStates.push(blocked(338,1032,document.getElementById('furn').classList.contains('on')));if(k<2)document.getElementById('furn').click()}
  return {obstacles:obstacles.length,rooms:m.rooms.length,lights:a.things.filter(o=>o.point).length,doors:doors.length,states,positions,materialStates}
 })
 console.log(JSON.stringify({build:createHash('sha256').update(readFileSync(url)).digest('hex'),browser:browser.version(),errors,requests,checks},null,2))
 assert.deepEqual(errors,[]);assert.deepEqual(requests,['index.html'])
 assert.deepEqual(checks.materialStates,[true,false,true])
 assert.deepEqual(checks.states.map(row=>row.slice(2)),[[false,false],[true,false],[true,true],[false,false]])
 assert.equal(new Set(checks.positions.map(x=>x.slice(1).join())).size,1)
} finally {await browser.close()}
