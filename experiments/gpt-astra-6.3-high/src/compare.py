from pathlib import Path
import json,hashlib
names=[r['name'] for r in json.load(open('model.json'))['rooms']]
history=[]
with open('history/performance.md','w') as f:
 print('''# Timings by revision

Each row comes from one warmed 60-second sweep on the M3 Max at 1920 × 1080. Rows give milliseconds except for the frame rate. The last column measures wall time between callbacks. This differs from the animation timestamp interval. GPU times use browser queries. Different background workloads can affect individual runs. Hardware acceptance on the M3 Pro remains open.

| Build and raw data | Mode | FPS | Mean | p99 | Max | CPU mean | GPU mean | Max callback gap |
|---|---|---:|---:|---:|---:|---:|---:|---:|''',file=f)
 for idx,revision in enumerate(['baseline','r4','r5','r6','r7','r8','r9','r10','r11','r12','r13','r14','r15','r16']):
  prefix='history/'+revision+'/' if idx!=13 else ''
  p=Path(prefix)
  d=json.load(open(p/'benchmark-release.json'))
  assert hashlib.sha256((p/'index.html').read_bytes()).hexdigest()==d['sha256']
  history.append([revision.upper(),prefix,d['sha256'][:8]])
  assert len(d['runs'])==3
  for k,r in enumerate(d['runs']):
   name=['Residence','Film','Study'][k]
   s=r['main']['stats'];a=s['raf']
   for j in range(3):
    for i in range(27): assert (p/f'gallery/{k}-{j}-{i}.jpg').stat().st_size>5000
   folder=revision+'/' if idx!=13 else '../'
   print(f"| [{revision.upper()} · {d['sha256'][:8]}]({folder}benchmark-release.json) | {name} | {a['fps']:.3f} | {a['mean']:.3f} | {a['p99']:.2f} | {a['max']:.2f} | {s['cpu']['mean']:.2f} | {s['gpu']['mean']:.2f} | {s['wall']['max']:.2f} |",file=f)
html='''<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Forma · Compare revisions</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f6f4ef;color:#24322c;font:15px system-ui;padding:2.5vw 3.5vw}header,nav,section,footer{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap}header{padding-bottom:20px;border-bottom:1px solid #c7ccc4}a{color:inherit;text-underline-offset:4px}header strong{letter-spacing:5px}h1{font:normal clamp(36px,4vw,62px) Georgia;margin:.6em 0 .2em}p{color:#5a6158;margin:0 0 24px;line-height:1.5}section{justify-content:flex-start;margin-bottom:24px}select,button{background:#fffef9;border:1px solid #bbbeb4;border-radius:5px;color:inherit;font:inherit;padding:10px 14px}button{background:#254238;color:#fff;cursor:pointer}label{display:flex;gap:9px;align-items:center}main{display:grid;grid-template-columns:1fr 1fr;gap:1.4vw}article{min-width:0}img{width:100%;display:block;aspect-ratio:16/9;object-fit:contain;background:#ddd9d0}footer{padding:14px 0;font-size:14px}code{color:#677367}footer a{margin-left:auto}small{line-height:1.6}@media(max-width:850px){main{grid-template-columns:1fr}section{gap:8px}body{padding:18px}label{font-size:14px}}
</style>
<header><strong>FORMA</strong><nav><a href="index.html">Explore in 3D</a><a href="vistas.html">City views</a><a href="gallery.html">Gallery</a><a href="REPORT.md">Review report</a></nav></header>
<h1>Compare revisions</h1><p>Choose a room to see how its lighting, furnishings and camera position changed. Open either image for full resolution.</p>
<section><label>Room <select id="room"></select></label><label>Style <select id="style"><option>Residence</option><option>Film</option><option>Study</option></select></label><label>View <select id="pose"><option>Day</option><option>Night</option><option>High angle</option></select></label><button id="next">Next room →</button></section>
<main></main>
<p><small>Each image comes from the corresponding offline application. Framing varies between revisions. Some high views use cutaway walls. The reviews cover the full apartment and motion samples.</small></p>
<script>
const versions=VERSIONS,names=NAMES,el=id=>document.getElementById(id)
names.forEach((name,i)=>el('room').add(new Option(name,i)))
el('room').selectedIndex=26
for(let side=0;side<2;side++){
 const node=document.createElement('article')
 node.innerHTML='<a class="file" target="_blank"><img></a><footer><label>Build <select></select></label><code></code><a class="review">Visual review ↗</a></footer>'
 document.querySelector('main').append(node)
 const menu=node.querySelector('select')
 versions.forEach(([name],i)=>menu.add(new Option(name,i)))
 menu.selectedIndex=side?versions.length-1:5
}
function update(){
 const room=el('room').selectedIndex,style=el('style').selectedIndex,pose=el('pose').selectedIndex
 for(const node of document.querySelectorAll('article')){
  const v=node.querySelector('select').selectedIndex,[name,prefix,digest]=versions[v]
  const path=prefix+'gallery/'+[style,pose,room].join('-')+'.jpg'
  node.querySelector('img').alt=names[room]+' · '+name
  node.querySelector('img').src=path
  node.querySelector('.file').href=path
  node.querySelector('.review').href=prefix+(v?'visual-current.md':'visual-release.md')
  node.querySelector('code').textContent=digest
 }
}
document.onchange=update
el('next').onclick=()=>{el('room').selectedIndex=(el('room').selectedIndex+1)%names.length;update()}
update()
</script></html>'''
Path('compare.html').write_text(html.replace('VERSIONS',json.dumps(history)).replace('NAMES',json.dumps(names)))
