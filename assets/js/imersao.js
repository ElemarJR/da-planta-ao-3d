const $=s=>document.querySelector(s);
const track=$('#journey'),stage=$('#stage'),canvas=$('#architecture'),spot=$('#spot'),photo=$('.finished');
const selector=[...document.querySelectorAll('[data-model]')];
const ruler=$('.ruler input');
const presets={
 gpt:{name:'GPT Astra 6.3',file:'sala-gpt',aspect:1.6,fov:73,
      eye:[19/43,72/43,387/43],dir:[-.291593058,-.260665852,-.92034059]},
 claude:{name:'Claude Opus 5.6',file:'claude',aspect:1.6,fov:2*Math.atan(1/1.66427955)*180/Math.PI,
      eye:[87/43,1.62*47/1.2/43,378/43],dir:[-.851245408,-.044984814,-.522836133]},
 gemini:{name:'Gemini Neon',file:'sala-gemini',aspect:16/9,fov:56,
      eye:[-96/43,1.56,373/43],dir:[163/43,-.41,-85/43]}
};
function identify(id){
 selector.forEach(b=>b.setAttribute('aria-pressed',b.dataset.model===id));
 $('.inside small').textContent=presets[id].name.toUpperCase();
 $('.inside a').href='#'+id;
 stage.dataset.model=id;
}
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=x=>Math.min(1,Math.max(0,x));
function smooth(a,b,x){const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
const reach=()=>track.offsetHeight-stage.offsetHeight;
let playback=0;
const play=$('#play');
function stop(){
 cancelAnimationFrame(playback);playback=0;play.textContent='▶';play.setAttribute('aria-label','Reproduzir percurso');
}
for(const evt of ['wheel','touchstart','keydown','pointerdown'])window.addEventListener(evt,e=>{if(e.target!==play)stop()},{passive:true});
function animate(){
 if(track.classList.contains('static'))return go(1);
 if(!stage.classList.contains('ready')||stage.classList.contains("busy"))return;
 if(playback)return stop();
 let at=clamp(-track.getBoundingClientRect().top/reach());
 if(at>.999)at=0;
 window.dispatchEvent(new CustomEvent('journey-start',{detail:stage.dataset.model}));
 const start=performance.now()-at*11500;
 play.textContent='Ⅱ';play.setAttribute('aria-label','Pausar percurso');
 function tick(now){
  const t=clamp((now-start)/11500);
  scrollTo(0,track.offsetTop+reach()*t);
  if(t<1)playback=requestAnimationFrame(tick);else stop();
 }
 playback=requestAnimationFrame(tick);
}
play.onclick=animate;
window.addEventListener('hashchange',stop);
function go(p){
 stop();
 if(track.classList.contains('static'))return $('#tours').scrollIntoView();
 window.scrollTo({top:track.offsetTop+reach()*p,behavior:'smooth'});
}
$('.view-plan').onclick=()=>$('#plan').showModal();

const steps=[...document.querySelectorAll('[data-step]')];
steps.forEach(b=>b.onclick=()=>go(+b.dataset.step));
spot.onclick=()=>go(.33);
$('.start').onclick=animate;
ruler.oninput=()=>{stop();scrollTo(0,track.offsetTop+reach()*ruler.valueAsNumber/1000)};
function fallback(){
 stop();canvas.hidden=true;
 selector.forEach(b=>{b.disabled=false;b.onclick=()=>location.hash=b.dataset.model});
 $('.status').textContent='';stage.classList.remove('busy');
 stage.style.setProperty('--start',1);$('.chapter').classList.remove('gone');
 track.classList.add('static');stage.classList.remove('ready');
 $('.start').innerHTML='Escolher passeio ↘';$('.start').onclick=animate;
}
const query=new URLSearchParams(location.search).get('modelo');
const first=Object.hasOwn(presets,query)?query:'claude';
async function unpack(id){
 const r=await fetch('assets/scene/'+id+'.pack'+(id==='gemini'?'?v=8':''));
 if(!r.ok)throw Error(id);
 const raw=new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 let pos=0;
 function read(){
  let value=0,shift=0;
  while(pos<raw.length&&shift<32){
   const b=raw[pos++];value|=(b&127)<<shift;
   if(b<128)return value;
   shift+=7;
  }
  throw Error('Invalid mesh');
 }
 function decode(array,stride){
  for(let j=0;j<array.length;j++){
   const n=read();
   array[j]=(j<stride?0:array[j-stride])+((n>>>1)^-(n&1));
  }
  return array;
 }
 return ['arch','furniture','ceiling'].map(name=>{
  const v=read(),i=read(),l=read();
  const vertices=decode(new Int16Array(v),3);
  return {name,positions:Float32Array.from(vertices,x=>x*.001),indices:decode(new Uint32Array(i),1),lines:decode(new Uint32Array(l),1)};
 });
}
async function launch(){
 if(motion.matches||!window.DecompressionStream)return fallback();
 if($('main').hidden)await new Promise(resolve=>{
  function resume(){if(!$('main').hidden){removeEventListener('hashchange',resume);resolve()}}
  addEventListener('hashchange',resume);
 });
 const downloads=new Map();
 function prepare(id){
  if(!downloads.has(id)){
   const img=new Image();img.src='assets/images/'+presets[id].file+'.webp'+(id==='gemini'?'?v=8':'');
   const result=Promise.all([unpack(id),img.decode()]).then(([data])=>({data,img}));
   result.catch(()=>downloads.delete(id));
   downloads.set(id,result);
  }
  return downloads.get(id);
 }
 let selected=first,queued=false;
 function queue(id){
  queued=true;selected=id;
  identify(id);
  $('.status').textContent='Preparando '+presets[id].name+'…';
  prepare(id);
 }
 identify(first);prepare(first);
 selector.forEach(b=>b.onclick=()=>queue(b.dataset.model));
 $('.start').onclick=()=>queue(selected);
 const [T]=await Promise.all([import('../scene/three.min.js'),$('#placeholder').decode()]);
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
 // Cut the furniture mesh and its outlines along the same moving plane.
 renderer.localClippingEnabled=true;
 const cut=new T.Plane(new T.Vector3(.34,-1,0).normalize(),0);
 const level={value:0};
 const sweep={value:0},progress={value:0};
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(56,1,.045,100);
 const target=new T.Vector3(),eye=new T.Vector3(-96/43,1.56,373/43),focus=new T.Vector3(67/43,1.15,288/43);
 const spot3=new T.Vector3((365-368)/43,.05,(866-547)/43);
 const texture=new T.Texture($('#placeholder'));
 texture.needsUpdate=true;
 function load({name,positions,indices,lines:lineIndex}){
  const geom=new T.BufferGeometry(),edges=new T.BufferGeometry();
  const points=new T.BufferAttribute(positions,3);
  geom.setAttribute('position',points);
  geom.setIndex(new T.BufferAttribute(indices,1));
  edges.setAttribute('position',points);
  edges.setIndex(new T.BufferAttribute(lineIndex,1));
  const group=new T.Group();
  const mat=new T.ShaderMaterial({
   uniforms:{sweep,progress,level,interior:{value:name==='furniture'?1:0}},side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:2,
   vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
   fragmentShader:`uniform float sweep,progress,level,interior; varying vec3 w;
    void main(){
     vec3 n=normalize(cross(dFdx(w),dFdy(w)));
     float lum=.23+.5*max(dot(n,normalize(vec3(1.,2.,.6))),0.)+.14*abs(n.z);
     vec3 ink=mix(vec3(.014,.05,.145),vec3(.05,.25,.61),lum);
     float rim=1.-abs(dot(n,normalize(cameraPosition-w)));
     ink+=vec3(.22,.54,.73)*pow(max(rim,0.),4.);
     float glow=exp(-abs(gl_FragCoord.x/sweep - (1.25-progress*1.5))*14.);
     vec2 uv=vec2(w.x+w.z,w.y)*7.;
     if(abs(n.y)>.72)uv=w.xz*5.;
     vec2 hatch=abs(fract(uv-.5)-.5)/max(fwidth(uv),vec2(.001));
     float grid=(1.-min(min(hatch.x,hatch.y),1.))*(1.-smoothstep(3.,9.,distance(cameraPosition,w)));
     ink+=grid*vec3(.018,.057,.12)+glow*vec3(.04,.28,.43);
     float height=level+.34*w.x-w.y;
     if(interior>.5 && height<0.) discard;
     ink+=interior*vec3(.36,.72,.94)*exp(-abs(height)*27.);
     gl_FragColor=vec4(mix(ink,vec3(.02,.07,.21),smoothstep(5.,28.,distance(cameraPosition,w))*.47),1.);
    }`
  });
  const lines=new T.LineBasicMaterial({color:name==='arch'?0x93caff:0xb8ebff,transparent:true,opacity:.8,depthWrite:false});
  if(name==='furniture')lines.clippingPlanes=[cut];
  group.add(new T.Mesh(geom,mat),new T.LineSegments(edges,lines));return group
 };
 let walls,items,ceiling,config,end,yaw,pitch;
 let token=0;
 const cache=new Map();
 async function choose(id,user){
  const serial=++token;
  stop();stage.classList.add('busy');
  const cfg=presets[id];
  $('.status').textContent='Preparando '+cfg.name+'…';
  if(!cache.has(id)){
   cache.set(id,prepare(id).then(({data,img})=>[...data.map(load),img]));
  }
  let parts;
  try{parts=await cache.get(id)}catch(error){
   cache.delete(id);
   if(serial!==token)return;
   if(!config)throw error;
   stage.classList.remove('busy');$('.status').textContent='Falha no carregamento. Tente novamente.';return;
  }
  if(serial!==token)return;
  if(walls)scene.remove(walls,items,ceiling);
  [walls,items,ceiling]=parts;
  scene.add(walls,items,ceiling);
  config=cfg;
  photo.src=parts[3].src;photo.alt='Sala de estar · '+cfg.name;
  eye.fromArray(cfg.eye);
  spot3.set(eye.x,.055,eye.z);
  spot.style.setProperty('--bearing',Math.atan2(cfg.dir[0],-cfg.dir[2])+'rad');
  spot.classList.toggle('left-label',eye.x>0);
  focus.fromArray(cfg.dir).normalize().multiplyScalar(id==='gemini'?Math.hypot(...cfg.dir):3.7).add(eye);
  end=eye.clone().sub(focus);
  yaw=Math.atan2(end.x,end.z);pitch=Math.atan2(end.y,Math.hypot(end.x,end.z));
  identify(id);stage.classList.remove('busy');$('.status').textContent='';
  previous=-1;mouseX=mouseY=0;
  if(user&&stage.offsetWidth){
   window.scrollTo({top:track.offsetTop,behavior:'instant'});
   animate();
  }
  draw();
 }
 const map=texture;
 const sheet=new T.Mesh(new T.PlaneGeometry(736/43,1094/43),new T.ShaderMaterial({
   uniforms:{plan:{value:map},amount:{value:0}},transparent:true,depthWrite:false,
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 v;uniform sampler2D plan;uniform float amount;
    void main(){
     vec4 p=texture2D(plan,v);
     float gray=dot(p.rgb,vec3(.299,.587,.114));
     float detail=1.-smoothstep(.125,.58,gray);
     vec3 blueprint=mix(vec3(.025,.15,.43),vec3(.75,.94,1.),detail);
     vec3 color=mix(p.rgb,blueprint,amount);
     gl_FragColor=vec4(color,p.a*(1.-smoothstep(.964,.997,gray)));
    }`
 }));
 sheet.rotation.x=-Math.PI/2;sheet.position.y=.046;sheet.renderOrder=2;scene.add(sheet);
 const grid=new T.GridHelper(90,90,0x4675be,0x426dbb);grid.position.y=-.32;grid.material.transparent=true;scene.add(grid);
 let pending=false,previous=-1,ratio,portrait,mouseX=0,mouseY=0;
 stage.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||e.buttons||previous<.16||previous>.7)return;
  mouseX=(e.clientX/stage.clientWidth-.5);mouseY=(e.clientY/stage.clientHeight-.5);
  previous=-1;request();
 });
 function size(){
  if(!stage.offsetWidth||canvas.hidden)return;
  const w=stage.clientWidth,h=stage.clientHeight;
  portrait=w<h;ratio=w/h;
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.35,Math.sqrt(1650000/(w*h))));
  renderer.setSize(w,h,false);camera.aspect=ratio;sweep.value=canvas.width;
  previous=-1;request();
 }
 function request(){if(!pending){pending=true;requestAnimationFrame(draw)}}
 function draw(){
  pending=false;
  if(!stage.offsetWidth||canvas.hidden||!ratio)return;
  const t=clamp(-track.getBoundingClientRect().top/reach());
  if(t===previous)return;previous=t;
  const intro=1-smooth(0,.155,t),land=smooth(.81,.88,t);
  stage.style.setProperty('--start',intro);stage.style.setProperty('--end',land);
  $('.chapter').classList.toggle('gone',intro<.01);spot.classList.toggle('gone',intro<.1);
  $('.inside').classList.toggle('gone',land<.01);
  $('.ruler').style.setProperty('--progress',100*t+'%');
  stage.classList.toggle('building',t>.075&&t<.97);
  const current=t<.16?0:t<.47?1:t<.94?2:3;
  steps.forEach((b,i)=>i===current?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
  ruler.value=Math.round(t*1000);
  ruler.setAttribute('aria-valuetext',Math.round(t*100)+'%');
  const reveal=smooth(.715,.97,t);
  progress.value=reveal;photo.style.opacity=reveal>0?1:0;
  photo.style.maskImage='linear-gradient(96deg,transparent '+(103-128*reveal)+'%,black '+(124-128*reveal)+'%)';
  $('.shade').style.background='linear-gradient(0deg,#01091efa,transparent 23%),linear-gradient(#000819a8,transparent 16%),linear-gradient(60deg,rgba(3,13,45,'+land*.87+'),transparent 65%)';
  if(t>=.97)return;
  const overhead=smooth(.01,.39,t),move=smooth(.23,.715,t),tilt=smooth(.27,.715,t);
  const h=portrait?Math.max(51,21/ratio):Math.max(33,40/ratio);
  const rise=smooth(.115,.43,t),furnish=smooth(.32,.695,t);
  const radius=(h+(13-h)*overhead)*(1-move)+end.length()*move;
  const phi=1.57075-(.38*overhead+(1.57075-pitch-.38)*tilt);
  const angle=yaw*smooth(.16,.705,t);
  target.set(0,0,7.2*overhead).lerp(focus,move);
  camera.position.set(Math.sin(angle)*Math.cos(phi),Math.sin(phi),Math.cos(angle)*Math.cos(phi)).multiplyScalar(radius).add(target);
  // Bring the camera over the living room before crossing the ceiling plane.
  const inward=smooth(.34,.59,t);
  camera.position.x+=(eye.x-camera.position.x)*inward;
  camera.position.z+=(eye.z-camera.position.z)*inward;
  const drift=smooth(.15,.35,t)*(1-smooth(.52,.71,t));
  camera.position.x+=mouseX*.31*drift;camera.position.y-=mouseY*.18*drift;
  camera.lookAt(target);camera.updateMatrixWorld();
  const crop=Math.min(1,config.aspect/ratio);
  camera.fov=2*Math.atan(Math.tan(28*Math.PI/180)*(1+(crop*Math.tan(config.fov*Math.PI/360)/Math.tan(28*Math.PI/180)-1)*move))*180/Math.PI;
  camera.updateProjectionMatrix();camera.projectionMatrix.elements[8]=portrait?0:-.425*(1-smooth(0,.35,t));
  camera.projectionMatrix.elements[9]=portrait?.24*(1-smooth(0,.29,t)):0;
  const mark=spot3.clone().project(camera);spot.style.left=(mark.x+1)*50+'%';spot.style.top=(1-mark.y)*50+'%';
  sheet.material.uniforms.amount.value=smooth(.015,.18,t);
  sheet.visible=t<.39;sheet.material.uniforms.plan.value=map;
  sheet.position.y=.046-.5*smooth(.26,.39,t);
  walls.visible=rise>0;walls.scale.y=Math.max(.002,rise);
  items.visible=furnish>0;
  // Start at the dining area and finish in the foreground as the camera descends.
  level.value=-2.9+6.3*furnish+3.6*smooth(.62,.70,t);
  cut.constant=level.value/Math.hypot(1,.34);
  ceiling.visible=t>.595;
  ceiling.position.y=1.25*(1-smooth(.595,.712,t));
  grid.material.opacity=.27*smooth(.01,.15,t)*(1-smooth(.5,.7,t));
  renderer.render(scene,camera);
 }
 do{
  const current=selected;
  await choose(current,false);
  if(current===selected)break;
 }while(true);
 $('.start').onclick=animate;
 stage.classList.add('ready');
 selector.forEach(b=>{b.disabled=false;b.onclick=()=>choose(b.dataset.model,true)});
 addEventListener('scroll',request,{passive:true});new ResizeObserver(size).observe(stage);
 canvas.addEventListener('webglcontextlost',fallback);
 size();
 if(queued&&stage.offsetWidth&&scrollY<stage.offsetHeight*.2)animate();
}
launch().catch(error=>{console.warn(error);fallback()});
