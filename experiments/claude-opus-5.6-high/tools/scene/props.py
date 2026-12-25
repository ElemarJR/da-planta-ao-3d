"""Reusable furniture and objects. Local frame: origin on the floor, front faces +Z."""
from geo import *
R_=np.random.default_rng(77)
def legs(S,w,d,h,mat,r0=.018,r1=.012,ins=.05,spl=.03):
    for a in(-1,1):
        for b in(-1,1): S.add(tube([(a*(w/2-ins+spl),0,b*(d/2-ins+spl)),(a*(w/2-ins),h,b*(d/2-ins))],[r1,r0],10),mat)
def sofa(S,w,d,n,fab,pil,chaise=None,seed=0,arm=.20,hs=.42,hb=.78,base='walnut',throw=None):
    """n seats; chaise=(side,depth): side -1 left +1 right (viewer facing the sofa sees +X on the right)"""
    S.add(box(-w/2+.04,.05,-d/2+.04,w/2-.04,.13,d/2-.06,.01,2,.3),base); iw=w-2*arm
    S.add(cushion(iw+.02,.13,d-.10,.03,.0,seed,.12).move(0,.13,-.02),fab)
    for s in(-1,1): S.add(cushion(arm,.46,d-.02,.06,.012,seed+s+3,.09).move(s*(w/2-arm/2),.12,0),fab)
    S.add(cushion(iw+.04,hb-.20,.17,.06,.01,seed+9,.10).move(0,.14,-d/2+.095),fab); sw=iw/n; sd=d-.30
    for i in range(n):
        x=-iw/2+sw*(i+.5); cz=.10; ext=0
        if chaise and ((chaise[0]<0 and i==0) or (chaise[0]>0 and i==n-1)): ext=chaise[1]
        S.add(cushion(sw-.008,.17,sd+ext,.055,.022,seed+20+i,.08).move(x,.255,cz+ext/2),fab)
        if ext: S.add(cushion(sw+(.0),.13,ext+.1,.03,.0,seed+40,.12).move(x,.13,d/2+ext/2-.09),fab); S.add(box(x-sw/2+.05,.05,d/2-.1,x+sw/2-.05,.13,d/2+ext-.10,.01),base)
        m=cushion(sw-.02,.20,.40,.075,.03,seed+30+i,.07).rot('x',-77).move(x,.44,-d/2+.23+.10); S.add(m,fab)
    for j,(px,mat,yaw,sz) in enumerate(pil):
        S.add(pillow(sz,sz,.17,seed+50+j,14).rot('x',-20).rot('y',yaw).move(px,.43+sz*.44,-d/2+.42+.05*(j%2)),mat)
    if throw: 
        x=throw[0]; m=drape(.55,sd*.8,.02,.0,.28,.012,.05,.05,.008,seed+3).move(x,.445-.36,.16); S.add(m,throw[1])
    S.collide(-w/2,-d/2,w/2,d/2,.8)
    if chaise: s=chaise[0]; S.collide(*( (-w/2,d/2,-w/2+arm+sw,d/2+chaise[1]) if s<0 else (w/2-arm-sw,d/2,w/2,d/2+chaise[1])),.45)
def tub_chair(S,fab,w=.74,d=.76,seed=0,leg='walnut',pil=None):
    """rounded shell armchair"""
    n=30; a0,a1=np.radians(200),np.radians(-20); out=[];inn=[]
    th=np.linspace(np.radians(-28),np.radians(208),n+1); prof=[(0.,0),(.02,.02),(.03,.2),(.028,.4),(0,.47),(-.05,.49),(-.10,.46),(-.115,.38),(-.11,.2),(-.10,.12)]
    V=[]
    for t in th:
        back=np.clip(np.sin(t),0,1); hs=.62+.40*back**1.5; row=[]
        for r,y in prof: rr=.36+r; row.append((rr*math.cos(t)*w/.78,.22+y*hs*1.05,-rr*math.sin(t)*d/.78*.98-.0))
        V.append(row)
    V=np.array(V); m=Mesh(V,V*0,np.stack(np.meshgrid(np.linspace(0,1.5,n+1),np.linspace(0,1,len(prof)),indexing='ij'),-1),grid(n,len(prof)-1)); m=smooth(m,False); c=np.array([0,0,0])
    if (m.n*(m.v-np.array([0,.45,0]))).sum(1)[:].reshape(n+1,-1)[:,2].mean()<0: m.n=-m.n; m.f=m.f[:,[0,2,1]]
    S.add(m,fab)
    for i in(0,-1): e=V[i]; k=len(e); q=np.concatenate([[e.mean(0)],e]); cap=Mesh(q,q*0,q[:,:2],[[0,1+j,1+(j+1)%k] for j in range(k)]); cap=smooth(cap); 
    for i in(0,-1):
        e=V[i]; k=len(e); q=np.concatenate([[e.mean(0)],e]); nn=np.cross(e[2]-e[0],e[6]-e[0]); nn/=np.linalg.norm(nn); nn=nn if nn[2]>0 else -nn; S.add(Mesh(q,np.tile(nn,(k+1,1)),q[:,:2],[[0,1+j,1+(j+1)%k] for j in range(k)]).fix(),fab)
    S.add(cushion(.52*w/.78,.16,.60*d/.78,.06,.03,seed,.07).move(0,.27,.05),fab); S.add(cyl(.27,.05,28,.01).move(0,.20,0),fab); S.add(cyl(.20,.02,28).move(0,0,0),leg); S.add(cyl(.03,.20,14).move(0,.01,0),leg)
    if pil: S.add(pillow(.42,.34,.13,seed+4,12).rot('x',-18).move(0,.60,-.12),pil)
    S.collide(-w/2,-d/2,w/2,d/2,.7)
def lounge(S,leather='leather_black',wood='walnut',seed=0):
    """original low lounge chair: solid timber frame, leather seat and back cushions, strap arms"""
    for s in(-1,1):
        S.add(tube([(s*.36,0,.34),(s*.355,.30,.33),(s*.35,.555,.30)],[.013,.018,.017],10),wood); S.add(tube([(s*.36,0,-.36),(s*.355,.30,-.31),(s*.35,.52,-.30)],[.013,.018,.017],10),wood)
        S.add(extrude(poly_round([(s*.35-.034,-.40),(s*.35+.034,-.40),(s*.35+.045,.40),(s*.35-.045,.40)],.03,5),0,.024,bev=.006).rot('x',3).move(0,.545,0),wood); S.add(tube([(s*.345,.27,.33),(s*.345,.20,-.33)],.014,8),wood)
    for z in(.30,-.30): S.add(tube([(-.35,.255 if z>0 else .20,z),(.35,.255 if z>0 else .20,z)],.014,8),wood)
    with S.at(0,0,0,0):
        S.add(cushion(.60,.13,.64,.05,.025,seed,.07).rot('x',5).move(0,.245,.02),leather); b=cushion(.60,.14,.62,.055,.03,seed+3,.07).rot('x',-68).move(0,.34,-.27); S.add(b,leather)
        for k in(-1,0,1): S.add(tube([(k*.10,.36,-.40),(k*.10,.86,-.56)],.010,8),wood)
        S.add(tube([(-.30,.36,-.36),(-.30,.90,-.55),(.30,.90,-.55),(.30,.36,-.36)],.013,8),wood); S.add(cushion(.50,.10,.20,.045,.01,seed+5,.06).rot('x',-70).move(0,.79,-.415),leather)
    S.collide(-.38,-.5,.38,.42,.7)
def ottoman(S,leather='leather_black',wood='walnut',w=.56,d=.58): legs(S,w,d,.26,wood,.016,.012,.06,.02); S.add(cushion(w,.14,d,.05,.03,3,.07).move(0,.25,0),leather); S.add(rbox(w-.06,.02,d-.06,.004).move(0,.245,0),wood); S.collide(-w/2,-d/2,w/2,d/2,.4)
def dining_chair(S,fab='leather_black',wood='ebony',seed=0):
    for s in(-1,1): S.add(tube([(s*.21,0,.21),(s*.20,.43,.19)],[.011,.016],10),wood); S.add(tube([(s*.215,0,-.24),(s*.205,.44,-.20),(s*.215,.62,-.225),(s*.20,.74,-.25)],[.011,.016,.014,.011],10),wood)
    S.add(cushion(.46,.075,.45,.034,.014,seed,.07).move(0,.425,0),fab); th=np.linspace(-1.05,1.05,17); V=[]
    for t in th:
        for y,k in((0,1),(.02,1.035),(.12,1.04),(.17,1.02),(.175,.99),(.12,.955),(.02,.955),(0,1)): V.append((math.sin(t)*.262*k,.62+y*(1-.10*abs(t)),-.02-math.cos(t)*.235*k-.03*y))
    V=np.array(V).reshape(17,8,3); m=Mesh(V,V*0,np.stack(np.meshgrid(np.linspace(0,.6,17),np.linspace(0,.35,8),indexing='ij'),-1),grid(16,7)); m=orient_out_ring(m,17,8); S.add(m,fab)
    for i in(0,16): e=V[i,:-1]; q=np.concatenate([[e.mean(0)],e]); nn=np.cross(e[2]-e[0],e[4]-e[0]); nn/=np.linalg.norm(nn); nn=nn if nn[2]>0 else -nn; S.add(Mesh(q,np.tile(nn,(8,1)),q[:,:2],[[0,1+j,1+(j+1)%7] for j in range(7)]).fix(),fab)
    S.collide(-.24,-.26,.24,.24,.6)
def orient_out_ring(m,a,b):
    V=m.v.reshape(a,b,3); c=V.mean(1,keepdims=True); m=smooth(m,False); 
    if ((V-c)*m.n.reshape(a,b,3)).sum()<0: m.n=-m.n; m.f=m.f[:,[0,2,1]]
    return m
def stool(S,fab='linen_ivory',metal='bronze',h=.66,seed=0):
    for s in(-1,1): S.add(tube([(s*.20,0,.19),(s*.165,h,.14)],.010,8),metal); S.add(tube([(s*.20,0,-.19),(s*.165,h,-.14),(s*.18,h+.25,-.20)],.010,8),metal)
    fy=.24; S.add(tube([(-.19,fy,.175),(.19,fy,.175)],.008,8),metal); S.add(tube([(-.19,fy,-.175),(.19,fy,-.175)],.008,8),metal); S.add(cushion(.42,.07,.40,.032,.012,seed,.07).move(0,h-.005,0),fab)
    th=np.linspace(-.95,.95,13); V=np.array([(math.sin(t)*.235*k,h+.13+y,.02-math.cos(t)*.235*k) for t in th for y,k in((0,1),(.02,1.06),(.13,1.06),(.15,1),(.13,.95),(.02,.95),(0,1))]).reshape(13,7,3); S.add(orient_out_ring(Mesh(V,V*0,np.stack(np.meshgrid(np.linspace(0,.5,13),np.linspace(0,.3,7),indexing='ij'),-1),grid(12,6)),13,7),fab); S.collide(-.22,-.22,.22,.22,.6)
def desk_chair(S,fab,wood='oak',seed=0): dining_chair(S,fab,wood,seed)
# ---------------------------------------------------------------- small objects
def vase(S,kind=0,h=.28,mat='ceramic_matte'):
    P=[[(0,0),(.05,0),(.075,.05),(.085,.12),(.07,.20),(.035,.25),(.03,.28),(.038,.30),(.030,.30),(.024,.27),(0,.26)],[(0,0),(.045,0),(.05,.02),(.052,.22),(.045,.30),(.05,.32),(.044,.32),(.04,.29),(0,.10)],[(0,0),(.04,0),(.09,.06),(.105,.12),(.09,.17),(.055,.195),(.052,.205),(.046,.20),(.05,.18),(0,.08)],[(0,0),(.06,0),(.062,.01),(.04,.10),(.034,.18),(.05,.28),(.055,.30),(.05,.30),(.03,.18),(0,.06)]][kind%4]
    k=h/max(p[1] for p in P); S.add(lathe([(r*k,y*k) for r,y in P],28,cut=60),mat)
def bowl(S,r=.16,h=.07,mat='ceramic_dark',fill=None,seed=0):
    S.add(lathe([(0,0),(r*.4,0),(r*.42,.006),(r*.75,h*.4),(r,h),(r*.97,h+.003),(r*.92,h*.92),(r*.7,h*.45),(r*.35,.018),(0,.014)],32,cut=70),mat)
    if fill:
        q=np.random.default_rng(seed)
        for i in range(7): a=i*2*PI/6+q.uniform(-.2,.2); d=r*.48 if i<6 else 0; S.add(sphere(q.uniform(.032,.038),14,9).move(d*math.cos(a),h*.62+(.03 if i==6 else 0),d*math.sin(a)),fill[i%len(fill)])
def books(S,n=3,w=.26,d=.19,seed=0,flat=True,h=.24):
    q=np.random.default_rng(seed); y=0;x=0
    for i in range(n):
        t=q.uniform(.018,.042); m='book_%d'%q.integers(1,7)
        if flat:
            a,b=w*q.uniform(.85,1),d*q.uniform(.85,1); 
            with S.at(0,0,q.uniform(-9,9),y): S.add(box(-a/2,0,-b/2,a/2,.003,b/2,.0005),m); S.add(box(-a/2,t-.003,-b/2,a/2,t,b/2,.0005),m); S.add(box(-a/2,0,-b/2,-a/2+.003,t,b/2,.0005),m); S.add(box(-a/2+.003,.003,-b/2+.004,a/2-.004,t-.003,b/2-.004,0,0),'paper')
            y+=t
        else: hh=h*q.uniform(.75,1); S.add(box(x,0,-d/2*q.uniform(.7,.9),x+t,hh,d*.35,.0015),m); x+=t+.001
    return y if flat else x
def tray(S,w=.4,d=.28,mat='walnut'): S.add(extrude(poly_round(rect(-w/2,-d/2,w/2,d/2),.04,5),0,.012,bev=.003),mat); S.add(tube([(x,.018,z) for x,z in poly_round(rect(-w/2+.008,-d/2+.008,w/2-.008,d/2-.008),.035,5)],.006,6,True),mat)
def candle(S,h=.09,r=.032): S.add(cyl(r+.006,h*.9,20,.003),'ceramic_dark'); S.add(cyl(r,h,18,.004),'paper')
def tabletop(S,pts,y,t,mat,bev=.008,lm=True): S.add(extrude(pts,y-t,y,bev=bev),mat,lm=lm)
def table_lamp(S,fx,name,h=.52,base='ceramic_matte',lm=360,r=.16,on=True):
    P=[(0,0),(.07,0),(.075,.01),(.05,.05),(.085,.15),(.075,.23),(.03,.29),(.012,.31),(.012,h*.72)]; S.add(lathe(P,24,cut=60),base); y0=h*.62; n=28
    S.add(lathe([(r*.98,y0),(r*.80,h)],n),'shade',fx=fx); q=lathe([(r*.80-.002,h),(r*.98-.002,y0)],n); S.add(q,'shade',fx=fx); S.add(cyl(.03,.01,12).move(0,h-.01,0),'brass')
    S.fixture(fx,name,[dict(t='shade',p=(0,(y0+h)/2,0),r=r*.8,h=h-y0,lm=lm)],on=on)
def floor_lamp(S,fx,name,h=1.62,on=True,reach=0.):
    S.add(cyl(.15,.02,32,.004),'black_metal'); S.add(tube([(0,.01,0),(0,h-.02,0)] if not reach else [(0,.01,0)]+arc((0,h*.55,0),(0,h+.25,0),(reach,h,0),14),.009,10),'black_metal')
    S.add(lathe([(.035,h+.02),(.19,h-.16)] if 1 else [],32).move(reach,0,0),'shade',fx=fx); S.add(lathe([(.188,h-.16),(.033,h+.02)],32).move(reach,0,0),'shade',fx=fx); S.add(sphere(.04,14,9).move(reach,h-.09,0),'glow',fx=fx)
    S.fixture(fx,name,[dict(t='shade',p=(reach,h-.10,0),r=.15,h=.18,lm=640)],on=on); S.collide(-.15,-.15,.15,.15,1.5)
def downlight(S,x,y,z,fx,name,lm=620,cone=34,on=True,kelvin=2900,tilt=(0,-1,0)):
    with S.at(x,z,0,y):
        S.add(lathe([(.030,-.001),(.044,-.004),(.047,-.001),(.047,.0)],20),'lac_white',cls=2); S.add(lathe([(.030,-.001),(.026,.0),(.0,.0)],16).scale(1,1,1),'glow',fx=fx,cls=2)
        S.fixture(fx,name,[dict(t='spot',p=(0,-.012,0),d=tilt,cone=cone,lm=lm)],on=on,kelvin=kelvin)
def art(S,w,h,q,sheet='art_a',frame='walnut',y=1.5,t=.03):
    """painting hung on a wall at z=0 facing +z; q = quadrant 0..3"""
    m=Mesh([[-w/2,-h/2,0],[w/2,-h/2,0],[w/2,h/2,0],[-w/2,h/2,0]],[[0,0,1]]*4,[[0,1],[1,1],[1,0],[0,0]],[[0,1,2],[0,2,3]]); a=.5; ar=w/h; du,dv=(.47,.47/ar) if ar>1 else (.47*ar,.47); ox,oy=(q%2)*.5+.25,(q//2)*.5+.25; m.t=np.array([[ox-du/2,oy+dv/2],[ox+du/2,oy+dv/2],[ox+du/2,oy-dv/2],[ox-du/2,oy-dv/2]],np.float32)
    S.add(m.move(0,y,t-.006),sheet,lm=True,chart=None,cls=4); f=.022
    for b in((-w/2-f,-h/2-f,w/2+f,-h/2),(-w/2-f,h/2,w/2+f,h/2+f),(-w/2-f,-h/2,-w/2,h/2),(w/2,-h/2,w/2+f,h/2)): S.add(box(b[0],b[1],0,b[2],b[3],t,.003,1,.25).move(0,y,0),frame,cls=4)
def leafm(L,W,bend=.35,cup=.15,n=5):
    t=np.linspace(0,1,n+1); w=np.sin(PI*np.clip(t*.94+.05,0,1)**.8)*W/2; ang=bend*t; y=-np.cumsum(np.sin(ang))*L/(n+1); x=np.cumsum(np.cos(ang))*L/(n+1); V=[];T=[]
    for i in range(n+1):
        for s in(-1,0,1): V.append((x[i],y[i]+abs(s)*w[i]*cup,s*w[i])); T.append((t[i]*.3,.15+s*.14*max(w[i]/(W/2),.1)))
    m=Mesh(V,np.zeros((len(V),3)),T,grid(n,2)); m=smooth(m,False)
    if m.n[:,1].mean()<0:m.n=-m.n;m.f=m.f[:,[0,2,1]]
    return m
def plant(S,kind='ficus',h=1.8,seed=0,pot='ceramic_matte',pr=.20,ph=.38,mat='leaf'):
    q=np.random.default_rng(seed); S.add(lathe([(0,0),(pr*.78,0),(pr*.82,.01),(pr,ph-.02),(pr,ph),(pr*.93,ph),(pr*.90,ph-.05),(0,ph-.05)],36,cut=50),pot); S.add(cyl(pr*.91,.01,24).move(0,ph-.055,0),'soil'); L=[]
    if kind=='ficus':
        for b in range(3):
            a=b*2.1+q.uniform(0,1); dx,dz=math.cos(a)*q.uniform(.05,.22),math.sin(a)*q.uniform(.05,.22); hh=h*q.uniform(.8,1.); P=arc((0,ph-.06,0),(dx*.2,hh*.5,dz*.2),(dx,hh,dz),9); S.add(tube(P,np.linspace(.014,.006,9),7),'bark'); P=np.array(P)
            for i in range(26):
                u=.32+.68*i/25; p=np.array([np.interp(u*8,range(9),P[:,k]) for k in range(3)]); l=leafm(q.uniform(.17,.30)*(1.1-.3*u),q.uniform(.12,.17),q.uniform(.3,.8),.12); l.rot('z',q.uniform(5,48)*(1 if u<.95 else 1.4)).rot('y',i*137.5+q.uniform(-15,15)).move(*p); L.append(l)
    elif kind=='palm':
        for i in range(13):
            a=i*137.5; lean=q.uniform(.35,1.0); hh=h*q.uniform(.72,1.); r=.55*lean*h/1.7; P=np.array(arc((0,ph-.06,0),(math.cos(math.radians(a))*r*.25,hh*.95,math.sin(math.radians(a))*r*.25),(math.cos(math.radians(a))*r,hh*.86,math.sin(math.radians(a))*r),14)); S.add(tube(P,np.linspace(.008,.003,14),6),'leaf_light'); 
            d=np.gradient(P,axis=0)
            for j in range(4,14):
                for s in(-1,1):
                    k=.36*math.sin(PI*(j-3)/11.5)+.08; l=leafm(k,.032,.7,.1,4); yaw=-a+s*58; l.rot('z',14).rot('y',yaw).move(*P[j]); L.append(l)
    elif kind=='bush':
        for i in range(70): a=i*137.5; el=q.uniform(10,80); l=leafm(q.uniform(.16,.34)*h/.6,.05*h/.6,q.uniform(.5,1.1),.15); l.rot('z',el).rot('y',a).move(0,ph-.05+q.uniform(0,.1),0); L.append(l)
    elif kind=='olive':
        S.add(tube(arc((0,ph-.06,0),(.05,h*.4,.02),(-.02,h*.62,0),8),np.linspace(.022,.014,8),8),'bark')
        for b in range(11):
            a=b*137.5; e=(math.cos(math.radians(a))*q.uniform(.18,.38),h*q.uniform(.72,1.),math.sin(math.radians(a))*q.uniform(.18,.38)); P=np.array(arc((-.02*q.random(),h*q.uniform(.45,.62),0),(e[0]*.4,e[1]*.9,e[2]*.4),e,8)); S.add(tube(P,np.linspace(.008,.003,8),5),'bark')
            for i in range(26): u=q.uniform(.25,1); p=np.array([np.interp(u*7,range(8),P[:,k]) for k in range(3)]); l=leafm(q.uniform(.05,.085),.018,.3,.1,2); l.rot('z',q.uniform(-20,70)).rot('y',q.uniform(0,360)).move(*p); L.append(l)
    S.add(join(L),mat); S.collide(-pr,-pr,pr,pr,.8)
def branches(S,y0,n=5,h=.5,seed=0,mat='leaf_light',kind='leaf'):
    q=np.random.default_rng(seed); L=[]
    for i in range(n):
        a=q.uniform(0,2*PI); r=q.uniform(.06,.2); P=np.array(arc((0,y0*.6,0),(math.cos(a)*r*.3,y0+h*.6,math.sin(a)*r*.3),(math.cos(a)*r,y0+h*q.uniform(.7,1),math.sin(a)*r),8)); S.add(tube(P,np.linspace(.003,.0015,8),5),'bark')
        for j in range(9):
            u=.35+.65*j/8; p=[np.interp(u*7,range(8),P[:,k]) for k in range(3)]
            if kind=='leaf': l=leafm(.075,.035,.4,.1,3); l.rot('z',q.uniform(10,60)).rot('y',q.uniform(0,360))
            else: l=sphere(q.uniform(.008,.015),7,5)
            l.move(*p); L.append(l)
    S.add(join(L),mat)
# ---------------------------------------------------------------- casework
def cab_fronts(S,x0,x1,y0,y1,z,cols,mat,gap=.003,t=.018,handle=None,rows=None,lm=True):
    w=(x1-x0)/cols; ys=rows or [y0,y1]
    for i in range(cols):
        for a,b in zip(ys,ys[1:]):
            S.add(box(x0+w*i+gap/2,a+gap/2,z,x0+w*(i+1)-gap/2,b-gap/2,z+t,.0015),mat,lm=lm)
            if handle=='edge': S.add(box(x0+w*i+.03,b-.012,z+t,x0+w*(i+1)-.03,b-.006,z+t+.012,.001),'bronze')
            if handle=='bar': xx=x0+w*(i+1)-.045 if i%2==0 else x0+w*i+.045; m=(a+b)/2; S.add(tube([(xx,m-.18,z+t+.025),(xx,m+.18,z+t+.025)],.005,8),'bronze'); [S.add(tube([(xx,m+k,z+t),(xx,m+k,z+t+.025)],.004,6),'bronze') for k in(-.14,.14)]
def garment(S,x,y,mat,seed,long=False,d=.46):
    q=np.random.default_rng(seed); h=q.uniform(.95,1.15) if long else q.uniform(.66,.84); t=q.uniform(.022,.04); nz,ny=8,9; V=[];T=[]
    for side in(1,-1):
        for j in range(ny+1):
            v=j/ny; half=d/2*(min(1,.30+v*5.) if v<.14 else 1)*(1-.05*math.sin(v*5+seed)); yy=y-.05-h*v+(0 if v>.14 else 0)
            for i in range(nz+1): u=i/nz*2-1; th=t/2*(1-abs(u)**4)**.5*(.55+.6*min(v*2,1)); V.append((x+side*(th+.004*math.sin(u*7+seed+v*3)*v)+.012*math.sin(v*3+seed),yy-(.045*abs(u) if v<.14 else .045),u*half)); T.append((u*half,h*v))
    f=grid(ny,nz); f=np.concatenate([f,f[:,[0,2,1]]+(ny+1)*(nz+1)]); m=smooth(Mesh(V,np.zeros((len(V),3)),T,f)); k=len(V)//2
    if m.n[:k,0].mean()<0:m.n=-m.n;m.f=m.f[:,[0,2,1]]
    S.add(m,mat); S.add(tube([(x,y+.02,0),(x,y-.03,0)],.0015,5),'steel'); S.add(tube([(x,y-.075,-d/2+.03),(x,y-.03,0),(x,y-.075,d/2-.03)],.005,6),'walnut')
def folded(S,x,y,z,n,seed,w=.30,d=.34):
    q=np.random.default_rng(seed)
    for i in range(n): h=q.uniform(.03,.05); S.add(rbox(w*q.uniform(.94,1),h,d*q.uniform(.92,1),h*.45,2,0).move(x,y+h/2,z),'cloth_%d'%q.integers(1,9)); y+=h
def wardrobe(S,w,h,d,seed,carcass='oak_pale',mode='open',door='lac_sand',led=None,y0=.06,open_frac=.5):
    """open or partially open wardrobe; back at z=-d/2"""
    q=np.random.default_rng(seed); t=.02; lm=True
    S.add(box(-w/2,0,-d/2,w/2,y0,d/2-.04,.001),carcass,lm=lm); S.add(box(-w/2,y0,-d/2,w/2,h,-d/2+.012,.0),carcass,lm=lm); S.add(box(-w/2,h-t,-d/2,w/2,h,d/2,.001),carcass,lm=lm); S.add(box(-w/2,y0,-d/2,w/2,y0+t,d/2,.001),carcass,lm=lm)
    n=max(1,round(w/.85)); b=w/n
    for i in range(n+1): x=-w/2+b*i; x=min(max(x,-w/2+t/2),w/2-t/2); S.add(box(x-t/2,y0,-d/2,x+t/2,h,d/2,.001),carcass,lm=lm)
    cols=[['cloth_1','cloth_5','cloth_3','cloth_4','cloth_1'],['cloth_2','cloth_6','cloth_4','cloth_1'],['cloth_7','cloth_5','cloth_1','cloth_8']]
    for i in range(n):
        x0,x1=-w/2+b*i+t,-w/2+b*(i+1)-t; cx=(x0+x1)/2; ty=(i+seed)%3; top=h-.36; S.add(box(x0,top,-d/2+.012,x1,top+t,d/2-.02,.001),carcass,lm=lm)
        for k in range(2): 
            xx=x0+(k+.5)*(x1-x0)/2
            if q.random()<.75: 
                if q.random()<.5: S.add(rbox((x1-x0)/2-.06,.18,d*.7,.012,2).move(xx,top+t+.09,0),['wicker','linen_sand','leather_cognac'][q.integers(0,3)])
                else: folded(S,xx,top+t,0,4,seed*31+i*7+k)
        if ty<2:
            rod=top-.05; S.add(tube([(x0,rod,0),(x1,rod,0)],.012,10),'bronze'); x=x0+.05; pal=cols[(seed+i)%3]
            while x<x1-.05: garment(S,x,rod,pal[q.integers(0,len(pal))],int(q.integers(1e6)),ty==1,min(.46,d-.1)); x+=q.uniform(.045,.075)
            if ty==0: # drawers under short hanging
                for k in range(2): S.add(box(x0+.002,y0+t+.21*k,-d/2+.02,x1-.002,y0+t+.21*(k+1)-.004,d/2-.03,.002),carcass,lm=lm); S.add(box(cx-.07,y0+t+.21*k+.16,d/2-.03,cx+.07,y0+t+.21*k+.172,d/2-.018,.002),'bronze')
        else:
            k=6; hs=(top-y0-t)/k
            for j in range(k):
                y=y0+t+hs*j
                if j: S.add(box(x0,y-t/2,-d/2+.012,x1,y+t/2,d/2-.02,.001),carcass,lm=lm)
                for e in range(2): 
                    xx=x0+(e+.5)*(x1-x0)/2
                    if j==0: [S.add(shoe(s).move(xx+s*.055,y+t/2,.04),['leather_cognac','leather_black','leather_ivory'][(i+j+e)%3]) for s in(-1,1)]
                    elif q.random()<.85: folded(S,xx,y+t/2,0,int(q.integers(3,6)),int(q.integers(1e6)))
        if led: S.add(box(x0+.02,top-.006,d/2-.05,x1-.02,top-.001,d/2-.035,0,0),'glow',fx=led)
    if led: S.fixture(led[0] if isinstance(led,tuple) else led,led,[dict(t='line',p=(-w/2+.05,h-.40,d/2-.04),p1=(w/2-.05,h-.40,d/2-.04),d=(0,-.75,-.45),lm=300*w)])
    if mode!='open':
        k=max(2,round(w/1.0)); dw=w/k+.03
        for i in range(k):
            if i==k-1 and mode=='half': x=-w/2+w/k*(i-1)+.06; zz=d/2+.034
            else: x=-w/2+w/k*i; zz=d/2+(.008 if i%2 else .034)
            S.add(box(x,y0-.02,zz,x+dw,h-.005,zz+.022,.002),door,lm=lm); S.add(box(x+dw-.035,1.0,zz+.022,x+dw-.028,1.35,zz+.030,.001),'bronze')
    S.collide(-w/2,-d/2,w/2,d/2+.05,2)
def shoe(s): 
    r=[(0,[(x*.036,z*.12) for x,z in ellipse(1,1,16,2.4)]),(.012,[(x*.040,z*.128) for x,z in ellipse(1,1,16,2.4)]),(.035,[(x*.037,z*.118-.002) for x,z in ellipse(1,1,16,2.2)]),(.06,[(x*.030,z*.075-.035) for x,z in ellipse(1,1,16)]),(.085,[(x*.027,z*.05-.06) for x,z in ellipse(1,1,16)])]; return orient_out(loft(r))
def slab_holes(S,x0,z0,x1,z1,y0,y1,holes,mat,lm=True):
    xs=sorted({x0,x1}|{v for h in holes for v in(h[0],h[2])}); zs=sorted({z0,z1}|{v for h in holes for v in(h[1],h[3])})
    P=[(x0,z0),(x1,z0),(x1,z1),(x0,z1)]; S.add(extrude(P,y0,y1,[poly_round(rect(*h),.02,4) for h in holes],.003),mat,lm=lm)
def sink(S,x0,z0,x1,z1,y,mat='steel',depth=.19):
    P=poly_round(rect(x0,z0,x1,z1),.02,4); c=np.array([(x0+x1)/2,(z0+z1)/2]); r=[(y,P),(y-depth+.02,[tuple(c+(np.array(p)-c)*.985) for p in P]),(y-depth,[tuple(c+(np.array(p)-c)*.90) for p in P])]
    m=loft(r,False,True); a=smooth(m); cc=np.array([c[0],y-depth*.4,c[1]]); 
    if ((a.v-cc)*a.n).sum()>0: a.n=-a.n;a.f=a.f[:,[0,2,1]]
    S.add(a.fix(),mat); S.add(cyl(.03,.004,18).move(c[0],y-depth+.001,c[1]),'chrome')
def faucet(S,h=.30,reach=.18,mat='bronze',r=.011): S.add(cyl(r*2.0,.012,18),mat); S.add(tube([(0,0,0),(0,h*.62,0)]+arc((0,h*.75,0),(0,h*1.12,reach*.5),(0,h*.88,reach),9)+[(0,h*.74,reach)],r,12),mat); S.add(tube([(.0,.05,0),(.055,.065,0)],.006,8),mat)
def tap_wall(S,mat='bronze',reach=.17): S.add(cyl(.024,.008,18).rot('x',90),mat); S.add(tube([(0,0,0),(0,0,reach-.02),(0,-.012,reach)],.010,12),mat); [S.add(cyl(.022,.045,18,.003).rot('x',90).move(k,0,0),mat) for k in(-.10,.10)]
def basin(S,w=.48,d=.34,h=.13,mat='ceramic',p=2.6):
    e=lambda k,j=1.: [(x*w/2*k,z*d/2*k*j) for x,z in ellipse(1,1,40,p)]; m=loft([(0,e(.70)),(.01,e(.76)),(h*.6,e(.95)),(h,e(1.)),(h+.003,e(.985)),(h,e(.96)),(h*.55,e(.90)),(.03,e(.70)),(.02,e(.2))],True,True)
    a,b,c=m.v[m.f[:,0]],m.v[m.f[:,1]],m.v[m.f[:,2]]; m=smooth(m); 
    if m.n[41+5,1]*0+ (m.n[41*2:41*3]*np.array([1,0,1])*m.v[41*2:41*3]).sum()<0: m.n=-m.n; m.f=m.f[:,[0,2,1]]
    S.add(m.fix(),mat); S.add(cyl(.02,.004,16).move(0,.021,0),'chrome')
def toilet(S,mat='ceramic',lid=True):
    """wall-hung pan, back at z=0, facing +z"""
    def sec(w,z0,z1,p=2.5): return [(x*w/2,(z0+z1)/2+z*(z1-z0)/2) for x,z in ellipse(1,1,36,p)]
    S.add(orient_out(loft([(.10,sec(.20,.0,.34)),(.14,sec(.25,.0,.42)),(.24,sec(.32,.0,.50)),(.34,sec(.36,.0,.54)),(.385,sec(.365,.0,.545)),(.395,sec(.355,.0,.54))])),mat); S.add(orient_out(loft([(.398,sec(.365,.02,.545)),(.402,sec(.372,.018,.549)),(.418,sec(.372,.018,.549)),(.424,sec(.36,.022,.543))])),mat)
    S.add(box(-.12,.98,0,.12,1.14,.008,.004,2),'chrome'); [S.add(box(a,.995,.008,b,1.125,.011,.002),'chrome') for a,b in((-.105,-.005),(.005,.105))]; S.collide(-.19,0,.19,.55,.5)
def roll(S): S.add(tube([(-.09,0,.02),(-.09,0,.07),(.07,0,.07)],.006,8),'bronze'); S.add(cyl(.05,.10,24,.004).rot('z',90).move(.05,-.03,.07),'paper'); S.add(cyl(.018,.02,12).rot('x',90).move(-.09,0,0),'bronze')
def shower(S,y=2.2,wall=.38,mat='bronze'):
    """rain head on wall arm at z=0 facing +z"""
    S.add(tube([(0,y,0),(0,y,wall)],.011,10),mat); S.add(tube([(0,y,wall),(0,y-.05,wall)],.010,10),mat); S.add(cyl(.13,.010,36,.003).move(0,y-.06,wall),mat); S.add(cyl(.03,.008,18).rot('x',90).move(0,y,0),mat); [S.add(cyl(.028,.035,20,.003).rot('x',90).move(k,1.08,0),mat) for k in(-.07,.07)]
    S.add(tube([(.22,.95,.03),(.22,1.75,.03)],.009,10),mat); S.add(tube([(.22,1.62,.05),(.22,1.80,.10)],[.012,.02],10),mat); S.add(tube([(.07,1.06,.03)]+arc((.09,.95,.06),(.14,.55,.08),(.22,1.0,.06),12)+[(.22,1.6,.05)],.006,8),'steel')
def towel_rail(S,w=.55,y=1.1,mat='towel',seed=0,bar='bronze'):
    S.add(tube([(-w/2,y,.07),(w/2,y,.07)],.008,10),bar); [S.add(tube([(k,y,0),(k,y,.07)],.007,8),bar) for k in(-w/2+.02,w/2-.02)]; n=14; V=[];T=[];W=w*.72; q=np.random.default_rng(seed)
    prof=[(-.55,.055),(-.3,.056),(-.05,.058),(0,.062),(.014,.07),(0,.082),(-.05,.086),(-.35,.09),(-.68,.093)]
    for i in range(n+1):
        u=(i/n-.5)*W
        for j,(yy,z) in enumerate(prof): V.append((u,y+yy+.0,z+.004*math.sin(u*28)*min(1,-yy*4 if yy<0 else 0)*(1 if j>4 else -.6))); T.append((u,j*.15))
    m=smooth(Mesh(V,np.zeros((len(V),3)),T,grid(n,len(prof)-1)),False); 
    if m.n[7*1+1,2]*0+m.n.reshape(n+1,-1,3)[:,7,2].mean()<0: m.n=-m.n;m.f=m.f[:,[0,2,1]]
    b=m.copy(); b.v-=b.n*.008; b.n=-b.n; b.f=b.f[:,[0,2,1]]; S.add(join([m,b]),mat)
def mirror(S,w,h,y,id,shape='rect',frame='bronze',led=None,name=None,lm=520,on=True):
    P=poly_round(rect(-w/2,-h/2,w/2,h/2),min(w,h)*.06 if shape=='rect' else 1e-3,6) if shape!='round' else ellipse(w/2,h/2,64)
    if shape=='pill': P=poly_round(rect(-w/2,-h/2,w/2,h/2),w/2.01,14)
    m=extrude(P,.012,.018,bev=.001).rot('x',90).move(0,y,0); P3=[(a,b) for a,b in P]
    front=m.n[:,2]>.9; S.add(m,'black_metal'); tri=earcut.triangulate_float64(np.array(P),np.array([len(P)],np.uint32)).reshape(-1,3); S.add(Mesh([[a,y+b,.0195] for a,b in P],[[0,0,1]]*len(P),P,tri).fix(),'mirror',cls=9); S.mirrors.append(dict(id=id,zone=S.zone,room=S.room,c=S.P((0,y,.0195)),n=S.D((0,0,1)),u=S.D((1,0,0)),w=w,h=h))
    if frame: S.add(tube([(a,y+b,.014) for a,b in P],.007,6,True),frame)
    if led:
        Q=[(a*(1-.03/ (w/2)),b*(1-.03/(h/2))) for a,b in P]; S.add(tube([(a,y+b,.004) for a,b in Q],.004,5,True),'glow',fx=led); S.fixture(led,name,[dict(t='line',p=(-w/2,y,.03),p1=(-w/2,y+.001,.03),d=(-.6,0,.6),lm=1)]+[dict(t='line',p=a,p1=b,d=d,lm=lm/4) for a,b,d in(((-w/2-.03,y-h*.4,.04),(-w/2-.03,y+h*.4,.04),(-.6,0,.8)),((w/2+.03,y-h*.4,.04),(w/2+.03,y+h*.4,.04),(.6,0,.8)),((-w*.4,y+h/2+.03,.04),(w*.4,y+h/2+.03,.04),(0,.6,.8)),((-w*.4,y-h/2-.03,.04),(w*.4,y-h/2-.03,.04),(0,-.6,.8)))],on=on)
def bottles(S,n,dx,seed,z=0):
    q=np.random.default_rng(seed); M_=['ceramic_matte','ceramic','ceramic_dark','ceramic_clay','brass']
    for i in range(n): r=q.uniform(.02,.032); h=q.uniform(.09,.17); S.add(lathe([(0,0),(r,0),(r,h*.72),(r*.4,h*.8),(r*.4,h*.9),(r*.55,h*.92),(r*.55,h),(0,h)],16),M_[q.integers(0,5)]) if False else S.add(lathe([(0,0),(r,0),(r,h*.72),(r*.4,h*.8),(r*.4,h*.9),(r*.55,h*.92),(r*.55,h),(0,h)],16).move(i*dx,0,z+q.uniform(-.01,.01)),M_[q.integers(0,5)])
def hob(S,w=.60,d=.40,n=5):
    S.add(box(-w/2,0,-d/2,w/2,.008,d/2,.003,1),'black_glass'); C=[(-w*.30,-d*.24),(w*.30,-d*.24),(-w*.30,d*.24),(w*.30,d*.24),(0,0)] if n==5 else [(w*(-.33+.33*i),d*(-.22+.44*j)) for i in range(3) for j in range(2)]
    for x,z in C[:n]:
        S.add(lathe([(0,.008),(.045,.008),(.045,.018),(.03,.022),(0,.022)],20).move(x,0,z),'gunmetal')
        for a in range(4): S.add(box(.018,.030,-.005,.085,.040,.005,.002).rot('y',a*90).move(x,0,z),'black_metal'); S.add(box(.078,.008,-.005,.086,.036,.005,.001).rot('y',a*90).move(x,0,z),'black_metal')
def bed(S,w,L,sheets,blanket,pil,seed=0,head='boucle_taupe',hh=1.05,hw=None,base='walnut',throw=None,foldc='linen_white'):
    """head at z=-L/2, foot toward +z"""
    hw=hw or w+.16; n=max(2,round(hw/.42)); pw=hw/n
    for i in range(n): S.add(cushion(pw-.006,hh-.18,.09,.035,.012,seed+i,.08).move(-hw/2+pw*(i+.5),.18,-L/2+.0),head)
    S.add(box(-hw/2,.02,-L/2-.05,hw/2,hh-.03,-L/2-.035,.002,1,.3),base); S.add(box(-w/2-.03,.10,-L/2+.03,w/2+.03,.26,L/2+.03,.02,2,.2),head); S.add(box(-w/2+.10,0,-L/2+.12,w/2-.10,.10,L/2-.10,.004),base)
    m=cushion(w-.01,.27,L-.06,.06,.0,seed+7,.10,.001).move(0,.255,.03); S.add(m,sheets); top=.537
    dl=L*.66; S.add(drape(w+.03,dl,.30,.0,.22,.040,.07,.05,.009,seed+1,.013).move(0,top,L/2-dl/2+.03),blanket)
    S.add(drape(w+.085,.30,.27,0,0,.066,.07,.05,.006,seed+2,.011).move(0,top,L/2-dl-.03),foldc)
    if throw: S.add(drape(w+.115,.50,.32,.0,.0,.074,.075,.05,.006,seed+3,.012).move(0,top,L/2-.46),throw)
    k=2 if w>1.2 else 1
    for i in range(k):
        x=(i-(k-1)/2)*w/2*.98
        S.add(pillow(w/2*.92 if k>1 else w*.8,.48,.19,seed+11+i,14,.05).rot('x',-32).move(x,top+.19,-L/2+.20),pil[0]); S.add(pillow(w/2*.88 if k>1 else w*.7,.46,.17,seed+14+i,14,.05).rot('x',-40).move(x*.98,top+.18,-L/2+.36),pil[1])
    if len(pil)>2: 
        for i in range(k): S.add(pillow(.44,.44,.15,seed+17+i,14).rot('x',-38).move((i-(k-1)/2)*w*.36,top+.175,-L/2+.52),pil[2])
    if len(pil)>3: S.add(pillow(.62,.28,.13,seed+19,14).rot('x',-42).move(0,top+.12,-L/2+.65),pil[3])
    S.collide(-w/2-.03,-L/2-.05,w/2+.03,L/2+.03,.6)
def nightstand(S,w,d,h,mat,drawers=1): 
    S.add(box(-w/2,h-.20*drawers,-d/2,w/2,h,d/2-.02,.004),mat,lm=True); [S.add(box(-w/2+.004,h-.20*(i+1)+.004,d/2-.02,w/2-.004,h-.20*i-.012,d/2,.002),mat,lm=True) for i in range(drawers)]; S.add(box(-w/2+.05,0,-d/2+.04,w/2-.05,h-.20*drawers,d/2-.09,.004),'black_metal'); S.collide(-w/2,-d/2,w/2,d/2,.5)
def pendant_line(S,L,y,fx,name,lm=2600,ceil=2.85,n=5):
    """alabaster cylinders on a slim bronze beam"""
    S.add(box(-L/2,y+.10,-.012,L/2,y+.135,.012,.003,1,.3),'bronze'); [S.add(tube([(k*L*.38,y+.13,0),(k*L*.38,ceil,0)],.0022,5),'black_metal') for k in(-1,1)]; [S.add(cyl(.05,.02,20,.003).move(k*L*.38,ceil-.02,0),'bronze') for k in(-1,1)]; E=[]
    for i in range(n): x=-L/2+L*(i+.5)/n; S.add(lathe([(0,-.17),(.040,-.17),(.052,-.155),(.052,.085),(.046,.10),(0,.10)],24).move(x,y,0),'alabaster',fx=fx); S.add(cyl(.056,.012,24,.002).move(x,y+.09,0),'bronze'); E.append(dict(t='shade',p=(x,y-.04,0),r=.05,h=.25,lm=lm/n))
    S.fixture(fx,name,E,anchor=S.P((0,y,0)))
def globe(S,y,fx,name,r=.12,lm=700,ceil=2.7,mat='alabaster',on=True): S.add(sphere(r,24,14).move(0,y,0),mat,fx=fx); S.add(tube([(0,y+r,0),(0,ceil,0)],.0022,5),'black_metal'); S.add(cyl(.045,.02,20,.003).move(0,ceil-.02,0),'bronze'); S.add(lathe([(.03,y+r-.012),(.03,y+r+.02),(.01,y+r+.03)],16),'bronze'); S.fixture(fx,name,[dict(t='sphere',p=(0,y,0),r=r,lm=lm)],on=on)
def sconce(S,y,fx,name,lm=330,on=True): S.add(cyl(.045,.012,24,.003).rot('x',90).move(0,y,0),'brass'); S.add(tube([(0,y,0),(0,y,.06)],.007,8),'brass'); S.add(lathe([(0,-.11),(.030,-.11),(.036,-.10),(.036,.10),(.030,.11),(0,.11)],20).move(0,y,.085),'alabaster',fx=fx); S.fixture(fx,name,[dict(t='shade',p=(0,y,.085),r=.036,h=.2,lm=lm)],on=on)
