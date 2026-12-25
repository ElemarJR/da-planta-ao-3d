"""Validate portable names, Markdown destinations, graph sources, evidence pins and trace keys."""
from pathlib import Path as P
import csv,hashlib,re,json
import sys
sys.dont_write_bytecode=True
from render import draw
from collections import Counter
from urllib.parse import unquote
files=['README','01-architecture-overview','02-system-context','03-architectural-drivers','04-solution-strategy','05-building-blocks','06-runtime-view','07-data-and-domain-model','08-production-pipeline','09-deployment-view','10-crosscutting-concepts','11-quality-attributes','12-architectural-decisions','13-risks-and-technical-debt','14-evolution-guide','15-architecture-assessment','16-glossary']
docs=[P(f+'.md') for f in files]
assert all(p.is_file() for p in docs)
root=P('../..');adrs=sorted((root/'ADRs').glob('ADR-*.md'))
ids=[p.name[:7] for p in adrs]
assert ids==['ADR-%03d'%i for i in range(1,51)]
text='\n'.join(p.read_text() for p in docs)
figs=sorted(P('diagrams').glob('F*.json'))
assert len(figs)==len(list(P('diagrams').glob('F*.svg')))==17
for i,f in enumerate(figs,1):
 x=json.loads(f.read_text())
 assert x['id']==f.stem==f'F{i:02}'
 assert draw(x)==f.with_suffix('.svg').read_text()
 assert f'diagrams/{f.stem}.svg' in docs[int(x['doc'])].read_text()
 assert all((root/r).exists() for r in x['refs'])
assert hashlib.sha256((root/'index.html').read_bytes()).hexdigest()==json.loads(P('evidence/probe.json').read_text())['build']
def validate(p):
 name,_,lines=p.partition('#')
 assert P(name).exists(),name
 if lines.startswith('L') and re.fullmatch(r'L\d+(-L\d+)?',lines):
  ns=list(map(int,re.findall(r'\d+',lines)))
  assert 0<ns[0]<=ns[-1]<=len(P(name).read_text().splitlines()),p
n=0
for p in P('.').rglob('*.md'):
 s=p.read_text()
 for dest in re.findall(r'\]\(([^)]+)\)',s):
  if dest.startswith(('http:','https:')):continue
  validate(str(p.parent/unquote(dest)));n+=1
 assert not set(re.findall(r'ADR-\d{3}',s))-set(ids),p
 assert not re.search(r'\[\[[^\]]+\]\([^)]+\)\]\(',s),p
for key,(chapter,limit) in {'Q':(11,9),'S':(6,8),'R':(13,12),'M':(14,6),'I':(14,6),'P':(3,6),'B':(5,13)}.items():
 found=Counter(map(int,re.findall(r'(?m)^(?:\*\*|## |- )?'+key+r'(\d+) ',docs[chapter].read_text())))
 assert found==Counter(range(1,limit+1)),(key,found)
with P('evidence/trace.csv').open(encoding='utf-8-sig') as f:rows=list(csv.reader(f))[1:]
assert [row[0] for row in rows]==ids
for row in rows:
 a,status,why,req,p,q,b,c,s,r,m,e,local,mechanism,test=row
 assert 1<=int(c)<=16
 assert 1<=int(req.split('-')[0])<=int(req.split('-')[1])<=len((root/'brief.md').read_text().splitlines())
 assert a in P('evidence/decisions.md').read_text()
 for token in ' '.join([p,q,b,s,r,m]).split():assert re.search(r'\b'+token+r'\b',text),token
 assert e in P('evidence/inventory.md').read_text()
 validate(str(root/local.replace(':','#L').replace('-L','-L')) if ':' not in local else str(root/local.split(':')[0])+'#L'+local.split(':')[1].replace('-','-L'))
 validate(str(root/test))
print('PASS',len(docs),'modules,',len(figs),'diagrams,',len(ids),'ADR mappings,',n,'local links')
