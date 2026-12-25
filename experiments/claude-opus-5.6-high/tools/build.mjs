// Bundles src/ and packs every asset into script files. Output: dist/ (static, offline, works from file:// too)
import {build} from 'esbuild';import fs from 'fs';import zlib from 'zlib';import {execSync} from 'child_process';
const only=process.argv.includes('--code');const D='dist';fs.mkdirSync(D+'/assets',{recursive:true});
await build({entryPoints:['src/main.js'],bundle:true,minify:!process.argv.includes('--dev'),format:'iife',target:'es2022',outfile:D+'/app.js',legalComments:'none'});
for(const f of['index.html','style.css'])fs.copyFileSync('src/'+f,D+'/'+f);
fs.copyFileSync('node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2',D+'/font.woff2');
if(!only){for(const f of fs.readdirSync(D+'/assets'))fs.unlinkSync(D+'/assets/'+f);const packs=[];const w=(file,items)=>{const s=items.map(([n,b])=>`__A(${JSON.stringify(n)},"${b.toString('base64')}");`).join('\n');fs.writeFileSync(`${D}/assets/${file}`,s);packs.push([file,s.length])};const r=f=>fs.readFileSync(f),z=b=>zlib.deflateSync(b,{level:9});
 const g=r('build/scene_rt.bin');w('geometry.js',[['scene_rt.bin',z(g)]]);w('model.js',[['scene_rt.json',z(r('build/scene_rt.json'))],['bake_rt.json',z(r('build/bake_rt.json'))],['plan.png',r('model/original_plan.png')]]);
 const M=JSON.parse(r('assets_src/tex/meta.json'));const h=Math.ceil(M.length/3);for(let k=0;k<3;k++)w(`materials${k+1}.js`,M.slice(k*h,(k+1)*h).flatMap(m=>[['tex_'+m.i,r(`build/tex/${m.i}.jpg`)],['nrm_'+m.i,r(`build/tex/${m.i}_n.jpg`)]]));
 const B=JSON.parse(r('build/bake_rt.json'));for(const s of B.sets)for(const p of['hi','lo'])w(`light_${s}_${p}.js`,[...[0,1,2,3,4,5].map(i=>[`${s}_${p}${i}`,r(`build/lm/${s}_${p}${i}.jpg`)]),...(p==='hi'?[[`${s}_zone`,r(`build/lm/${s}_zone.png`)]]:[])]);w('light_V.js',[['V.bin',z(r('build/lm/V.bin'))],['Vz.bin',z(r('build/lm/Vz.bin'))]]);
 fs.writeFileSync(D+'/packs.js','window.__PACKS='+JSON.stringify(packs)+';')}
console.log(execSync(`du -sh ${D}; ls -la ${D}/assets | awk '{print $5,$9}'`).toString());
