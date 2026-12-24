const plan=document.querySelector('#plan');
document.querySelector('.original').onclick=()=>plan.showModal();
plan.onclick=e=>{if(e.target===plan)plan.close()};
const models={
 claude:['Claude Opus 5.6','experiments/claude-opus-5.6-high/src/index.html'],
 gpt:['GPT Astra 6.3','experiments/gpt-astra-6.3-high/src/index.html'],
 gemini:['Gemini Neon','experiments/gemini-neon-high/src/index.html']
};
const viewer=document.querySelector('#viewer'),main=document.querySelector('main');
function change(){
 const id=location.hash.slice(1),active=Object.hasOwn(models,id);
 viewer.querySelector('iframe')?.remove();
 main.hidden=active;viewer.hidden=!active;
 if(!active)return;
 for(const a of viewer.querySelectorAll('a:not(#direct)'))a.hash===location.hash?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
 const frame=document.createElement('iframe');
 frame.title=models[id][0];
 frame.allowFullscreen=true;
 frame.src=document.querySelector('#direct').href=models[id][1];
 viewer.append(frame);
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
