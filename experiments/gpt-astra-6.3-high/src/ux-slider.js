await p.waitForSelector('#loading',{state:'detached'})
await p.selectOption('#rooms','26')
await p.evaluate(()=>api.cam.rotation.y=0)
await p.waitForTimeout(300)
for (let i=0;i<2;i++){
 await p.keyboard.press('f')
 await p.waitForFunction(open=>inspectModel.doors[1].value===open,i)
 await p.keyboard.down('w');await p.waitForTimeout(850);await p.keyboard.up('w')
 console.log(await p.evaluate(()=>[inspectModel.doors[1].open,api.cam.position.toArray(),tag.textContent]))
}
