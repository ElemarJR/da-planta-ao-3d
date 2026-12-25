"""Mesh primitives + scene accumulator (numpy only). Right-handed, metres, +Y up. Triangles are auto-oriented to vertex normals."""
import numpy as np, math
import mapbox_earcut as earcut
rng=np.random.default_rng(20)
PI=math.pi
class Mesh:
    __slots__=('v','n','t','f')
    def __init__(s,v,n,t,f): s.v=np.asarray(v,np.float32).reshape(-1,3);s.n=np.asarray(n,np.float32).reshape(-1,3);s.t=np.asarray(t,np.float32).reshape(-1,2);s.f=np.asarray(f,np.int32).reshape(-1,3)
    def fix(s):
        l=np.linalg.norm(s.n,axis=1,keepdims=True); s.n=s.n/np.maximum(l,1e-9)
        a,b,c=s.v[s.f[:,0]],s.v[s.f[:,1]],s.v[s.f[:,2]]; g=np.cross(b-a,c-a); ar=np.linalg.norm(g,axis=1); k=(g*(s.n[s.f].sum(1))).sum(1)<0; s.f[k]=s.f[k][:,[0,2,1]]; s.f=s.f[ar>1e-10]; return s
    def move(s,x=0,y=0,z=0): s.v=s.v+np.array([x,y,z],np.float32); return s
    def rot(s,ax,deg):
        a=math.radians(deg);c,q=math.cos(a),math.sin(a); R={'x':[[1,0,0],[0,c,-q],[0,q,c]],'y':[[c,0,q],[0,1,0],[-q,0,c]],'z':[[c,-q,0],[q,c,0],[0,0,1]]}[ax]; R=np.array(R,np.float32); s.v=s.v@R.T; s.n=s.n@R.T; return s
    def scale(s,x,y,z): k=np.array([x,y,z],np.float32); s.v=s.v*k; s.n=s.n/k; return s.fix()
    def copy(s): return Mesh(s.v.copy(),s.n.copy(),s.t.copy(),s.f.copy())
def join(ms):
    o=0;F=[]
    for m in ms: F.append(m.f+o); o+=len(m.v)
    return Mesh(np.concatenate([m.v for m in ms]),np.concatenate([m.n for m in ms]),np.concatenate([m.t for m in ms]),np.concatenate(F))
def smooth(m,weld=True):
    """recompute smooth normals (welding coincident positions)"""
    a,b,c=m.v[m.f[:,0]],m.v[m.f[:,1]],m.v[m.f[:,2]]; g=np.cross(b-a,c-a)
    if weld: _,inv=np.unique(np.round(m.v*20000).astype(np.int64),axis=0,return_inverse=True); inv=inv.ravel()
    else: inv=np.arange(len(m.v))
    n=np.zeros((inv.max()+1,3)); 
    for k in range(3): np.add.at(n,inv[m.f[:,k]],g)
    m.n=n[inv].astype(np.float32); l=np.linalg.norm(m.n,axis=1,keepdims=True); m.n=np.where(l>1e-9,m.n/np.maximum(l,1e-9),np.array([0,1,0],np.float32)).astype(np.float32); return m
def grid(nu,nv):
    i=np.arange(nu)[:,None]*(nv+1)+np.arange(nv)[None]; a=i.ravel(); return np.concatenate([np.stack([a,a+nv+1,a+nv+2],1),np.stack([a,a+nv+2,a+1],1)])
FACES=[(0,1),(0,-1),(1,1),(1,-1),(2,1),(2,-1)]
def rbox(sx,sy,sz,r=.004,seg=1,sub=0,grain=None,faces='all'):
    """rounded box centred at origin. sub = max edge length (m) of interior subdivision (0 = none)."""
    h=np.array([sx,sy,sz],float)/2; r=min(r,h.min()*.98); out=[]
    if grain is None: grain=int(np.argmax(h))
    for ax,sg in FACES:
        ua,va=[k for k in range(3) if k!=ax]
        if va==grain: ua,va=va,ua
        def line(H):
            if r<=1e-6: c=np.array([-1.,1.]); d=np.zeros(2); inner=c*H
            else:
                t=np.tan(np.linspace(1,0,seg+1)*PI/4); d=np.concatenate([-t,t[::-1]]); inner=np.concatenate([np.full(seg+1,-(H-r)),np.full(seg+1,H-r)])
            if sub and 2*(H-r)>sub*1.5:
                k=int(math.ceil(2*(H-r)/sub)); mid=np.linspace(-(H-r),H-r,k+1)[1:-1]; p=len(d)//2; d=np.insert(d,p,np.zeros(len(mid))); inner=np.insert(inner,p,mid)
            return d,inner
        du,iu=line(h[ua]); dv,iv=line(h[va]); DU,DV=np.meshgrid(du,dv,indexing='ij'); IU,IV=np.meshgrid(iu,iv,indexing='ij')
        n=np.zeros(DU.shape+(3,)); n[...,ax]=sg; n[...,ua]=DU; n[...,va]=DV; n/=np.linalg.norm(n,axis=-1,keepdims=True)
        p=np.zeros_like(n); p[...,ax]=sg*(h[ax]-r); p[...,ua]=IU; p[...,va]=IV; p=p+n*r
        out.append(Mesh(p,n,np.stack([p[...,ua],p[...,va]],-1),grid(len(du)-1,len(dv)-1)))
    return join(out).fix()
def box(x0,y0,z0,x1,y1,z1,r=.003,seg=1,sub=0,grain=None): return rbox(abs(x1-x0),abs(y1-y0),abs(z1-z0),r,seg,sub,grain).move((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)
def lathe(prof,n=28,a0=0,a1=360,cut=38):
    p=np.array(prof,float); segs=[[0]]
    d=np.diff(p,axis=0); ang=np.degrees(np.arctan2(d[:,1],d[:,0]))
    for i in range(1,len(p)-1):
        segs[-1].append(i); q=abs((ang[i]-ang[i-1]+180)%360-180)
        if q>cut: segs.append([i])
    segs[-1].append(len(p)-1); out=[]; th=np.radians(np.linspace(a0,a1,n+1)); L=np.concatenate([[0],np.cumsum(np.linalg.norm(d,axis=1))]); rm=max(p[:,0].mean(),.01)
    for s in segs:
        if len(s)<2: continue
        q=p[s]; t=np.gradient(q,axis=0); nr=np.stack([t[:,1],-t[:,0]],1); nr/=np.maximum(np.linalg.norm(nr,axis=1,keepdims=True),1e-9)
        R=q[:,0][None]*np.ones((n+1,1)); X=np.cos(th)[:,None];Z=np.sin(th)[:,None]; v=np.stack([R*X,np.broadcast_to(q[:,1],R.shape),R*Z],-1); nn=np.stack([nr[:,0]*X,np.broadcast_to(nr[:,1],R.shape),nr[:,0]*Z],-1)
        out.append(Mesh(v,nn,np.stack([th[:,None]*rm*np.ones_like(R),L[s][None]*np.ones_like(R)],-1),grid(n,len(s)-1)))
    m=join(out); l=np.linalg.norm(m.n,axis=1,keepdims=True); m.n/=np.maximum(l,1e-9)
    a,b,c=m.v[m.f[:,0]],m.v[m.f[:,1]],m.v[m.f[:,2]]; g=np.cross(b-a,c-a); k=(g*m.n[m.f].sum(1)).sum(1)<0; m.f[k]=m.f[k][:,[0,2,1]]; m.f=m.f[np.linalg.norm(g,axis=1)>1e-10]; return m
def cyl(r,h,n=20,b=.002): b=min(b,h/2.1,r/2); return lathe([(0,0),(r-b,0),(r,b),(r,h-b),(r-b,h),(0,h)],n)
def sphere(r,n=20,m=12): a=np.linspace(-PI/2,PI/2,m+1); return lathe([(r*math.cos(t),r*math.sin(t)) for t in a],n,cut=181)
def tube(path,r,n=10,closed=False,cap=True,flat=1.):
    p=np.array(path,float); k=len(p); t=np.gradient(p,axis=0) if not closed else np.roll(p,-1,0)-np.roll(p,1,0); t/=np.maximum(np.linalg.norm(t,axis=1,keepdims=True),1e-9)
    u=np.cross(t[0],[0,1,0] if abs(t[0][1])<.9 else [1,0,0]); u/=np.linalg.norm(u); U=[u]
    for i in range(1,k): u=U[-1]-t[i]*np.dot(U[-1],t[i]); U.append(u/np.linalg.norm(u))
    U=np.array(U); W=np.cross(t,U); th=np.linspace(0,2*PI,n+1); r=np.broadcast_to(np.asarray(r,float),(k,)); d=U[:,None]*np.cos(th)[None,:,None]+W[:,None]*np.sin(th)[None,:,None]*flat; v=p[:,None]+d*r[:,None,None]; L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))])
    uv=np.stack([np.broadcast_to(L[:,None],(k,n+1)),np.broadcast_to(th[None]*r.mean(),(k,n+1))],-1)
    if closed: v=np.concatenate([v,v[:1]]);d=np.concatenate([d,d[:1]]);uv=np.concatenate([uv,uv[-1:]+.05]);k+=1
    ms=[Mesh(v,d,uv,grid(k-1,n))]
    if cap and not closed:
        for i,s in((0,-1),(k-1,1)): q=np.concatenate([p[i:i+1],v[i,:-1]]); f=[[0,1+j,1+(j+1)%n] for j in range(n)]; ms.append(Mesh(q,np.repeat((t[i]*s)[None],n+1,0),q[:,:2]*0,f))
    return join(ms).fix()
def arc(p0,p1,p2,n=8): # quadratic bezier
    p0,p1,p2=map(np.array,(p0,p1,p2)); t=np.linspace(0,1,n)[:,None]; return ((1-t)**2*p0+2*t*(1-t)*p1+t*t*p2).tolist()
def poly_round(pts,r,n=5):
    out=[];k=len(pts)
    for i in range(k):
        a,b,c=[np.array(pts[j%k],float) for j in(i-1,i,i+1)]; u=(a-b);v=(c-b); la,lc=np.linalg.norm(u),np.linalg.norm(v); q=min(r,la/2.01,lc/2.01); out+=arc(b+u/la*q,b,b+v/lc*q,n)
    return out
def rect(x0,z0,x1,z1): return [(x0,z0),(x1,z0),(x1,z1),(x0,z1)]
def ellipse(a,b,n=32,p=2.): t=np.linspace(0,2*PI,n,endpoint=False); f=lambda c:np.sign(c)*np.abs(c)**(2/p); return np.stack([a*f(np.cos(t)),b*f(np.sin(t))],1).tolist()
def extrude(pts,y0,y1,holes=(),bev=.003,sub=0):
    """vertical extrusion of an xz polygon with small top/bottom bevel (outer ring only)"""
    P=np.array(pts,float); ar=np.sum(P[:,0]*np.roll(P[:,1],-1)-np.roll(P[:,0],-1)*P[:,1])
    if ar<0:P=P[::-1]
    k=len(P); e=np.roll(P,-1,0)-P; en=np.stack([e[:,1],-e[:,0]],1); en/=np.maximum(np.linalg.norm(en,axis=1,keepdims=True),1e-9); vn=en+np.roll(en,1,0); vn/=np.maximum(np.linalg.norm(vn,axis=1,keepdims=True),1e-9); ms=[]
    ins=P-vn*bev*1.0; rings=[P]; allp=np.concatenate([ins]+[np.array(h,float) for h in holes]); ends=np.cumsum([k]+[len(h) for h in holes]).astype(np.uint32)
    tri=earcut.triangulate_float64(allp,ends).reshape(-1,3)
    for y,s in((y1,1),(y0,-1)): ms.append(Mesh(np.stack([allp[:,0],np.full(len(allp),y),allp[:,1]],1),np.tile([0,s,0],(len(allp),1)),allp,tri))
    L=np.concatenate([[0],np.cumsum(np.linalg.norm(e,axis=1))])
    for i in range(k):
        j=(i+1)%k; same=lambda a,b:np.dot(en[a],en[b])>.80; na=vn[i] if same(i,i-1) else en[i]; nb=vn[j] if same(i,j) else en[i]
        Y=[y0,y0+bev,y1-bev,y1] if bev>0 else [y0,y1]; v=[];n=[];t=[]
        for q,y in enumerate(Y):
            edge=bev>0 and q in(0,3); a=ins[i] if edge else P[i]; b=ins[j] if edge else P[j]; up=(-.7 if q==0 else .7) if edge else 0
            v+=[[a[0],y,a[1]],[b[0],y,b[1]]]; n+=[[na[0],up,na[1]],[nb[0],up,nb[1]]]; t+=[[L[i],y],[L[i+1],y]]
        f=[];
        for q in range(len(Y)-1): f+=[[2*q,2*q+1,2*q+3],[2*q,2*q+3,2*q+2]]
        ms.append(Mesh(v,n,t,f))
    for h in holes:
        H=np.array(h,float)
        for i in range(len(H)):
            a,b=H[i],H[(i+1)%len(H)]; c=H.mean(0); d=np.array([(b-a)[1],-(b-a)[0]]); d/=max(np.linalg.norm(d),1e-9)
            if np.dot(d,c-a)<0:d=-d
            ms.append(Mesh([[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],[[d[0],0,d[1]]]*4,[[0,y0],[1,y0],[1,y1],[0,y1]],[[0,1,2],[0,2,3]]))
    return join(ms).fix()
def loft(rings,cap0=True,cap1=True):
    """rings: list of (y, [(x,z)...]) same count"""
    k=len(rings[0][1]); V=np.array([[[p[0],y,p[1]] for p in r]+[[r[0][0],y,r[0][1]]] for y,r in rings],float); per=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(V[len(V)//2],axis=0),axis=1))]); L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(V,axis=0),axis=2).mean(1))])
    m=Mesh(V,V*0,np.stack([np.broadcast_to(per,(len(V),k+1)),np.broadcast_to(L[:,None],(len(V),k+1))],-1),grid(len(V)-1,k)); ms=[m]
    for on,i in((cap0,0),(cap1,-1)):
        if on: c=V[i,:-1].mean(0); q=np.concatenate([[c],V[i,:-1]]); ms.append(Mesh(q,q*0,q[:,[0,2]],[[0,1+j,1+(j+1)%k] for j in range(k)]))
    m=join(ms); c=m.v.mean(0); return m
def orient_out(m,c=None):
    c=m.v.mean(0) if c is None else np.array(c); a,b,d=m.v[m.f[:,0]],m.v[m.f[:,1]],m.v[m.f[:,2]]; g=np.cross(b-a,d-a); k=(g*((a+b+d)/3-c)).sum(1)<0; m.f[k]=m.f[k][:,[0,2,1]]; return smooth(m)
def noise2(u,v,seed,oct=3,f=1.):
    r=np.random.default_rng(abs(int(seed))+7); s=np.zeros_like(u); 
    for o in range(oct):
        for _ in range(3): a=r.uniform(0,2*PI); k=f*(2**o)*r.uniform(.7,1.3); s=s+np.sin((u*math.cos(a)+v*math.sin(a))*k*2*PI+r.uniform(0,9))/(2**o)/2.2
    return s
def pillow(w,h,t,seed=0,n=14,pinch=.07,wr=.004):
    """soft scatter cushion standing in the xy plane, thickness along z"""
    a=np.linspace(-1,1,n+1); a=np.sign(a)*np.abs(a)**.8; U,V=np.meshgrid(a,a,indexing='ij'); f=np.clip((1-np.abs(U)**3.2)*(1-np.abs(V)**3.2),0,1)**.42; ms=[]
    X=U*w/2*(1-pinch*(1-V*V)*np.abs(U)**3); Y=V*h/2*(1-pinch*(1-U*U)*np.abs(V)**3)
    for s in(1,-1):
        d=t/2*f*(1+.10*noise2(U,V,seed+(s>0),2,.5))+wr*noise2(U,V,seed+5+(s>0),3,1.2)*f; ms.append(Mesh(np.stack([X,Y,s*d],-1),np.zeros((n+1,n+1,3)),np.stack([X,Y],-1),grid(n,n)))
    ms[1].f=ms[1].f[:,[0,2,1]]; return smooth(join(ms))
def cushion(w,h,d,r=.05,crown=.02,seed=0,sub=.09,wr=.003):
    """upholstered block, y up, sitting on y=0"""
    m=rbox(w,h,d,min(r,h*.48),3,sub); u,v=m.v[:,0]/(w/2),m.v[:,2]/(d/2); top=np.clip(m.v[:,1]/(h/2),-1,1); m.v[:,1]+=np.where(top>0,top,0)*(crown*(1-u*u)*(1-v*v))
    k=noise2(m.v[:,0]*1.,m.v[:,2]*1.+m.v[:,1],seed,3,2.2)*wr; m.v+=m.n*k[:,None]; bul=(1-np.clip(np.abs(top),0,1)**2)*.006; m.v+=m.n*bul[:,None]*np.array([1,0,1]); m.v[:,1]+=h/2; return smooth(m)
def drape(w,d,drop_x,drop_z0,drop_z1,th=.02,r=.05,step=.05,wr=.006,seed=0,folds=.012):
    """cloth over a w x d block top at y=0, hanging on +-x and optionally +-z"""
    def bend(u,h):
        s=np.sign(u);a=np.abs(u); q=PI/2*r; e=h-r; t=np.clip((a-e)/q,0,1)*PI/2; x=np.where(a<e,a,e+r*np.sin(t)); y=np.where(a<e,0,-r*(1-np.cos(t))); y=y-np.clip(a-e-q,0,None); return s*x,y
    U=np.linspace(-(w/2+drop_x),w/2+drop_x,max(4,int((w+2*drop_x)/step))+1); V=np.linspace(-(d/2+drop_z0),d/2+drop_z1,max(4,int((d+drop_z0+drop_z1)/step))+1); UU,VV=np.meshgrid(U,V,indexing='ij'); X,Y1=bend(UU,w/2); Z,Y2=bend(VV,d/2)
    Y=Y1+Y2; hang=np.clip(-Y1/max(drop_x,.01),0,1); hz=np.clip(-Y2/max(drop_z1,drop_z0,.01),0,1); nz=noise2(UU,VV,seed,3,1.3)*wr; 
    X=X+np.sign(UU)*hang*(folds*(1+np.sin(VV*2*PI*3.1+seed))+nz); Z=Z+np.sign(VV)*hz*(folds*(1+np.sin(UU*2*PI*2.7+seed))+nz); Y=Y+(1-np.maximum(hang,hz))*(nz+th)
    m=Mesh(np.stack([X,Y,Z],-1),np.zeros(X.shape+(3,)),np.stack([VV,UU],-1),grid(len(U)-1,len(V)-1)); m=smooth(m,False)
    if m.n[:,1].mean()<0: m.f=m.f[:,[0,2,1]]; m.n=-m.n
    b=m.copy(); b.v=b.v-b.n*.012; b.n=-b.n; b.f=b.f[:,[0,2,1]]; return join([m,b])
# ---------------------------------------------------------------- scene accumulator
class Scene:
    def __init__(s): s.parts=[]; s.M=[np.eye(4)]; s.zone='social'; s.room='social'; s.cls=3; s.dyn=None; s.fixtures=[]; s.lm=False; s.mirrors=[]; s.colliders=[]; s.fixed=False
    def at(s,x=0,z=0,yaw=0,y=0):
        a=math.radians(yaw);c,q=math.cos(a),math.sin(a); T=np.array([[c,0,q,x],[0,1,0,y],[-q,0,c,z],[0,0,0,1]],float); return _Ctx(s,T)
    def add(s,m,mat,lm=None,fx=None,wall=0,cls=None,morph=None,chart=None,smoothuv=None):
        T=s.M[-1]; v=m.v@T[:3,:3].T+T[:3,3]; n=m.n@T[:3,:3].T
        s.parts.append(dict(v=v.astype(np.float32),n=n.astype(np.float32),t=m.t,f=m.f,mat=mat,lm=s.lm if lm is None else lm,fx=fx,wall=wall,cls=s.cls if cls is None else cls,zone=s.zone,room=s.room,dyn=s.dyn,morph=morph,chart=chart,fixed=s.fixed)); return m
    def P(s,p): return (s.M[-1]@np.array([p[0],p[1],p[2],1.]))[:3].tolist()
    def D(s,d): return (s.M[-1][:3,:3]@np.array(d,float)).tolist()
    def fixture(s,id,name,emit,zone=None,kelvin=2900,on=True,anchor=None):
        E=[]
        for e in emit:
            e=dict(e); e['p']=s.P(e['p']); 
            if 'p1' in e:e['p1']=s.P(e['p1'])
            if 'd' in e:e['d']=s.D(e['d'])
            E.append(e)
        for f in s.fixtures:
            if f['id']==id: f['emit']+=E; return
        s.fixtures.append(dict(id=id,name=name,zone=zone or s.zone,kelvin=kelvin,on=on,emit=E,anchor=anchor or E[0]['p'],loose=(not s.fixed) and s.cls!=2))
    def collide(s,x0,z0,x1,z1,h=1.):
        c=np.array([s.P((x,0,z)) for x in(x0,x1) for z in(z0,z1)]); s.colliders.append([round(float(v),3) for v in(c[:,0].min(),c[:,2].min(),c[:,0].max(),c[:,2].max())]+[h,int(s.fixed)])
class _Ctx:
    def __init__(s,S,T): s.S=S;s.T=T
    def __enter__(s): s.S.M.append(s.S.M[-1]@s.T); return s.S
    def __exit__(s,*a): s.S.M.pop()
