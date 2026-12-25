await p.waitForSelector("#loading",{state:"detached"})
const click=id=>p.click('#'+id),wait=ms=>p.waitForTimeout(ms),state=()=>p.evaluate(()=>[tag.textContent,rooms.value,api.cam.position.toArray(),inspectModel.blocked(api.cam.position.x,api.cam.position.z),tip.textContent,api.things.filter(o=>!o.open).length])
await click('nav1');await wait(300);await p.keyboard.press('f');await wait(850)
for(let i of [2,1,0]){await click('styles'+i);await wait(180);console.log(await state())}
await p.keyboard.press('f');await wait(800)
for(let i of [22,26,4,17]){await p.selectOption('#rooms',String(i));await wait(240);console.log(await state())}
await click('nav2');await p.keyboard.down('Shift');await p.keyboard.down('e');await p.waitForFunction(()=>api.cam.position.y>150);await p.keyboard.up('e');await p.keyboard.up('Shift');await wait(220);console.log(await p.evaluate(()=>['Fly',api.cam.position.y,tip.hidden]));await click('nav1');await wait(220);console.log(await state())
await click('overlay');await click('compare')
for(let k of ['Home','End']){await p.focus('#mix');await p.keyboard.press(k);await wait(150);console.log(await p.evaluate(()=>drawing.style.opacity))}
await click('compare');await click('overlay');await click('tour');await wait(550);await click('tour');console.log(await state());await wait(360);console.log(await state());await click('tour');await wait(400);console.log(await state());await click('stop')
console.log(await p.evaluate(()=>{api.manual(true);let hit=[];for(let i=0;i<6480;i++){api.shot(i/60);let {x,z}=api.cam.position;if(inspectModel.blocked(x,z))hit.push([i/60,x,z])}return [hit.length,hit.slice(0,4)]}))
console.log(await p.evaluate(()=>{api.manual(true);for(let d of inspectModel.doors){d.open=false;d.value=0}let hit=[];for(let i=0;i<6480;i++){api.shot(i/60);let {x,z}=api.cam.position;if(inspectModel.blocked(x,z))hit.push([i/60,x,z])}return ['closed',hit.length,hit.slice(0,4)]}))
