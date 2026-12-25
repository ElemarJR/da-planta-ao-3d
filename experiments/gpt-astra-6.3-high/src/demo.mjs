import {chromium} from 'playwright'
import {spawn} from 'node:child_process'
import fs from 'node:fs'
let b=await chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:1920,height:1080},offline:true})
await p.goto('file://'+process.cwd()+'/index.html')
await p.waitForTimeout(650)
let c=await p.context().newCDPSession(p),frame,index=0
c.on('Page.screencastFrame',({sessionId,data})=>{frame=Buffer.from(data,'base64');c.send('Page.screencastFrameAck',{sessionId}).catch(()=>{})})
await c.send('Page.startScreencast',{format:'jpeg',quality:93,maxWidth:1920,maxHeight:1080})
let ff=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-pix_fmt','yuv420p','-c:v','h264_videotoolbox','-b:v','12M','controls.mp4'],{stdio:['pipe','inherit','inherit']})
let timer=setInterval(()=>{if(frame)ff.stdin.write(frame)},1000/30)
let wait=(ms=1200)=>p.waitForTimeout(ms),click=async id=>{await p.click('#'+id);await wait()}
await wait()
await p.mouse.move(882,650);await p.mouse.down();await p.mouse.move(660,575,{steps:45});await p.mouse.up()
for(let x of ['styles2','topview','compare','overlay','measure'])await click(x)
await p.screenshot({path:'gallery/comparison.jpg'})
for(let x of ['overlay','measure','walls','iso','furn','furn','styles1','nav1'])await click(x)
await p.keyboard.down('w');await wait(750);await p.keyboard.up('w')
await p.mouse.move(844,520);await p.mouse.down();await p.mouse.move(1120,542,{steps:60});await p.mouse.up()
for(let x of ['sun','scene'])await click(x)
async function toggle(i){
 await p.selectOption('#objects',String(i));await wait(430);await click('toggle');await click('toggle')
}
await toggle(52)
await click('sun')
async function look(x,z,u,v){await p.evaluate(([x,z,u,v])=>{api.cam.position.set(x,72,z);api.cam.lookAt(u,52,v)},[x,z,u,v]);await wait(750)}
await look(337,927,337,960)
await toggle(1);await toggle(20)
await look(625,523,700,520)
await toggle(17)
await click('scene');await click('styles0');await click('nav2')
await p.keyboard.down('e');await wait(1900);await p.keyboard.up('e');await wait()
await click('tour');await wait(3000);await click('tour');await click('stop')
clearInterval(timer);ff.stdin.end();await c.send('Page.stopScreencast');await b.close()
