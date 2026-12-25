from pathlib import Path as P
import base64,html,subprocess,re
docs=[P('README.md')]+sorted(P('.').glob('[0-9][0-9]-*.md'))
sections=[];toc=[]
for i,f in enumerate(docs):
 title=f.read_text().splitlines()[0][2:]
 if i==0:title='Guia de leitura'
 toc.append(f'<a href="#ch{i}">{html.escape(title)}</a>')
 md=f.read_text().split('\n\n[Guia]')[0]
 md=re.sub(r'\[Referência HTML\].*? · \[50 decisões', '[50 decisões',md)
 for j,target in enumerate(docs):md=md.replace(']('+target.name+')','](#ch'+str(j)+')')
 part=subprocess.check_output(['pandoc','--from=gfm','--to=html5','--syntax-highlighting=none','--id-prefix','v'+str(i)+'-'],input=md.encode()).decode()
 part=re.sub('href="#v[0-9]+-ch','href="#ch',part)
 def image(m):
  return 'src="data:image/svg+xml;base64,'+base64.b64encode(P(m[1]).read_bytes()).decode()+'"'
 part=re.sub(r'src="(diagrams/F\d+.svg)"',image,part)
 sections.append(f'<section id="ch{i}"><div class="label">FORMA 04 &nbsp; / &nbsp; R16 &nbsp; / &nbsp; {i:02d}</div>'+part+'</section>')
css=P('tools/style.css').read_text()
P('reference.html').write_text('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Forma 04 — Referência de arquitetura</title><style>'+css+'</style><body><nav><b>FORMA / 04</b><small>ARQUITETURA DE SOFTWARE</small>'+''.join(toc)+'</nav><main>'+''.join(sections)+'</main></body></html>')
