const plan=document.querySelector('#plan');
document.querySelector('.original').onclick=()=>plan.showModal();
plan.onclick=e=>{if(e.target===plan)plan.close()};
const models={
 claude:['Claude Opus 5.6','experiments/claude-opus-5.6-high/dist/index.html'],
 gpt:['GPT Astra 6.3','experiments/gpt-astra-6.3-high/dist/index.html'],
 gemini:['Gemini Neon','experiments/gemini-neon-high/dist/index.html']
};
const viewer=document.querySelector('#viewer'),main=document.querySelector('main');
// Only the demos are in scope. Never prefetch all three on the home page.
const demoWorker='serviceWorker' in navigator
 ? navigator.serviceWorker.register('./demo-worker.js',{scope:'./experiments/',updateViaCache:'none'})
   .then(reg=>new Promise(resolve=>{
    const worker=reg.active||reg.installing||reg.waiting;
    if(!worker)return resolve(null);
    function ready(){
     if(worker.state==='activated')resolve(worker);
     if(worker.state==='redundant')resolve(null);
    }
    worker.addEventListener('statechange',ready);ready();
   })).catch(()=>null)
 : Promise.resolve(null);
const constrained=()=>navigator.connection?.saveData||/2g|3g/.test(navigator.connection?.effectiveType);
let intent=0;
async function prepareDemo(id){
 const request=++intent;
 const worker=await demoWorker;
 if(worker&&request===intent)worker.postMessage({type:'prepare',id});
}
window.addEventListener('journey-start',e=>{
 if(!constrained())prepareDemo(e.detail);
});
let transitionTarget='', returnPoint=0;
document.querySelector('.inside a').addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 transitionTarget=e.currentTarget.hash.slice(1);
 returnPoint=document.querySelector('#journey').offsetHeight-document.querySelector('#stage').offsetHeight;
});
// Reuse the public camera controls of the two demos without changing their files.
function alignEntrance(frame,id){
 const deadline=performance.now()+60000;
 function ready(){
  if(!frame.isConnected||performance.now()>deadline)return;
  const win=frame.contentWindow;
  if(id==='gpt'&&win.api&&!win.document.getElementById('loading')){
   win.api.navigation(1,24);
   frame.dataset.aligned='gpt';
   return;
  }
  if(id==='gemini'&&win.__APP__){
   win.__APP__.setCameraPosePx(272,920,1.56,435,835,1.15);
   frame.dataset.aligned='gemini';
   return;
  }
  if(id!=='claude')setTimeout(ready,120);
 }
 ready();
}
function change(){
 const id=location.hash.slice(1),active=Object.hasOwn(models,id);
 const previous=viewer.querySelector('iframe');
 previous?.remove();
 if(previous)prepareDemo(null);
 main.hidden=active;viewer.hidden=!active;
 if(!active){
  if(returnPoint&&!id){const y=returnPoint;requestAnimationFrame(()=>scrollTo(0,y))}
  returnPoint=0;transitionTarget='';
  return;
 }
 for(const a of viewer.querySelectorAll('a:not(#direct)'))a.hash===location.hash?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
 const frame=document.createElement('iframe');
 frame.title=models[id][0];
 frame.allowFullscreen=true;
 document.querySelector('#direct').href=models[id][1];
 if(transitionTarget===id)frame.addEventListener('load',()=>alignEntrance(frame,id),{once:true});
 transitionTarget='';
 // Give the worker a short chance to handle a cold deep link, then fall back.
 const sequence=++intent;
 viewer.classList.add('loading');
 frame.addEventListener('load',()=>{
  if(frame.isConnected)viewer.classList.remove('loading');
 },{once:true});
 Promise.race([demoWorker,new Promise(r=>setTimeout(r,800))]).then(worker=>{
  if(sequence!==intent||location.hash!=='#'+id)return;
  if(worker)worker.postMessage({type:'prepare',id,entering:true});
  frame.src=models[id][1];
  viewer.append(frame);
 });
}
window.addEventListener('hashchange',change);change();
const reader=document.querySelector('#reader'), index=reader.querySelector('select'), page=reader.querySelector('pre');
async function setupReader(){
 const response=await fetch('prompt.md');
 if(!response.ok)return;
 const text=await response.text();
 const sections=[...text.matchAll(/^# (.+)$/gm)];
 if(!sections.length)return;
 sections.forEach((match,i)=>{
  index.add(new Option(String(i+1).padStart(2,'0')+'  '+match[1],i));
  const anchor=document.createElement('span');
  anchor.textContent=text.slice(match.index,sections[i+1]?.index);
  page.append(anchor);
 });
 index.onchange=()=>{page.scrollTop=page.children[index.selectedIndex].offsetTop};
 page.onscroll=()=>{
  const at=[...page.children].findLastIndex(e=>e.offsetTop<=page.scrollTop+8);
  if(at>=0)index.selectedIndex=at;
 };
 document.querySelector('#read').onclick=e=>{
  e.preventDefault();reader.showModal();index.selectedIndex=0;page.scrollTop=0;
 };
 document.querySelectorAll('.copy').forEach(b=>{
  b.hidden=false;
  b.onclick=async()=>{
   try{await navigator.clipboard.writeText(text);b.textContent='Copiado!'}
   catch{if(!reader.open)reader.showModal();const r=document.createRange();r.selectNodeContents(page);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Texto selecionado'}
   setTimeout(()=>b.textContent='Copiar tudo',2400);
  };
 });
}
setupReader().catch(()=>{ /* O link direto para o Markdown continua disponível. */ });
