"""Crosswalk rows. One row per ADR. Numbers refer to physical lines of brief.md."""
import csv,re
from pathlib import Path as P
data="""53-74 1 1 1,6 7 3 1 1 01 assumptions.md escala
103-119 1 1 1 12 3 1 1 03 architecture1.md rejeição
103-119 1 1 1,6 7 3 4 1 03 architecture4.md limites
429-447 1 1,7 1,6,7 7 3 12 1 02 model.py:72-77 contrato
448-472 1 1 2 8 3 10 6 03 verify.py máscara
37-38 5 4,5 5,7 9 1 3 2 07 PLAN.md:1 backend
494-519 4 2,4 7 5 2 3 2 05 scene.js:704-708 fusão
127-157 2 1,2 7 5 6 4 1 05 scene.js:363-435 mobiliário
127-157 2 2 7 12 6 5 5 10 history/baseline/assets.md padrões
494-519 2 2,5 3,8 8 1 9 5 06 atmosphere.js:1-15 mapas
162-182 2 2,7 9 5 2 3 2 05 scene.js:35-58 shader
162-199 2 2,4 9 6 6 5 4 05 scene.js:704-740 sombras
162-182 2 2,4 9 5 1 5 1 05 daylight.js luz-natural
305-328 3 2,3 5,9 6 6 2 2 05 scene.js:686-703 luminárias
162-182 2 2,4 8 6 2 5 4 05 atmosphere.js:16-61 profundidade
162-182 2 2 10 12 2 6 2 10 history/r6/mirrors.js exclusividade
162-182 2 2,4 10 6 2 6 4 05 mirrors.js reflexos
127-157 2 2 11 12 2 6 2 10 history/r8/atmosphere.js:13-14 panorama
43-48 2 2 11 5 2 6 2 05 harbor.js paralaxe
216-227 2 2,3 5,9 6 6 3 2 05 scene.js:717-740 tratamentos
268-283 3 1,3 5,11 6 6 11 3 04 app.js:28-35 cortes
229-283 3 3 5 6 3 11 3 04 app.js:97-109 câmera
233-254 3 1,3 5,6 6 3 4 3 02 geometry.js:14-19 colisão
305-328 3 3 5,6 6 5 4 3 04 app.js:137-146 folha
284-304 1 1,3 5,6 6 4 2 1 04 app.js:110-128 registro
520-542 3 3,7 5 5 2 10 6 04 app.js:218-227 ciclo
351-366 3 2,3 5 6 7 6 3 04 app.js:147-161 tomadas
367-387 4 4 5,8 11 2 7 4 08 regression/quality.txt resolução
367-387 6 6 5,8 6 1 8 4 04 app.js:211-217 aquecimento
30-48 5 5,6 4 9 1 12 5 07 build.mjs incorporação
601-646 1 1,7 12 8 8 10 6 08 gate1.cjs implantação
773-834 4 4 12 11 8 7 4 09 benchmark.mjs relógios
773-834 4 8 12 11 8 8 4 09 check-retention.mjs retenção
543-575 1 1,2,3,4,7 12,13 8 8 10 6 08 cycle.sh rodadas
966-994 2 2,7 13 8 7 10 2 12 capture.mjs mídia
42-46 5 5,9 3,4 9 1 9 5 06 assets.md procedência
367-387 6 6 5 12 1 8 4 10 history/r4/app.js:166-178 ordem
429-447 1 1,3 1,5 7 4 2 1 02 model.py:44-76 identidade
103-125 1 1 7 7 1 1 1 05 scene.js:162-209 elevações
127-157 2 2 7 8 6 5 2 06 design.md interiores
305-328 3 3 5,6,7 6 6 4 3 04 app.js:167 visibilidade
162-182 2 2 7,9 5 6 3 2 05 scene.js:104-131 contato
127-157 2 2 11 12 2 6 2 10 history/baseline/scene.js:287-296 volumes
305-328 3 3 6 12 5 4 3 10 history/baseline/technical.md pivô
330-349 3 3 5 6 5 11 3 04 app.js:129-136 comandos
351-366 3 2,3 5 12 7 6 3 10 history/r8/app.js:36-65 tomada-alta
351-366 3 2,3 5 6 7 6 3 04 app.js:36-78 seção
835-853 4 7 5,12 5 8 10 6 04 app.js:227 controle
553-575 5 7 4,13 8 8 10 5 10 REPORT.md linhagem
162-182 2 2 9 12 2 5 2 10 history/r12/scene.js:588 teto"""
def path(f):
 a,_,b=f.partition(':')
 return '../../../'+a+('#L'+b.replace('-','-L') if b else '')
def group(a,t):return ' '.join(t+x for x in a.split(','))
rows=[['ADR','Estado','Motivação','Linhas brief','Prioridade','Qualidades','Blocos','Capítulo','Cenário','Risco','Mudança','Prova','Local','Mecanismo','Verificação']]
idx=['# Decisões e confirmação na revisão','Para revisores. Cada linha identifica uma decisão da revisão original e aponta para a evidência correspondente. A datação da motivação é a classificação do registro, distinta da confirmação da escolha. Rejected e Superseded referem-se a revisões anteriores. O bloco da matriz indica a responsabilidade equivalente na leitura atual. [Matriz completa](trace.csv) · [Lacunas](discrepancies.md)','|ID|Estado|Motivação|Evidência do mecanismo|','|---|---|---|---|']
with P('evidence/trace.csv').open(encoding='utf-8-sig') as f:
 metadata={row[0]:row[1:3] for row in list(csv.reader(f))[1:]}
tests=['architecture-current.md','visual-current.md','ux-current.md','performance-release.md','technical-current.md','switch-release.json','REPORT.md','retention.json','assets.md']
for n,l in enumerate(data.splitlines(),1):
 req,p,q,b,c,s,r,m,e,f,mechanism=l.split()
 adr='ADR-%03d'%n
 status,why=metadata[adr]
 test='REPORT.md' if status!='Accepted' else tests[int(q.split(',')[0])-1]
 rows.append([adr,status,why,req,'P'+p,group(q,'Q'),group(b,'B'),'%02d'%int(c),'S'+s,'R'+r,'M'+m,'E'+e,f,mechanism,test])
 idx.append(f'|<a id="{adr.lower()}"></a>{adr}|{status}|{why}|[{mechanism}]({path(f)})|')
P('evidence/decisions.md').write_text('\n\n'.join(idx[:2])+'\n\n'+'\n'.join(idx[2:])+'\n')
with open('evidence/trace.csv','w',encoding='utf-8-sig') as out:csv.writer(out).writerows(rows)
