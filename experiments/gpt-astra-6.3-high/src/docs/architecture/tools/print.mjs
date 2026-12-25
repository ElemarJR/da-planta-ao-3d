import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({offline:true,viewport:{width:1440,height:950}})
 await p.goto(new URL('../reference.html',import.meta.url).href)
 const check=await p.evaluate(()=>({img:[...document.images].filter(i=>i.complete&&i.naturalWidth>0).length,links:[...document.links].filter(a=>a.hash&&a.getAttribute('href').startsWith('#')&&!document.getElementById(a.hash.slice(1))).length,tables:document.querySelectorAll('table').length,overflow:document.documentElement.scrollWidth>innerWidth}))
 console.log(check)
 assert.equal(check.img,17);assert(!check.links&&!check.overflow&&check.tables>=11)
 await p.pdf({path:'reference.pdf',format:'A4',printBackground:true,preferCSSPageSize:true,outline:true,tagged:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="font:9px Arial;color:#43645a;width:100%;padding:0 16mm;display:flex;justify-content:space-between"><span>FORMA 04    /    REFERÊNCIA DE ARQUITETURA     •     R16</span><span><span class="pageNumber"></span>    /    <span class="totalPages"></span></span></div>'})
}finally{await b.close()}
