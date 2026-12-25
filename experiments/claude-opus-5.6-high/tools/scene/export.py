"""Assembles the full scene, packs lightmap charts, writes build/scene.bin (for the baker) and build/scene_rt.{json,bin} (for the browser)."""
import sys,os,json,struct,time; sys.path.insert(0,os.path.dirname(__file__))
import numpy as np
from geo import *; import arch,openings,interior; from materials import MATS,IDS
from arch import MODEL,ROOM,POLY,ZONEOF,GROUP,NG,GEXT
RES=int(os.environ.get('LMRES','2048')); PAD=2; NS=12
S=Scene(); t0=time.time()
arch.build(S); arch.lift_cars(S); arch.plinth(S); S.cls=5; openings.doors(S); openings.windows(S); S.cls=3; interior.all_rooms(S)
parts=S.parts; import collections; cnt=collections.Counter()
for p in parts: cnt[(p['room'],p['mat'])]+=len(p['f'])
if '-v' in sys.argv: print(cnt.most_common(45))
print('parts',len(parts),'tris',sum(len(p['f']) for p in parts),'verts',sum(len(p['v']) for p in parts),'%.1fs'%(time.time()-t0))
for p in parts: assert np.isfinite(p['v']).all() and np.isfinite(p['n']).all(),(p['mat'],p['room'])
# ---- zones, fixtures, slots
zones=[]; 
for r in MODEL['rooms']:
    if ZONEOF[r['id']] not in zones: zones.append(ZONEOF[r['id']])
zones.append('ext'); ZI={z:i for i,z in enumerate(zones)}; fx=S.fixtures; FI={f['id']:i for i,f in enumerate(fx)}
for f in fx: f['lm']=sum(e['lm'] for e in f['emit'])
gates={}
for d in MODEL['doors']: a,b=[ZONEOF.get(q,q) for q in d['zones']]; gates.setdefault((a,b),d['id']);gates.setdefault((b,a),d['id'])
for a,b in(('social','terrace'),): gates[(a,b)]=gates[(b,a)]='-'
for i in(1,2,3): gates[(f'suite{i}',f'balcony{i}')]=gates[(f'balcony{i}',f'suite{i}')]='-'
slots={}
for z in zones:
    own=sorted([i for i,f in enumerate(fx) if f['zone']==z],key=lambda i:-fx[i]['lm']); own=[(i,None) for i in own]; nb=[]
    for (a,b),g in gates.items():
        if a==z: nb+=[(i,g) for i,f in enumerate(fx) if f['zone']==b and f['lm']>300]
    nb.sort(key=lambda t:-fx[t[0]]['lm']); 
    if len(own)>NS: print('WARNING slots',z,len(own))
    slots[z]=(own+nb)[:NS]
print('fixtures',len(fx),{z:len(s) for z,s in slots.items()})
# ---- lightmap charts
def dirs(p): a,b,c=p['v'][p['f'][:,0]],p['v'][p['f'][:,1]],p['v'][p['f'][:,2]]; g=np.cross(b-a,c-a); k=np.abs(g).argmax(1); return k*2+(g[np.arange(len(g)),k]<0)
charts={'A':{},'B':{}}; newp=[]
for i,p in enumerate(parts):
    if not p['lm']: newp.append(p); continue
    at='A' if p['cls'] in(0,1,2,7) else 'B'; d=dirs(p)
    for k in range(6):
        f=p['f'][d==k]
        if not len(f): continue
        u,inv=np.unique(f,return_inverse=True); q={**p,'v':p['v'][u],'n':p['n'][u],'t':p['t'][u],'f':inv.reshape(-1,3).astype(np.int32)}
        if at=='B' and k==3 and q['v'][:,1].max()<.02: continue      # undersides touching the floor
        ax=k//2; uv=q['v'][:,[2,1]] if ax==0 else (q['v'][:,[0,2]] if ax==1 else q['v'][:,[0,1]]); q['p2']=uv; q['atlas']=at; key=(p['chart'],k) if p['chart'] is not None and at=='A' else ('p',i,k); charts[at].setdefault(key,[]).append(q); newp.append(q)
def pack(ch,res):
    items=[]
    for key,qs in ch.items():
        if key[0]!='p' and any(q['zone']=='ext' for q in qs):
            for q in qs: q['p2']=q['p2']*.30
        qs=sorted(qs,key=lambda q:q['p2'][:,0].min()); cl=[]
        for q in qs:
            lo,hi=q['p2'].min(0),q['p2'].max(0)
            if cl and lo[0]<cl[-1][1][0]+.35 and key[0]!='p': cl[-1][0]=np.minimum(cl[-1][0],lo);cl[-1][1]=np.maximum(cl[-1][1],hi);cl[-1][2].append(q)
            else: cl.append([lo,hi,[q]])
        items+=cl
    area=sum(float(np.prod(np.maximum(b-a,.02))) for a,b,_ in items); lo_,hi_=.005,.2
    def attempt(tx):
        R=[]
        for i,(a,b,_) in enumerate(items): w=int(np.ceil((b[0]-a[0])/tx))+1+2*PAD;h=int(np.ceil((b[1]-a[1])/tx))+1+2*PAD; rot=h>w; R.append((i,h if rot else w,w if rot else h,rot))
        R.sort(key=lambda r:(-r[2],-r[1])); sky=np.zeros(res,int); pos={}; import bisect
        shelves=[];y=0
        for i,w,h,rot in R:
            if w>res: return None
            for s in shelves:
                if s[2]+w<=res and h<=s[1]: pos[i]=(s[2],s[0],rot); s[2]+=w; break
            else:
                if y+h>res: return None
                shelves.append([y,h,w]); pos[i]=(0,y,rot); y+=h
        return pos
    for _ in range(14):
        m=(lo_+hi_)/2
        if attempt(m): hi_=m
        else: lo_=m
    pos=attempt(hi_)
    for i,(a,b,qs) in enumerate(items):
        x,y,rot=pos[i]
        for q in qs: uv=(q['p2']-a)/hi_; uv=uv[:,::-1] if rot else uv; q['uv2']=(uv+np.array([x+PAD+.5,y+PAD+.5])).astype(np.float32)
    print(f'atlas area {area:.0f} m2, {len(items)} charts, texel {hi_*100:.2f} cm'); return hi_
texel={k:pack(charts[k],RES) for k in'AB'}; parts=newp
# ---- probes: one per zone, several for the open plan
PR=[]; PZ={}
def addp(z,c,b): PZ.setdefault(z,[]).append(len(PR)); PR.append(dict(zone=z,c=[round(float(v),3) for v in c],b=[round(float(v),3) for v in b]))
for z in zones:
    if z in('ext','core','lifts'): continue
    x0,z0,x1,z1=POLY[z].bounds; h=ROOM[z]['ceiling_h']
    if z=='social':
        X,Z=arch.X,arch.Z
        addp(z,(X(165),1.5,Z(855)),(X(80),0,Z(771),X(270),2.8,Z(951))); addp(z,(X(385),1.5,Z(850)),(X(270),0,Z(737),X(500),2.8,Z(951))); addp(z,(X(600),1.5,Z(870)),(X(480),0,Z(745),X(704),2.8,Z(951))); addp(z,(X(530),1.5,Z(680)),(X(467),0,Z(583),X(704),2.8,Z(760))); continue
    if z=='corridor': addp(z,(arch.X(228),1.5,arch.Z(480)),(x0,0,z0,x1,h,z1)); addp(z,(arch.X(310),1.5,arch.Z(335)),(x0,0,z0,x1,h,arch.Z(357))); continue
    if z=='laundry': addp(z,(arch.X(500),1.5,arch.Z(332)),(x0,0,z0,x1,h,z1)); continue
    c=POLY[z].representative_point(); addp(z,(c.x,1.5 if ROOM[z]['kind']!='outdoor' else 1.2,c.y),(x0,0,z0,x1,h,z1))
def probe(p):
    L=PZ.get(p['zone'] if p['zone'] not in('lifts',) else 'social')
    if not L: return 255
    c=(p['v'].min(0)+p['v'].max(0))/2; return min(L,key=lambda i:abs(PR[i]['c'][0]-c[0])+abs(PR[i]['c'][2]-c[2]))
# ---- group for run time
KIND=lambda p:'glass' if p['cls']==8 else ('mirror' if p['cls']==9 else ('A' if p.get('atlas')=='A' else 'B' if p.get('atlas')=='B' else 'V'))
furn=lambda p:not p['fixed'] and p['cls'] in(3,4,9) or (not p['fixed'] and p['cls']==8 and p['wall']==0 and p['room']!='ext')
SPLIT=lambda p:p['room'] if p['zone'] in('social','corridor') else p['zone']
G={}
def cell(p):
    if p['zone']=='social' and p['dyn'] is None: c=(p['v'].min(0)+p['v'].max(0))/2; return f"social{0 if c[0]<arch.X(262) else 1 if c[0]<arch.X(500) else 2}{'a' if c[2]>arch.Z(745) else 'b'}"
    return p['zone']
for p in parts: G.setdefault((p['dyn'] or '',cell(p),KIND(p),'f' if furn(p) else 'c' if p['cls']==2 or p['fx'] and p['fx'].startswith('cove') else 'a'),[]).append(p)
bv,bn,bz=[],[],[]; vcount=0; blob=bytearray(); groups=[]; occ=dict(v=[],f=[],m=[],fl=[]); ov=0; lmt={'A':[],'B':[]}
def put(a): 
    while len(blob)%4: blob.append(0)
    o=len(blob); blob.extend(a.tobytes()); return o
def inset(v,n,f):
    c=v[f].mean(1); s=np.zeros_like(v);k=np.zeros(len(v))
    for j in range(3): np.add.at(s,f[:,j],c); np.add.at(k,f[:,j],1)
    return v+.25*(s/np.maximum(k,1)[:,None]-v)+n*.003
for (dyn,cl,kind,fu),ps in sorted(G.items(),key=lambda t:str(t[0])):
    V=np.concatenate([p['v'] for p in ps]);N=np.concatenate([p['n'] for p in ps]);T=np.concatenate([p['t'] for p in ps]); o=np.cumsum([0]+[len(p['v']) for p in ps]); F=np.concatenate([p['f']+o[i] for i,p in enumerate(ps)])
    ids=np.concatenate([np.tile(np.array([ZI[p['zone']],IDS[p['mat']],(FI[p['fx']]+1) if p['fx'] else 0,p['wall'],p['cls'],probe(p),0,0],np.uint8),(len(p['v']),1)) for p in ps])
    g=dict(dyn=dyn or None,cell=cl,kind=kind,furn=fu=='f',ceil=fu=='c',nv=len(V),nf=len(F),bb=[round(float(v),3) for v in np.concatenate([V.min(0),V.max(0)])])
    d=next((d for d in openings.DYN if d['key']==dyn),None); W=[(V,N)]
    if d and d['type']=='door':   # local coordinates relative to hinge, closed = yaw
        def pose(a,sl):
            r=math.radians(a);c,s=math.cos(r),math.sin(r); R=np.array([[c,0,s],[0,1,0],[-s,0,c]],np.float32); h=np.array([d['hinge'][0],0,d['hinge'][1]],np.float32); return (V-h)@R.T+h+np.array([sl[0],0,sl[1]],np.float32),N@R.T
        W=[(V,N),pose(d['swing'],d['slide'] or (0,0))]
    if d and d['type']=='win': W=[(V,N),(V+np.array([d['slide'][0],0,d['slide'][1]],np.float32),N)]
    if d and d['type']=='cover':
        V2=np.concatenate([p['morph'].v for p in ps]);N2=np.concatenate([p['morph'].n for p in ps]); W=[(V,N),(V2,N2)]; g['pos2']=put(V2.astype(np.float32)); g['nor2']=put((np.clip(np.c_[N2,np.zeros(len(N2))],-1,1)*127).round().astype(np.int8))
    g['pos']=put(V.astype(np.float32)); g['nor']=put((np.clip(np.c_[N,np.zeros(len(N))],-1,1)*127).round().astype(np.int8)); g['uv']=put(T.astype(np.float32)); g['ids']=put(ids); g['idx']=put(F.astype(np.uint32))
    if kind in'AB' and len(kind)==1:
        U=np.concatenate([p['uv2'] for p in ps]); g['uv2']=put((U/RES).astype(np.float32)); z=ids[:,0]; lmt[kind].append((V[F],N[F],U[F],z[F[:,0]],np.array([1 if fu=='f' else 0]*len(F))))
    elif kind=='V':
        g['vb']=vcount; g['vb2']=vcount+len(V) if len(W)>1 else vcount
        for v,n in W: bv.append(inset(v,n,F));bn.append(n);bz.append(ids[:,0]); vcount+=len(v)
    groups.append(g)
    # occluders use the "open" state
    ex=np.isin(ids[:,1],[IDS['glow'],IDS['shade'],IDS['alabaster'],IDS['water']])
    if kind!='glass' and dyn!='plinth':
        v,n=W[-1]; ff=F[~ex[F[:,0]]]; occ['v'].append(v);occ['f'].append(ff+ov);occ['m'].append(ids[ff[:,0],1]); fl=(2 if fu=='f' else 0)+(4*(ids[ff[:,0],4]==2)); fl=np.broadcast_to(np.asarray(fl,np.int32),(len(ff),)).copy(); fl=np.where(np.isin(ids[ff[:,0],1],[IDS['sheer'],IDS['leaf'],IDS['leaf_light']]),fl|8,fl); occ['fl'].append(fl); ov+=len(v)
# collision geometry comes from the canonical model + furniture footprints
rt=dict(res=RES,texel=texel,zones=zones,rooms=MODEL['rooms'],materials=[dict(name=k,**v) for k,v in MATS.items()],textures=json.load(open('assets_src/tex/meta.json')),fixtures=fx,slots={z:[(i,g) for i,g in s] for z,s in slots.items()},probes=PR,dyn=openings.DYN,mirrors=S.mirrors,colliders=S.colliders,groups=groups,walls=MODEL['walls'],windows=MODEL['windows'],doors=MODEL['doors'],rails=MODEL['rails'],low=MODEL['low_elements'],image=MODEL['image'],slab=MODEL['slab'],wallgroups=GROUP,wallext=GEXT,ng=NG,totals=MODEL['totals'],north=MODEL['north'],coords=MODEL['coordinate_system'],bbq=MODEL['bbq_firebox'],vcount=vcount,ns=NS,topology=MODEL['topology'],core=MODEL['core'])
json.dump(rt,open('build/scene_rt.json','w'),separators=(',',':'),default=lambda o:o.item() if hasattr(o,'item') else o.tolist()); open('build/scene_rt.bin','wb').write(blob)
# ---- baker input
texm={m['name']:m['mean'] for m in rt['textures']}
def lin(h): c=np.array([int(h[i:i+2],16)/255 for i in(0,2,4)]); return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
alb=np.array([np.clip(np.array(texm[m['layer']])*lin(m['tint'])*(1 if not m['metal'] else .75),0,.92) for m in MATS.values()],np.float32)
with open('build/scene.bin','wb') as f:
    w=lambda a:f.write(np.ascontiguousarray(a).tobytes()); I=lambda *a:f.write(struct.pack('<%di'%len(a),*a))
    v=np.concatenate(occ['v']).astype(np.float32);ff=np.concatenate(occ['f']).astype(np.uint32);mm=np.concatenate(occ['m']).astype(np.int32);fl=np.concatenate(occ['fl']).astype(np.int32)
    I(0x4150544f,len(v),len(ff),len(alb),len(zones),NS); w(v);w(ff);w(mm);w(fl);w(alb)
    for a in'AB':
        P=np.concatenate([t[0] for t in lmt[a]]).astype(np.float32);N=np.concatenate([t[1] for t in lmt[a]]).astype(np.float32);U=np.concatenate([t[2] for t in lmt[a]]).astype(np.float32);z=np.concatenate([t[3] for t in lmt[a]]).astype(np.int32); I(RES,len(P)); w(P);w(N);w(U);w(z)
    V=np.concatenate(bv).astype(np.float32);N=np.concatenate(bn).astype(np.float32);z=np.concatenate(bz).astype(np.int32); I(len(V)); w(V);w(N);w(z)
    # emitters: type,p,p1,d,r,h,cone,lm ; fixtures -> ranges
    T=dict(spot=0,line=1,shade=2,sphere=3); E=[];FR=[]
    for q in fx:
        FR.append((len(E),len(q['emit'])))
        for e in q['emit']: p=e['p'];p1=e.get('p1',p);d=np.array(e.get('d',(0,-1,0)),float);d/=max(np.linalg.norm(d),1e-9);E.append([T[e['t']],*p,*p1,*d,e.get('r',.03),e.get('h',0),e.get('cone',90),e['lm']])
    I(len(E)); w(np.array(E,np.float32)); I(len(FR)); w(np.array(FR,np.int32)); sl=-np.ones((len(zones),NS),np.int32)
    for z,s in slots.items():
        for k,(i,g) in enumerate(s): sl[ZI[z],k]=i
    w(sl); WN=[[w_['rect'][0],w_['sill'],w_['rect'][1],w_['rect'][2],w_['head'],w_['rect'][3],0 if w_['axis']=='x' else 1] for w_ in MODEL['windows']]; I(len(WN)); w(np.array(WN,np.float32))
json.dump(dict(zones=zones,vcount=vcount,res=RES),open('build/bake_meta.json','w'))
print('groups',len(groups),'rt bin %.1f MB'%(len(blob)/1e6),'vertex-baked',vcount,'occ tris',len(ff),'probes',len(PR),'%.1fs'%(time.time()-t0))
