await p.waitForSelector('#loading',{state:'detached'})
await p.click('#tour')
await p.evaluate(()=>api.manual(true))
console.log(await p.evaluate(()=>{
const positions=[]
for(let i=0;i<27;i++){
 api.pose(i,0,0,true);api.ui()
 positions.push([i,tag.textContent,+rooms.value,...api.cam.position.toArray(),inspectModel.blocked(api.cam.position.x,api.cam.position.z)])
}
return positions
}))
for(let i of [3,4,5,6,8,10,12,16,17,22,23]){
 await p.evaluate(i=>{api.pose(i,0,0,true);api.ui();api.render();document.getElementById('fade').style.opacity=0},i)
 await p.screenshot({path:'regression/ux-pose-'+i+'.jpg'})
 await p.click('#nav1')
 console.log(await p.evaluate(()=>{api.ui();return ['walk',tag.textContent,api.cam.position.toArray(),api.cam.near,api.cam.zoom]}))
 await p.click('#tour')
}
console.log(await p.evaluate(()=>{let count=0,changes=[],last;for(let t=0;t<6480;t++){api.shot(t/60);let black=Number(document.getElementById('fade').style.opacity)>.96;if(black)count++;if(last!==black)changes.push([t/60,black]);last=black}return {count,changes}}))
