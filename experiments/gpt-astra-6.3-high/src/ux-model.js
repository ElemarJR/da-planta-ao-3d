await p.waitForSelector('#loading',{state:'detached'})
await p.setViewportSize({width:1366,height:768})
const snap=async name=>{await p.waitForTimeout(280);console.log(name,await p.evaluate(()=>[tag.textContent,api.cam.position.toArray(),walls.textContent,roof.className,inspectModel.blocked(api.cam.position.x,api.cam.position.z)]));await p.screenshot({path:'regression/ux-'+name+'.jpg'})}
await p.click('#styles2');await snap('model')
for(let id of ['iso','topview','walls','walls','roof','roof','walls','reset']){await p.click('#'+id);await snap(id+(await p.evaluate(()=>walls.textContent.replace(' ','' )+roof.className)))}
await p.click('#styles0');await p.selectOption('#rooms','1');await snap('dressing')
await p.keyboard.down('w');await p.waitForTimeout(1300);await p.keyboard.up('w');await snap('dressing-walk')
await p.selectOption('#rooms','26');await snap('terrace')
