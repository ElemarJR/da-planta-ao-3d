"""Render the architecture sources with only the Python standard library."""
from pathlib import Path
import json,html,re
from xml.etree import ElementTree as ET
def draw(x):
 title=x['title'];seq=x['kind']=='sequência'; rows=x['rows']; h=130+len(rows)*(57 if seq else 76)
 navy='#103a3a';teal='#126f63';brown='#8d4825';sand='#f9ecde'
 parts=[f'<svg xmlns="http://www.w3.org/2000/svg" width="1050" height="{h}" viewBox="0 0 1050 {h}" role="img"><title>{html.escape(title)}</title><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path fill="{teal}" d="M0 0L7 3.5L0 7Z"/></marker></defs><rect width="1050" height="{h}" rx="14" fill="#f5f7f4"/>']
 def txt(a,b,s,c=navy,size=20,bold=500,anchor='middle'):
  parts.append(f'<text x="{a}" y="{b}" fill="{c}" font-family="Arial,sans-serif" font-size="{size}" font-weight="{bold}" text-anchor="{anchor}">{html.escape(s)}</text>')
 def line(a,b,y):parts.append(f'<path d="M{a} {y}H{b}" stroke="{teal}" stroke-width="2.4" marker-end="url(#arrow)"/>')
 def box(a,y,w,s,dark):
  parts.append(f'<rect x="{a-w/2}" y="{y}" width="{w}" height="54" rx="8" fill="{navy if dark else "#dcebe6"}"/>')
  txt(a,y+34,s,'white' if dark else navy,20,600)
 txt(26,42,x['id'],brown,22,700,'start');txt(96,42,title,navy,27,700,'start');txt(1020,41,x['kind'].upper(),teal,17,600,'end')
 if seq:
  assert len(rows[0])==4
  for a,s in enumerate(rows[0]):
   k=135+260*a;box(k,66,229,s,True);parts.append(f'<path d="M{k} 120V{h-53}" stroke="#90aaa4" stroke-width="2" stroke-dasharray="5 4"/>')
  for j,(s,) in enumerate(rows[1:]):
   assert re.fullmatch('[0-3]{2} .+',s) and s[0]!=s[1]
   a,b=[135+260*int(z) for z in s[:2]];y=164+j*57;m=(a+b)/2
   line(a,b,y);width=min(500,len(s[3:])*10.5+27)
   parts.append(f'<rect x="{m-width/2}" y="{y-32}" width="{width}" height="27" fill="#f5f7f4"/>')
   txt(m,y-12,s[3:],navy,18,500)
 else:
  for i,row in enumerate(rows):
   assert len(row)==5
   y=69+i*76
   for j,s in enumerate(row):
    k=134+195.5*j
    if j%2:line(k-72,k+72,y+35);txt(k,y+24,s,teal,17,600)
    else:box(k,y,222,s,j==2)
 legend='Tempo de cima para baixo   •   seta = chamada, sinal ou retorno' if seq else ('Seta = transição ou ação indicada   •   estados repetidos representam o mesmo controle' if x['kind']=='estado' else 'Leia cada linha da esquerda para a direita   •   o verbo ou dado indica a relação')
 txt(26,h-20,legend,brown,17,500,'start')
 s=''.join(parts)+'</svg>'; ET.fromstring(s);return s
if __name__=='__main__':
 index=['# Figuras • guia de reprodução','Para leitores das vistas. Cada figura responde à pergunta do capítulo indicado. Mesmos nomes designam a mesma unidade dentro de uma vista. A caixa central destaca um elo, sem sugerir propriedade. Em sequências cada coluna representa um participante lógico. As setas de estratégia são inferências. As demais representam a implementação ou abstrações de seu estado. [Instruções](../tools/README.md).']
 for f in sorted(Path('diagrams').glob('F*.json')):
  x=json.loads(f.read_text());assert x['id']==f.stem
  f.with_suffix('.svg').write_text(draw(x))
  doc=next(Path('.').glob(x['doc']+'-*.md'))
  refs=' · '.join(f'[{p}](../../../{p})' for p in x['refs'])
  index.extend([f"## {f.stem} · {x['title']}",f"[Vista {x['doc']}](../{doc}) · [Fonte]({f.name}) · [Imagem]({f.stem}.svg) · {x['kind']}",x['note'],refs])
 Path('diagrams/README.md').write_text('\n\n'.join(index)+'\n')
