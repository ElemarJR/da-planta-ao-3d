import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import m from './model.json'
import {H,block,segment,doors} from './geometry.js'
export const scene=new T.Scene, shell=new T.Group,roof=new T.Group, furniture=new T.Group, shades=[],lamps=[],base=new T.Group
scene.add(shell,roof,furniture,base)
const C=x=>new T.Color(x),pi=Math.PI
let seed=284,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
function paint(n,fn){
 let a=document.createElement('canvas');a.width=a.height=n;let c=a.getContext('2d')
 fn(c,n);let t=new T.CanvasTexture(a);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;t.colorSpace=T.SRGBColorSpace;return t
}
function pattern(k){return paint(1024,(c,n)=>{
 c.fillStyle='#eeeae3';c.fillRect(0,0,n,n)
 let wood=k==='wood'||k==='oak'
 if(k==='oak')for(let x=0;x<n;x+=64)for(let y=-rand()*512;y<n;y+=512){
 c.fillStyle='rgba(80,44,10,'+rand()*.16+')';c.fillRect(x,y,64,512);c.strokeStyle='#64452c66';c.strokeRect(x,y,64,512)}
 if(wood)for(let i=0;i<13000;i++){
 let x=rand()*n,y=rand()*n;c.strokeStyle=rand()<.6?'#6a42131c':'#ffffff42';c.lineWidth=rand()*1.8;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+rand()*6,y+80,x+1,y+rand()*245);c.stroke()}
 if(k==='tile'||k==='stone')for(let i=0;i<5000;i++){
 let x=rand()*n,y=rand()*n;c.fillStyle='#896e4c0a';c.beginPath();c.ellipse(x,y,rand()*26,rand()*6,0,0,7);c.fill()
 if(k==='tile'&&i<16){c.strokeStyle='#66584944';c.strokeRect(i%4*256,Math.floor(i/4)*256,256,256)}}
 let d=c.getImageData(0,0,n,n)
 for(let i=0;i<d.data.length;i+=4){let j=(rand()-.5)*(k==='cloth'?62:18)+(k==='cloth'?(i%8?8:-8)+(i%8192<4096?8:-8):0);for(let l=0;l<3;l++)d.data[i+l]+=j}
 c.putImageData(d,0,0)
})}
let textures=Object.fromEntries(['wood','oak','stone','tile','cloth'].map(k=>[k,pattern(k)]))
let ctx,ao=paint(2048,c=>{ctx=c;c.scale(2048/1200,2048/1200);c.fillStyle='white';c.fillRect(0,0,1200,1200)})
ao.colorSpace=T.NoColorSpace
function shadow(x,z,w,d){
 for(let i=1;i<=12;i++){ctx.fillStyle='rgba(0,0,0,'+(.093-i*.006)+')';ctx.fillRect(x-w/2-i,z-d/2-i,w+2*i,d+2*i)}
}
let vista=new T.Group;scene.add(vista)
let group=shell, batches=new Map, mats=[],points=m.rooms.map(()=>new T.Vector4),uniforms={lightsLocal:{value:points},contact:{value:ao},film:{value:0}}
const ivory=0xfff8ea,wood=0xaa724b,dark=0x393634,gold=0xc79956,linen=0xe4d6be,green=0x53675a,clay=0xb36140
function mat(k){
 let a=new T.MeshStandardMaterial({vertexColors:true,map:textures[k]||null,roughness:k==='metal'?.27:k==='stone'?.38:.82,metalness:k==='metal'?.68:0})
 if(k==='water')a.metalness=.25
 if(k==='glass')Object.assign(a,{transparent:true,opacity:.16,depthWrite:false,roughness:.09,metalness:.35})
 if(k==='glow')a.emissive.set(0xffdaa1)
 a.onBeforeCompile=s=>{
 Object.assign(s.uniforms,uniforms)
 s.vertexShader='varying vec3 place;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n place=(modelMatrix*vec4(transformed,1.)).xyz;')
 s.fragmentShader='varying vec3 place;uniform vec4 lightsLocal['+points.length+'];uniform sampler2D contact;uniform float film;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 wn=inverseTransformDirection(normal,viewMatrix);
 float pool=0.;
 for(int j=0;j<${points.length};j++){
 vec3 delta=lightsLocal[j].xyz-place;
 float l=max(1.,dot(delta,delta));
 float att=max(0.,1.-l/31500.);
 pool+=lightsLocal[j].w*att*att*(.32+.68*max(0.,dot(wn,delta)*inversesqrt(l)));
 }
 outgoingLight+=diffuseColor.rgb*min(pool,1.2)*vec3(1.,.68,.39)*.82;
 float shade=texture2D(contact,vec2(place.x/1200.,1.-place.z/1200.)).r;
 outgoingLight*=mix(.24+.76*shade,1.,smoothstep(0.,32.,place.y));
 vec2 offset=place.xz+wn.xz*7.;
 float edge=texture2D(contact,vec2(offset.x/1200.,1.-offset.y/1200.)).r;
 outgoingLight*=mix(.63,1.,mix(edge,1.,smoothstep(95.,123.,place.y)))*(.68+.32*smoothstep(0.,64.,place.y))*(1.-.29*smoothstep(105.,130.,place.y));
 outgoingLight*=.89+.11*wn.z;
 float windowLight=smoothstep(710.,965.,place.z)*smoothstep(40.,320.,place.x)*(1.-smoothstep(430.,650.,place.x));
 outgoingLight+=film*windowLight*diffuseColor.rgb*vec3(.48,.32,.18)*max(0.,dot(wn,normalize(vec3(.1,.55,.9))));
 outgoingLight=mix(outgoingLight,pow(max(outgoingLight,vec3(0.)),vec3(1.11))*vec3(1.12,.99,.92)+vec3(.005,.009,.016),film);
 #include <opaque_fragment>`)
 }
 mats.push([a,k,group]);return a
}
function add(geo,x,y,z,color,k='plain',rx=0,ry=0,rz=0){
 if(geo.index)geo=geo.toNonIndexed()
 geo.rotateX(rx);geo.rotateY(ry);geo.rotateZ(rz);geo.translate(x,y,z)
 if(geo.attributes.position.array.some(isNaN))throw new Error([x,y,z,k,geo.type].join("/"))
 let p=geo.attributes.position,n=geo.attributes.normal,uv=geo.attributes.uv,arr=new Float32Array(p.count*3),col=C(color)
 let scale=k==='tile'?168:k==='oak'?198:k==='cloth'?52:100
 for(let i=0;i<p.count;i++){
 col.toArray(arr,i*3)
 let side=Math.abs(n.getX(i))>.65
 uv.setXY(i,(side?p.getZ(i):p.getX(i))/scale,(Math.abs(n.getY(i))>.65?p.getZ(i):p.getY(i))/scale)
 }
 geo.setAttribute('color',new T.BufferAttribute(arr,3))
 if(!batches.has(group))batches.set(group,{})
 ;(batches.get(group)[k]??=[]).push(geo)
}
function box(x,y,z,w,h,d,c=ivory,k='plain',r=0,ry=0,rx=0,rz=0){add(r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),x,y,z,c,k,rx,ry,rz)}
function cyl(x,y,z,r,h,c,k='plain',b=r){add(new T.CylinderGeometry(r,b,h,24),x,y,z,c,k)}
function oval(x,y,z,w,h,d,c,k='plain',rot=0){add(new T.SphereGeometry(1,20,12).scale(w,h,d),x,y,z,c,k,0,0,rot)}
function solid(x,z,w,d){block(x,z,w,d,group===furniture);shadow(x,z,w,d)}
function slab(poly,y,col,k){
 let s=new T.Shape(poly.map(([x,z])=>new T.Vector2(x,-z)));add(new T.ShapeGeometry(s).rotateX(-pi/2),0,y,0,col,k)
}
group=base
slab(m.outline,0,0xe9dfd1,'tile')
slab([[60,169],[206,169],[206,51],[479,51],[479,293],[378,293],[378,358],[248,358],[248,765],[60,765]],.17,0xcb9565,'oak')
for(let [x,z,w,d] of [[95,347,90,56],[95,405,90,55],[95,602,90,57],[365,280,235,27]])box(x,.22,z,w,.15,d,linen,'tile')
group=roof
slab(m.outline,H+.2,ivory);for(let a of batches.get(roof).plain)a.rotateX(0)
group=shell
for(let [a,b,c,d] of m.columns)box((a+c)/2,H/2,(b+d)/2,c-a+.22,H+.12,d-b+.22,linen,'stone')
for(let [axis,c,t,a,b,k] of [...m.walls,...m.openings]){
 let rect=[axis,c,t,a,b,k], [x,z,w,d]=segment(rect),hor=axis==='x',rail=c===1046||a>=960&&b===1046||c===29||b===50||c===653
 let beam=(y,h,col=ivory,key='plain',plus=0)=>box(x,y,z,w+(hor?0:plus),h,d+(hor?plus:0),col,key)
 if(k==='wall'){
 if(rail){beam(23,46,0xacd0dd,'glass');beam(46,1.5,dark,'metal');continue}
 beam(H/2,H,ivory,c===252||c===596||c===462?'wood':'plain');beam(3,6,0xd0bfa7,'stone',1);shadow(x,z,w,d)
 }else if(k==='glass')beam(48,96,0xb2cad2,'glass')
 else if(k==='lift'){beam(H/2,H,dark);beam(49,98,0x998575,'metal',1);box(x,49,z,1,98,11,dark)}
 else if(k!=='pass'){
 let win=k==='window',hh=win||k==='slider'?114:99
 beam((hh+H)/2,H-hh)
 if(win||k==='slider'){
 let sill=!win?0:b-a<80?61:7
 if(sill)beam(sill/2,sill)
 if(win)beam((sill+hh)/2,hh-sill,0xaccddd,'glass',2-t)
 beam(hh,2,dark,'metal');beam(sill+1,2,dark,'metal')
 let count=Math.ceil((b-a)/65)
 for(let j=0;j<=count;j++){if(!win&&j&&j<count)continue
 let q=a+(b-a)*j/count;box(hor?q:c,(sill+hh)/2,hor?c:q,hor?2:5,hh-sill,hor?5:2,dark,'metal')}
 let parent=group;group=new T.Group;parent.add(group)
 let dir=hor?(c<500?1:-1):(c<300?1:-1)
 group.position.set(hor?a:c+dir*(t/2+2),hh,hor?c+dir*(t/2+2):a)
 let blind=sill>10||c===627||a===490
 if(blind)for(let i=0;i<hh-sill;i+=4)box(hor?(b-a)/2:0,-i,hor?0:(b-a)/2,hor?b-a:2,3.6,hor?2:b-a,wood,'wood')
 else for(let i=2;i<b-a;i+=4)box(hor?i:0,-55,hor?0:i,hor?5:3,110,hor?3:5,ivory,'cloth',1.4,i%8<4?.43:-.43)
 shades.push({group,axis:blind?'y':axis,value:.13,open:true,rect,blind});group=parent
 }
 }
}
for(let item of doors){
 let [axis,c,t,a,b,k]=item.rect,hor=axis==='x',glass=k==='slider'
 group=item.group=new T.Group;shell.add(group)
 group.position.set(hor?a:c,0,hor?c:a)
 let l=b-a
 box(hor?l/2:0,glass?57:49.5,hor?0:l/2,hor?l:2,glass?114:99,hor?2:l,glass?0x85a5ac:wood,glass?'glass':'wood')
 box(hor?3:0,46,hor?0:3,hor?2:4,15,hor?4:2,gold,'metal')
}
group=shell
function cabinet(x,z,w,d,h,col=wood,top=true){
 solid(x,z,w,d);box(x,h/2,z,w,h,d,col,'wood')
 let horiz=w>d,l=Math.max(w,d),n=Math.ceil(l/24)
 for(let j=0;j<n;j++){
 let q=(j+.5)*l/n-l/2
 box(x+(horiz?q:0),h/2+1,z+(horiz?0:q),horiz?l/n-.6:w+1,h-3,horiz?d+1:l/n-.6,col,'wood')
 box(x+(horiz?q:0),Math.min(h-5,46),z+(horiz?0:q),horiz?7:w+2,1,horiz?d+2:7,gold,'metal')
 }
 if(top)box(x,h+1,z,w+2,2,d+2,ivory,'stone',.7)
}
function sink(x,z,y){
 let profile=[[.01,0],[5,0],[7,1],[8,4.2],[7.85,4.6],[7.35,4.6],[6,2.5],[4,1.3],[.01,1.3]]
 add(new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),40).scale(1,1,.7),x,y,z,ivory,'stone')
 cyl(x,y+1.4,z,.85,.2,dark,'metal')
 let sign=z===365||z===280?1:-1
 cyl(x,y+6,z+sign*5,.65,11,gold,'metal');box(x,y+11,z+sign*2.5,1,1,5,gold,'metal')
}
function plant(x,y,z,s=1){
 cyl(x,y+7*s,z,8*s,14*s,linen,'stone',6*s)
 for(let i=0;i<16;i++){let a=i*2.4,l=(5+rand()*10)*s
 let tip=new T.Vector3(Math.cos(a)*l,(18+rand()*14)*s,Math.sin(a)*l)
 let stem=tip.clone().sub(new T.Vector3(0,10*s,0))
 add(new T.CylinderGeometry(.32*s,.48*s,stem.length(),6).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),stem.clone().normalize())),x+stem.x/2,y+10*s+stem.y/2,z+stem.z/2,green)
 oval(x+tip.x,y+tip.y,z+tip.z,2.4*s,(7+rand()*8)*s,2.4*s,[0x394c27,0x78834a,0x53643b][i%3],'plain',-Math.cos(a)*.9)}
}
for(let [x,z,w,d,h,c] of [[313,304,127,21,39],[470,306,179,19,39,green],[479,500,23,44,98],[505,551,21,58,40],[689,537,19,77,40],[630,566,138,23,40],[630,593,138,23,40],[345,202,132,22,109],[367,280,217,17,107],[190,216,20,92,104],[190,375,20,130,104],[190,522,20,84,104],[190,605,20,61,104],[190,719,20,84,104],[597,456,35,18,86],[467,690,10,75,32]])cabinet(x,z,w,d,h,c)
for(let [x,z] of [[272,304],[344,304],[446,306],[595,594],[396,306]])sink(x,z,41)
for(let [x,z] of [[651,565],[658,658],[689,526]]){
 box(x,42.6,z,22,1,18,dark,'metal')
 for(let i of [-5,5])for(let j of [-4,4])cyl(x+i,43.3,z+j,3,.6,0x181816,'metal')
}
for(let [x,z] of [[116,330],[116,421],[116,584],[606,191],[606,234],[684,435],[273,701]]){
 let side=x===606
 solid(x,z,side?24:16,side?15:21);oval(x,13,z,side?13:8,8,side?8:12,ivory);oval(x,21,z,side?12:8,1.5,side?8:11,ivory)
 box(x+(side?9:0),19,z+(side?0:z===421||z===435?8:-8),side?6:16,37,side?15:6,ivory,'plain',2)
}
for(let [x,z] of [[75,325],[75,423],[75,580],[593,139],[593,284],[678,379]]){
 cyl(x,106,z,6,1,gold,'metal');cyl(x,117,z,.55,22,gold,'metal');cyl(x,.5,z,2,.5,dark,'metal')
}
for(let [x,z,w,d] of [[161,365,32,14],[158,389,35,19],[158,586,35,18],[522,280,70,17],[686,409,18,14],[286,751,13,16]]){
 cabinet(x,z,w,d,36);if(w>60){sink(x-15,z,38);sink(x+15,z,38)}else sink(x,z,38);if(w>25)box(x,72,z+(z===389||z===586?-10:10),w-3,46,1,0xb6c4c3,'metal',.4)
}
solid(517,165,54,51);add(new T.LatheGeometry([[.01,0],[24,0],[28.6,24],[28.6,27],[28,28],[25,28],[24,27],[22,8],[.01,8]].map(v=>new T.Vector2(...v)),72),517,0,165,ivory,'stone')
 cyl(517,21,165,23.8,1,0x77a9a3,'water')
 for(let j=0;j<9;j++)cyl(517+26*Math.sin(j*.698),28,165+26*Math.cos(j*.698),.85,1,gold,'metal')
 cyl(493,30,183,.9,18,gold,'metal');box(499,39,183,13,1.6,1.6,gold,'metal')
for(let [x,z] of [[339,53],[101,314],[101,437],[101,636],[142,787]])cabinet(x,z,x===339?100:80,12,33)
function art(x,z,y,w,h,c,side=false){
 for(let [a,b,l,col] of [[0,0,1,dark],[0,0,.97,ivory],[0,0,.85,linen],[-.14,.05,.5,c],[.21,-.12,.24,green]]){
 box(x+(side?0:a*w),y+b*h,z+(side?a*w:0),side?3-l:w*l,h*l,side?w*l:3-l,col,'cloth')
 }
}
art(243,495,73,76,57,clay,true);art(368,605,72,68,48,dark)
const emptyAO=paint(2048,c=>c.drawImage(ao.image,0,0));emptyAO.colorSpace=T.NoColorSpace
export function refreshAO(){uniforms.contact.value=furniture.visible?ao:emptyAO}
group=furniture
function quilt(x,y,z,w,d,c){
 let g=new T.BoxGeometry(w,5,d,64,4,18),p=g.attributes.position
 for(let j=0;j<p.count;j++){
 let u=p.getX(j),v=p.getZ(j),edge=Math.max(0,Math.abs(u)-w/2+5)
 let fold=.55*Math.sin(u*.53+v*.08)+.31*Math.sin(u*1.6+v*.16)+.16*Math.sin(u*2.21)
 p.setY(j,p.getY(j)+fold-.31*edge*edge)
 p.setZ(j,v+Math.sin(u*.2)*.54)
 }
 g.computeVertexNormals();add(g,x,y,z,c,'cloth')
}
function bed(x,z,w,s,c){
 solid(x,z,w,86);box(x,.65,z,w+21,1,101,linen,'cloth')
 box(x,12,z,w,16,85,wood,'wood',3);box(x,22,z,w+1,11,84,ivory,'cloth',5)
 box(x,31,z+s*42,w+6,57,5,c,'cloth',2)
 box(x,29,z-s*10,w+3,9,66,linen,'cloth',4)
 quilt(x,35,z-s*26,w+6,24,c)
 for(let i of [-1,1]){
 box(x+i*w*.24,33,z+s*30,w*.46,10,19,ivory,'cloth',5,i*.055)
 box(x+i*w*.24,38,z+s*21,w*.4,13,12,c,'cloth',5,i*.08)
 let q=x+i*(w/2+15);cyl(q,13,z+s*32,10,25,wood,'wood');cyl(q,26,z+s*32,11,2,gold,'metal');oval(q,33,z+s*32,5,6,5,ivory)
 }
}
bed(333,130,81,1,0x846353);bed(111,214,62,-1,clay);bed(111,522,62,1,green);bed(111,716,62,1,0x34475a)
solid(612,391,64,32);box(612,13,391,64,24,32,green,'cloth',4);box(590,28,391,16,8,30,ivory,'cloth',4)
function seat(x,z,angle,c,w=32,d=32,n=1){
 let co=Math.cos(angle),si=Math.sin(angle)
 let part=(a,y,b,u,h,v,col,r,rx=0)=>box(x+a*co+b*si,y,z+b*co-a*si,u,h,v,col,'cloth',r,angle,rx)
 solid(x,z,Math.abs(co)*w+Math.abs(si)*d,Math.abs(co)*d+Math.abs(si)*w)
 part(0,9,0,w,11,d,c,4);part(0,24,-d/2+4,w,29,8,c,4,-.11)
 for(let i=0;i<n;i++){
 let a=(i-(n-1)/2)*(w-8)/n
 part(a,17,2,(w-8)/n,9,d-6,c,4)
 part(a,17.5,2,(w-8)/n+.32,.5,d-5.5,c===dark?0x74685c:0xcdbca1,.24)
 part(a,29,-d*.24,(w-9)/n,22,10,c,4,-.2)
 }
 for(let i of [-1,1]){part(i*(w/2-3),18,0,6,20,d,c,3);if(n>1)part(i*(w/2-16),28,0,18,18,8,i<0?green:clay,4,-.3)}
}
seat(448,858,-pi/2,ivory,112,40,3);seat(152,928,pi,0xc2a68d,144,39,3)
for(let z of [826,892]){seat(302,z,1.57,dark,38,38);cyl(342,10,z,11,19,dark,'cloth')}
for(let [x,z,a] of [[231,77,.7],[456,77,-.7],[456,142,-1.9],[257,1005,1.57],[419,1005,-1.57],[241,838,-1.57],[241,874,-1.57]])seat(x,z,a,linen)
for(let [x,z,w,d] of [[360,857,155,124],[166,862,154,130],[335,124,144,110]]){
 box(x,.49,z,w,.55,d,0xcab997,'cloth');box(x,.79,z,w-6,.24,d-6,0xe3dac9,'cloth')
}
function table(x,z,w,d,y){
 solid(x,z,w,d);box(x,y,z,w,3,d,wood,'wood',1.3)
 for(let i of [-1,1])for(let j of [-1,1])cyl(x+i*(w/2-6),y/2,z+j*(d/2-6),1.5,y,dark,'metal',1)
 plant(x,y+2,z,.54)
}
table(389,855,39,39,17);table(165,850,42,42,18);table(599,810,130,64,34);table(621,678,119,49,39)
box(642,41,660,78,2,23,ivory,'stone')
function chair(x,z,a,h){
 solid(x,z,19,18);for(let a of [-7,7])for(let b of [-6,6])shadow(x+a,z+b,1,1)
 for(let i of [-7,7])for(let j of [-6,6])cyl(x+i,h/2,z+j,1,h,wood,'wood')
 box(x,h,z,22,5,20,h>22?linen:dark,'cloth',2,a);box(x-9*Math.sin(a),h+9,z-9*Math.cos(a),22,17,4,h>22?linen:dark,'cloth',2,a)
 if(h<22){let u=x+24*Math.sin(a),v=z+24*Math.cos(a);cyl(u,36,v,6,.9,ivory);cyl(u,37,v,4,.9,linen);cyl(u+8,39,v,1.6,7,ivory,'glass')}
}
for(let x=560;x<660;x+=26){chair(x,767,0,20);chair(x,853,pi,20);chair(x+23,713,pi,26)}
chair(524,810,1.57,20);chair(675,810,-1.57,20)
for(let x of [286,306,370,390])cyl(x,11,975,8,21,wood,'wood')
for(let [x,z,s] of [[679,886,1.7],[577,928,1.6],[458,108,.8],[330,1027,.8],[355,1027,.8],[662,593,.55],[292,303,.45]])plant(x,z<620&&x!==458?43:0,z,s)
for(let [x,z] of [[479,860],[292,856],[329,240]]){solid(x,z,18,58);box(x,15,z,18,29,58,wood,'wood',2)}
group=shell

// Mosaic wet walls, recessed toiletries and exposed brass controls
for(let [x,z,sign,w] of [[75,322,1,39],[75,428,-1,39],[75,577,1,39],[592,136,1,53],[592,288,-1,53],[677,374,1,42]]){
 box(x,64,z,w,128,2,green,'tile')
 box(x,49,z+sign*3,w*.76,2,7,wood,'wood')
 cyl(x,77,z+sign*2,.7,54,gold,'metal')
 for(let j of [-1,1]){
 box(x+j*4,55,z+sign*2,3,3,4,gold,'metal',1)
 cyl(x+j*10,54,z+sign*3,1.8,8,j<0?ivory:clay);cyl(x+j*10,59,z+sign*3,1,2,gold,'metal')
 }
 for(let j=-2;j<3;j++)box(x+j*w/5,64,z+sign*1.1,.36,128,.3,0x35473b)
}
for(let [x,z] of [[114,321.5],[114,428.5],[114,576.5]]){
 box(x,48,z,12,7,1,gold,'metal',.4)
}
for(let [x,z,w] of [[111,170,93],[110,568,90],[110,761,94],[328,183,151],[610,374,66],[271,689,39],]){
 let dir=z===170||z===374||z===689||z===220?1:-1
 box(x,63,z,w,125,2,wood,'wood')
 for(let j=-w/2;j<w/2;j+=3)box(x+j,64,z+dir*1.25,1,124,1,0x724831,'wood')
 if(w>60)art(x,z+dir*3,87,w*.52,39,z===170?clay:green)
}
for(let [x,z] of [[284,321],[364,321],[428,320],[535,320],[592,577]]){
 for(let j=0;j<3;j++){
 let h=7+j*2;cyl(x+j*5,43+h/2,z-12,2.3,h,j===0?green:linen,'stone');cyl(x+j*5,43+h,z-12,2.4,1,gold,'metal')
 }
}

for(let i=0;i<5;i++){
 let x=269+i*61
 box(x,85,304,60,39,19,i<2?wood:green,'wood');box(x,65,312,59,1,1,ivory,'glow')
}
for(let [x,z] of [[116,787]])for(let i=0;i<3;i++)box(x,35+i*2,z,11,2,16,[dark,linen,clay][i],'cloth',0,i*.09)
group=vista
for(let j=0;j<73;j++){
 let a=j*2.4,l=1060+rand()*900,x=368+l*Math.cos(a),z=547+l*Math.sin(a),h=175+rand()*456
 let w=72+rand()*87,d=73+rand()*58,col=[0xbcb9ab,0xc1c2be,0x967a64,0x738190,0xddd1bb][j%5]
 box(x,h/2-505,z,w,h,d,0x5a7987,'metal')
 box(x,h-496,z,w*.62,18,d*.61,col)
 box(x+9,h-479,z-4,18,18,16,dark)
 if(j%3)cyl(x,h-452,z,1.2,80,dark)
 let levels=Math.floor(h/31)
 for(let y=0;y<=levels;y++)box(x,h-505-y*31,z,w+9,4,d+9,col)
 let n=3+j%5
 for(let i=0;i<=n;i++){
 box(x-w/2+w*i/n,h/2-505,z,i===1&&j%2?16:3,h,d+11,col)
 box(x,h/2-505,z-d/2+d*i/n,w+11,h,3,col)
 }
}
for(let j=0;j<31;j++){
 let a=j*2.4,r=1950+rand()*460
 oval(368+r*Math.cos(a),-324,547+r*Math.sin(a),520,275+rand()*175,480,0x537469)
}
cyl(368,-485,547,2950,10,green)
group=shell
for(let [i,{bounds:[a,b,c,d],name}] of m.rooms.entries()){
 let x=(a+c)/2,z=(b+d)/2,pend=['Dining','Breakfast','Salon'].includes(name),y=pend?87:124
 if(name==='Terrace')y=88
 if(pend){cyl(x,(H+y)/2,z,.55,H-y,dark);cyl(x,y+4,z,3,9,gold,'metal',13)}
 let bulb=new T.Mesh(new T.SphereGeometry(pend?6:4,16,10),new T.MeshStandardMaterial)
 bulb.scale.y=pend?1:.34;bulb.position.set(x,y,z);shell.add(bulb)
 lamps.push({bulb,name,open:true,point:points[i].set(x,y-8,z,1)})
}
for(let [g,dict] of batches)for(let [k,arr] of Object.entries(dict)){
 group=g;let a=mat(k);if(g===roof)a.side=T.DoubleSide
 let mesh=new T.Mesh(mergeGeometries(arr),a);g.add(mesh);mesh.receiveShadow=true;mesh.castShadow=g!==vista&&k!=='glass'&&g!==roof
}
batches.clear()
const sun=new T.DirectionalLight(0xffedcf,2),sky=new T.HemisphereLight(0xfffaff,0xe4b497,1)
scene.add(sun,sun.target,sky);sun.target.position.set(368,0,540)
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-715,right:715,top:715,bottom:-715,near:10,far:3500});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=1;sun.shadow.bias=-.00015
scene.fog=new T.FogExp2(0xf9eedd,.00052)
export function init(renderer){
 let pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;pm.dispose()
 renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.toneMapping=T.ACESFilmicToneMapping
}
export function style(mode){
 for(let [a,k,g] of mats){
 a.map=mode===2?null:textures[k]||null;a.vertexColors=mode!==2
 a.color.set(mode!==2?0xffffff:g===furniture?0xc2ad91:g===base?0xd4c9b8:k==='metal'?0x493f36:0xfffaef)
 a.roughness=mode===2?.9:k==='water'?.08:k==='metal'?.24:k==='stone'?.37:.8;a.needsUpdate=true
 }
}
export function light(mode,h,r,external){
 let day=Math.max(0,Math.sin((h-6)*pi/12)),film=mode===1
 uniforms.film.value=film?1:0
 sky.color.set(film?0x82a6ec:0xfffaff).lerp(C(0x7b98cb),1-day)
 vista.visible=!external&&mode!==2;sky.intensity=.19+day*(external?1.7:film?.44:.78);scene.environmentIntensity=.08+day*(film?.23:.42)
 sun.position.set(368+1300*Math.cos(h*pi/12-pi/2),350+day*(film?270:900),1440)
 sun.color.set(film?0xffaf65:0xffe7c4);sun.intensity=day*(film?5:2.3)
 scene.background=C(external?0xe5e2da:0xcde0ec).lerp(C(0x192339),1-day);scene.fog.color.copy(scene.background);scene.fog.density=external?0:film?.00155:.00046
 r.toneMappingExposure=external?1.03:.96
 for(let l of lamps){l.point.w=l.open?(film?1.65:.95):0;l.bulb.material.emissive.set(l.open?0xffd392:0x000000).multiplyScalar(2)}
 r.shadowMap.needsUpdate=true
}
