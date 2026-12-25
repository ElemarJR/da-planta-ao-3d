import {pedestal} from './pedestal.js'
import {harbor} from './harbor.js'
import {daylight} from './daylight.js'
import {install} from './mirrors.js'
import {ambient,aoShader,skyline,evening,park,dusk,twins,normal as relief,diffuse} from './atmosphere.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import m from './model.json'
import {H,block,segment,doors} from './geometry.js'
export const transparent=[];export const scene=new T.Scene, shell=new T.Group,roof=new T.Group, furniture=new T.Group, shades=[],lamps=[],base=new T.Group
const plinth=pedestal(m.outline);scene.add(shell,roof,furniture,base,plinth)
const C=x=>new T.Color(x),pi=Math.PI
let seed=284,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
function paint(n,fn){
 let a=document.createElement('canvas');a.width=a.height=n;let c=a.getContext('2d')
 fn(c,n);let t=new T.CanvasTexture(a);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;t.colorSpace=T.SRGBColorSpace;return t
}
let textures={...diffuse}
textures.stone=paint(1024,(c,n)=>{
 c.fillStyle='#eeeae3';c.fillRect(0,0,n,n)
 for(let i=0;i<23000;i++){
 c.fillStyle=i%2?'#917a6212':'#ffffff44'
 c.fillRect(rand()*n,rand()*n,rand()*12,rand()*2)}
})
let ctx,ao=paint(2048,c=>{ctx=c;c.scale(2048/1200,2048/1200);c.fillStyle='white';c.fillRect(0,0,1200,1200)})
ao.colorSpace=T.NoColorSpace
function shadow(x,z,w,d){
 for(let i=1;i<=12;i++){ctx.fillStyle='rgba(0,0,0,'+(.12-i*.008)+')';ctx.fillRect(x-w/2-i,z-d/2-i,w+2*i,d+2*i)}
}
export let vista=harbor(skyline,evening,park,dusk,twins);scene.add(vista)
let group=shell, batches=new Map, mats=[],points=m.rooms.map(()=>new T.Vector4),uniforms={sunField:{value:daylight()},sunStrength:{value:1},...ambient,lightsLocal:{value:points},contact:{value:ao},film:{value:0}}
const ivory=0xfff8ea,wood=0x996b49,dark=0x484642,gold=0xc79956,linen=0xe4d6be,green=0x53675a,clay=0xb36140
function mat(k){
 let a=new T.MeshStandardMaterial({vertexColors:true,map:textures[k]||null,roughness:k==='metal'?.27:k==='stone'?.38:.82,metalness:k==='metal'?.68:0})
 if(k==='china'||k==='tableware')a.envMapIntensity=1.55; if(k==='leaf')a.side=T.DoubleSide
 if(k==='water')a.metalness=.25
 if(k==='glass')Object.assign(a,{transparent:true,opacity:.24,depthWrite:false,roughness:.09,metalness:.35})
  if(k==='glow')a.emissive.set(0xffdaa1)
 a.onBeforeCompile=s=>{
 Object.assign(s.uniforms,uniforms)
 s.vertexShader='varying vec3 place;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n place=(modelMatrix*vec4(transformed,1.)).xyz;')
 s.fragmentShader=aoShader+'varying vec3 place;uniform vec4 lightsLocal['+points.length+'];uniform sampler2D sunField;uniform float sunStrength;uniform sampler2D contact;uniform float film;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 wn=inverseTransformDirection(normal,viewMatrix);
 vec4 df=textureLod(sunField,(place.xz+wn.xz*6.)/vec2(736.,1094.),1.5);
 float energy=max(0.,df.r+.68*dot(wn.xz,df.gb*2.-1.));
 float skyContribution=sunStrength*energy*.81;
 vec3 eye=normalize(cameraPosition-place);
 vec3 ray=reflect(-eye,wn);
 vec2 win=df.gb*2.-1.;
 float gloss=pow(max(0.,dot(ray.xz,win)/max(.12,length(win))),mix(26.,5.,roughnessFactor));
 float sheen=pow(1.-clamp(dot(eye,wn),0.,1.),3.);
 vec3 highlight=vec3(.85,.94,1.)*sunStrength*df.r*gloss*(.12+.48*sheen)*(1.-.89*roughnessFactor);
 outgoingLight*=mix(1.,.31+1.015*energy,sunStrength);
 outgoingLight+=diffuseColor.rgb*vec3(.91,.96,1.)*skyContribution*(.83+.26*wn.y);
 outgoingLight*=mix(.79,1.,df.a);
 vec2 pad=(place.xz-vec2(599.,810.))/vec2(45.,24.);
 float pendant=exp(-dot(pad,pad))*max(wn.y,0.)*smoothstep(0.,21.,place.y)*(1.-smoothstep(52.,80.,place.y));
 outgoingLight*=1.-film*.35*exp(-dot(pad,pad)*.14);
 outgoingLight+=diffuseColor.rgb*lightsLocal[21].w*pendant*vec3(1.15,.77,.39);
 
 if(place.x>487. && place.x<556. && place.z>134. && place.z<192.){
 float graze=exp(-abs(place.z-135.)*.12-abs(place.y-50.)*.105);
 outgoingLight+=lightsLocal[2].w*graze*vec3(.82,.48,.21)*diffuseColor.rgb;
 }
 if(place.z>776. && place.z<956. && place.x<488.){
 vec2 local=(place.xz-vec2(389.,855.))/vec2(43.,39.);
 vec2 seat=(place.xz-vec2(165.,850.))/vec2(55.,44.);
 float horizontal=max(wn.y,0.)*(1.-smoothstep(46.,84.,place.y));
 float spill=lightsLocal[24].w*exp(-dot(local,local))+lightsLocal[25].w*exp(-dot(seat,seat));
 outgoingLight+=spill*horizontal*vec3(1.06,.67,.32)*diffuseColor.rgb;
 }
 if(place.x>650. && place.z>372. && place.z<448.)outgoingLight+=diffuseColor.rgb*vec3(.34,.25,.18)*lightsLocal[17].w;
 if(place.x>245. && place.x<303. && place.z>690. && place.z<764.){
 vec3 delta=(place-vec3(286.,51.,749.))/vec3(21.,29.,21.);
 outgoingLight+=diffuseColor.rgb*lightsLocal[23].w*vec3(.92,.61,.37)*exp(-dot(delta,delta));
 }
 float pool=0.;
 vec2 worktop=vec2((place.x-617.)*.014,(place.z-583.)*.037);
 float wash=exp(-dot(worktop,worktop))*max(wn.y,0.)*(1.-smoothstep(50.,78.,place.y));
 outgoingLight+=wash*lightsLocal[19].w*diffuseColor.rgb*vec3(.93,.67,.36);
 float counter=exp(-pow(abs(place.z-305.)/21.,2.))*smoothstep(231.,260.,place.x)*(1.-smoothstep(535.,581.,place.x));
 outgoingLight+=counter*max(wn.y,0.)*lightsLocal[14].w*diffuseColor.rgb*vec3(.68,.46,.24)*(1.-smoothstep(45.,66.,place.y));
 if(place.x<425. && place.z<780.){
 vec3 q=place;
 int suite=place.x>212.?0:place.z<360.?7:place.z<625.?9:11;
 vec3 origin=suite==0?vec3(333.,37.,162.):vec3(111.,38.,suite==7?182.:suite==9?554.:748.);
 q.x=abs(q.x-origin.x)-(suite==0?55.5:46.);
 q.yz-=origin.yz;
 float bs=max(1.,dot(q,q));
 float cone=.44+.56*max(0.,dot(-q,wn)*inversesqrt(bs));
 float strength=lightsLocal[suite].w*cone*pow(max(0.,1.-bs*.00042),2.)*190./(bs+38.);
 outgoingLight+=strength*vec3(1.,.56,.22)*diffuseColor.rgb;
 }

 for(int j=0;j<${points.length};j++){
 vec3 delta=lightsLocal[j].xyz-place;
 float l=max(1.,dot(delta,delta));
 float att=max(0.,1.-l/20600.);
 pool+=lightsLocal[j].w*att*att*(.23+.77*max(0.,dot(wn,delta)*inversesqrt(l)));
 }
 outgoingLight+=diffuseColor.rgb*min(pool,1.06)*vec3(1.,.77,.59)*mix(.71,.48,film);
 float shade=texture2D(contact,vec2(place.x/1200.,1.-place.z/1200.)).r;
 outgoingLight*=mix(.14+.86*shade,1.,smoothstep(0.,32.,place.y));
 vec2 offset=place.xz+wn.xz*7.;
 float edge=texture2D(contact,vec2(offset.x/1200.,1.-offset.y/1200.)).r;
 outgoingLight*=mix(.63,1.,mix(edge,1.,smoothstep(95.,123.,place.y)))*(.68+.32*smoothstep(0.,82.,place.y))*(1.-.29*smoothstep(105.,130.,place.y));
 outgoingLight*=.86+.14*wn.z;
 float occ=reflected>.5?1.:obscurance(-vViewPosition,normalize(cross(dFdx(-vViewPosition),dFdy(-vViewPosition))));
 outgoingLight*=max(.24,occ*occ*.42+occ*.58); outgoingLight+=highlight;
 
 // Soft contact and directional penumbra for the dining settings at tabletop height.
 if(place.y>35.43 && place.y<35.56 && place.x>534. && place.x<664. && place.z>778. && place.z<842. && wn.y>.9){
 vec2 d=place.xz-vec2(599.,810.);
 float side=d.y>0.?-1.:1.;
 vec2 plate=vec2(560.+26.*clamp(floor((place.x-547.)/26.),0.,3.),810.-side*19.);
 vec2 across=vec2(side,0.);
 if(abs(d.x)>46.){plate=vec2(d.x<0.?548.:651.,810.);across=vec2(0.,d.x<0.?-1.:1.);}
 vec2 g=place.xz-plate;
 vec2 glassPos=g-across*6.75-vec2(-across.y,across.x)*8.45;
 vec2 castDir=normalize(vec2(.57,-1.));
 float shadow=1.-smoothstep(5.4,7.32,length(g-castDir*.91));
 shadow+=.81*(1.-smoothstep(.9,2.58,length(glassPos)));
 shadow+=.61*(1.-smoothstep(.6,3.45,length(glassPos-castDir*7.)));
 shadow+=.32*(1.-smoothstep(.08,.81,length(glassPos-castDir*clamp(dot(glassPos,castDir),0.,6.))));
 vec2 planter=d-castDir*clamp(dot(d,castDir),0.,11.);
 shadow+=.82*(1.-smoothstep(2.9,7.,length(planter)));
 outgoingLight*=1.-min(.7,shadow*(.39+.21*sunStrength));
 }
 float south=smoothstep(710.,930.,place.z);
 float bounce=max(dot(wn,normalize(vec3(-.66,.23,.65))),0.);
 outgoingLight+=diffuseColor.rgb*south*(.03+.21*bounce)*vec3(.89,.94,1.);
 float horizon=smoothstep(0.,1.,(place.z-720.)/225.);
 outgoingLight*=mix(1.,.74+.37*horizon,film);
 float windowLight=smoothstep(710.,965.,place.z)*smoothstep(40.,320.,place.x)*(1.-smoothstep(430.,650.,place.x));
 outgoingLight+=film*windowLight*diffuseColor.rgb*vec3(.48,.32,.18)*max(0.,dot(wn,normalize(vec3(.1,.55,.9))));
 outgoingLight=mix(outgoingLight,pow(max(outgoingLight,vec3(0.)),vec3(1.11))*vec3(1.06,1.,.97)+vec3(.005,.009,.016),film);
 #include <opaque_fragment>`)
 }
 mats.push([a,k,group]);return a
}
function add(geo,x,y,z,color,k='plain',rx=0,ry=0,rz=0){
 if(geo.index)geo=geo.toNonIndexed()
 geo.rotateX(rx);geo.rotateY(ry);geo.rotateZ(rz);geo.translate(x,y,z)
 if(geo.attributes.position.array.some(isNaN))throw new Error([x,y,z,k,geo.type].join("/"))
 let p=geo.attributes.position,n=geo.attributes.normal,uv=geo.attributes.uv,arr=new Float32Array(p.count*3),col=C(color)
 let scale=k==='tile'?152:k==='oak'?226:k==='cloth'?72:108
 for(let i=0;i<p.count;i++){
 col.toArray(arr,i*3)
 let side=Math.abs(n.getX(i))>.65
 uv.setXY(i,(side?p.getZ(i):p.getX(i))/scale,(Math.abs(n.getY(i))>.65?p.getZ(i):p.getY(i))/scale)
 }
 geo.setAttribute('color',new T.BufferAttribute(arr,3))
 if(!batches.has(group))batches.set(group,{})
 ;(batches.get(group)[k]??=[]).push(geo)
}
function box(x,y,z,w,h,d,c=ivory,k='plain',r=0,ry=0,rx=0,rz=0){add(r?new RoundedBoxGeometry(w,h,d,3,r):new T.BoxGeometry(w,h,d),x,y,z,c,k,rx,ry,rz)}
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
 beam(H/2,H,ivory,c===252||c===596||c===462?'wood':'plaster');beam(3,6,0xd0bfa7,'stone',1);shadow(x,z,w,d)
 }else if(k==='glass')beam(48,96,0xb2cad2,'glass')
 else if(k==='lift'){beam(H/2,H,dark);beam(49,98,0x998575,'metal',1);box(x,49,z,1,98,11,dark)}
 else if(k!=='pass'){
 let win=k==='window',hh=win||k==='slider'?114:99
 beam((hh+H)/2,H-hh)
 if(win||k==='slider'){
 let sill=!win?0:b-a<80?61:7
 if(sill)beam(sill/2,sill)
 if(win)beam((sill+hh)/2,hh-sill,0xaccddd,c===627||sill>10?"frost":"glass",2-t)
 beam(hh,2,dark,'metal',.36);beam(sill+1,2,dark,'metal',.26)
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
 const basins=x===313?[[272,304,21],[344,304,21]]:x===470?[[396,306,21],[446,306,21]]:x===630&&z===593?[[595,594,30]]:[]
 let drop=basins.length?11:0
 solid(x,z,w,d);box(x,(h-drop)/2,z,w,h-drop,d,0x533f31,'wood')
 if(drop)for(let k of [-1,1]){
 box(x,h-5,z+k*(d/2-.6),w,10,1.2,col,'wood')
 box(x+k*(w/2-.6),h-5,z,1.2,10,d,col,'wood')
 }
 let horiz=w>d,l=Math.max(w,d),n=Math.ceil(l/24)
 for(let j=0;j<n;j++){
 let q=(j+.5)*l/n-l/2
 if(drop){
 for(let k of [-1,1])box(x+q,h/2+1,z+k*d/2,l/n-.42,h-3,1,col,'wood',.17)
 }else box(x+(horiz?q:0),h/2+1,z+(horiz?0:q),horiz?l/n-.42:w+1,h-3,horiz?d+1:l/n-.42,col,'wood',.17)
 if(w>36||d>36){
 let shift=(horiz?d:w)/2+.95,sign=(z===314||z===566||z===280||z===202||x===190||x===689)?-1:1
 box(x+(horiz?q:sign*shift),Math.min(h-5,46),z+(horiz?sign*shift:q),horiz?7:.76,1,horiz?.76:7,gold,'metal')
 }
 }
 if(basins.length){
 let slab=new T.Shape(),u=w/2+.85,v=d/2+.85
 slab.moveTo(-u,-v);slab.lineTo(-u,v);slab.lineTo(u,v);slab.lineTo(u,-v);slab.closePath()
 for(let [bx,bz,width] of basins){
 let a=bx-x-width/2,b=a+width,c=z-bz-6,d=c+12,r=1.42,hole=new T.Path()
 hole.moveTo(a+r,c);hole.lineTo(b-r,c);hole.quadraticCurveTo(b,c,b,c+r)
 hole.lineTo(b,d-r);hole.quadraticCurveTo(b,d,b-r,d)
 hole.lineTo(a+r,d);hole.quadraticCurveTo(a,d,a,d-r)
 hole.lineTo(a,c+r);hole.quadraticCurveTo(a,c,a+r,c)
 slab.holes.push(hole)
 }
 add(new T.ExtrudeGeometry(slab,{depth:1.6,bevelEnabled:true,bevelThickness:.2,bevelSize:.2,bevelSegments:3,curveSegments:10}).rotateX(-pi/2),x,h+.2,z,ivory,'stone')
 }else if(top)box(x,h+1,z,w+2,2,d+2,ivory,'stone',.7)
}
function sink(x,z,y){
 let profile=[[.01,0],[5,0],[7,1],[8,4.2],[7.85,4.6],[7.35,4.6],[6,2.5],[4,1.3],[.01,1.3]]
 add(new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),40).scale(1,1,.7),x,y,z,ivory,'stone')
 cyl(x,y+1.4,z,.85,.2,dark,'metal')
 let sign=z===365||z===280?1:-1
 cyl(x,y+6,z+sign*6.35,.55,11,gold,'metal');box(x,y+11,z+sign*3.2,1,1,6.5,gold,'metal')
}
function stem(a,b,r,c){
 let v=b.clone().sub(a),mid=a.clone().lerp(b,.5)
 add(new T.CylinderGeometry(r*.58,r,v.length(),6).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())),mid.x,mid.y,mid.z,c)
}
function plant(x,y,z,s=1){
 cyl(x,y+7*s,z,8*s,14*s,linen,'stone',6*s)
 cyl(x,y+14.05*s,z,7.5*s,.35*s,0x392b20)
 add(new T.TorusGeometry(7.8*s,.35*s,7,32),x,y+14.15*s,z,linen,'stone',pi/2)
 let start=new T.Vector3(x,y+13*s,z)
 for(let i=0;i<8;i++){
  let a=i*2.4, tip=new T.Vector3(x+Math.cos(a)*(4+rand()*7)*s,y+(22+rand()*20)*s,z+Math.sin(a)*(4+rand()*7)*s)
  stem(start,tip,.32*s,0x645436)
  for(let j=0;j<7;j++){
   let b=a+3.28*j,root=start.clone().lerp(tip,.34+.107*j),l=(6+rand()*6)*s
   let leaf=new T.PlaneGeometry(2,1,4,9),p=leaf.attributes.position
   let rise=(rand()-.38)*l
   for(let k=0;k<p.count;k++){
    let u=p.getX(k),v=p.getY(k)+.5
    p.setXYZ(k,u*l*.265*Math.sin(v*pi)**.74,Math.sin(v*2.94)*l*.31+rise*v+Math.abs(u)*l*.084,v*l)
   }
   leaf.computeVertexNormals()
   add(leaf,root.x,root.y,root.z,[0x55642d,0x3a5629,0x809246,0x2e4824][(i+j)%4],'leaf',0,b)
  }
 }
}
for(let [x,z,w,d,h,c] of [[313,304,127,21,39],[470,306,179,19,39,green],[479,500,23,44,98],[505,551,21,58,40],[689,537,19,77,40],[630,566,138,23,40],[630,593,138,23,40],[345,202,132,22,109],[367,280,217,17,107],[190,216,20,92,104],[190,375,20,130,104],[190,522,20,84,104],[190,605,20,61,104],[190,719,20,84,104],[597,456,35,18,86],[467,690,10,75,32]])cabinet(x,z,w,d,h,c)
for(let [x,z] of [[272,304],[344,304],[446,306],[595,594],[396,306]]){
 let width=x===595?30:21,y=x===595?42:41
 // Rolled rectangular undermount sink, tapered sides, drain flange and strainer.
 const basin=new T.BoxGeometry(2,2,2,32,18,24),pos=basin.attributes.position
 for(let i=0;i<pos.count;i++){
 let u=pos.getX(i),v=pos.getZ(i),m=pos.getY(i)
 let ax=Math.abs(u),az=Math.abs(v),lip=Math.max(ax,az)
 let f=1.-.1*Math.pow(1.-lip,2.)
 let y1=lip<.76?-8.6+.88*lip*lip:-8.1+6.35*Math.pow((lip-.76)/.24,2.8)
 pos.setXYZ(i,u*(width/2+.18)*f*(1.-.053*Math.pow(az,7)),m>0?y1:-9.5,v*6.18*f*(1.-.079*Math.pow(ax,8)))
 }
 basin.computeVertexNormals();add(basin,x,y,z,0x898f8e,'metal')
 cyl(x,y-8.36,z,1.62,.28,0x343a38,'metal')
 add(new T.TorusGeometry(1.5,.14,6,36),x,y-8.14,z,0xcacac5,'metal',pi/2)
 for(let i=0;i<7;i++)cyl(x+.82*Math.cos(i*.898),y-8.16,z+.82*Math.sin(i*.898),.16,.15,0x9c9b93,'metal')
 cyl(x+5,y+1.24,z-8,1.09,2.45,gold,'metal')
 box(x+5,y+3,z-8,.66,2,.66,gold,'metal',.15)
 let path=new T.CatmullRomCurve3([[0,-8],[16,-8],[17,-4],[16,0],[12,0]].map(([a,b])=>new T.Vector3(x,y+a,z+b)))
 add(new T.TubeGeometry(path,28,.61,10),0,0,0,gold,'metal')
}
box(641,42.3,594,29,.5,16,dark,'metal')
for(let j=-6;j<=6;j+=2)box(641,42.7,594+j,28,.35,.8,0x9f998d,'metal')

// Dark flush induction inserts, griddle and double stainless prep sink.
box(689,42.5,526,16,1,29,dark,'metal')
for(let q=-6;q<=6;q+=2)box(689+q,43.1,526,.65,.4,27,0x82756a,'metal')
for(let [x,z] of [[651,565]]){
 box(x,42.6,z,22,1,18,dark,'metal')
 for(let i of [-5,5])for(let j of [-4,4])add(new T.TorusGeometry(3.4,.09,5,28),x+i,43.18,z+j,0x928779,'metal',pi/2)
 if(x===651){cyl(x-3,47,z,5.6,7,green,'metal');cyl(x-3,51,z,5.9,.7,gold,'metal');cyl(x-3,52,z,1,1.5,dark);box(x-3,47,z,16,.8,1.1,gold,'metal')}
}
for(let [x,z] of [[116,330],[116,421],[116,584],[606,191],[606,234],[684,435],[273,701]]){
 let side=x===606
 solid(x,z,side?24:16,side?15:21)
 let sign=z===421||z===435?1:-1
 let angle=side?-pi/2:sign>0?pi:0
 let offset=side?-2:0
 let vessel=[[0,0],[5.25,0],[5.35,1.2],[4.9,3],[4.9,7],[5.25,9],[7.2,12.5],[7.7,15.4],[7.72,17.1],[7.6,17.6],[0,17.6]]
 add(new T.LatheGeometry(vessel.map(p=>new T.Vector2(...p)),48).scale(1,1,1.32),x+offset,0,z+(side?0:-1.25*sign),ivory,'china',0,angle)
 for(let [h,c,r] of [[17.8,0x756f65,7],[18.4,ivory,7.7],[19.1,0x9b9288,7.42],[19.8,ivory,7.86]]){
 add(new T.CylinderGeometry(r-.12,r,h===19.8?1.1:.57,48).scale(1,1,1.32),x+offset,h,z+(side?0:-1.25*sign),c,'china',0,angle)}
 if(x!==116){
 let u=x+(side?9:0),v=z+(side?0:sign*8)
 box(u,18,v,15,36,5,ivory,'china',1.3,angle)
 box(u,36.57,v,15.4,.8,5.4,ivory,'china',.35,angle)
 cyl(u,37.18,v,.95,.55,gold,'metal')
 }else box(x,10,z+sign*6,13,15,6,ivory,'china',1.3)

}
for(let [x,z] of [[75,337],[75,413],[75,592],[592,151],[592,273],[677,389]]){
 cyl(x,106,z,6,1,gold,'metal')
 for(let j=0;j<12;j++)cyl(x+Math.cos(j*.5236)*4,105.44,z+Math.sin(j*.5236)*4,.27,.25,dark);cyl(x,117,z,.55,22,gold,'metal');cyl(x,.5,z,2,.5,dark,'metal')
}
for(let [x,z,w,d] of [[161,365,32,14],[158,389,35,19],[158,586,35,18],[522,280,70,17],[686,409,18,14],[286,751,13,16]]){
 cabinet(x,z,w,d,36);if(w>60){sink(x-15,z,38);sink(x+15,z,38)}else sink(x,z,38);if(w>25&&w<=60)box(x,72,z+(z===389||z===586?-10:10),w-3,46,1,0xb6c4c3,'metal',.4)
}
solid(517,165,54,51);add(new T.LatheGeometry([[.01,0],[24,0],[28.6,24],[28.6,27],[28,28],[25,28],[24,27],[22,8],[.01,8]].map(v=>new T.Vector2(...v)),72),517,0,165,ivory,'stone')
 cyl(517,21,165,23.8,1,0x77a9a3,'water');install(shell,517,21.65,165,23.4,0,-pi/2,true)
 for(let j=0;j<9;j++)cyl(517+26*Math.sin(j*.698),28,165+26*Math.cos(j*.698),.85,1,gold,'metal')
 cyl(493,19.55,183,.94,39.1,gold,'metal');cyl(493,.7,183,2.5,1.4,gold,'metal')
 cyl(493,35,183,1.3,2.3,gold,'metal');box(493,36,185,.55,.6,5,gold,'metal',.24)
 box(499,39,183,13.8,1.6,1.6,gold,'metal',.72);cyl(505,38.2,183,.77,1.5,gold,'metal')
 // Fluted mineral lining and a bronze reveal behind the soaking tub
 for(let i=0;i<26;i++)box(489.5+i*2.6,63.8,135.1,2.52,127.6,1.16,0x78897d,'tile',.5)
 for(let i=0;i<2;i++)box(488.28+i*67.65,63.8,135.5,.44,127.6,1.32,gold,'metal')
 box(520,50,138,53,1.45,6,wood,'wood',.45)
 for(let i=0;i<3;i++)cyl(501+4*i,53.7,138,1.75,6.1-i*.45,linen,'china')
 pottery(536,50.75,138,.58,dark)
 for(let j=0;j<3;j++){
 stem(new T.Vector3(536,55,138),new T.Vector3(530+6*j,73+3*j,138),.14,green)
 for(let i=0;i<5;i++)oval(536+(j-1)*(i+3)*.78+(i%2?1:-1),61+i*3+j*1.4,138,1.28,2.5,.53,green,'leaf',i%2?.7:-.65)
 }
for(let [x,z] of [[339,53],[101,314],[101,437],[101,636],[142,787]])cabinet(x,z,x===339?100:80,12,33)
export const wallArt=new T.Group
scene.add(wallArt)
function art(x,z,y,w,h,c,side=false){
 let parent=group;group=wallArt
 for(let [a,b,l,col] of [[0,0,1,dark],[0,0,.97,ivory],[0,0,.85,linen],[-.14,.05,.5,c],[.21,-.12,.24,green]]){
 box(x+(side?0:a*w),y+b*h,z+(side?a*w:0),side?3-l:w*l,h*l,side?w*l:3-l,col,l===1?'metal':l===.5?'wood':l===.24?'leaf':'cloth')
 }
 group=parent
}
art(243,495,73,76,57,clay,true);art(368,605,72,68,48,dark)
const emptyAO=paint(2048,c=>c.drawImage(ao.image,0,0));emptyAO.colorSpace=T.NoColorSpace
export function refreshAO(){uniforms.contact.value=furniture.visible?ao:emptyAO}
group=furniture
function pillow(x,y,z,w,h,d,c,yaw,tilt){
 let geo=new T.BoxGeometry(2,2,.06,54,38,1),p=geo.attributes.position
 for(let i=0;i<p.count;i++){
 let u=Math.sin(p.getX(i)*pi/2),v=Math.sin(p.getY(i)*pi/2),q=Math.sign(p.getZ(i)),e=Math.pow(Math.max(0,(1-u*u)*(1-v*v)),.43)
 let crease=(.6*Math.sin(u*23+v*2)+.24*Math.sin(u*34-v*4))*Math.pow(Math.abs(v),5)
 let dip=Math.exp(-((u-.12)**2)*13)*Math.max(v,0)**4
 let tuck=.56*Math.sin(v*17+u*3+x)*Math.pow(Math.abs(u),7)+.33*Math.sin(u*23+v*6)*v**6
 p.setXYZ(i,u*(w*.48+.57*v*v)+.21*Math.sin(v*6+x),v*(h*.475+.74*u*u)-.65*u*u-dip*1.52+.2*Math.sin(u*7+x),q*(.14+e*(d*.55+crease+tuck))+.39*Math.sin(u*7+v)+.43*v*v+.63*dip)
 }
 geo.computeVertexNormals();add(geo,x,y,z,c,'cloth',tilt,yaw)
}
// Continuous duvet with eased volume, edge drape, compression creases and a turned hem.
function duvet(x,z,w,s,cover=null){
 let g=new T.BoxGeometry(2,2,2,134,4,92),p=g.attributes.position
 for(let j=0;j<p.count;j++){
 let u=p.getX(j),v=p.getZ(j)*s,l=p.getY(j),a=u*(w/2+10),b=v*37-12
 if(cover){
 let middle=z===522?-20:z===716?-30:z===130?-21:-23
 b=middle+v*(z===522?16:z===716?6:11)+u*(z===214?5.6:-1.2)+.19*Math.sin(a*.22)
 }
 let side=Math.max(0,Math.abs(a)-w/2+3),foot=Math.max(0,-b-38)
 let drape=Math.max(side,foot),r=.125*drape
 let wave=.69*Math.sin(a*.34+b*.155+z+1.1*Math.sin(a*.19-b*.07))+.36*Math.sin(b*.58-a*.2)+.18*Math.sin(a*1.4+b*.23)
 let fold=.64*Math.sin(a*.17+b*.069+.62*Math.sin(a*.24+b*.19))+.38*Math.cos(b*.26-a*.11)+wave*(.22+.053*drape)
 let rim=1.5*Math.exp(-Math.pow((b-9+.046*a+Math.sin(a*.18))/2.65,2))
 let yy=30.6+l*2.8+fold+rim-8.8*(1-Math.cos(r))-.037*drape*drape
 let aa=a+Math.sign(a)*(7.6*Math.sin(.125*side)-side+side*(.18*l+.045*wave))
 let bb=b-7.6*Math.sin(.125*foot)+foot-foot*(.17*l+.04*wave)+.17*Math.sin(a*.14)
 if(cover){
 let cr=.22*Math.sin(a*.23+.002*b*b+.63*Math.sin(b*.37)+z)*(.5+.5*Math.cos(a*.34-b*.17))+.056*Math.cos(1.25*a+.06*b)
 yy+=(1-l)*2.8+(.87+.49*l+cr)*Math.cos(r)
 aa+=Math.sign(a)*side*(1-l)*.18+Math.sign(a)*Math.sin(r)*(.95+.48*l+cr)
 }
 p.setXYZ(j,aa,yy,bb*s)
 }
 g.computeVertexNormals();add(g,x,0,z,cover||ivory,'cloth')
}
function bed(x,z,w,s,c){
 solid(x,z,w,86);box(x,.65,z,w+21,1,101,linen,'cloth')
 box(x,12,z,w,16,85,wood,'wood',3);box(x,22,z,w+1,11,84,ivory,'cloth',5)
 if(z===522){
 for(let i=-2;i<=2;i++)box(x+i*13.5,31,z+42,13.3,65-3*i*i,5,c,'cloth',2.45)
 }else if(z===716){
 box(x,24,z+42,w+9,46,4,wood,'wood',1)
 box(x,47,z+42,w+9,1,4,gold,'metal')
 }else box(x,31,z+s*42,w+6,57,5,c,'cloth',2)
 duvet(x,z,w,s)
 if(z===716)pillow(x+4,38,z+20,41,13,9,c,.04,-.39)
 if(z===522||z===130)pillow(x,39,z+s*13,24,14,9,z===522?0xc88b55:0xb5b6a3,.12,-s*.18)
 

 duvet(x,z,w,s,z===522?0xb4a381:c)
 for(let i of [-1,1]){
 pillow(x+i*w*.239,36,z+s*31,w*.47,24,10,ivory,i*.065,-s*.78)
 if(z!==716&&z!==522)pillow(x+i*w*.226,38+i*.76,z+s*(19+i*1.8),w*.39,17,10,c,i*.16,-s*(.33+i*.15))
 let q=x+i*(w/2+15);cyl(q,13,z+s*32,10,25,wood,'wood');cyl(q,26,z+s*32,11,2,gold,'metal');if(z===522){
 cyl(q,31,z+s*32,1.5,9,wood,'wood',4)
 oval(q,39,z+s*32,6.6,6.6,6.6,ivory,'china')
 }else if(z===716){
 for(let j=0;j<3;j++)box(q,27.7+j*1.35,z+s*32,11,1.35,13,[clay,green,ivory][j],'cloth',.15,.22*j)
 box(q,57,z+s*40,2,5,2,wood,'wood');box(q,57,z+s*36,1,1,9,gold,'metal');cyl(q,54,z+s*32,.5,6,dark,'metal');cyl(q,48,z+s*32,3.6,13,dark,'metal',4);cyl(q,41,z+s*32,3.8,1,ivory,'glow')
 }else{
 cyl(q,30,z+s*32,2,7,gold,'metal',4);cyl(q,37,z+s*32,4,9,ivory,'cloth',7);cyl(q,41.7,z+s*32,4,.5,gold,'metal')
 }
 }
}
bed(333,130,81,1,0x846353);bed(111,214,62,-1,clay);bed(111,522,62,1,green);bed(111,716,62,1,0x34475a)
solid(612,391,64,32)
box(612,7,391,63,12,31,wood,'wood',1)
box(612,16,391,64,7,32,linen,'cloth',2)
box(618,21.5,391,54,6,33,ivory,'cloth',2.8)
pillow(589,24,391,28,15,8,linen,pi/2,-1.15)
box(632,25,391,15,2,34,green,'cloth',.9)
for(let j=0;j<3;j++)box(628+j*1.1,26,391,.42,.26,33,linen,'cloth')
function seat(x,z,angle,c,w=32,d=32,n=1){
 let co=Math.cos(angle),si=Math.sin(angle)
 let part=(a,y,b,u,h,v,col,r,rx=0)=>box(x+a*co+b*si,y,z+b*co-a*si,u,h,v,col,'cloth',r,angle,rx)
 solid(x,z,Math.abs(co)*w+Math.abs(si)*d,Math.abs(co)*d+Math.abs(si)*w)
 let terrace=z===1005
 part(0,9,0,w,11,d,c,4)
 for(let a of [-1,1])for(let b of [-1,1]){
 let ax=a*(w*.5-4),bz=b*(d*.5-4)
 let xx=x+ax*co+bz*si,zz=z+bz*co-ax*si
 cyl(xx,2.2,zz,1.74,4.4,wood,'wood',1.48)
 cyl(xx,1.4,zz,1.64,.68,gold,'metal')
 shadow(xx,zz,1.9,1.9)
 }
 part(0,24,-d/2+4,w,29,8,c,4,-.11)
 for(let i=0;i<n;i++){
 let a=(i-(n-1)/2)*(w-8)/n
 part(a,17,2,(w-8)/n,9,d-6,c,4)
 part(a,17.5,2,(w-8)/n+.32,.5,d-5.5,c===dark?0x74685c:0xcdbca1,.24)
 pillow(x+a*co-d*.23*si,30+.61*Math.sin(x+z+i),z-d*.23*co-a*si,(w-9)/n,terrace?26:23,12,terrace?0x849a8c:c,angle+.03*Math.sin(i+z),-.19-.052*Math.cos(x+z+i))
 }
 for(let i of [-1,1]){if(terrace){
 for(let a of [-1,1])box(x+i*14*co+a*12*si,18,z+a*12*co-i*14*si,2.35,22,2.35,wood,'wood',.7,angle)
 box(x+i*14*co,29,z-i*14*si,3.4,2.4,31,wood,'wood',1,angle)
 for(let l=-5;l<=5;l++)cyl(x+i*14*co+l*1.93*si,20,z+l*1.93*co-i*14*si,.41,16,linen,'cloth')
 }else part(i*(w/2-3),18,0,6,20,d,c,3)
 if(n>1)pillow(x+i*(w/2-16)*co,29,z-i*(w/2-16)*si,20,21,10,i<0?green:clay,angle+i*.34,-.3)}
}
seat(448,858,-pi/2,ivory,112,40,3);seat(152,928,pi,0xc2a68d,144,39,3)
for(let z of [826,892]){seat(302,z,1.57,dark,38,38);cyl(342,9,z,11,17,dark,'cloth')
 for(let j=0;j<24;j++)cyl(342+10.9*Math.sin(j*pi/12),9,z+10.9*Math.cos(j*pi/12),.41,15,0x60534a,'cloth')
 oval(342,17,z,11.5,3.5,11.5,dark,'cloth')
 add(new T.TorusGeometry(11.5,.23,6,44),342,17,z,0x977e67,'cloth',pi/2)}
for(let [x,z,a] of [[231,77,.7],[456,77,-.7],[456,142,-1.9],[257,1005,1.57],[419,1005,-1.57],[241,838,-1.57],[241,874,-1.57]])seat(x,z,a,linen)
for(let [x,z,w,d] of [[360,857,155,124],[166,862,154,130],[335,124,144,110]]){
 box(x,.49,z,w,.55,d,0xcab997,'cloth');box(x,.79,z,w-6,.24,d-6,0xe3dac9,'cloth')
 if(x===166){
 for(let i=-4;i<=4;i++)for(let j=-3;j<=3;j++)for(let k of [-1,1])for(let l of [-1,1])
 box(x+15*i+3.75*k,.95,z+15*j+3.75*l,10.64,.079,1.1,0xb39b7c,'cloth',0,k*l*pi/4)
 }else for(let k of [-1,1])for(let j of [0,1,2])
 box(x+k*(w/2-6-j*1.45),.95,z,.66,.075,d-9,0x9f896c,'cloth')
}
function pottery(x,y,z,r,c){
 let profile=[[.1,0],[3,0],[5,2],[5.25,6],[4.7,8],[2,10],[2,14],[1.6,14],[1.6,9],[0,8]]
 add(new T.LatheGeometry(new T.SplineCurve(profile.map(([a,b])=>new T.Vector2(a*r,b*r))).getPoints(36),44),x,y,z,c,'stone')
}
function table(x,z,w,d,y){
 solid(x,z,w,d);box(x,y,z,w,3,d,wood,'wood',1.3)
 box(x,y-2,z,w-4,1.3,d-4,dark,'wood',.6)
 for(let i of [-1,1])for(let j of [-1,1])cyl(x+i*(w/2-6),y/2,z+j*(d/2-6),1.5,y,dark,'metal',1)
 if(x===599||x===621)plant(x,y+1.5,z,.55)
 else{
 if(x===165){
 cyl(x,y+1.94,z,14,.84,0x534136,'wood')
 add(new T.TorusGeometry(13.8,.44,6,52),x,y+2.6,z,gold,'metal',pi/2)
 for(let side of [-1,1]){
 cyl(x+side*7,y+2.72,z,4.65,.66,ivory,'china')
 cyl(x+side*7,y+4.85,z,3,4.1,green,'china',2.4)
 cyl(x+side*7,y+6.97,z,2.63,.12,0x301e12,'plain')
 add(new T.TorusGeometry(1.31,.37,6,24),x+side*10.1,y+5,z,green,'china')
 }
 }else{
 for(let i=0;i<3;i++){
 box(x-6,y+2.4+i*1.8,z-2,14,1.8,19,[dark,ivory,clay][i],'cloth',.31,.08*i)
 box(x-6,y+2.4+i*1.8,z-2,14.1,1.25,18,linen,'plain',0,.08*i)}
 box(x-6,y+6.95,z-2,10,.11,13,0x263d40,'cloth',0,.16)
 cyl(x-5,y+7.05,z-3,3,.12,0xdaa778,'metal')
 for(let i=0;i<5;i++)box(x-6,y+7.15,z+1.5+.48*i,7,.11,.16,ivory,'cloth',0,.16)
 let bowl=[[.05,0],[4,0],[7,2],[8,4],[7.5,4],[5,1.26],[.05,1]]
 add(new T.LatheGeometry(bowl.map(([a,b])=>new T.Vector2(a,b)),60),x+8,y+1.5,z,0x586456,'china')
 for(let i=0;i<4;i++)oval(x+8+3.1*Math.sin(i*pi/2),y+5.1,z+3.1*Math.cos(i*pi/2),2.42,2.32,2.2,[0xc68624,0x858e4d,0xe8bd57,0xd87524][i])
 }
 }
}
table(389,855,39,39,17);table(165,850,42,42,18);table(599,810,130,64,34);table(621,678,119,49,39)
box(642,41,660,78,2,23,ivory,'stone')
box(659,42.25,658,22,.4,17,dark,'metal',.15)
for(let j=0;j<4;j++)cyl(654+j%2*10,42.65,654+Math.floor(j/2)*8,3,.48,0x414644,'metal')
cyl(659,43.25,658,8,1.1,wood,'wood')
for(let j=0;j<4;j++)oval(656+j%2*5,45.9,655+Math.floor(j/2)*5,2.5,2.6,2.5,j===1?green:clay)

function chair(x,z,a,h){
 block(x,z,19,18,true);shadow(x,z,15,14);for(let a of [-7,7])for(let b of [-6,6])shadow(x+a,z+b,.45,.45)
 for(let i of [-7,7])for(let j of [-6,6])cyl(x+i,h/2,z+j,1,h,wood,'wood')
 box(x,h,z,22,5,20,h>22?linen:dark,'cloth',2,a)
 box(x,h-.25,z,22.18,.3,20.18,h>22?wood:0x806849,'cloth',.14,a);box(x-9*Math.sin(a),h+9,z-9*Math.cos(a),22,17,4,h>22?linen:dark,'cloth',2,a)
 if(h<22){let u=x+24*Math.sin(a),v=z+24*Math.cos(a);add(new T.LatheGeometry([[0,0],[4,0],[6.2,.8],[6.25,1.15],[5.9,1.15],[4,.6],[0,.45]].map(b=>new T.Vector2(...b)),36),u,35.55,v,ivory,'tableware')
 add(new T.TorusGeometry(6.1,.082,5,32),u,36.74,v,gold,'metal',pi/2)
 let co=Math.cos(a),si=Math.sin(a)
 let tx=u+6.75*co+8.45*si,tz=v-6.75*si+8.45*co
 function turned(profile,col,kind){
 add(new T.LatheGeometry(profile.map(q=>new T.Vector2(...q)),36),tx,35.6,tz,col,kind)
 }
 turned([[.01,0],[1.82,0],[1.81,.14],[.35,.28],[.13,.52],[.13,4.12],[.35,4.4],[1.24,4.78],[1.88,5.54],[2.13,6.44],[2.12,7.48],[1.72,9.84],[1.62,9.84],[2,7.45],[2,6.54],[1.76,5.64],[1.12,4.91],[.01,4.58]],ivory,'glass')
 for(let [y,r] of [[.11,1.77],[9.84,1.69]])add(new T.TorusGeometry(r,.067,6,32),tx,35.6+y,tz,ivory,'tableware',pi/2)
 if((x+z)%3!==0)turned([[.01,4.6],[1.1,4.96],[1.7,5.68],[1.96,6.53],[1.96,6.78],[.01,6.78]],0x661d31,'water')
 function flat(i,offset,z,y,w,h,d,r){
 let sx=i*7.58+offset
 box(u+sx*co+z*si,y,v-sx*si+z*co,w,h,d,gold,'metal',r,a)
 }
 for(let i of [-1,1])flat(i,0,-2,35.82,.67,.39,5.9,.19)
 flat(1,-.16,3.05,35.8,1.05,.21,4.85,.1)
 flat(-1,0,1.32,35.81,1.54,.25,1.22,.1)
 for(let t of [-1.5,-.5,.5,1.5])flat(-1,t*.44,3.32,35.8,.23,.22,3.16,.1)
 box(u,36.8,v,4,.9,10,(x+z)%3?green:linen,'cloth',.4,a+.13*Math.sin(x+z));add(new T.TorusGeometry(1.32,.21,8,20).scale(1.68,.58,1),u,36.93,v,gold,'metal',0,a)}
}
for(let x=560;x<660;x+=26){chair(x,767,0,20);chair(x,853,pi,20);chair(x+23,713,pi,26)}
chair(524,810,1.57,20);chair(675,810,-1.57,20)
for(let x of [285,391]){
 solid(x,979,20,20);cyl(x,10,979,6.5,20,wood,'wood',8)
 cyl(x,21,979,10,2,linen,'stone')
 cyl(x,22.4,979,3,.5,gold,'metal')
 cyl(x,24.3,979,1.9,3.6,ivory,'china')
 cyl(x,26.2,979,1.56,.17,dark,'plain')
}
solid(338,1032,51,13);box(338,5,1032,51,10,13,wood,'wood',1)
box(338,10.1,1032,48,.6,11,0x372c24)
for(let [x,z,s] of [[679,886,1.7],[577,928,1.6],[458,108,.8],[321,1032,.53],[335,1032,.65],[352,1032,.48],[662,593,.55],[292,303,.45]])plant(x,z===1032?10.4:z<620&&x!==458?43:0,z,s)
for(let [x,z] of [[479,860]]){solid(x,z,18,58);box(x,15,z,18,29,58,wood,'wood',2)}
// The dressing bench runs along the wardrobes, leaving paths on either side.
solid(344,239,56,12)
for(let i of [-23,23])for(let j of [-4,4])cyl(344+i,8,239+j,1.25,16,wood,'wood')
box(344,14,239,56,3,12,wood,'wood',1)
for(let i of [-1,0,1]){
 box(344+18.7*i,18,239,18.55,5.4,12,linen,'cloth',2)
 box(344+18.7*i,17.6,239,18.65,.26,12.14,0xa8866a,'cloth',.12)
}
// A low console, a carved bowl and a framed textile between the lifts.
for(let j=0;j<4;j++)box(479,31+j*1.8,845,13,1.8,19,[green,linen,dark,wood][j],'cloth',.3,j*.067)
pottery(479,30,877,1.1,clay)
solid(295,859,19,20)
 cyl(295,13,859,7,25,wood,'wood',9)
 cyl(295,26,859,10,2,wood,'wood')
 pottery(295,27,859,.78,linen)
for(let x of [319,339,359])pottery(x,35,56,.61+(x%4)*.17,x===339?ivory:dark)
group=shell
art(372,737,65,26,46,clay)
for(let k=0;k<9;k++){
 let x=359+3*k
 box(x,55,736,1,108,1.2,wood,'wood')
}
// Stone-lined privacy bays. A rolled hand towel and towel shelf in each west bath.
for(let [z,d] of [[191,1],[234,-1]]){
 box(603,77,z+d*14,24,34,1,wood,'wood')
 box(603,77,z+d*13.3,22,32,.5,linen,'cloth')
 add(new T.CylinderGeometry(7,7,.35,32),603,78,z+d*12.8,green,'plain',pi/2)
}
for(let z of [191,234]){
 let dir=z===191?-1:1
 box(594,64,z+dir*14,51,127,1,0x9bafaa,'tile')
 box(593,67,z+dir*12,22,2,4,wood,'wood')
 pottery(591,68,z+dir*12,.39,green)
}
for(let z of [387,584]){
 for(let side of [-5,5])box(135,49,z+side,5,1,1,gold,"metal")
 box(133,49,z,2,2,13,gold,'metal')
 box(131,41,z,3,17,11,linen,'cloth',1)
 for(let j=0;j<2;j++)box(129.4,35+2*j,z,.24,.5,11,green)
}
for(let x of [370,470,547]){
 pottery(x,41,306,.56,ivory)
}
for(let x of [677]){
 box(x,42.85,594,17,1.7,14,wood,'wood',.7)
 box(x,42.85,584,3,1.7,6,wood,"wood")
}
for(let [x,z,dir] of [[686,409,-1],[286,750,-1]]){
 let pos=x===286?292:696
 add(new T.CylinderGeometry(11,11,1.4,40),pos,70,z,gold,'metal',0,0,pi/2)
 add(new T.CylinderGeometry(10.3,10.3,1.6,40),pos-.2,70,z,0xd0d2cb,'metal',0,0,pi/2)
 box(pos-1,88,z,.9,1.2,21,ivory,'glow');install(shell,pos-1.3,70,z,10.1,0,-pi/2)
}
for(let x of [505,538]){
 box(x,61,289,23,36,.9,0xb2bfbd,'metal',.4)
 for(let i of [-1,1]){
 box(x+i*11.35,61,288.3,.66,36.1,1.3,gold,'metal',.18)
 box(x,61+i*17.85,288.3,23.26,.65,1.3,gold,'metal',.18)}
 install(shell,x,61,288.4,22,35,pi)}
for(let x of [309,457])box(x,60,736,2,119,2,gold,'metal')
for(let x of [304,452]){
 box(x,67,738,3,28,2,dark,'metal')
 box(x,67,739.5,1.5,25,1,ivory,'glow')
}
// Mosaic wet walls, recessed toiletries and exposed brass controls
for(let [x,z,sign,w] of [[75,322,1,39],[75,428,-1,39],[75,577,1,39],[592,136,1,53],[592,288,-1,53],[677,374,1,42]]){
 box(x,64,z,w,128,2,green,'tile')
 box(x+11.6,68,z+sign*3.7,12,1.15,5.75,wood,'wood',.38)
 box(x,104,z+sign*8.5,1.4,1.4,14.2,gold,'metal',.54)
 cyl(x,105,z+sign*15,.9,1.8,gold,'metal')
 box(x,53,z+sign*1.3,13,6,.7,0x97724c,'metal',.31)
 cyl(x,77,z+sign*2,.7,54,gold,'metal')
 for(let j of [-1,1]){
 box(x+j*4,53,z+sign*3,3,3,4,gold,'metal',1)
 let q=x+11.6+j*2.65,h=j<0?8:6
 cyl(q,68.6+h*.5,z+sign*3.8,1.68,h,j<0?ivory:clay);cyl(q,69.42+h,z+sign*3.8,.84,1.65,gold,'metal')
 box(q,70.4+h,z+sign*3.8,2.6,.4,.58,dark,'metal',.14)
 }
 for(let j=-2;j<3;j++)box(x+j*w/5,64,z+sign*1.1,.36,128,.3,0x35473b)
}
for(let [x,z,side] of [[116,322,1],[116,428,-1],[116,577,1]]){
 box(x,81,z,36,72,1.25,0xa6aba2,'tile')
 box(x,72,z+side*3,31,1.3,6,wood,'wood')
 pottery(x-7,72.8,z+side*3,.64,green)
 pottery(x+4,72.8,z+side*3,.42,clay)
}
for(let [x,z] of [[114,321.5],[114,428.5],[114,576.5]]){
 box(x,48,z+(z===428.5?-1.6:1.6),12,7,1,gold,'metal',.4);for(let i of [-2,2])box(x+i,48,z+(z===428.5?-2.22:2.22),3,2,.35,0x866746,'metal',.14)
}
// Paired oak framed wall prints give the entry and the gallery a shared rhythm.
for(let pos of [427,552])art(243,pos,72,44,61,pos===582?green:wood,true)
art(492,356,76,35,48,green)
for(let [x,z,w] of [[111,170,93],[110,568,90],[110,761,94],[328,183,151],[610,374,66],[271,689,39],]){
 let dir=z===170||z===374||z===689||z===220?1:-1
 if(z===568||z===761){
 box(x,63,z,w,125,2.17,z===761?0xbabfc2:0xb1b09a,'plaster')
 if(z===568){
 add(new T.CylinderGeometry(19,19,1.35,56),x,89,z-2,gold,'metal',pi/2)
 add(new T.CylinderGeometry(17.8,17.8,1.4,56),x,89,z-2.7,green,'cloth',pi/2)
 for(let j=-6;j<=6;j++)box(x+j*2.1,89,z-3.6,.51,31-j*j*.51,.45,linen,'cloth')
 continue
 }
 }else box(x,63,z,w,125,2.17,wood,'wood')
 if(z!==761)for(let j=-w/2;j<w/2;j+=3)box(x+j,64,z+dir*1.25,1,124,1,0x724831,'wood')
 if(w>60){
 if(z===170||z===374||z===568)art(x,z+dir*3,87,w*.52,39,z===170?clay:green)
 else{
 let panels=z===183?3:2
 for(let j=0;j<panels;j++){
 let u=x+(j-(panels-1)/2)*25
 box(u,85,z+dir*3,22,34,2,dark)
 box(u,85,z+dir*4.2,21,33,.65,linen,'cloth')
 box(u,85,z+dir*4.6,17,29,.35,j%2?0xbb7e57:z===761?0x314853:green,'cloth')
 add(new T.CylinderGeometry(6,6,.52,36),u,89-j*3,z+dir*5,j%2?ivory:0xe4a864,'plain',pi/2)
 for(let l=0;l<7;l++)box(u,73+l*.9,z+dir*5.45,17,.36,.16,linen)
 }
 }
}
}
for(let [x,z] of [[310,320],[410,320],[503,320],[571,577]]){
 for(let j=0;j<3;j++){
 let h=7+j*2;cyl(x+j*5,43+h/2,z-12,2.3,h,j===0?green:linen,'stone');cyl(x+j*5,43+h,z-12,2.4,1,gold,'metal')
 }
}

for(let i=0;i<5;i++){
 let x=269+i*61
 box(x,85,304,60,39,19,i<2?wood:green,'wood');box(x,65,312,59,1,1,ivory,'glow')
}
for(let [x,z] of [[116,787]])for(let i=0;i<3;i++)box(x,35+i*2,z,11,2,16,[dark,linen,clay][i],'cloth',0,i*.09)
group=shell
for(let [i,{bounds:[a,b,c,d],name}] of m.rooms.entries()){
 let x=(a+c)/2,z=(b+d)/2,pend=['Dining','Breakfast','Salon'].includes(name),y=pend?87:124
 if(name==='Terrace'){x=339;z=954;y=100;box(x,101,z,17,2,6,dark,'metal',.68);box(x,107,z,3,13,2,dark,'metal',.4)}
 if(name==='Dining'){x=599;z=810}
 if(pend){
 cyl(x,(H+y)/2,z,.55,H-y,dark);cyl(x,y+4,z,3,9,gold,'metal',13)
 for(let q=0;q<3;q++)add(new T.TorusGeometry(13-q*2.5,.32,6,40),x,y+q*2,z,dark,'metal',pi/2)
 if(name==='Dining'){
 for(let j=0;j<48;j++){
 let a=j*pi/24
 cyl(x+13*Math.cos(a),y+2,z+13*Math.sin(a),.32,6,wood,'wood')
 }
 }
 }
 let bulb=new T.Mesh(new T.SphereGeometry(pend?6:4,16,10),new T.MeshStandardMaterial)
 bulb.scale.y=pend?1:.34;bulb.position.set(x,y,z);shell.add(bulb)
 if(name==='Terrace')bulb.scale.set(1.85,.22,.54);lamps.push({bulb,name,open:true,point:points[i].set(x,y-8,z,1)})
}
for(let [g,dict] of batches)for(let [k,arr] of Object.entries(dict)){
 group=g;let a=mat(k);if(g===roof){a.side=T.DoubleSide;a.shadowSide=T.DoubleSide}
 let mesh=new T.Mesh(mergeGeometries(arr),a);g.add(mesh);mesh.receiveShadow=true;if(k==="glass")transparent.push(mesh);mesh.castShadow=g!==vista&&k!=='glass'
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
 a.normalMap=mode===2?null:relief[k]||null
 a.normalScale.setScalar(({cloth:1.18,wood:.45,oak:.65,plaster:.18})[k]||.4)
 if(mode!==2){
 a.color.setRGB(...({cloth:[2.8,2.05,1.52],wood:[2.9,3.2,3.6],oak:[2.2,2.6,2.8],tile:[1.52,1.82,2.2]}[k]||[1,1,1]))
 }else a.color.set(k==='tableware'?0xfffef6:k==='walnut'||k==='wood'?0x947659:k==='metal'?0x594837:k==='china'?0xffffff:k==='tile'?0xded7ca:k==='leaf'?0x898363:g===furniture?0xc5b49d:g===base?0xb9ab98:k==='plaster'?0xe2d7c7:0xfffaef)
 a.roughness=mode===2?.9:k==='china'||k==='tableware'?.19:k==='water'?.08:k==='metal'?.22:k==='stone'?.32:k==='wood'?.49:k==='tile'?.39:k==='glass'?.11:k==='oak'?.52:.8;a.needsUpdate=true
 }
}
export function light(mode,h,r,external){
 let day=Math.max(0,Math.sin((h-6)*pi/12)),film=mode===1
 uniforms.film.value=film?1:0;uniforms.sunStrength.value=external||mode===2?0:day
 sky.color.set(film?0x82a6ec:0xfffaff).lerp(C(0x7b98cb),1-day)
 vista.visible=!external&&mode!==2;sky.intensity=.35+day*(external?1.7:mode===2?.65:film?.31:.46);scene.environmentIntensity=.21+day*(film?.23:.42)
 sun.position.set(368+1300*Math.cos(h*pi/12-pi/2),external||mode===2?350+day*(film?270:900):178+day*(film?198:425),1440)
 sun.color.set(film?0xffaf65:0xffe7c4);sun.intensity=day*(external||mode===2?(film?5.1:3.55):film?6.85:6.2)
 plinth.visible=external;let bg=C(external?(mode===2?0xbcbcb6:0xe5e2da):0xcde0ec).lerp(C(0x192339),1-day);scene.background=external?C(0xe2dfd8):bg;vista.material.uniforms.sunlight.value=T.MathUtils.smoothstep(day,.04,.35);vista.material.uniforms.cinema.value=film?1:0;scene.backgroundIntensity=day*(film?2.1:3.65)+.10;scene.backgroundRotation.y=-1.55;scene.backgroundBlurriness=0;scene.fog.color.copy(bg);scene.fog.density=external?0:film?.00082:.00032
 r.toneMappingExposure=external?1.03:1.06
 for(let [a,k] of mats)if(k==='frost')a.emissive.set(0xb5c7c4).multiplyScalar(.36*day);
 for(let l of lamps){l.point.w=l.open?(film?1.65:.95):0;l.bulb.material.emissive.set(l.open?0xffd392:0x000000).multiplyScalar(2)}
 r.shadowMap.needsUpdate=true
}
