await p.waitForSelector('#loading',{state:'detached'})
await p.evaluate(()=>api.manual(true))
for(let i of [3,4,5,6,8,10,12,17,23]){
await p.click('#tour')
const section=await p.evaluate(i=>{api.pose(i,0,0,true);api.ui();api.render();return [tag.textContent,rooms.value,document.getElementById('size').textContent,tip.hidden]},i)
await p.click('#nav1')
const exit=await p.evaluate(()=>{api.ui();api.render();let c=api.cam;return [tag.textContent,rooms.value,c.near,c.zoom,c.position.toArray(),inspectModel.blocked(c.position.x,c.position.z)]})
console.log(JSON.stringify([i,section,exit]))
}
console.log(await p.evaluate(()=>{let report=[];for(let mode of [0,1,2])for(let closed of [false,true]){api.treatment(mode);for(let d of inspectModel.doors){d.open=!closed;d.value=+!closed}let hits=[];for(let i=0;i<6480;i++){api.shot(i/60);let {x,z}=api.cam.position;if(inspectModel.blocked(x,z))hits.push([i/60,x,z])}report.push([mode,closed,hits.length,hits[0]])}return report}))
