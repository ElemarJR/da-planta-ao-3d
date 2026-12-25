await p.waitForSelector('#loading',{state:'detached'})
await p.click('#tour')
await p.evaluate(()=>api.manual(true))
const pose=()=>p.evaluate(()=>{api.ui();api.render();let c=api.cam;return [tag.textContent,rooms.value,c.near,c.zoom,c.position.toArray(),inspectModel.blocked(c.position.x,c.position.z),document.getElementById("stop").hidden]})
for(let i of [3,4,5,6,8,10,12,17,23]){
 await p.evaluate(i=>api.pose(i,0,0,true),i)
 console.log(i,await pose())
}
await p.evaluate(()=>api.pose(24,0,0,true))
console.log('next shot',await pose())
for(let id of ['nav1','nav2','stop','reset','rooms']){
 if(id!=='nav1')await p.click('#tour')
 await p.evaluate(()=>api.pose(10,0,0,true))
 if(id==='rooms')await p.selectOption('#rooms','26');else await p.click('#'+id)
 console.log(id,await pose())
}
await p.evaluate(()=>api.manual(false))
await p.keyboard.down('w');await p.waitForTimeout(400);await p.keyboard.up('w')
console.log('W',await pose())
