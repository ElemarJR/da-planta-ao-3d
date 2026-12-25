// Asset access. Everything ships as <script> packs (base64) so the app runs from file:// and from any static server, offline.
const reg=window.__AP=window.__AP||{};window.__A=(n,b)=>{reg[n]=b};
const base=document.currentScript?document.currentScript.src.replace(/[^/]*$/,''):'';
const script=(s,tries=2)=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=base+'assets/'+s;e.onload=()=>{e.remove();ok()};e.onerror=()=>{e.remove();tries?setTimeout(()=>script(s,tries-1).then(ok,no),400):no(Error('missing asset '+s))};document.head.appendChild(e)});
export async function loadPacks(list,prog){let done=0,tot=list.reduce((a,b)=>a+b[1],0);const q=[...list];const run=async()=>{while(q.length){const[f,s]=q.shift();await script(f);done+=s;prog(done/tot)}};await Promise.all([run(),run(),run(),run()])}
export function bytes(n,keep){const b=reg[n];if(!b)throw Error('asset '+n);if(!keep)delete reg[n];if(Uint8Array.fromBase64)return Uint8Array.fromBase64(b);const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u}
export const has=n=>!!reg[n];
export async function inflate(n){const u=bytes(n);const r=new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate')));return new Uint8Array(await r.arrayBuffer())}
export const json=async n=>JSON.parse(new TextDecoder().decode(await inflate(n)));
export const bitmap=(n,type='image/jpeg')=>createImageBitmap(new Blob([bytes(n)],{type}),{colorSpaceConversion:'none',premultiplyAlpha:'none'});
export const url=(n,type)=>URL.createObjectURL(new Blob([bytes(n,true)],{type}));
