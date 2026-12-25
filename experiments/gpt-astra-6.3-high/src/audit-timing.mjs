import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const input=process.argv[2]||'benchmark-release.json'
const d=JSON.parse(readFileSync(input))
const html=readFileSync('index.html')
assert.equal(createHash('sha256').update(html).digest('hex'),d.sha256)
assert.equal(d.bytes,html.length)
assert.deepEqual(d.runs.map(r=>r.mode),[0,1,2])
const summary=[]
for(const {mode,main:r} of d.runs){
 const bounds=readFileSync('app.js','utf8').match(/const path=(\[[\d,]+\])/)[1]
 const path=JSON.parse(bounds)
 assert.equal(new Set(path).size,27)
 const hold=i=>i===2?1.6:[3,4,5,6,8,10,12,17,23].includes(i)?.68:[0,24,25,21,7].includes(i)?1.64:1
 const timePerUnit=60000/path.reduce((s,i)=>s+hold(i),0)
 let end=0
 const shots=path.map(id=>{
  const start=end
  end+=timePerUnit*hold(id)
  const n=r.frames.filter(([time])=>time>=start&&time<end).length
  assert(n>0)
  return {id,n}
 })
 const values=r.frames.map(f=>f[1]).sort((a,b)=>a-b)
 const sum=values.reduce((s,x)=>s+x,0)
 assert(sum>=60000-1e-6)
 assert.equal(r.actions.length,10)
 assert.deepEqual(r.buffer,[1920,1080])
 const p99=values[Math.ceil(values.length*.99)-1],max=values.at(-1),mean=sum/values.length
 assert.equal(p99,r.stats.raf.p99)
 assert.equal(max,r.stats.raf.max)
 assert(Math.abs(mean-r.stats.raf.mean)<1e-6)
 summary.push({mode,sum,mean,p99,max,thresholds:mean<=16.7&&p99<=25&&max<=50,shots})
}
console.log(JSON.stringify({sha256:d.sha256,summary},null,2))
