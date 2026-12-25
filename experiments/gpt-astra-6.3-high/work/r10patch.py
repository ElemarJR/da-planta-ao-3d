from pathlib import Path
p=Path('scene.js')
s="import {harbor} from './harbor.js'\n"+p.read_text().replace('aoShader,skyline,normal','aoShader,skyline,evening,normal')
s=s.replace('let vista=new T.Group;scene.add(vista)','let vista=harbor(skyline,evening);scene.add(vista);transparent.push(vista)')
s=s.replace('external?0xe5e2da:0xcde0ec','external?(mode===2?0xbcbcb6:0xe5e2da):0xcde0ec').replace('scene.background=external||mode===2?bg:skyline;', 'scene.background=bg;vista.material.uniforms.sunlight.value=T.MathUtils.smoothstep(day,.04,.35);vista.material.uniforms.cinema.value=film?1:0;')
s=s.replace('float pendant=exp(-dot(place.xz-vec2(598.,810.),place.xz-vec2(598.,810.))*.00052)*max(wn.y,0.);','''vec2 pad=(place.xz-vec2(599.,810.))/vec2(45.,24.);
 float pendant=exp(-dot(pad,pad))*max(wn.y,0.)*smoothstep(0.,21.,place.y)*(1.-smoothstep(52.,80.,place.y));
 outgoingLight*=1.-film*.35*exp(-dot(pad,pad)*.14);''').replace('vec3(.72,.46,.25)','vec3(1.15,.77,.39)').replace('*.86;', '*mix(.85,.55,film);')
s=s.replace('block(x,z,19,18,true);','block(x,z,19,18,true);shadow(x,z,15,14);').replace('(.093-i*.006)','(.12-i*.008)').replace('mix(.24+.76*shade','mix(.14+.86*shade')
s=s.replace("if(name==='Terrace')y=88","if(name==='Terrace')y=88\n if(name==='Dining'){x=599;z=810}")
a=s.index(" if(name==='Dining')for");b=s.index(' let bulb=',a)
s=s[:a]+''' if(name==='Dining'){
 for(let j=0;j<48;j++){
 let a=j*pi/24
 cyl(x+13*Math.cos(a),y+2,z+13*Math.sin(a),.32,6,wood,'wood')
 }
 }
 }
'''+s[b:]
s=s.replace("cyl(q,84,z+s*32,.3,88,dark,'metal');","box(q,57,z+s*40,2,5,2,wood,'wood');box(q,57,z+s*36,1,1,9,gold,'metal');cyl(q,54,z+s*32,.5,6,dark,'metal');")
s=s.replace("solid(612,391,64,32);box(612,13,391,64,24,32,green,'cloth',4);box(590,28,391,16,8,30,ivory,'cloth',4)", """solid(612,391,64,32)
box(612,7,391,63,12,31,wood,'wood',1)
box(612,16,391,64,7,32,linen,'cloth',2)
box(618,21.5,391,54,6,33,ivory,'cloth',2.8)
pillow(589,24,391,28,15,8,linen,pi/2,-1.15)
box(632,25,391,15,2,34,green,'cloth',.9)
for(let j=0;j<3;j++)box(628+j*1.1,26,391,.42,.26,33,linen,'cloth')""")
s=s.replace("box(x,31,z+s*42,w+6,57,5,c,'cloth',2)", """if(z===522){
 for(let i=-2;i<=2;i++)box(x+i*13.5,31,z+42,13.3,65-3*i*i,5,c,'cloth',2.45)
 }else if(z===716){
 box(x,24,z+42,w+9,46,4,wood,'wood',1)
 box(x,47,z+42,w+9,1,4,gold,'metal')
 }else box(x,31,z+s*42,w+6,57,5,c,'cloth',2)""")
# Build top textile as a second layer using the exact same drape function.
a=s.index('function quilt(');b=s.index('function pillow(',a);s=s[:a]+s[b:]
s=s.replace('function duvet(x,z,w,s){','function duvet(x,z,w,s,cover=null){').replace('86,4,76','104,4,84')
s=s.replace(' let side=Math.max(0,Math.abs(a)-w/2+3)', ''' if(cover){
 let middle=z===522?-20:z===716?-30:z===130?-21:-23
 b=middle+v*(z===522?16:z===716?6:11)+u*(z===214?5.6:-1.2)+.42*Math.sin(a*.35)
 }
 let side=Math.max(0,Math.abs(a)-w/2+3)''')
s=s.replace(' p.setXYZ(j,aa,yy,bb*s)',''' if(cover){
 let cr=.42*Math.sin(a*.38+.004*b*b+z)*(.5+.5*Math.cos(a*.34-b*.17))+.13*Math.cos(1.25*a+.06*b)
 yy+=(1-l)*2.8+(.87+.49*l+cr)*Math.cos(r)
 aa+=Math.sign(a)*side*(1-l)*.18+Math.sign(a)*Math.sin(r)*(.95+.48*l+cr)
 }
 p.setXYZ(j,aa,yy,bb*s)''')
s=s.replace("add(g,x,0,z,ivory,'cloth')","add(g,x,0,z,cover||ivory,'cloth')")
s=s.replace('quilt(x,35.25,z-s*(z===716?30:24),w+14,z===716?19:z===522?33:25,c)','duvet(x,z,w,s,z===522?0xb4a381:c)').replace(' pillow(x+i*w*.226',' if(z!==716&&z!==522)pillow(x+i*w*.226').replace(' if(z===522||z===130)pillow',' if(z===716)pillow(x+4,38,z+20,41,13,9,c,.04,-.39)\n if(z===522||z===130)pillow').replace('28,18,1','42,30,1')
s=s.replace("box(x,63,z,w,125,2.17,wood,'wood')","""if(z===568||z===761){
 box(x,63,z,w,125,2.17,z===761?0xbabfc2:0xb1b09a,'plaster')
 if(z===568){
 add(new T.CylinderGeometry(19,19,1.35,56),x,89,z-2,gold,'metal',pi/2)
 add(new T.CylinderGeometry(17.8,17.8,1.4,56),x,89,z-2.7,green,'cloth',pi/2)
 for(let j=-6;j<=6;j++)box(x+j*2.1,89,z-3.6,.51,31-j*j*.51,.45,linen,'cloth')
 continue
 }
 }else box(x,63,z,w,125,2.17,wood,'wood')""").replace(' for(let j=-w/2;j<w/2;j+=3)box',' if(z!==761)for(let j=-w/2;j<w/2;j+=3)box')
s=s.replace("side?w*l:3-l,col,'cloth'","side?w*l:3-l,col,l===1?'metal':l===.5?'wood':l===.24?'leaf':'cloth'")
s=s.replace("g===base?0xd4c9b8:0xfffaef","g===base?0xb9ab98:k==='plaster'?0xe2d7c7:0xfffaef")
p.write_text(s)
p=Path('app.js')
s=p.read_text().replace('cam.zoom=survey?1.45:1','cam.zoom=1;cam.near=.6').replace('sectionShot=false;cam.zoom=1','sectionShot=false;cam.near=.6;cam.zoom=1')
s=s.replace('26:[341,995,420,1018]','26:[321,981,370,1060]').replace('26:[358,997,255,1011]','26:[363,982,319,1065]').replace('let focus=narrow?', 'let focus=i===26?62:narrow?')
a=s.index(' let [cx,cz]=rooms');b=s.index(' return\n }\n let shift',a)
s=s[:a]+''' // Architectural section cameras use a finite near plane to look through the foreground partition.
 const plans={
 3:[516,199,52,605,190,37,39,1.41],4:[522,221,44,606,238,35,34,1.37],
 5:[505,203,55,589,152,54,43,1.08],6:[505,220,55,589,268,54,43,1.08],
 8:[220,346,67,115,346,44,75,1.54],10:[221,412,55,116,402,42,73,1.49],
 12:[221,603,62,116,603,44,74,1.54],
 17:[622,423,59,688,406,39,30,1.06],23:[226,738,53,281,721,35,31,1.02]}
 let [cx,cz,e,tx,tz,ty,near,zoom]=plans[i]
 if(blocked(cx,cz,furniture.visible)){[cx,cz]=rooms[i].pose;near=.6;zoom=.91}
 cam.near=near;cam.zoom=zoom;cam.updateProjectionMatrix()
 cam.position.set(cx,e+t*6,cz);cam.lookAt(tx,t*3+ty,tz+t*6)
''' + s[b:]
p.write_text(s)
