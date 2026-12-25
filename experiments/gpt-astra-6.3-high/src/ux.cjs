const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{
const b=await chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:1366,height:768}})
const run=process.argv[2]||'ux1',out={browser:b.version(),errors:[]},e=f=>p.evaluate(f),click=id=>p.click('#'+id,{timeout:4000}),wait=t=>p.waitForTimeout(t),pose=()=>e(()=>[...api.cam.position.toArray(),...api.cam.rotation.toArray(),pointer.getAttribute('transform')]),drag=async(button='left')=>{await p.mouse.move(520,365);await p.mouse.down({button});await p.mouse.move(620,394,{steps:4});await p.mouse.up({button});await wait(140)},hold=async key=>{await p.keyboard.down(key);await wait(400);await p.keyboard.up(key);await wait(100)}
p.on('pageerror',x=>out.errors.push(String(x)))
try{
await p.context().setOffline(true);await p.goto('file://'+process.cwd()+'/index.html');await wait(500)
out.orbit=[await pose()];for(let op of [()=>drag(),()=>drag('right'),()=>p.mouse.wheel(0,220),()=>click('topview'),()=>click('iso')]){await op();await wait(140);out.orbit.push(await pose())}
out.grid=[]
for(let i=0;i<3;i++){await click('nav'+i);for(let j=0;j<3;j++){await click('styles'+j);await wait(110);out.grid.push(await e(()=>[...Array.from(document.querySelectorAll('header .on'),x=>x.id),api.cam.position.toArray()]))}}
out.fly=[await pose()];for(let k of ['e','q','w']){await hold(k);out.fly.push(await pose())}
await click('nav1');await drag();out.walk=[await pose()];await hold('ArrowUp');out.walk.push(await pose())
await p.keyboard.down('Shift');await hold('w');await p.keyboard.up('Shift');out.walk.push(await pose())
await p.mouse.click(520,350);await wait(200);out.lock=[await e(()=>!!document.pointerLockElement)];await p.keyboard.press('Escape');await wait(160);out.lock.push(await e(()=>!!document.pointerLockElement));await e(()=>document.exitPointerLock())
out.rooms=[];for(let i=0;i<27;i++){await p.selectOption('#rooms',String(i));await wait(85);out.rooms.push(await e(()=>{let {x,z}=api.cam.position;return [tag.textContent,x,z,inspectModel.blocked(x,z),rooms.value]}))}
await click('reset');await wait(150);out.reset=await pose();await click('scene')
out.items=[]
for(let i of [0,14,16,20,28]){await p.selectOption('#objects',String(i));await click('toggle');await wait(850);await click('styles0');out.items.push(await p.evaluate(i=>{let a=api.things[i];return [objects.selectedOptions[0].label,a.open,a.value,a.group?.scale.toArray(),a.point?.w]},i))}
out.groups=[]
for(let i of [0,0,20,20]){await p.selectOption('#objects',String(i));await click('all');await wait(120);out.groups.push(await e(()=>api.things.map(a=>+a.open).join('')))}
await click('sun');out.night=await e(()=>hour.textContent)
await click('scene')
for(let id of ['furn','walls','roof','overlay','measure'])await click(id)
out.panel=await e(()=>[drawing.style.opacity,dims.childElementCount,Array.from(document.querySelectorAll('footer .on'),x=>x.id)])
await p.screenshot({path:run+'-panel.jpg'})
await click('measure');await click('compare');await p.locator('#map').click({position:{x:150,y:150}});await wait(150);out.map=await pose()
await click('tour');await wait(850);await click('tour');out.pause=[await pose()];await wait(400);out.pause.push(await pose());await click('tour');await wait(500);out.pause.push(await pose());await click('stop')
await click('full');await wait(200);out.full=[await e(()=>!!document.fullscreenElement)];await click('full');await wait(200);out.full.push(await e(()=>!!document.fullscreenElement))
await click('hide');out.hide=[await p.isVisible('header')];await p.keyboard.press('h');out.hide.push(await p.isVisible('header'))
await click('scene');await click('restore');await wait(800);out.restore=await e(()=>[hour.textContent,api.things[0].open,document.querySelector('#nav .on').textContent])
out.partial=await e(()=>{let {doors,blocked}=inspectModel;return doors.map(d=>{let [ax,c,t,a,b]=d.rect,hit=u=>ax==='x'?blocked(u,c,false):blocked(c,u,false);d.value=.5;let result=[a,b,hit(a+9),hit(b-9)];d.value=1;return result})})
} catch(x){out.errors.push(String(x))}finally{fs.writeFileSync(run+'.json',JSON.stringify(out,null,2));console.log(out);await b.close()}
})()
