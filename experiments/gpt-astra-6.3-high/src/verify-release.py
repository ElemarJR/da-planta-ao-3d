from pathlib import Path
from hashlib import sha256
from PIL import Image
from zipfile import ZipFile
import json,re,subprocess
def doc(file):return json.loads(Path(file).read_text())
def digest(file):return sha256(Path(file).read_bytes()).hexdigest()
release=digest('index.html')
assert release==doc('gallery-check.json')['app']
assert digest('gallery.html')==doc('gallery-check.json')['gallery']
for f in ['benchmark-release','technical-check-release','timing-audit','retention','embedded','sections','mirror-check','switch-release','harbor-check','park-check','pedestal-check','views','cidade','lateral','motion-water','city-offline']:
 data=doc(f+'.json')
 if isinstance(data,dict) and 'sha256' in data:assert data['sha256']==release,f
with ZipFile('Forma-offline.zip') as bundle:
 assert set(bundle.namelist())=={'index.html','THREE-LICENSE','START.txt'}
 for f in bundle.namelist():assert bundle.read(f)==Path(f).read_bytes()
for f in ['architecture','ux','technical']:
 assert release in Path(f+'-current.md').read_text()
for f in [*Path('.').glob('*.md'),*Path('history').glob('r*/*-current.md'),Path('history/performance.md')]:
 for href in re.findall(r'\]\(([^)]+)\)',f.read_text()):
  if '://' not in href:assert (f.parent/href).exists(),(f,href)
for f in Path('gallery').glob('*.jpg'):
 with Image.open(f) as im:im.verify()
for f in ['tour.mp4','controls.mp4','lateral.mp4','cidade.mp4',*[str(f) for f in Path('gallery').glob('motion*.mp4')]]:
 stream=json.loads(subprocess.check_output(['ffprobe','-v','error','-of','json','-show_streams',f]))['streams'][0]
 assert stream['width']==1920 and stream['height']==1080
 print(f,stream['duration'],stream['nb_frames'])
for folder in Path('history').iterdir():
 if not folder.is_dir():continue
 for name in ['plan.png','model.json']:
  assert digest(folder/name)==digest(name),(folder,name)
assert not doc('comparison-check.json')['errors']
print('Archive, plan, model, linked reviews, gallery and video checks passed for',release)
