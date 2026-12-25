import {chromium} from 'playwright'
import fs from 'node:fs'
const b=await chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:1920,height:1080}})
p.on('pageerror',console.error);p.on('console',m=>console.log(m.text().slice(-400)))
await p.context().setOffline(true)
await p.goto('file://'+process.cwd()+'/index.html')
const mini=process.argv.includes('mini'),movie=process.argv.includes('movie')
await p.evaluate(([w,h])=>{api.manual(true);api.resize(w,h);api.navigation(1);api.animate(1)},mini?[480,270]:movie?[1920,1080]:[2560,1440])
async function save(file,params){
 let data=await p.evaluate(([i,j,k,t])=>{
 let a=api
 if(t!==undefined){a.shot(t,60)}
 else{
 if(i===0&&j===0)a.treatment(k)
 if(i<=0)a.time(j===1?21:14)
 if(i<0){a.navigation(0);a.model(i===-2,i===-3);a.cam.zoom=i===-2?1:1.17;a.cam.updateProjectionMatrix()}
 else {
   let room=inspectModel.m.rooms[i],cut=j===2&&[1,2,3,4,5,6,8,10,12,13,16,17,18,22,23].includes(i)
   if(cut){
    a.navigation(0)
    let [x,z,u,v]=room.bounds
    if(i===13){z=415;v=607}
    if(i===22){z=550;v=770;x=224;u=494}
    let cx=(x+u)/2,cz=(z+v)/2,h=Math.max(94,(u-x)*.65+40,(v-z)*.92+39)
    a.cam.position.set(cx+14,h,cz+20);a.cam.lookAt(cx,15,cz)
   }else{
    if(j===2)a.navigation(1);a.cam.zoom=1;a.cam.updateProjectionMatrix()
    a.pose(i,j===1&&[3,4,5,6,8,10,12,23].includes(i)?0:j,0,true)
    if(i===16){a.cam.zoom=j===1?.78:.83;a.cam.updateProjectionMatrix();if(j===1)a.cam.lookAt(602,33,390)}
    if(j===1&&[3,4,5,6,8,10,12,23].includes(i)){a.cam.position.y+=7;a.cam.zoom*=.92;a.cam.updateProjectionMatrix()}
    if(j===2&&i===26)a.cam.zoom=1
   }
  }
 }
 a.render();let surface=a.r.domElement;if(t!==undefined){let c=window.recordCanvas??=document.createElement('canvas');if(c.width!==1920){c.width=1920;c.height=1080}let ctx=c.getContext('2d');ctx.drawImage(surface,0,0);ctx.fillStyle='rgba(0,0,0,'+document.querySelector('#fade').style.opacity+')';ctx.fillRect(0,0,1920,1080);surface=c}return surface.toDataURL('image/jpeg',.92).split(',')[1]
 },params)
 fs.writeFileSync(file+'.jpg',Buffer.from(data,'base64'))
}
if(movie){
 await p.evaluate(()=>api.treatment(1))
 for(let i=0;i<1800;i++)await save('../work/f'+i,[0,0,1,i/30])
}else for(let k=0;k<(mini?1:3);k++){
 await p.evaluate(()=>api.navigation(1))
 for(let j=0;j<(mini?1:3);j++)for(let i=0;i<27;i++)await save((mini?'../work/':'gallery/')+[k,j,i].join('-'),[i,j,k])
 if(!mini)for(let i of [-1,-2,-3])await save('gallery/model'+k+i,[i,0,k])
}
await b.close()
