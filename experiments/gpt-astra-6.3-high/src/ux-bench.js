await p.waitForSelector('#loading',{state:'detached'})
await p.selectOption('#rooms','1')
await p.waitForTimeout(200)
console.log(await p.evaluate(()=>{let {blocked}=inspectModel;return [true,false].map(f=>[f,blocked(344,240,f),Array.from({length:80},(_,i)=>200+i).filter(z=>Array.from({length:76},(_,i)=>306+i).every(x=>!blocked(x,z,f)))])}))
for(let z of [222,256.5]){
await p.evaluate(z=>{api.cam.position.set(399,72,z);api.cam.rotation.y=Math.PI/2},z)
await p.keyboard.down('w');await p.waitForTimeout(1700);await p.keyboard.up('w')
console.log(await p.evaluate(()=>[api.cam.position.toArray(),inspectModel.blocked(api.cam.position.x,api.cam.position.z)]))
}
