"""Map each substantive brief line to its nearest acceptance evidence."""
from pathlib import Path
import re,csv
arch=('model.py, model.json, geometry.js, scene.js','Trace, overlay, grid traversal and independent audit','fidelity.md, assumptions.md, architecture-release.md, regression/gate1.json','Pass at image resolution')
vis=('scene.js, app.js','Independent blind scoring and fixed poses','gallery.html, visual-release.md','Below visual threshold')
ux=('app.js, shell.html, geometry.js','Offline browser exercise and collision probes','ux-release.md, regression/final.json, regression/access.txt','Tested desktop')
perf=('benchmark.mjs, scene.js, app.js','Three warmed runs, GPU queries, heap checks','technical.md, performance-release.md, benchmark-release.json','M3 Pro pending')
tour=('app.js shot(), capture.mjs','Playback and independent motion review','tour.mp4, visual-release.md, regression/final.json','Operational, pacing below target')
general=('Project','Inspect release and four reviews','REPORT.md, PLAN.md, README.md','Partial')
dist=('index.html, build.mjs','Clean build and offline Chrome launch','technical.md, assets.md','Offline tested')
process=('Project','Phase and report inspection','PLAN.md, REPORT.md, architecture1.md, visual.md, technical.md, ux1.md','Documented, see limitations')
done=[arch,arch,arch,arch,vis,ux,ux,ux,ux,ux,tour,vis,perf,dist,general,vis,general,general]
files=['index.html','app.js, scene.js, geometry.js, build.mjs','model.json','projection.png, overlay.png, section450.png','model.py, capture.mjs, verify.py, gallery.py','design.md','assumptions.md','fidelity.md, architecture-release.md','gallery.html','tour.mp4, controls.mp4','performance-release.md','architecture-release.md, visual-release.md, ux-release.md, technical.md','benchmark.mjs, gate1.cjs, ux.cjs','assets.md','matrix.csv','README.md','REPORT.md']
ranges=[(1,general),(30,dist),(51,arch),(76,perf),(91,process),(101,arch),(127,vis),(216,ux),(351,tour),(367,perf),(389,process),(407,arch),(473,vis),(520,process),(601,arch),(647,vis),(723,ux),(773,perf),(835,process),(854,general)]
with open('matrix.csv','w',newline='',encoding='utf-8-sig') as out:
 w=csv.writer(out);w.writerow(['Brief line ID','Section','Original requirement or acceptance context','Implementation','Verification','Evidence','Status'])
 section=''
 for i,raw in enumerate(Path('brief.md').read_text().splitlines(),1):
  s=raw.strip()
  if not s or s.startswith('|'):continue
  if s.startswith('#'):
   section=s.strip('# ')
   if i>=899:j=int(section.split('.')[0])-1
   continue
  if s.endswith(':'):continue
  rule=[v for start,v in ranges if start<=i][-1]
  if 30<=i<51:
   if 'architectur' in s.lower():rule=arch
   elif 'visual' in s.lower():rule=vis
   elif 'performance' in s.lower():rule=perf
   elif 'fake' in s:rule=general
  if 127<=i<216 and ('Document' in s or 'switchable' in s):rule=process if 'Document' in s else ux
  if 229<=i<351 and any(x in s.lower() for x in ['clipping','dead ends','seamless','every mandatory','trackpad','smooth','comfortable','every room','immediately usable','high quality','convincing','precise']):rule=(*ux[:3],'Sampled, exhaustive proof unavailable')
  if 857<=i<877 and re.match(r'^\d+\.',s):rule=done[int(s.split('.')[0])-1]
  if i>=899:rule=(files[j],'Inspect delivered artifact and gate reports',files[j]+', REPORT.md','Present, see limitations' if j not in (0,5,8,9,10) else 'Partial acceptance')
  if ('explicit' in s.lower() and 'dimension' in s.lower()) or '1%' in s:rule=(*arch[:3],'No explicit dimensions')
  if 367<=i<389 and 'maximum-quality' in s.lower():rule=(*ux[:2],'app.js quality toggle','Checked buffer switch in regression/quality.txt')
  if i in (379,381):rule=(*perf[:3],"Fixed buffer, manual supersampling. No adaptive changes.")
  if s.startswith('4. All significant'):rule=(*arch[:3],'Documented')
  w.writerow([f'L{i:04}',section,s.removeprefix('- '),*rule])
