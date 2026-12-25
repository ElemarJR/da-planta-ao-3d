"""Builds model/apartment.json (metres) from plan_trace.py and runs structural self-checks."""
import json,sys,os
from shapely.geometry import box,Polygon
from shapely.ops import unary_union
sys.path.insert(0,os.path.dirname(__file__)); import plan_trace as T
S=T.SCALE_M_PER_PX; OX,OY=T.ORIGIN_PX
def P(p): return [round((p[0]-OX)*S,4),round((p[1]-OY)*S,4)]
def R(r): a=P(r[:2]);b=P(r[2:]); return a+b
H_SLAB=2.85; DOOR_H=2.40; WIN_HEAD=2.45
rooms=[]
allwalls=unary_union([box(*r) for r in {**T.STRUCT,**T.WALLS}.values()])
def area(r):
    g=unary_union([box(*x) for x in r['parts']])
    for c in r.get('cut',[]): g=g.difference(box(*c))
    for c in r.get('extra',[]): g=g.union(box(*c))
    return g.difference(allwalls).buffer(0)
polys={r['id']:area(r) for r in T.ROOMS}
polys['social']=polys['social'].difference(polys['gourmet'].buffer(1e-6)).buffer(0)
polys['corridor']=polys['corridor'].difference(polys['study'].buffer(1e-6)).buffer(0)
def rings(g):
    gs=[g] if g.geom_type=='Polygon' else sorted([x for x in g.geoms if x.area>4],key=lambda x:-x.area)
    return [[P(c) for c in x.exterior.coords[:-1]] for x in gs]
for r in T.ROOMS:
    g=polys[r['id']]; x0,y0,x1,y1=g.bounds
    c=g.representative_point()
    rooms.append(dict(id=r['id'],name=r['name'],kind=r['kind'],floor=r['floor'],ceiling_h=r['h'],group=r.get('sub'),polygons=rings(g),
      area_m2=round(g.area*S*S,2),bbox=R((x0,y0,x1,y1)),anchor=P((c.x,c.y)),navigable=r['kind']!='core'))
walls=[dict(id=k,rect=R(v),y0=0,y1=H_SLAB,kind='structural') for k,v in T.STRUCT.items()]+[dict(id=k,rect=R(v),y0=0,y1=H_SLAB,kind='partition') for k,v in T.WALLS.items()]
doors=[]
for d in T.DOORS:
    e={**{k:v for k,v in d.items() if k not in('rect','hinge','shut_to','open_to')},'rect':R(d['rect']),'hinge':P(d['hinge']),'shut_to':P(d['shut_to']),'open_to':P(d['open_to']),'height':DOOR_H,'default':d.get('default','open'),'leaf':d.get('leaf','wood')}
    w=max(d['rect'][2]-d['rect'][0],0); h=d['rect'][3]-d['rect'][1]; ax='x' if (abs(d['shut_to'][0]-d['hinge'][0])>abs(d['shut_to'][1]-d['hinge'][1])) else 'z'
    e['axis']=ax; e['clear_width']=round((w if ax=='x' else h)*S,3); doors.append(e)
wins=[]
for w in T.WINDOWS:
    r=w['rect']; ax='x' if r[2]-r[0]>r[3]-r[1] else 'z'
    wins.append({**w,'rect':R(r),'axis':ax,'head':WIN_HEAD if w['type']!='fixed' else 2.75,'width':round(max(r[2]-r[0],r[3]-r[1])*S,3),'open':w.get('open',False)})
slab=unary_union([box(*r) for r in T.SLABS]+[g for g in polys.values()]+[allwalls]+[box(*d['rect']) for d in T.DOORS]+[box(*w['rect']) for w in T.WINDOWS]+[box(*s) for s in T.SHAFTS.values()]+[box(*l['rect']) for l in T.LOW.values()]).buffer(1.5,join_style=2).buffer(-1.5,join_style=2)
env=unary_union([g for k,g in polys.items() if k not in('core','lifts','tech')])
model=dict(schema='apartment/1.0',title='Residence, 4 suites',
 coordinate_system=dict(units='metre',x='plan right',y='up, 0 = finished floor',z='plan down',origin_px=list(T.ORIGIN_PX),m_per_px=S,handedness='right'),
 scale=dict(value_m_per_px=S,basis='60x120 cm floor-tile module: 23.50 px x 47.0 px',status='geometrically derived, one inferred constant'),
 north=dict(plan_direction='down',vector=[0,1],status='inferred'),
 heights=dict(slab_to_slab_clear=H_SLAB,door=DOOR_H,window_head=WIN_HEAD,slab_thickness=0.22,rail=1.10,status='inferred'),
 rooms=rooms,walls=walls,doors=doors,windows=wins,rails=[dict(id=r['id'],pts=[P(p) for p in r['pts']],h=1.10) for r in T.RAILS],
 low_elements=[dict(id=k,rect=R(v['rect']),h=v['h'],kind=v['kind']) for k,v in T.LOW.items()],
  bbq_firebox=R(T.BBQ_FIREBOX),shafts=[dict(id=k,rect=R(v)) for k,v in T.SHAFTS.items()],core={k:R(v) for k,v in T.CORE.items()},
 slab=dict(outline=[P(c) for c in (slab if slab.geom_type=='Polygon' else max(slab.geoms,key=lambda g:g.area)).exterior.coords[:-1]],area_m2=round(slab.area*S*S,2)),
 drawn_furniture={k:R(v) for k,v in T.FURN_PLAN.items()},
 image=dict(file='original_plan.png',size=[736,1094],world_rect=R((0,0,736,1094))),
 totals=dict(net_interior_m2=round(sum(r['area_m2'] for r in rooms if r['kind'] not in('core','outdoor')),2),outdoor_m2=round(sum(r['area_m2'] for r in rooms if r['kind']=='outdoor'),2)))
# topology from doors + open adjacency
adj=[dict(a=d['zones'][0],b=d['zones'][1],via=d['id']) for d in doors]
for a,b,v in [('social','gourmet','open plan'),('corridor','study','open niche'),('social','terrace','W18'),('suite1','balcony1','W03'),('suite2','balcony2','W04'),('suite3','balcony3','W05'),('laundry','tech','W12')]: adj.append(dict(a=a,b=b,via=v))
model['topology']=adj
json.dump(model,open('model/apartment.json','w'),indent=1)
# self checks
bad=0
ids=[r['id'] for r in rooms]
for i,a in enumerate(ids):
    for b in ids[i+1:]:
        o=polys[a].intersection(polys[b]).area
        if o>2: print('OVERLAP',a,b,o); bad+=1
    if polys[a].geom_type!='Polygon' and len([x for x in polys[a].geoms if x.area>4])>1 and a!='lifts': print('SPLIT',a,[round(x.area) for x in polys[a].geoms]); bad+=1
used=unary_union(list(polys.values())+[allwalls]+[box(*d['rect']) for d in T.DOORS]+[box(*w['rect']) for w in T.WINDOWS]+[box(*s) for s in list(T.SHAFTS.values())+[T.BBQ_FIREBOX]])
holes=[Polygon(i) for g in ([used] if used.geom_type=='Polygon' else used.geoms) for i in g.interiors]
for h in holes:
    if h.area>3: print('GAP',[round(v,1) for v in h.bounds],round(h.area,1)); bad+=1
seen={'social'}
while True:
    n={x['b'] for x in adj if x['a'] in seen}|{x['a'] for x in adj if x['b'] in seen}
    if n<=seen: break
    seen|=n
print('unreachable',set(ids)-seen,'issues',bad); print(model['totals'],'slab',model['slab']['area_m2'],'bbox',[round(v*S,2) for v in slab.bounds])
for r in rooms: print(f"{r['id']:13s}{r['area_m2']:7.2f}  {r['bbox'][2]-r['bbox'][0]:.2f} x {r['bbox'][3]-r['bbox'][1]:.2f}")
