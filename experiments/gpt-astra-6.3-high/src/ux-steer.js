await p.waitForSelector('#loading',{state:'detached'})
for(let key of ['d','a']){
await p.selectOption('#rooms','26')
await p.selectOption('#rooms','1')
await p.waitForTimeout(180)
await p.keyboard.down('w');await p.waitForTimeout(900);await p.keyboard.up('w')
await p.keyboard.down(key)
await p.waitForTimeout(580)
await p.keyboard.up(key)
await p.keyboard.down('w')
await p.waitForTimeout(2850)
await p.keyboard.up('w')
console.log(key,await p.evaluate(()=>[api.cam.position.toArray(),tag.textContent,inspectModel.blocked(api.cam.position.x,api.cam.position.z)]))
}
