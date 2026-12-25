"""Keep PDF reference URIs relative to the edition. Requires PyMuPDF."""
from pathlib import Path as P
import pymupdf as pdf
from urllib.parse import urlparse,unquote
import os,re
doc=pdf.open('reference.pdf')
assert len([r for r in doc.get_toc() if r[0]==1])==17
links=0
for page in doc:
 for link in page.get_links():
  x=link['xref']
  _,v=doc.xref_get_key(x,'A/URI')
  if not v.startswith('file:'):continue
  url=urlparse(v)
  p=P(unquote(url.path))
  assert p.exists(),p
  rel=os.path.relpath(p,P.cwd())
  if url.fragment:rel+='#'+url.fragment
  doc.xref_set_key(x,'A/URI',pdf.get_pdf_str(rel))
  links+=1
doc.save('reference-new.pdf',garbage=4,deflate=True)
doc.close()
os.replace('reference-new.pdf','reference.pdf')
doc=pdf.open('reference.pdf')
assert all('file:///Users/' not in doc.xref_object(i) for i in range(1,doc.xref_length()))
print(len(doc),'pages',links,'relative references')
