"""Architecture meshes generated ONLY from model/apartment.json."""
import json,math,numpy as np
from shapely.geometry import box as sbox,Polygon,Point
from shapely.ops import unary_union
from geo import *
MODEL=json.load(open('model/apartment.json')); S_=MODEL['coordinate_system']['m_per_px'];OX,OY=MODEL['coordinate_system']['origin_px']
X=lambda px:(px-OX)*S_
Z=lambda py:(py-OY)*S_
HS=MODEL['heights']['slab_to_slab_clear']
ROOM={r['id']:r for r in MODEL['rooms']}; POLY={k:unary_union([Polygon(p) for p in r['polygons']]) for k,r in ROOM.items()}
ZONEOF={k:(r['group'] or k) for k,r in ROOM.items()}
WALLU=unary_union([sbox(*w['rect']) for w in MODEL['walls']]).buffer(0)
OPEN=[dict(id=d['id'],rect=d['rect'],y0=0.,y1=d['height'],axis=d['axis'],zone=d['zones'][0],door=d) for d in MODEL['doors']]+[dict(id=w['id'],rect=w['rect'],y0=w['sill'],y1=w['head'],axis=w['axis'],zone=w['zone'],win=w) for w in MODEL['windows']]
# ---------------------------------------------------------------- material rules
def wallmat(room,ax,c,side,mid):
    """room id, axis of wall normal ('x'/'z'), plane coordinate, side (+1 normal toward +axis), segment midpoint"""
    if room in('bath1',): return 'tile_blue' if mid[0]<X(97) else 'floor_bath1w'
    if room=='bath2': return 'tile_clay' if mid[0]<X(97) else 'wall_white'
    if room=='bath3': return 'tile_green' if mid[0]<X(97) else 'wall_lime'
    if room in('master_bath','wc_a','wc_b'): return 'wall_travertine'
    if room=='staff_bath': return 'tile_white'
    if room=='lavabo': return 'wall_green' if (ax=='x' and side<0) or (ax=='z' and mid[0]>X(293)) else 'wall_lime_dark'
    if room=='lav_ante': return 'wall_lime_sand'
    if room=='cellar': return 'wall_dark'
    if room=='kitchen': return 'wall_travertine' if ax=='z' and side<0 else 'wall_lime'
    if room=='laundry': return 'tile_white' if ax=='z' and side>0 and mid[1]<Z(300) else 'wall_lime'
    if room=='gourmet': return 'wall_green' if ax=='z' and mid[1]<Z(600) else 'wall_lime'
    if room=='suite1': return 'wall_lime_blue' if ax=='z' and mid[1]<Z(200) else 'wall_lime'
    if room=='suite2': return 'wall_lime_clay' if ax=='z' and mid[1]>Z(540) else 'wall_lime'
    if room=='suite3': return 'wall_lime_navy' if ax=='z' and mid[1]>Z(740) else 'wall_lime'
    if room=='master': return 'wall_lime_sand' if ax=='z' and side<0 else 'wall_lime'
    if room in('service_hall','pantry','staff'): return 'wall_white' if room!='staff' else 'wall_lime_olive'
    if room in('core','lifts'): return 'cement' if room=='core' else 'bronze'
    if room=='linen': return 'wall_lime_sand'
    return 'wall_lime'
FLOORM=dict(stone='floor_stone',wood='floor_wood',bath='floor_bath',dark_stone='floor_dark',stone_out='floor_terrace',concrete='floor_concrete',core='floor_concrete')
def roomat(x,z):
    p=Point(x,z)
    for k,g in POLY.items():
        if g.contains(p): return k
    return None
def openat(x,z):
    for o in OPEN:
        r=o['rect']
        if r[0]-1e-4<=x<=r[2]+1e-4 and r[1]-1e-4<=z<=r[3]+1e-4: return o
    return None
# wall groups (walls chained through openings) for selective visibility
def groups():
    ids=[w['id'] for w in MODEL['walls']]; par={i:i for i in ids+[o['id'] for o in OPEN]}
    def f(a):
        while par[a]!=a:a=par[a]
        return a
    R={w['id']:w['rect'] for w in MODEL['walls']}
    for o in OPEN:
        r=o['rect']; i=0 if o['axis']=='x' else 1; j=1-i
        for k,w in R.items():
            touch=(abs(w[i+2]-r[i])<.06 or abs(w[i]-r[i+2])<.06) and min(w[j+2],r[j+2])-max(w[j],r[j])>.03
            if touch and (w[j+2]-w[j]<.62 or w[i+2]-w[i]<1.6): par[f(k)]=f(o['id'])
    roots=sorted({f(k) for k in par}); gi={r:n+1 for n,r in enumerate(roots)}; return {k:gi[f(k)] for k in par},len(roots)
GROUP,NG=groups(); GEXT={g:[0,0,0,0] for g in range(1,NG+1)}
def quad(ax,c,a,b,y0,y1,side):
    """vertical quad: plane axis=c, spanning a..b on the other horizontal axis"""
    e=.0012; a-=e;b+=e;y0-=e;y1+=e      # 1.2 mm overlap hides T-junction cracks
    if ax=='x': v=[[c,y0,a],[c,y0,b],[c,y1,b],[c,y1,a]]; n=[side,0,0]
    else: v=[[a,y0,c],[b,y0,c],[b,y1,c],[a,y1,c]]; n=[0,0,side]
    return Mesh(v,[n]*4,[[a,y0],[b,y0],[b,y1],[a,y1]],[[0,1,2],[0,2,3]]).fix()
def flat(poly,y,up,ouv=(0,0)):
    ms=[]
    for g in ([poly] if poly.geom_type=='Polygon' else poly.geoms):
        if g.area<1e-4: continue
        g=g.simplify(1e-4); P=np.array(g.exterior.coords[:-1]); hs=[np.array(i.coords[:-1]) for i in g.interiors]; A=np.concatenate([P]+hs); tri=earcut.triangulate_float64(A,np.cumsum([len(P)]+[len(h) for h in hs]).astype(np.uint32)).reshape(-1,3)
        ms.append(Mesh(np.stack([A[:,0],np.full(len(A),y),A[:,1]],1),np.tile([0,1. if up else -1.,0],(len(A),1)),A-np.array(ouv),tri))
    return join(ms).fix()
TILE0=(X(396.),Z(783.))
def swap(m): m.t=m.t[:,::-1].copy(); return m
CEIL={k:r['ceiling_h'] for k,r in ROOM.items()}
TRAYS=dict(social=[(92,795,246,935),(292,795,455,935),(515,768,690,890),(575,632,690,716)],master=[(262,66,410,172)]); LOWC=dict(social=2.70,gourmet=2.70,master=2.68)
def build(S):
    S.cls=0
    # ---- wall faces from the boundary of the wall union
    cuts={0:set(),1:set()}
    for g in list(POLY.values())+[sbox(*o['rect']) for o in OPEN]+[sbox(*w['rect']) for w in MODEL['walls']]:
        for gg in ([g] if g.geom_type=='Polygon' else g.geoms):
            for q in [gg.exterior]+list(gg.interiors):
                for a,b in q.coords: cuts[0].add(round(a,4));cuts[1].add(round(b,4))
    cuts={k:sorted(v) for k,v in cuts.items()}; edges={}; W=MODEL['walls']
    def wid(x,z,sx,sz):
        for w in W:
            r=w['rect']
            if r[0]-1e-3<=x-sx*.01<=r[2]+1e-3 and r[1]-1e-3<=z-sz*.01<=r[3]+1e-3: return GROUP[w['id']]
        return 0
    for g in ([WALLU] if WALLU.geom_type=='Polygon' else WALLU.geoms):
        for ring in [g.exterior]+list(g.interiors):
            c=list(ring.coords)
            for (x0,z0),(x1,z1) in zip(c,c[1:]):
                ax='x' if abs(x1-x0)<1e-6 else 'z'; k=1 if ax=='x' else 0; a,b=sorted((z0,z1) if ax=='x' else (x0,x1)); pl=x0 if ax=='x' else z0
                pts=[a]+[v for v in cuts[k] if a+1e-4<v<b-1e-4]+[b]
                for p,q in zip(pts,pts[1:]):
                    if q-p<1e-3: continue
                    m=(p+q)/2
                    for sd in(1,-1):
                        x,z=(pl+sd*.004,m) if ax=='x' else (m,pl+sd*.004)
                        if WALLU.contains(Point(x,z)): continue
                        o=openat(x,z); r=None if o else roomat(x,z); w=wid(pl if ax=='x' else m,m if ax=='x' else pl,sd if ax=='x' else 0,sd if ax=='z' else 0)
                        if o: key=(o['zone'],o['zone'],'op',o['y0'],o['y1'])
                        elif r: key=(r,ZONEOF[r],'rm',0.,HS)
                        elif any(sbox(*s['rect']).buffer(.02).contains(Point(x,z)) for s in MODEL['shafts']+[dict(rect=MODEL['bbq_firebox'])]): key=('shaft','social','sh',0.,HS)
                        else:
                            key=('ext','ext','ex',-.22,HS+.0); GEXT[w][{('x',1):0,('x',-1):1,('z',1):2,('z',-1):3}[(ax,sd)]]+=q-p
                        edges.setdefault((ax,round(pl,3),sd)+key+(w,),[]).append((p,q))
    S.skirt=[]
    for (ax,pl,sd,room,zone,typ,y0,y1,w),segs in edges.items():
        segs.sort(); mg=[list(segs[0])]
        for p,q in segs[1:]:
            if p-mg[-1][1]<1e-3: mg[-1][1]=q
            else: mg.append([p,q])
        for p,q in mg:
            mid=(pl,(p+q)/2) if ax=='x' else ((p+q)/2,pl)
            if typ=='sh': 
                if room=='shaft' and not (X(630)<mid[0]<X(668) and Z(580)<mid[1]<Z(613)): S.zone,S.room='social','shaft'; S.add(quad(ax,pl,p,q,y0,y1,sd),'poche',lm=False,wall=w); continue
                mat='black_metal'; S.zone,S.room='social','gourmet'
            elif typ=='ex': S.zone,S.room='ext','ext'; mat='facade'
            else:
                S.zone,S.room=ZONEOF.get(room,room),room; mat=wallmat(room,ax,pl,sd,mid)
                if typ=='op' and mat.startswith(('tile','wall_g','wall_d','wall_t')): mat='wall_lime' if room not in('master_bath','wc_a','wc_b') else mat
                if mat=='floor_bath1w': mat='wall_white'
            if room in('bath1','bath2','bath3') and ax=='z' and typ=='rm' and p<X(97)<q:   # tiled shower, painted dry side
                S.add(quad(ax,pl,p,X(97),y0,y1,sd),wallmat(room,ax,pl,sd,(X(60),mid[1])),lm=True,wall=w,chart=(room,ax,pl,sd)); m2=wallmat(room,ax,pl,sd,(X(120),mid[1])); S.add(quad(ax,pl,X(97),q,y0,y1,sd),'wall_white' if m2=='floor_bath1w' else m2,lm=True,wall=w,chart=(room,ax,pl,sd)); continue
            S.add(quad(ax,pl,p,q,y0,y1,sd),mat,lm=True,wall=w,chart=(room if typ!='op' else 'op%s'%round(p*50),ax,pl,sd))
            if typ=='rm' and ROOM[room]['kind'] not in('bath','core','outdoor') and room not in('cellar',): S.skirt.append((ax,pl,sd,p,q,room,w))
    # ---- lintels, sills, reveals
    for o in OPEN:
        r=o['rect']; ax='z' if o['axis']=='x' else 'x'; a,b=(r[0],r[2]) if ax=='z' else (r[1],r[3]); w=GROUP[o['id']]
        for pl,sd in(((r[1],-1),(r[3],1)) if ax=='z' else ((r[0],-1),(r[2],1))):
            m=(a+b)/2; x,z=(m,pl+sd*.03) if ax=='z' else (pl+sd*.03,m); rm=roomat(x,z)
            if rm: S.zone,S.room=ZONEOF[rm],rm; top=HS; mat=wallmat(rm,ax,pl,sd,(x,z)); mat='wall_white' if mat=='floor_bath1w' else mat; ch=(rm,ax,round(pl,3),sd)
            else: S.zone,S.room='ext','ext'; top=HS; mat='facade'; ch=('ext',ax,round(pl,3),sd)
            if top-o['y1']>.005: S.add(quad(ax,pl,a,b,o['y1'],top,sd),mat,lm=True,wall=w,chart=ch)
            if o['y0']>0: S.add(quad(ax,pl,a,b,0 if rm else -.22,o['y0'],sd),mat,lm=True,wall=w,chart=ch)
        S.zone,S.room=ZONEOF.get(o['zone'],o['zone']),o['zone']; R=sbox(*r)
        S.add(flat(R,o['y1'],False),'wall_lime' if 'door' not in o else 'freijo',lm=True,wall=w,chart=('sof',o['id']))
        if o['y0']>0: S.add(flat(R,o['y0'],True),'travertine',lm=True,wall=w,chart=('sil',o['id']))
        else:
            f=ROOM[o['zone']]['floor'] if o['zone'] in ROOM else 'stone'; f2=dict(D08='wood',D10='wood',D12='wood',D19='stone',D17='stone',D15='stone',D16='dark_stone',D09='wood',D11='wood',D13='wood').get(o['id'],f)
            S.cls=1; m=flat(R,0.,True,TILE0); S.add(swap(m) if f2=='wood' else m,FLOORM[f2],lm=True,chart=('thr',o['id'])); S.cls=0
    # ---- floors and ceilings
    for k,r in ROOM.items():
        g=POLY[k]; S.zone,S.room=ZONEOF[k],k; S.cls=1; mat=FLOORM[r['floor']]; mat={'bath1':'floor_bath1','bath2':'floor_bath2','bath3':'floor_bath3'}.get(k,mat)
        m=flat(g,0.,True,TILE0); S.add(swap(m) if r['floor']=='wood' else m,mat,lm=True,chart=('floor',ZONEOF[k]))
        S.cls=2; h=CEIL[k]
        if k in('core','lifts'): continue
        if k in LOWC or r['kind']=='outdoor':
            pass
        else: S.add(flat(g,h,False),'ceiling' if k!='cellar' else 'freijo',lm=True,chart=('ceil',k))
    # dropped ceilings with luminous trays
    for k in('social','master'):
        g=POLY[k] if k!='social' else unary_union([POLY['social'],POLY['gourmet']]).buffer(.001,join_style=2); S.zone,S.room=k,k; S.cls=2; lo=LOWC[k]; hi=HS
        T=[sbox(X(a),Z(b),X(c),Z(d)) for a,b,c,d in TRAYS[k]]; S.add(flat(g.difference(unary_union(T)),lo,False),'ceiling',lm=True,chart=('ceil',k))
        for i,t in enumerate(T):
            x0,z0,x1,z1=t.bounds; e=.12 # cove shelf hidden behind a lip
            S.add(flat(sbox(x0-e,z0-e,x1+e,z1+e),hi,False),'ceiling',lm=True,chart=('tray',k,i))
            for ax,c,a,b,sd in(('x',x0-e,z0-e,z1+e,1),('x',x1+e,z0-e,z1+e,-1),('z',z0-e,x0-e,x1+e,1),('z',z1+e,x0-e,x1+e,-1)): S.add(quad(ax,c,a,b,lo+.045,hi,sd),'ceiling',lm=True,chart=('tw',k,i,ax,c))
            for ax,c,a,b,sd in(('x',x0,z0,z1,1),('x',x1,z0,z1,-1),('z',z0,x0,x1,1),('z',z1,x0,x1,-1)): S.add(quad(ax,c,a,b,lo,lo+.045,sd),'ceiling',lm=True,chart=('tl',k,i,ax,c))
            S.add(flat(sbox(x0-e,z0-e,x1+e,z1+e).difference(t),lo+.045,True),'ceiling',lm=True,chart=('ts',k,i))
            for a,b,c,d in((x0-e*.6,z0,x0-e*.45,z1),(x1+e*.45,z0,x1+e*.6,z1),(x0,z0-e*.6,x1,z0-e*.45),(x0,z1+e*.45,x1,z1+e*.6)): S.add(box(a,lo+.047,b,c,lo+.055,d,0,0),'glow',lm=False,fx=f'cove_{k}_{i//2}')
            per=[((x0-e*.5,lo+.075,z0),(x0-e*.5,lo+.075,z1),(.45,.9,0)),((x1+e*.5,lo+.075,z0),(x1+e*.5,lo+.075,z1),(-.45,.9,0)),((x0,lo+.075,z0-e*.5),(x1,lo+.075,z0-e*.5),(0,.9,.45)),((x0,lo+.075,z1+e*.5),(x1,lo+.075,z1+e*.5),(0,.9,-.45))]
            nm={'social':['Living and TV ceiling cove','Living and TV ceiling cove','Dining and gourmet ceiling cove','Dining and gourmet ceiling cove'],'master':['Master bedroom cove']}[k][i]
            S.fixture(f'cove_{k}_{i//2}',nm,[dict(t='line',p=p,p1=q,d=d,lm=620*math.dist(p,q)) for p,q,d in per],kelvin=2800,on=True,anchor=[(x0+x1)/2,hi-.05,(z0+z1)/2])
    # ---- skirting
    S.cls=0
    for ax,pl,sd,p,q,room,w in S.skirt:
        if q-p<.05: continue
        S.zone,S.room=ZONEOF[room],room; t=.014; m=box(pl,0,p,pl+sd*t,.09,q,.003,1,.18) if ax=='x' else box(p,0,pl,q,.09,pl+sd*t,.003,1,.18); S.add(m,'skirting' if room not in('staff',) else 'lac_white',wall=w,cls=5)
    # ---- slabs, ledges, exterior
    S.zone,S.room='ext','ext'; ol=Polygon(MODEL['slab']['outline']); inner=unary_union(list(POLY.values())+[WALLU]+[sbox(*o['rect']) for o in OPEN]).buffer(0)
    S.cls=7; S.add(flat(ol.difference(inner.buffer(-.002)).buffer(0),-.006,True),'slab_edge',lm=True,chart=('ledge',)); S.add(extrude(MODEL['slab']['outline'],-.22,-.01,bev=0),'slab_edge')
    S.cls=2; S.add(flat(ol.difference(unary_union([POLY[k] for k in POLY if ROOM[k]['kind']!='outdoor']+[WALLU]).buffer(-.002)).buffer(0),HS,False),'ceiling',lm=True,chart=('soffit',)); S.add(extrude(MODEL['slab']['outline'],HS+.01,HS+.23,bev=0),'slab_edge')
    S.cls=6
    for l in MODEL['low_elements']:
        r=l['rect']
        if l['kind']=='pier': S.add(box(r[0],0,r[1],r[2],l['h'],r[3],.006,2,.25),'facade')
        else:
            S.add(box(r[0],0,r[1],r[2],.12,r[3],.004),'facade'); L=r[2]-r[0]>r[3]-r[1]; a,b=(r[0],r[2]) if L else (r[1],r[3]); n=int((b-a)/.11)
            for i in range(n):
                c=a+(i+.5)*(b-a)/n
                S.add((box(c-.012,.12,r[1]+.03,c+.012,l['h'],r[3]-.03,.002) if L else box(r[0]+.03,.12,c-.012,r[2]-.03,l['h'],c+.012,.002)),'bronze')
    for q in MODEL['rails']:
        for (x0,z0),(x1,z1) in zip(q['pts'],q['pts'][1:]):
            L=math.dist((x0,z0),(x1,z1)); yaw=-math.degrees(math.atan2(z1-z0,x1-x0))
            with S.at((x0+x1)/2,(z0+z1)/2,yaw):
                S.add(box(-L/2,1.06,-.025,L/2,1.10,.025,.006,2,.4),'black_metal'); S.add(box(-L/2,.03,-.012,L/2,.06,.012,.002,1,.4),'black_metal')
                k=max(1,int(L/1.3))
                for i in range(k+1): u=-L/2+L*i/k; S.add(box(u-.008 if i else u,.0,-.02,u+.008 if i<k else u,1.06,.02,.002,1,.4),'black_metal')
                S.add(box(-L/2,.07,-.005,L/2,1.05,.005,0,0),'glass',cls=8)
    # AC condensers (drawn)
    for i in range(1,5):
        r=MODEL['drawn_furniture'][f'ac{i}']; S.zone,S.room='ext','tech'
        with S.at((r[0]+r[2])/2,(r[1]+r[3])/2,90):
            w=r[3]-r[1];d=r[2]-r[0]; S.add(box(-w/2,.12,-d/2,w/2,.72,d/2,.012,2),'plastic_white'); S.add(cyl(.225,.012,28).rot('x',90).move(.08,.42,d/2),'black_metal')
            for k in range(1,6): S.add(tube(ellipse_ring(.04*k,24),.0025,5,True).rot('x',90).move(.08,.42,d/2+.02),'steel')
            for u in(-.3,.3): S.add(box(u-.03,0,-d/2,u+.03,.12,d/2,.004),'black_metal')
    # building core: lift car, landing, stair flights (common area)
    S.zone,S.room='core','core'; S.cls=6; c=MODEL['core']; l=c['lift']; st=c['stair']; w=.12
    S.add(box(l[0],0,l[3]-w,l[2],HS,l[3],0,0),'cement'); S.add(box(l[2]-w,0,l[1],l[2],HS,l[1]+.45,0,0),'cement'); S.add(box(l[2]-w,0,l[3]-.55,l[2],HS,l[3],0,0),'cement'); S.add(box(l[0]+.15,.02,l[1]+.15,l[2]-w-.08,.05,l[3]-w-.15,0,0),'wool_sand')
    r=c['stair_rail']; n=9; W_=(r[1]-st[1])
    for i in range(n):
        x0=r[0]+(r[2]-r[0])*i/n;x1=r[0]+(r[2]-r[0])*(i+1)/n; S.add(box(x0,0,st[1],x1,.17*(i+1),r[1],0,0),'cement'); S.add(box(x0,0,r[3],x1,.17*(2*n-i)-.0,st[3],0,0),'cement') if .17*(2*n-i)<HS else None
    S.add(box(r[0],0,r[1],r[2],1.0,r[3],.01),'cement')
def plinth(S):
    S.zone,S.room='ext','ext'; S.cls=11; S.dyn='plinth'; p=Polygon(MODEL['slab']['outline']).bounds; m=1.3; S.add(box(p[0]-m,-.85,p[1]-m,p[2]+m,-.225,p[3]+m,.02,2,.5),'walnut'); S.dyn=None
def ellipse_ring(r,n): t=np.linspace(0,2*PI,n,endpoint=False); return np.stack([r*np.cos(t),0*t,r*np.sin(t)],1).tolist()
def lift_cars(S):
    S.zone,S.room='lifts','lifts'; S.cls=5
    for (a,b,o0,o1) in((306.5,376.5,332,366),(382,452,392,426)):
        x0,x1=X(a)+.06,X(b)-.06; z0,z1=Z(653)+.08,Z(731)-.10
        S.add(box(x0,.0,z0,x1,.02,z1,0,0),'floor_dark'); S.add(box(x0+.12,.02,z0+.12,x1-.12,.028,z1-.12,.004),'wool_sand')
        for q in((x0,z0,x1,z0+.03),(x0,z0,x0+.03,z1),(x1-.03,z0,x1,z1)): S.add(box(q[0],.02,q[1],q[2],2.4,q[3],.002,1,.3),'walnut')
        S.add(box(x0,2.4,z0,x1,2.44,z1,0,0),'bronze',cls=2)
        A,B=X(o0),X(o1); m=(A+B)/2; zz=Z(731)-.03
        S.add(box(A-.12,0,zz-.035,m+.02,2.4,zz-.01,.003,1,.25,1),'bronze'); S.add(box(m-.02,0,zz-.005,B+.12,2.4,zz+.02,.003,1,.25,1),'bronze')
