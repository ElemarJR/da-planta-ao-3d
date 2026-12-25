import json
from pathlib import Path
rooms=json.load(open('model.json'))['rooms']
html="""<!doctype html><html lang="en"><meta charset="utf-8"><title>Forma • Photographs and studies</title>
<style>
body{margin:0;background:#f6f3eb;color:#272d29;font:15px system-ui}header,section,nav{display:flex;gap:16px;align-items:center}header{justify-content:space-between;margin:25px 4%}strong{letter-spacing:5px}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}section{margin:0 4%;flex-wrap:wrap}h1{font:42px Georgia;margin:25px 0 20px 4%}small{display:block;color:#686e65;margin:10px 0}select,button{padding:10px 15px;border:1px solid #c5c4b8;background:#fffcf6;border-radius:6px;font:inherit;color:inherit;cursor:pointer}.active{background:#283e35;color:white}article{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin:15px 4%}img,video{width:100%;display:block;border-radius:4px}#focus{display:grid;grid-template-columns:3.5fr 1fr;margin:26px 4%;gap:20px}#focus aside{padding:4px 8px}h2{font:29px Georgia;margin:5px 0}p{line-height:1.6}#ref{position:relative}#pin{position:absolute;width:13px;height:13px;border-radius:50%;background:#b54322;border:3px solid white;transform:translate(-50%,-50%);box-shadow:0 0 4px #49331d}#ref img{max-height:41vh;object-fit:fill}#ref{width:min(100%,27.5vh)}.chosen{outline:3px solid #966a40;outline-offset:2px}figure{margin:0;cursor:pointer}figcaption{padding-top:7px}footer{margin:50px 4%}@media(max-width:820px){#focus{display:block}article{grid-template-columns:1fr 1fr}header{flex-wrap:wrap}h1{font-size:31px}}
</style>
<header><strong>FORMA</strong><nav><a href="index.html">Explore in 3D ↗</a><a href="vistas.html">City views</a><a href="tour.mp4">Film tour</a><a href="controls.mp4">Controls</a><a href="overlay.png">Plan overlay</a></nav></header>
<h1>Residence 04 / Interior studies</h1><section><select id="room"></select><button>Residence</button><button>Film</button><button>Study</button><select id="pose"><option>Day · room view</option><option>Night · interior</option><option>Day · high or cutaway</option></select></section>
<div id="focus"><a id="file"><img id="hero"></a><aside><h2 id="name"></h2><small id="span"></small><div id="ref"><img src="plan.png"><div id="pin"></div></div><small>Marker shows the room reference point. All dimensions are estimates.</small></aside></div>
<section>Choose a room below or use ← → to step through the views. Click the main image for full resolution.</section><article id="grid"></article>
<h1>Model views</h1><article id="model"></article>
<footer>Captured in Chrome at 2560 × 1440. <a href="fidelity.md">Read the measurement notes ↗</a></footer>
<script>
const spaces=DATA,$=id=>document.getElementById(id),buttons=[...document.querySelectorAll('button')]
let style=0,view=0,room=24
spaces.forEach((r,i)=>$('room').add(new Option(String(i+1).padStart(2,'0')+'  /  '+r.name)))
function refresh(){
 let r=spaces[room],path=i=>'gallery/'+style+'-'+view+'-'+i+'.jpg'
 $('room').selectedIndex=room;$('pose').selectedIndex=view
 $('file').href=$('hero').src=path(room);$('name').textContent=r.name;$('span').textContent='≈ '+r.metres.join(' × ')+' m'
 $('pin').style.left=r.pose[0]/7.36+'%';$('pin').style.top=r.pose[1]/10.94+'%'
 buttons.forEach((b,i)=>b.classList.toggle('active',style===i))
 $('grid').innerHTML=spaces.map((s,i)=>'<figure onclick="choose('+i+')"><img loading="lazy" class="'+(room===i?'chosen':'')+'" src="'+path(i)+'"><figcaption>'+s.name+'</figcaption></figure>').join('')
 $('model').innerHTML=[1,2,3].map(i=>'<a href="gallery/model'+style+'-'+i+'.jpg"><img loading="lazy" src="gallery/model'+style+'-'+i+'.jpg"></a>').join('')
}
function choose(i){room=i;refresh();scrollTo(0,0)}
buttons.forEach((b,i)=>b.onclick=()=>{style=i;refresh()})
$('pose').onchange=e=>{view=e.target.selectedIndex;refresh()}
$('room').onchange=e=>choose(e.target.selectedIndex)
onkeydown=e=>{if(e.target.tagName!=='SELECT'&&['ArrowLeft','ArrowRight'].includes(e.key))choose((room+(e.key==='ArrowLeft'?26:1))%27)}
refresh()
</script></html>"""
Path('gallery.html').write_text(html.replace('DATA',json.dumps(rooms)))
