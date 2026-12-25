import {chromium} from 'playwright'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
const dir='../work/lateral'
fs.mkdirSync(dir,{recursive:true})
const b=await chromium.launch({channel:'chrome'})
const audit={sha256:createHash('sha256').update(fs.readFileSync('index.html')).digest('hex'),errors:[],moves:[]}
try{
 const p=await b.newPage({offline:true,viewport:{width:1920,height:1080}})
 p.on('pageerror',e=>audit.errors.push(e.message))
 await p.goto(new URL('index.html',import.meta.url).href)
 await p.waitForSelector('#loading',{state:'detached'})
 let n=0
 for(const hour of [14,21]){
 await p.evaluate(h=>{api.manual(true);api.navigation(1,26);api.treatment(0);api.time(h);api.animate(1);api.resize(1920,1080)},hour)
 for(let f=0;f<180;f++){
 const {data,x,z}=await p.evaluate(([hour,f])=>{
 let x=306+64*(hour===14?f:179-f)/179,z=998
 if(inspectModel.blocked(x,z))throw Error('Camera blocked at '+x+','+z)
 api.cam.position.set(x,67,z);api.cam.lookAt(x-78,51,z+105);api.render()
 return {data:api.r.domElement.toDataURL('image/jpeg',.95).split(',')[1],x,z}
 },[hour,f])
 audit.moves.push({n,hour,x,z})
 fs.writeFileSync(dir+'/frame'+n+++'.jpg',Buffer.from(data,'base64'))
 }}
 assert.equal(audit.errors.length,0)
}finally{await b.close()}
execFileSync('ffmpeg',['-loglevel','error','-y','-framerate','30','-i',dir+'/frame%d.jpg','-frames:v','360','-pix_fmt','yuv420p','-c:v','h264_videotoolbox','-b:v','18M','-movflags','+faststart','lateral.mp4'])
console.log(JSON.stringify(audit,null,2))
