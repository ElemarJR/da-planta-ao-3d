await p.setViewportSize({width:1920,height:1080})
await p.click('#scene')
for(let j=0;j<3;j++){
 if(j)await p.click('#quality')
 await p.waitForTimeout(400)
 console.log(await p.evaluate(()=>[quality.className,api.r.domElement.width,api.r.domElement.height,api.cam.position.toArray()]))
}
