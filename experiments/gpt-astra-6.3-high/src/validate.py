from pathlib import Path
from hashlib import sha256
from zipfile import ZipFile
import re,json,csv
for f in Path('.').glob('*.md'):
 for href in re.findall(r'\]\(([^)]+)\)',f.read_text()):
  if '://' not in href and not Path(href).exists():print('Missing local target',f,href)
with ZipFile('Forma-offline.zip') as z:
 for p in z.namelist():assert z.read(p)==Path(p).read_bytes()
print('Release',sha256(Path('index.html').read_bytes()).hexdigest())
for p in ['gallery','gallery-initial','pass2/gallery']:
 for k in range(3):
  for j in range(3):
   for i in range(27):assert Path(f'{p}/{k}-{j}-{i}.jpg').stat().st_size>5000
v=json.load(open('regression/final.json'))
assert not v['errors'] and len(v['rooms'])==27 and len(v['grid'])==9
for f in json.load(open('regression/access.txt')):
 assert not f['unreachable'] and not f['escape'] and f['gates']==[[False,True]]*14
assert all(len(r)==7 for r in csv.reader(open('matrix.csv')))
print('Release ZIP, gallery coverage, sampled interactions, matrix column count checked')
