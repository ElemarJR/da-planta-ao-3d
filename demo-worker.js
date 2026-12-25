// Scope: experiments/ only. The home page is never served by this worker.
importScripts('./demo-manifest.js');
const root=self.registration.scope;
const prefix='demo-files:'+root+':';
const name=prefix+revision;
const pending=new Map();
const jobs=new Map();
const store=()=>caches.open(name);

self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const names=await caches.keys();
 await Promise.all(names.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));

async function warm(path,job){
 const url=root+path;

 if(pending.has(url))return pending.get(url).promise;
 const entry={needed:false,job};
 pending.set(url,entry);
 entry.controller=new AbortController();
 entry.promise=(async()=>{
  try{
   const cache=await store();
   if(await cache.match(url)||entry.controller.signal.aborted)return;
   const response=await fetch(url,{integrity:files[path].integrity,signal:entry.controller.signal});
   if(response.ok&&!response.redirected)await cache.put(url,response);
  }catch{/* Normal navigation retries unavailable files. */}
  finally{pending.delete(url)}
 })();
 return entry.promise;
}

async function prepare(tab,id,entering){
 const old=jobs.get(tab);
 if(old?.id===id)return old.promise;
 if(old){
  old.controller.abort();
  for(const entry of pending.values()){
   if(entry.job===old&&!entry.needed)entry.controller.abort();
  }
 }
 if(!['gpt','gemini','claude'].includes(id))return;
 // Direct visits stream through normally. Only move the last lighting
 // file forward on a cold Claude visit to avoid waiting on it at the end.
 if(entering&&id!=='claude')return;
 const job={id,controller:new AbortController()};
 jobs.set(tab,job);
 const paths=Object.keys(files).filter(p=>p.startsWith(id+'-')&&(!entering||p.endsWith('/light_V.js')));
 // Start the biggest assets early, including Claude's last lighting pack.
 async function next(){
  while(paths.length&&!job.controller.signal.aborted)await warm(paths.shift(),job);
 }
 job.promise=Promise.all(Array.from({length:4},next)).finally(()=>{
  if(jobs.get(tab)===job)jobs.delete(tab);
 });
 return job.promise;
}

self.addEventListener('message',event=>{
 if(event.data?.type==='prepare'&&event.source?.id)
  event.waitUntil(prepare(event.source.id,event.data.id,event.data.entering).catch(()=>{}));
});

self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(root)||req.headers.has('range'))return;
 const path=req.url.slice(root.length);
 if(!Object.hasOwn(files,path))return;
 // Reuse an in-flight warmup. On cold navigation pass the original response
 // straight through and persist a copy without delaying parsing.
 const entry=pending.get(req.url);
 if(entry)entry.needed=true;
 let finish;
 const done=new Promise(resolve=>{finish=resolve});
 if(!entry)pending.set(req.url,{needed:true,promise:done});
 event.waitUntil(done.then(()=>{
  if(pending.get(req.url)?.promise===done)pending.delete(req.url);
 }));
 event.respondWith((async()=>{
  try{
   if(entry)await entry.promise;
   const cache=await store();
   const hit=await cache.match(req.url);
   if(hit){finish();return hit}
   const response=await fetch(req);
   if(response.ok&&!response.redirected){
    cache.put(req.url,response.clone()).catch(()=>{}).finally(finish);
   }else finish();
   return response;
  }catch{finish();return fetch(req)}
 })());
});
