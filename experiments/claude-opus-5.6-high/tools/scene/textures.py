"""Procedural, tileable surface textures. Output: assets_src/tex/<i>_<name>.png (RGBA: sRGB albedo + roughness) and _n.png (normal xy).
Each layer declares its real-world size in metres. All content is generated here; no external images."""
import numpy as np,cv2,os,json
N=1024; os.makedirs('assets_src/tex',exist_ok=True); rng=np.random.default_rng(7)
fy=np.fft.fftfreq(N)[:,None]*N; fx=np.fft.rfftfreq(N)[None,:]*N
def spec(beta,lo=1,hi=512,ax=1.,ay=1.,seed=None):
    r=np.random.default_rng(seed) if seed is not None else rng
    k=np.sqrt((fx/ax)**2+(fy/ay)**2); k[0,0]=1; a=k**(-beta/2)*(k>=lo)*(np.exp(-(k/hi)**4)); a[0,0]=0
    n=np.fft.irfft2(np.fft.rfft2(r.standard_normal((N,N)))*a,s=(N,N)); return (n/n.std()).astype(np.float32)
gx,gy=np.meshgrid(np.arange(N,dtype=np.float32),np.arange(N,dtype=np.float32))
def warp(im,dx,dy): return cv2.remap(im.astype(np.float32),((gx+dx)%N).astype(np.float32),((gy+dy)%N).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
def blur(a,s): p=int(s*4)+2; q=cv2.copyMakeBorder(a.astype(np.float32),p,p,p,p,cv2.BORDER_WRAP); return cv2.GaussianBlur(q,(0,0),s)[p:-p,p:-p]
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def mix(a,b,t): return a+(b-a)*t[...,None]
C=lambda h: np.array([int(h[i:i+2],16)/255 for i in(0,2,4)],np.float32)
META=[]
def out(name,size,col,rough,height,nstr,avg=None):
    """height in millimetres"""
    i=len(META); col=np.clip(col,0,1); rough=np.clip(np.broadcast_to(rough,(N,N)),0.02,1)
    h=height*nstr; mpp=size/N*1000; dx=(np.roll(h,-1,1)-np.roll(h,1,1))/(2*mpp); dy=(np.roll(h,-1,0)-np.roll(h,1,0))/(2*mpp)
    l=np.sqrt(dx*dx+dy*dy+1); n=np.stack([-dx/l,-dy/l],-1)*.5+.5
    rgba=np.dstack([col[...,::-1],rough]); cv2.imwrite(f'assets_src/tex/{i:02d}_{name}.png',(rgba*255+rng.random((N,N,1))).clip(0,255).astype(np.uint8))
    cv2.imwrite(f'assets_src/tex/{i:02d}_{name}_n.png',(np.dstack([np.ones((N,N))*.5,n[...,1],n[...,0]])*255+.5).clip(0,255).astype(np.uint8))
    lin=np.where(col<=.04045,col/12.92,((col+.055)/1.055)**2.4); META.append(dict(i=i,name=name,size=size,mean=[float(v) for v in lin.reshape(-1,3).mean(0)],rough=float(rough.mean())))
one=np.ones((N,N,3),np.float32); fbm=spec(2.6); fine=spec(1.2,20,400); mid=spec(2.,4,120)
# 0 satin paint: faint roller texture
out('paint',1.2,one*(.965+.006*fbm[...,None]),.62+.02*mid,spec(1.,60,300)*.012,1)
def wood(base,dark,light,size,cont,pore,seed,rings=7.,rough=.42):
    a=spec(3.4,1,24,.10,1.,seed); b=spec(2.,2,240,.03,1.,seed+1); f=spec(1.0,30,480,.02,1.,seed+2); w=spec(2.6,1,30,.35,1.,seed+3)
    ph=gy/N*rings*2*np.pi*1+a*4.2+w*.35; g=.5+.5*np.sin(ph); g=g**1.6; t=np.clip(.34*g+.40*(b*.42+.5)+.22*(f*.35+.5),0,1)
    c=mix(np.broadcast_to(C(light),(N,N,3)),np.broadcast_to(C(base),(N,N,3)),ss(.15,.55,t)); c=mix(c,np.broadcast_to(C(dark),(N,N,3)),ss(.5,1.05,t)*cont)
    p=ss(1.5,2.6,spec(.6,60,500,.035,1.,seed+4)); c=c*(1-p[...,None]*pore); ray=ss(1.6,2.8,spec(1.6,10,200,.3,1.2,seed+5)); c=c*(1+.05*ray[...,None])
    c=c*(1+.035*spec(3.,1,8,seed=seed+6)[...,None]); return c,rough+.10*p+.05*(t-.5),-(p*.10)+f*.012,1.
c=wood('b98f62','93683f','cda87c',1.6,.55,.22,11,6,.40); out('oak',1.6,*c)
c=wood('a8774b','7a5030','bd8c5f',1.4,.75,.25,31,9,.38); out('freijo',1.4,*c)
c=wood('5f4130','38241a','7a5842',1.4,.85,.28,51,8,.36); out('walnut',1.4,*c)
def veins(seed,n=3,w=.05,wa=70,beta=3.6,hi=14):
    """long flowing veins: level lines of a tilted plane bent by smooth noise (tileable), width modulated, finer branches per octave"""
    v=np.zeros((N,N),np.float32); K=[(1,1),(1,-2),(2,1),(3,-1),(2,3)]
    for i in range(n):
        s_=seed+i*10; kx,ky=K[i%5]; ph=np.pi*2*(kx*gx+ky*gy)/N+spec(3.6,1,30,seed=s_)*(1.5+.35*i)+spec(2.6,8,120,seed=s_+1)*(.10+.05*i); q=np.sin(ph/1.)
        c_=np.cos(ph); g=np.hypot((np.roll(q,-1,1)-np.roll(q,1,1))/2,(np.roll(q,-1,0)-np.roll(q,1,0))/2)+.002; d=np.abs(q)/g
        m=ss(-.7,1.0,spec(3.2,1,12,seed=s_+3))*(.35+.65*(c_>0)); wd=w*(16+40*ss(-1.2,1.6,spec(2.8,1,40,seed=s_+4)))/(1+.8*i); v=np.maximum(v,(np.exp(-(d/(wd*.8+.6))**1.35)*.85+.10*np.exp(-d/(wd*5+3)))*m*(1-.2*i))
    return v
v=veins(101,4,.12); s=blur(veins(151,2,1.6,90),10); cl=spec(3.,1,30,seed=102)
c=one*C('e9e5de')*(1+.018*cl[...,None]); c=mix(c,one*C('a59b8e'),v*.62); c=mix(c,one*C('cfc7bb'),s*.6); out('marble_ivory',2.4,c,.16+.05*v+.012*fine,-v*.02,1)
# travertine: horizontal bands with pits
b=spec(2.4,2,200,.10,1.,201); b2=spec(1.4,20,300,.06,1.,202); t=np.clip(.5+.22*b+.10*b2,0,1); pit=ss(2.0,2.7,spec(1.3,14,240,.38,1.,203)+.35*b)
c=mix(one*C('cdb89a'),one*C('eadfcb'),t); c=mix(c,one*C('b0946f'),ss(.9,2.2,-b)*.5); c=c*(1-.28*pit[...,None]); out('travertine',1.8,c,.42+.3*pit,-pit*.5,1)
v=veins(301,5,.10,110); v2=blur(veins(351,3,1.4,120),6); cl=spec(2.4,1,80,seed=303); c=mix(one*C('16302a'),one*C('2f5a4a'),ss(-1.4,1.6,cl)); c=mix(c,one*C('6f9a85'),v2*.30); c=mix(c,one*C('b9cdbd'),v*.50); out('marble_green',1.8,c,.10+.04*v,-v*.01,1)
v=veins(401,4,.07,90); cl=spec(2.4,1,80,seed=403); c=mix(one*C('24211f'),one*C('3a3532'),ss(-1.4,1.8,cl)); c=mix(c,one*C('a8967c'),v*.45); out('stone_dark',1.8,c,.17+.06*v,-v*.01,1)
# limewash: overlapping brush clouds
q=warp(spec(2.6,2,120,seed=501),spec(2.5,1,30,seed=502)*60,spec(2.5,1,30,seed=503)*60); q2=warp(spec(1.7,6,200,.6,1,504),fbm*30,mid*20); c=one*(.945+.0105*q[...,None]+.0055*q2[...,None]); out('limewash',2.6,c,.86+.03*q,q2*.035+fine*.012,1)
def weave(per,seed,amp=.22,slub=.25):
    w=spec(2.2,2,60,seed=seed)*per*.05; X=(gx+w)/per*2*np.pi; Y=(gy+np.roll(w,300,0))/per*2*np.pi; a=np.sin(X)*np.cos(Y*.5); 
    over=(np.sin(X/2)*np.sin(Y/2))>0; hx=np.abs(np.sin(X/2));hy=np.abs(np.sin(Y/2)); h=np.where(over,hx**.6*(.6+.4*hy),hy**.6*(.6+.4*hx)); sl=spec(1.6,2,300,.04,1.4,seed+1)*over+spec(1.6,2,300,1.4,.04,seed+2)*(~over); return h.astype(np.float32),sl
h,sl=weave(8,601); out('linen',.55,one*(.74+.13*h[...,None]+.045*sl[...,None]),.88,h*.22,1.)
# boucle: worley-like loops
def loops(n,seed,j=.42):
    r=np.random.default_rng(seed); cell=N/n; best=np.full((N,N),9.,np.float32); ang=np.zeros((N,N),np.float32); P=(np.stack(np.meshgrid(np.arange(n),np.arange(n)),-1)+.5+r.uniform(-j,j,(n,n,2))); A=r.uniform(0,2*np.pi,(n,n)); cx=(gx/cell);cy=(gy/cell);ix=cx.astype(int);iy=cy.astype(int)
    for dx in(-1,0,1):
        for dy in(-1,0,1):
            a=(ix+dx)%n;b=(iy+dy)%n;p=P[b,a]; X=cx-(p[...,0]+(ix+dx-a));Y=cy-(p[...,1]+(iy+dy-b)); d=np.sqrt(X*X+Y*Y); k=d<best; best=np.where(k,d,best); ang=np.where(k,np.arctan2(Y,X)+A[b,a],ang)
    return best,ang
d,a=loops(46,611); h=np.sqrt(np.clip(1-(d/.72)**2,0,1))+.12*np.sin(a*3+d*14); out('boucle',.42,one*(.66+.26*ss(.1,1.,h)[...,None]+.02*fine[...,None]),.93,h*1.5,1.)
r=spec(1.8,3,200,.12,1.3,621); Y=(gy+spec(2.4,1,40,seed=622)*3)/12*2*np.pi; X=(gx+np.where((gy//12)%2>0,8,0)+r*2)/16*2*np.pi; h=np.abs(np.sin(Y/2))**.7*(.55+.45*np.abs(np.sin(X/2))); out('wool',.9,one*(.70+.17*h[...,None]+.05*r[...,None]),.95,h*1.8,1.)
d,a=loops(120,631); q=np.clip(d,0,1); cr=spec(2.2,3,90,seed=632); out('leather',.5,one*(.80-.10*ss(.35,.8,q)[...,None]+.035*cr[...,None]),.40+.16*ss(.3,.8,q)+.03*cr,-ss(.3,.85,q)*.10+cr*.05,1.)
# terrazzo chips
base=one*C('ded8cf'); c=base*(1+.01*fine[...,None]); 
for n,s,th in((14,641,.33),(26,642,.31),(52,643,.30)):
    r=np.random.default_rng(s); d,a=loops(n,s); rr=.72+.28*np.sin(a*2)+.18*np.sin(a*3+1); m=ss(.02,-.02,d-th*rr*.9)
    ix=(gx/(N/n)).astype(int);iy=(gy/(N/n)).astype(int); pal=np.stack([C(h) for h in('b5644a','8c8a83','c9a27e','5d6a5f','f1ece2','a9988a')]); lab=cv2.resize(r.integers(0,6,(n,n)).astype(np.uint8),(N,N),interpolation=cv2.INTER_NEAREST)
    lab=(np.floor(np.clip((spec(3,1,n*1.2,seed=s+9)*1.2+3),0,5.99))).astype(int); c=mix(c,pal[lab],m)
out('terrazzo',1.1,c,.22,fine*.004,1.)
q=warp(spec(2.4,1,200,seed=651),fbm*40,mid*30); c=one*(.80+.035*q[...,None]+.012*fine[...,None]); pit=ss(2.7,3.3,spec(1.,20,200,seed=652)); out('microcement',2.4,c*(1-.12*pit[...,None]),.55+.05*q,q*.03-pit*.12,1.)
v=spec(1.4,4,260,1.,.35,661); out('velvet',.6,one*(.82+.05*v[...,None]+.05*fbm[...,None]),.80,fine*.05,1.)
v=spec(.8,4,500,.012,1.,671); out('brushed',.5,one*(.90+.03*v[...,None]),.30+.05*v,v*.004,1.)
# lattice rug (ogee trellis, as drawn in the plan) 0.60 m repeat
u=(gx/N*2)%1;w=(gy/N*2)%1; X=np.abs(((u+.5)%1)-.5)*2;Y=np.abs(((w+.5)%1)-.5)*2; f=X+Y+.16*np.sin(2*np.pi*X)*0-1+.14*np.sin(np.pi*2*(X-Y)*.5)*np.sign(X-Y)*0; d=np.abs(f+.10*np.cos(np.pi*4*X)*1.0-.0); line=ss(.115,.07,d); r=spec(1.6,4,400,.3,1.,681); hh=np.abs(np.sin(gy/9*np.pi))**.7
c=mix(one*C('b9ab9b'),one*C('ece5d9'),line)*(.90+.08*hh[...,None]+.035*r[...,None]); out('rug_lattice',1.0,c,.95,hh*1.2+line*1.6,1.)
X=(gx/64)%1;k=((gy/40+np.abs(X-.5)*1.6)%1); h=np.sin(np.pi*k)**.6*(np.sin(np.pi*((X*2)%1))**.5); out('knit',.5,one*(.68+.22*h[...,None]+.03*fine[...,None]),.95,h*3.,1.)
# art sheets: 2x2 abstract paintings each
def art(seed,pals,bg):
    im=np.zeros((N,N,3),np.float32); r=np.random.default_rng(seed); H=N//2; yy,xx=np.mgrid[0:H,0:H]/H
    for q in range(4):
        pal=[C(h) for h in pals[q]]; a=np.ones((H,H,3),np.float32)*C(bg[q]); n1=cv2.resize(spec(2.8,1,20,seed=seed+q*7),(H,H)); n2=cv2.resize(spec(1.6,8,300,.25,1,seed+q*7+1),(H,H))
        for j in range(r.integers(4,7)):
            t=r.integers(0,3); cx,cy=r.uniform(.15,.85,2); 
            if t==0: rr=r.uniform(.12,.30); m=ss(.006,-.006,np.hypot(xx-cx,(yy-cy)*r.uniform(.8,1.2))-rr-.012*n1)
            elif t==1: th=r.uniform(-.5,.5); dd=(xx-cx)*np.cos(th)+(yy-cy)*np.sin(th); ee=-(xx-cx)*np.sin(th)+(yy-cy)*np.cos(th); m=ss(.006,-.006,np.maximum(np.abs(dd)-r.uniform(.1,.35),np.abs(ee)-r.uniform(.04,.2))-.01*n1)
            else: rr=r.uniform(.2,.42); m=ss(.006,-.006,np.hypot(xx-cx,yy-cy)-rr-.01*n1)*ss(-.005,.005,(yy-cy)*np.cos(j)+(xx-cx)*np.sin(j))
            m=m*(.90+.10*np.clip(n2,-1,1)); a=mix(a,np.ones_like(a)*pal[j%len(pal)],m)
        for j in range(2): x0=r.uniform(.1,.9); m=ss(.0035,.0015,np.abs(yy-.5-(.3*np.sin(xx*r.uniform(2,5)+x0*9)))) ; a=mix(a,np.ones_like(a)*C('2a2522'),m*.8)
        a*=1+.03*n2[...,None]; oy,ox=(q//2)*H,(q%2)*H; im[oy:oy+H,ox:ox+H]=a
    return im
A=art(701,[['a4502e','d8b48a','2f3b35','e8dcc8'],['22405a','c9a66b','e2d8c8','7d8f94'],['35513f','c96f3f','e6d6b8','1f2421'],['6b4a3a','d9c7ae','b2643e','3c3a38']],['eee5d6','ece6dc','f0e8d8','e9dfcf']); out('art_a',1.,A,.75,fine*.03,1.)
A=art(801,[['37456b','c7b7a3','9aa3b8','20242e'],['b86a54','e3c8b4','7c6a63','f0e6da'],['1d2f4a','d5a24c','8aa0b4','efe8dc'],['585d4a','c8b98f','2b2b27','a5553a']],['ebe7df','f2ebe2','ede8df','ece5d4']); out('art_b',1.,A,.75,fine*.03,1.)
d,a=loops(12,901); q=spec(2.2,2,90,seed=902); out('glaze',.9,one*(.86+.05*q[...,None]),.12+.03*np.abs(q),q*.10,1.)
# leaf: u along midrib
yy=np.abs(gy/N-.5)*2; side=np.abs(((gx/N*9+yy*2.2)%1)-.5)*2; vein=np.maximum(ss(.06,.02,yy),ss(.90,.98,side)*.55); q=spec(2.2,2,120,seed=911); c=mix(one*C('3f5a34'),one*C('5f7c46'),ss(-1.3,1.6,q)); c=mix(c,one*C('9db07a'),vein*.55); out('leaf',.3,c,.42+.05*q,vein*.5+q*.05,1.)
X=gx/32;Y=gy/16; o=((np.floor(X)+np.floor(Y))%2)>0; h=np.where(o,np.abs(np.sin(np.pi*X)),np.abs(np.sin(np.pi*Y)))**.6; r=spec(1.6,2,200,.1,1,921); out('wicker',.4,one*(.55+.33*h[...,None]+.04*r[...,None]),.65,h*2.2,1.)
h,sl=weave(10,931); out('sheer',.5,one*(.90+.05*h[...,None]+.03*sl[...,None]),.9,h*.12+sl*.03,1.)
json.dump(META,open('assets_src/tex/meta.json','w'),indent=1); print(len(META))
th=[cv2.resize(cv2.imread(f"assets_src/tex/{m['i']:02d}_{m['name']}.png"),(256,256),interpolation=cv2.INTER_AREA) for m in META]
while len(th)%7: th.append(np.zeros_like(th[0]))
os.makedirs('evidence/studies',exist_ok=True); cv2.imwrite('evidence/studies/material_board.jpg',np.vstack([np.hstack(th[i:i+7]) for i in range(0,len(th),7)]))
