import {chromium} from 'playwright'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
const dir='../work/cidade'
fs.mkdirSync(dir,{recursive:true})
const b=await chromium.launch({channel:'chrome'})
const audit={sha256:createHash('sha256').update(fs.readFileSync('index.html')).digest('hex'),errors:[],shots:[]}
try{
 const p=await b.newPage({offline:true,viewport:{width:1920,height:1080}})
 p.on('pageerror',e=>audit.errors.push(e.message))
 await p.goto(new URL('index.html',import.meta.url).href)
 await p.waitForSelector('#loading',{state:'detached'})
 const shots=JSON.parse(fs.readFileSync('views.json')).shots
 let n=0
 for(let [name,hour,pan,dx] of [['suite',14,-.34,5],['park',14,-.33,4],['bay',14,.61,-7],['dining',21,.32,5],['bridge',21,.49,-8]]){
 const shot=shots.find(s=>s.path==='views/'+name+'-'+hour+'.jpg')
 audit.shots.push({...shot,pan,dx,frames:150})
 await p.evaluate(({hour,i})=>{api.manual(true);api.navigation(1,i);api.treatment(0);api.time(hour);api.animate(1);api.resize(1920,1080)},shot)
 for(let f=0;f<150;f++){
 const data=await p.evaluate(([cam,f,pan,dx])=>{
 let [x,z,y,u,v,h]=cam
 const t=f/149-.5, theta=Math.atan2(u-x,v-z)+pan*t
 x+=dx*t
 if(inspectModel.blocked(x,z))throw Error('Camera blocked at '+x+','+z)
 api.cam.position.set(x,y+1.5*t,z);api.cam.lookAt(x+100*Math.sin(theta),h,z+100*Math.cos(theta))
 api.render()
 return api.r.domElement.toDataURL('image/jpeg',.95).split(',')[1]
 },[shot.cam,f,pan,dx])
 fs.writeFileSync(dir+'/frame'+n+++'.jpg',Buffer.from(data,'base64'))
 }}
 assert.equal(audit.errors.length,0)
}finally{await b.close()}
execFileSync('ffmpeg',['-loglevel','error','-y','-framerate','30','-i',dir+'/frame%d.jpg','-frames:v','750','-pix_fmt','yuv420p','-c:v','h264_videotoolbox','-b:v','18M','-movflags','+faststart','cidade.mp4'])
console.log(JSON.stringify(audit,null,2))
