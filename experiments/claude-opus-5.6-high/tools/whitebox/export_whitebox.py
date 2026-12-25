"""canonical model -> whitebox scene.txt (boxes + floor polygons)"""
import json,sys
m=json.load(open('model/apartment.json')); o=[]
b=lambda i,c,r,y0,y1:o.append(f"box {i} {c} {min(r[0],r[2]):.4f} {y0:.3f} {min(r[1],r[3]):.4f} {max(r[0],r[2]):.4f} {y1:.3f} {max(r[1],r[3]):.4f}")
H=m['heights']['slab_to_slab_clear']; wr=m['image']['world_rect']; o.append('world '+' '.join(map(str,wr)))
for w in m['walls']: b(w['id'],0 if w['kind']=='structural' else 1,w['rect'],0,H)
for d in m['doors']:
    b(d['id']+'_head',1,d['rect'],d['height'],H); h,t=d['hinge'],d['open_to']; e=.018
    b(d['id']+'_leaf',2,[min(h[0],t[0])-e*(h[0]==t[0]),min(h[1],t[1])-e*(h[1]==t[1]),max(h[0],t[0])+e*(h[0]==t[0]),max(h[1],t[1])+e*(h[1]==t[1])],0.01,d['height'])
for w in m['windows']:
    r=w['rect']; b(w['id']+'_head',1,r,w['head'],H)
    if w['sill']>0:b(w['id']+'_sill',1,r,0,w['sill'])
    g=[r[0],(r[1]+r[3])/2-.01,r[2],(r[1]+r[3])/2+.01] if w['axis']=='x' else [(r[0]+r[2])/2-.01,r[1],(r[0]+r[2])/2+.01,r[3]]
    b(w['id']+'_glass',3,g,w['sill'],w['head'])
for r in m['rails']:
    for a,c in zip(r['pts'],r['pts'][1:]): b(r['id'],4,[min(a[0],c[0])-.02,min(a[1],c[1])-.02,max(a[0],c[0])+.02,max(a[1],c[1])+.02],0,r['h'])
for l in m['low_elements']: b(l['id'],5,l['rect'],0,l['h'])
cls=dict(wood=7,stone=8,bath=10,dark_stone=9,stone_out=11,concrete=5,core=5)
for r in m['rooms']:
    for k,p in enumerate(r['polygons']): o.append(f"poly {r['id']}{k} {cls[r['floor']]} {len(p)} "+' '.join(f'{x} {z}' for x,z in p))
p=m['slab']['outline']; o.append(f"poly slab 6 {len(p)} "+' '.join(f'{x} {z}' for x,z in p))
for n,x,z,a in [('social',-6.5,10,110),('dining',8,9.5,215),('corridor',-3.9,3,180),('kitchen',4.3,0.2,60),('master',-3.9,-11.8,45),('suite2',-4.8,-2.3,300)]: o.append(f'view {n} {x} {z} {a} 80 0')
open(sys.argv[1],'w').write('\n'.join(o))
