await p.waitForSelector('#loading',{state:'detached'})
await p.selectOption('#rooms','26')
await p.waitForTimeout(250)
for(let x of [257,419]){
console.log(await p.evaluate(x=>{
let {blocked,obstacles}=inspectModel,chair=obstacles.find(o=>o.x===x&&o.z===1005)
return [chair,[-14,0,14].map(d=>[d,blocked(x,1005+d,true),blocked(x,1005+d,false)])]
},x))
for(let z of [1005,1019]){
await p.evaluate(({x,z})=>{api.cam.position.set(337,72,z);if(z===1019)api.cam.position.x=x<337?300:376;api.cam.rotation.y=x<337?Math.PI/2:-Math.PI/2},{x,z})
await p.keyboard.down('w');await p.waitForTimeout(1250);await p.keyboard.up('w')
console.log(await p.evaluate(x=>{let {x:a,z}=api.cam.position;return [x,a,z,Math.abs(a-x),inspectModel.blocked(a,z)]},x))
}
}
