import {selectMirror} from './mirrors.js'
import {prepass} from './atmosphere.js'
import {transparent,vista,wallArt} from './scene.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import m from './model.json'
import {H,blocked,hits,segment,doors,obstacles} from './geometry.js'
import {scene,base,shell,roof,furniture,shades,lamps,refreshAO,init,light,style} from './scene.js'
const $=id=>document.getElementById(id),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),canvas=r.domElement
document.body.prepend(canvas);init(r)
window.inspectModel={blocked,obstacles,m,doors}
const V=T.Vector3,pi=Math.PI,cam=new T.PerspectiveCamera(68,1,.6,4800),orbit=new OrbitControls(cam,canvas),rooms=m.rooms
cam.rotation.order='YXZ';orbit.maxPolarAngle=1.56;orbit.minDistance=55;orbit.maxDistance=2200;orbit.screenSpacePanning=true
let mode=0,nav=0,hour=14,cut=1,quality=false,idx=24,measuring=false,playing=false,paused=false,elapsed=0,target=null,keys={},drag=false,overlay=false
const labels=['Residence','Film','Study'],modes=['Model','Walk','Fly'],things=[...doors,...shades,...lamps]
function resize(w=innerWidth,h=innerHeight){
 r.setSize(w,h,false);canvas.style.width='100vw';canvas.style.height='100vh';cam.aspect=w/h;cam.updateProjectionMatrix()
}
onresize=()=>resize(innerWidth*(quality?2:1),innerHeight*(quality?2:1));onresize()
function illuminate(){light(mode,hour,r,!nav);$('time').value=hour;$('hour').textContent=hour+':00';$('sun').textContent=hour>=18||hour<=6?'☾ Night':'☀ Day'}
function button(id,fn){$(id).onclick=fn}
function active(id,state){$(id).classList.toggle('on',!!state)}
function tabs(id,arr,fn){
 arr.forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.id=id+i;$(id).append(b);b.onclick=()=>fn(i)})
}
function treatment(i){mode=i;style(i);illuminate();labels.forEach((_,j)=>active('styles'+j,i===j))}
tabs('styles',labels,treatment);tabs('nav',modes,i=>{stop();navigation(i)})
function visibility(){refreshAO();wallArt.visible=cut===0;
 shell.visible=cut!==2;shell.position.y=0
 for(let a of shell.children)if(a.isMesh&&!a.isSphereGeometry&&a.geometry.type!=='SphereGeometry')a.scale.y=cut===1?.29:1
 for(let a of [...shades,...doors])a.group.visible=cut===0
 for(let a of lamps)a.bulb.visible=cut===0
 active('walls',!cut);$('walls').textContent=['Walls','Cutaway','No walls'][cut];active('roof',roof.visible);active('furn',furniture.visible)
 r.shadowMap.needsUpdate=true
}
let sectionShot=false,sectionRoom=null
function pose(i,j=0,t=0,directed=false){
 let survey=directed&&j===0&&[3,4,5,6,8,10,12,17,23].includes(i)
 sectionRoom=survey?i:null
 if(nav===1&&sectionShot!==survey){
  sectionShot=survey;cam.zoom=1;cam.near=.6;cam.updateProjectionMatrix();roof.visible=true;visibility()

 }
 let [x,z,u,v]=rooms[i].pose
 // Directed poses are authored in plan space and use the same scene as Walk.
 if(directed){
 const shots={
 0:[232,93,343,133],1:[456,244,312,238],2:[515,241,518,150],
 3:[525,195,611,191],4:[533,233,612,233],5:[551,165,605,152],6:[540,257,607,266],
 8:[156,338,100,351],10:[156,414,100,399],12:[157,607,93,604],
 14:[277,339,365,315],15:[590,334,440,310],16:[634,438,605,391],17:[634,424,684,416],
 18:[541,462,559,351],22:[255,622,476,622],23:[259,746,285,709],
 24:[391,930,353,818],25:[237,797,132,887],26:[331,985,356,1080]}
 const second={0:[410,101,303,128],1:[276,243,442,242],2:[538,219,510,159],3:[548,191,612,199],4:[553,233,603,225],5:[552,162,593,141],6:[537,260,587,282],7:[153,273,111,221],8:[122,354,72,327],9:[159,463,93,522],10:[118,395,73,414],11:[158,659,90,717],12:[126,610,75,586],13:[226,399,227,693],14:[369,337,272,304],15:[418,343,562,303],16:[635,430,587,396],17:[642,424,682,389],18:[541,392,603,483],19:[547,496,666,560],20:[530,687,632,668],21:[575,900,597,806],22:[412,625,270,621],23:[260,737,282,701],24:[363,927,512,809],25:[127,807,203,917],26:[365,982,365,1085]}
 let q=(j===1?second:shots)[i]
 if(q&&!blocked(q[0],q[1],furniture.visible))[x,z,u,v]=q
 let narrow=[3,4,5,6,8,10,12,17,23].includes(i)
 let y=narrow?(j===1?70:[5,6].includes(i)?60:48):j===1?61:j===2?89:68
 let focus=i===26?62:narrow?([5,6].includes(i)?(j===1?82:49):j===1?43:29):[13,18,22,1].includes(i)?59:45
 if(directed&&i===16){
 
 cam.position.set(634,55+t*3,438);cam.lookAt(611,30,391);return
 }
 
 if(survey){
 // Architectural section cameras use a finite near plane to look through the foreground partition.
 const plans={
 3:[513,201,39,604,183,36,.6,1.42],4:[542,239,39,612,229,29,.6,1.01],
 5:[505,203,55,589,152,54,.6,1.05],6:[536,245,55,594,272,54,.6,.69],
 8:[114,394,49,114,322,49,22, .77],10:[113,359,50,113,429,50,21,.78],
 12:[111,655,53,111,581,53,30,.855],
 17:[641,425,42,687,411,42,.6,.72],23:[247,739,43,279,726,38,.6,.62]}
 let [cx,cz,e,tx,tz,ty,near,zoom]=plans[i]
 if(blocked(cx,cz,furniture.visible)){[cx,cz]=rooms[i].pose;near=.6;zoom=.91}
 cam.near=near;cam.zoom=zoom;cam.updateProjectionMatrix()
 cam.position.set(cx,e+t*5,cz);cam.lookAt(tx,t*5+ty,tz)
 return
 }
 if(i===26&&j===2){x=325;z=981;u=412;v=1021;y=59;focus=34}
 if(i===26&&mode===2&&j===0){x=373;z=982;u=265;v=1010;y=70;focus=27}
 if(i===26&&mode===2&&j===1){x=343;z=1016;u=292;v=975;y=58;focus=32}
 let shift=t*(narrow?1.5:6)
 if(!blocked(x+shift,z,furniture.visible))x+=shift
 cam.position.set(x,y,z);cam.lookAt(u+t*6,focus,v-t*3);return
 }
 let angle=Math.atan2(u-x,v-z)+([1,3,4,13,18,22].includes(i)?(j===1?-.1:j===2?.1:0):j===1?-.39:j===2?.41:0)+t*.23
 let dx=Math.cos(angle)*(j===1?-5:j===2?5:0)+Math.sin(angle)*t*6,dz=-Math.sin(angle)*(j===1?-5:j===2?5:0)+Math.cos(angle)*t*6
 if(blocked(x+dx,z+dz,furniture.visible)){dx=dz=0}
 if(directed&&j===0&&blocked(x,z,furniture.visible)){[x,z]=rooms[i].pose;dx=dz=0}
 cam.position.set(x+dx,j===1?52:j===2?81:72,z+dz)
 let aim=directed&&j===0?({3:70,4:72,5:12,6:30,8:43,10:45,12:46,23:59,16:45,17:72,22:10,1:16,0:27})[i]:undefined
 cam.lookAt(x+dx+100*Math.sin(angle),cam.position.y-(aim??(j===2?([1,13,18,22].includes(i)?22:68):[3,4,8,10,12,23].includes(i)?122:[2,16,14,15,17,19].includes(i)?56:[5,6].includes(i)?72:27))+t*3,z+dz+100*Math.cos(angle))
}
function model(top=false,axon=false){
 orbit.target.set(366,0,top?542:608);cam.position.copy(orbit.target).add(top?new V(0,1040,.01):axon?new V(553,683,437):new V(322,785,384));orbit.update()
}
function navigation(n,i=null){
 document.exitPointerLock?.();keys={};drag=false
 if(i===null&&n&&sectionRoom!==null)i=sectionRoom
 sectionRoom=null;sectionShot=false;cam.near=.6;cam.zoom=1;let old=nav;nav=n;orbit.enabled=!n;cam.fov=n?73:68;cam.updateProjectionMatrix()
 if(!n){cut=1;roof.visible=false;model()}
 else{
 cut=0;roof.visible=n===1
 if(i!==null||!old||n===1&&(blocked(cam.position.x,cam.position.z,furniture.visible)||cam.position.y>H||!inside(cam.position.x,cam.position.z)))pose(idx=i??idx)
 if(n===1)cam.position.y=72
 }
 $('dot').hidden=!n;$('help').textContent=n?'WASD / arrows · Shift faster · Drag to look · Click to lock · Esc releases · F operates'+(n===2?' · Q / E height':''):'Drag to orbit · Right drag to pan · Scroll to zoom · Pick a room to enter'
 modes.forEach((_,j)=>active('nav'+j,n===j));visibility();illuminate()
}
function inside(x,z){let a=false,p=m.outline;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>z)!=(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])a=!a;return a}
function visit(i){stop();navigation(1,i);$('panel').classList.remove('large')}
function nearest(x,z){
 let k=0,min=Infinity
 rooms.forEach(({bounds:[a,b,c,d]},i)=>{let l=Math.hypot(Math.max(a-x,0,x-c),Math.max(b-z,0,z-d));if(l<min){min=l;k=i}})
 return k
}
rooms.forEach(({name},i)=>$('rooms').add(new Option(name,i)))
$('rooms').onchange=e=>visit(+e.target.value)
$('map').onclick=e=>{let b=$('map').getBoundingClientRect();visit(nearest((e.clientX-b.left)*736/b.width,(e.clientY-b.top)*1094/b.height))}
let svg=$('lines'),rect=([x,z,w,d],c)=>`<rect x="${x-w/2}" y="${z-d/2}" width="${w}" height="${d}" fill="${c}"/>`
svg.innerHTML='<g id="drawing"><rect width="736" height="1094" fill="#fcfaf3"/><polygon points="'+m.outline.join(' ')+'" fill="#e6dfce"/>'+[...m.cores,...m.columns].map(([a,b,c,d])=>rect([(a+c)/2,(b+d)/2,c-a,d-b],'#a39f91')).join('')+[...m.walls,...m.openings].map(o=>rect(segment(o),({pass:'transparent',door:'#d08341',window:'#479498',slider:'#479498'})[o[5]]||'#283831')).join('')+'</g><g id="dims">'+rooms.map(({pose:[x,z],metres})=>`<text text-anchor="middle" x="${x}" y="${z}" font-size="11" paint-order="stroke" stroke="white" stroke-width="3">${metres.join('×')}</text>`).join('')+'</g><g id="pointer"><path d="M0 -36L17 14 0 7 -17 14Z" fill="#cf502a" stroke="white" stroke-width="4"/></g>'
let plane=new T.Mesh(new T.PlaneGeometry(736,1094),new T.MeshBasicMaterial({map:new T.Texture($('src')),transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,toneMapped:false}))
plane.material.map.colorSpace=T.SRGBColorSpace;$('src').decode().then(()=>plane.material.map.needsUpdate=true);plane.rotation.x=-pi/2;plane.position.set(368,1,547);plane.renderOrder=100;plane.visible=false;scene.add(plane)
function mix(){let f=+$('mix').value/100;$('drawing').style.opacity=f;$('dims').style.display=measuring?'':'none';plane.material.opacity=1-f}
$('mix').oninput=mix;mix()
button('compare',()=>{$('panel').classList.toggle('large');$('mix').value=48;mix()})
button('measure',()=>{measuring=!measuring;active('measure',measuring);$('panel').classList.toggle('large',measuring);mix()})
button('overlay',()=>{plane.visible=!plane.visible;active('overlay',plane.visible);if(plane.visible){$('mix').value=55;mix()}})
function point(o){if(o.point)return [o.point.x,o.point.z];return segment(o.rect)}
function label(o){return (o.point?'Light':!o.axis?'Door':o.blind?'Blind':'Curtain')+' · '+(o.name||rooms[nearest(...point(o))].name)}
things.forEach((o,i)=>$('objects').add(new Option((i+1)+' '+label(o),i)))
function operate(o,state=!o.open){
 o.open=state;if(o.point)illuminate()
}
button('toggle',()=>operate(things[+$('objects').value]))
button('all',()=>{let o=things[+$('objects').value],s=!o.open;for(let a of things)if(label(a).split(' ')[0]===label(o).split(' ')[0])operate(a,s)})
function animate(dt){
 for(let a of [...doors,...shades]){
 let g=a.group,k=a.axis||a.rect[0],goal=a.axis?a.open?.13:1:+a.open
 let val=a.value+Math.sign(goal-a.value)*Math.min(dt*1.65,Math.abs(goal-a.value))
 if(!a.axis&&nav===1&&!a.open&&hits(cam.position.x,cam.position.z,...segment(a.rect))){a.open=true;continue}
 if(val!==a.value)r.shadowMap.needsUpdate=true
 a.value=val;g.scale[k]=a.axis?val:Math.max(.001,1-val)
 if(!a.axis)g.visible=cut===0&&val<1
 }
}
function stop(){playing=paused=false;$('fade').style.opacity=0;$('tour').textContent='▶ Tour';$('stop').hidden=true}
const path=[24,25,26,21,20,19,18,16,17,15,14,13,7,8,9,10,11,12,22,23,1,5,3,2,4,6,0]
function hold(i){return i===2?1.6: [3,4,5,6,8,10,12,17,23].includes(i)?.68:[0,24,25,21,7].includes(i)?1.64:1}
function shot(t,duration=108){
 let total=path.reduce((n,i)=>n+hold(i),0),u=t/duration*total,i=path[0]
 for(let id of path){i=id;if(u<hold(i))break;u-=hold(i)}
 let f=u/hold(i)
 pose(i,0,f-.5,true);$('fade').style.opacity=Math.max(0,[24,18,7,22,1].includes(i)?1-f*12:0,[19,13,12,23,0].includes(i)?1-(1-f)*12:0)
}
button('tour',()=>{
 if(!playing){elapsed=0;navigation(1,24);playing=true;$('stop').hidden=false}
 else paused=!paused
 $('tour').textContent=paused?'▶ Resume':'Ⅱ Pause'
})
button('stop',()=>{stop();navigation(0)})
button('scene',()=>{$('controls').open=!$('controls').open;$('panel').scrollTop=9999})
button('sun',()=>{hour=hour===21?14:21;illuminate()})
$('time').oninput=e=>{hour=+e.target.value;illuminate()}
button('roof',()=>{roof.visible=!roof.visible;visibility()})
button('walls',()=>{cut=(cut+1)%3;visibility()})
button('furn',()=>{furniture.visible=!furniture.visible;if(nav===1&&blocked(cam.position.x,cam.position.z,furniture.visible))pose(idx);visibility()})
button('quality',()=>{quality=!quality;active('quality',quality);onresize()})
button('reset',()=>{stop();navigation(nav,nav?24:null)})
button('restore',()=>location.reload())
button('hide',()=>document.body.classList.toggle('clean'))
button('full',()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())
for(let [i,id] of ['topview','iso'].entries())button(id,()=>{stop();navigation(0);model(!i,i)})
onkeydown=e=>{if(e.code==='Escape')document.exitPointerLock?.();
 if(e.code==='KeyH'&&!e.repeat)$('hide').click()
 if(e.code==='KeyF'&&target&&!e.repeat)operate(target)
 keys[e.code]=true
}
onkeyup=e=>keys[e.code]=false;onblur=()=>{keys={};drag=false}
canvas.onmousedown=e=>{if(nav&&!playing)drag=[e.clientX,e.clientY]}
onmouseup=e=>{if(drag&&Math.hypot(drag[0]-e.clientX,drag[1]-e.clientY)<3&&!document.pointerLockElement)canvas.requestPointerLock()?.catch(()=>{});drag=false}
onmousemove=e=>{
 if(nav&&!playing&&(drag||document.pointerLockElement)){
 cam.rotation.y-=e.movementX*.003;cam.rotation.x=T.MathUtils.clamp(cam.rotation.x-e.movementY*.003,-1.54,1.54)
 }}
let dir=new V
function move(dt){
 let k=(a,b)=>+(keys[a]||keys[b]||false),x=k('KeyD','ArrowRight')-k('KeyA','ArrowLeft'),z=k('KeyS','ArrowDown')-k('KeyW','ArrowUp'),speed=dt*(k('ShiftLeft','ShiftRight')?160:67)/Math.max(1,Math.hypot(x,z)),p=cam.position,y=cam.rotation.y
 let dx=speed*(x*Math.cos(y)+z*Math.sin(y)),dz=speed*(-x*Math.sin(y)+z*Math.cos(y))
 if(nav===2)p.y+=speed*(k('KeyE')-k('KeyQ'))
 if(nav===2||!blocked(p.x+dx,p.z,furniture.visible))p.x+=dx
 if(nav===2||!blocked(p.x,p.z+dz,furniture.visible))p.z+=dz
}
let prev='',selected=-1
function ui(){
 const p=cam.position;cam.getWorldDirection(dir)
 let i=sectionRoom??nearest(p.x,p.z),q=rooms[i]
 if(nav)idx=i
 if(selected!==idx){selected=idx;$('rooms').value=idx;$('size').textContent='≈ '+rooms[idx].metres.join(' × ')+' m'}
 let title=nav?q.name+(sectionRoom!==null?' · Section':''):'04   /   27 spaces';if(p.x<0||p.x>736||p.z<0||p.z>1094)title+=' · Off plan'
 if(prev!==title){prev=title;$('tag').textContent=title}
 $('pointer').setAttribute('transform',`translate(${T.MathUtils.clamp(p.x,20,716)} ${T.MathUtils.clamp(p.z,20,1074)}) rotate(${Math.atan2(dir.x,-dir.z)*180/pi})`)
 target=null;let best=102
 if(nav&&!playing&&!sectionShot)for(let a of things){
 let [x,z]=point(a),dist=Math.hypot(p.x-x,p.z-z),score=dist-25*((x-p.x)*dir.x+(z-p.z)*dir.z)/Math.max(1,dist)+(a.point?29:0)
 if(nav===2&&(p.y>H||p.y<0||(x-p.x)*dir.x+(z-p.z)*dir.z<0))continue; if(score<best){best=score;target=a}
 }
 $('tip').hidden=!target
 if(target)$('tip').textContent='F   /   '+label(target)+' · '+(target.open?target.point?'Turn off':'Close':target.point?'Turn on':'Open')
}
// Warm the two shader families and interior-only meshes before the first visible frame.
T.DefaultLoadingManager.onLoad=()=>{
 treatment(0);navigation(1,24);animate(1);render();pose(2);render();pose(17,0,0,true);render();pose(24);treatment(2);render();treatment(0);navigation(0);render()
 document.getElementById('loading').remove()
 T.DefaultLoadingManager.onLoad=undefined
 requestAnimationFrame(frame)
}
let last=performance.now(),manual=false
function render(){let shown=plane.visible;plane.visible=false;selectMirror(cam,false);let sky=vista.visible;vista.visible=false;prepass(r,scene,cam,transparent);vista.visible=sky&&cam.near<27;plane.visible=shown;selectMirror(cam,nav!==0&&mode!==2&&cut===0&&cam.near<20);r.render(scene,cam);vista.visible=sky}
function frame(now){
 requestAnimationFrame(frame);if(manual)return
 let dt=Math.min(.04,(now-last)/1000);last=now
 if(playing){if(!paused)elapsed+=dt;shot(elapsed);if(elapsed>=108)stop()}
 else if(nav)move(dt)
 animate(dt);ui();render()
}
window.api={pose,render,shot,resize,treatment,navigation,model,illuminate,animate,ui,cam,r,things,operate,manual(v){manual=v},time(v){hour=v;illuminate()}}
