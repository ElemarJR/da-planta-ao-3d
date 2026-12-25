"""Doors, windows, curtains and blinds: static frames plus moving parts with two baked states (0 closed, 1 open)."""
from geo import *
from arch import MODEL,OPEN,ROOM,CEIL,ZONEOF,POLY,GROUP,X,Z,roomat
from shapely.geometry import Point
DYN=[]
LEAFMAT={**{f'D{i:02d}':'freijo' for i in(14,15,16,17,18,22,23,24,25)},**{f'D{i:02d}':'lac_white' for i in(1,2,3,4,5,6,7,8,9,10,11,12,13,19,20,21,26,27)},'D28':'freijo','D29':'freijo'}
def doors(S):
    for d in MODEL['doors']:
        r=d['rect']; H=d['height']; ax=d['axis']; g=GROUP[d['id']]; z=d['zones'][0]; S.zone,S.room=ZONEOF.get(z,z),z; S.cls=5; col='walnut' if LEAFMAT[d['id']]=='freijo' else 'lac_white'
        if d['id']=='D25': col='black_metal'
        # lining + architraves
        a,b=(r[0],r[2]) if ax=='x' else (r[1],r[3]); c0,c1=(r[1],r[3]) if ax=='x' else (r[0],r[2]); t=.022; ov=.012; cw=.065
        def B(u0,y0,v0,u1,y1,v1,zone=None):
            m=box(u0,y0,v0,u1,y1,v1,.002,1,.25) if ax=='x' else box(v0,y0,u0,v1,y1,u1,.002,1,.25)
            if zone: S.zone,S.room=ZONEOF.get(zone,zone),zone
            S.add(m,col,wall=g)
        B(a-.006,0,c0-.004,a+t-.002,H,c1+.004); B(b-t+.002,0,c0-.004,b+.006,H,c1+.004); B(a-.006,H-t+.002,c0-.0035,b+.006,H+.006,c1+.0035)
        for v,s in((c0,-1),(c1,1)):
            m=((a+b)/2,v+s*.05) if ax=='x' else (v+s*.05,(a+b)/2); rm=roomat(*m) or z; e0,e1=sorted((v,v+s*ov)); B(a-cw+t,0,e0,a+t,H-t+cw,e1,rm) if roomat(*( (a-cw+.01,v+s*.03) if ax=='x' else (v+s*.03,a-cw+.01))) else None
            B(b-t,0,e0,b+cw-t,H-t+cw,e1,rm) if roomat(*( (b+cw-.01,v+s*.03) if ax=='x' else (v+s*.03,b+cw-.01))) else None; B(a+t,H-t,e0,b-t,H-t+cw,e1,rm)
        # leaf: local frame hinge at origin, leaf along +X (closed), rotated at run time
        h=np.array(d['hinge']); s=np.array(d['shut_to'])-h; o=np.array(d['open_to'])-h; L=(b-a)-2*t-.006; ca=math.degrees(math.atan2(-s[1],s[0])); oa=math.degrees(math.atan2(-o[1],o[0])); da=(oa-ca+180)%360-180; S.zone,S.room=ZONEOF.get(z,z),z; hx=a+t+.003 if (s[0]>0 if ax=='x' else s[1]>0) else b-t-.003; hp=[hx,float(h[1])] if ax=='x' else [float(h[0]),hx]
        if d['kind']=='pocket': hp=[a+t,float((c0+c1)/2)]; da=0; slide=[-(L-.03),0.]
        key='door:'+d['id']; S.dyn=key; m=LEAFMAT[d['id']]; Y1=H-t-.004
        with S.at(hp[0],hp[1],ca):
            if d['leaf']=='glass':
                for q in((0,.006,.05,Y1),(L-.05,.006,L,Y1),(.05,.006,L-.05,.07),(.05,Y1-.06,L-.05,Y1)): S.add(box(q[0],q[1],-.018,q[2],q[3],.018,.002,1,.2),'black_metal')
                S.add(box(.05,.07,-.004,L-.05,Y1-.06,.004,0,0),'glass_bronze',cls=8)
            else:
                S.add(box(0,.006,-.019,L,Y1,.019,.002,1,.16,1),m)
                for sd in(-1,1): # shallow vertical groove lines as slim brass inlay on timber doors
                    if m=='freijo': S.add(box(L*.18,.02,sd*.0192-.0004,L*.18+.004,Y1-.02,sd*.0192+.0004,0,0,.3),'brass')
            if d['kind']!='pocket':
                for sd in(-1,1): S.add(box(L-.075,.98,sd*.019,L-.045,1.06,sd*.026,.002),'bronze'); S.add(tube([(L-.06,1.02,sd*.024),(L-.06,1.02,sd*.058),(L-.09,1.02,sd*.062),(L-.185,1.02,sd*.060)],.0075,8),'bronze')
            else: [S.add(box(L-.06,.95,sd*.0192,L-.045,1.12,sd*.021,.001),'bronze') for sd in(-1,1)]
        S.dyn=None; DYN.append(dict(key=key,type='door',id=d['id'],name=d['name'],kind=d['kind'],hinge=hp,yaw=ca,swing=da,slide=slide if d['kind']=='pocket' else None,L=L,H=H,wall=g,open=d['default']=='open',zones=[ZONEOF.get(q,q) for q in d['zones']],glass=d['leaf']=='glass'))
OPERABLE={'W03','W04','W05','W12','W18'}
def windows(S):
    for w in MODEL['windows']:
        r=w['rect']; ax=w['axis']; g=GROUP[w['id']]; y0,y1=w['sill'],w['head']; a,b=(r[0],r[2]) if ax=='x' else (r[1],r[3]); c0,c1=(r[1],r[3]) if ax=='x' else (r[0],r[2]); m=(a+b)/2
        inside=1 if roomat(*((m,c1+.06) if ax=='x' else (c1+.06,m))) and ROOM[roomat(*((m,c1+.06) if ax=='x' else (c1+.06,m)))]['kind']!='outdoor' else -1
        fc=(c0+c1)/2 if c1-c0<.15 else (c0+.05 if inside>0 else c1-.05); zn=w['zone']; S.zone,S.room=ZONEOF.get(zn,zn),zn; S.cls=5
        def B(u0,ya,v0,u1,yb,v1,mat='black_metal',r_=.002,cls=None,sub=.3):
            S.add(box(u0,ya,v0,u1,yb,v1,r_,1,sub) if ax=='x' else box(v0,ya,u0,v1,yb,u1,r_,1,sub),mat,wall=g,cls=cls)
        f=.035; D=.045
        B(a,y0,fc-D,a+f,y1,fc+D); B(b-f,y0,fc-D,b,y1,fc+D); B(a,y1-f,fc-D,b,y1,fc+D); B(a,y0,fc-D,b,y0+(.012 if y0==0 else f),fc+D)
        n=w['panels']; A0,B0=a+f,b-f; pw=(B0-A0)/n; yb=y0+(.014 if y0==0 else f); yt=y1-f; st=.032
        op=w['id'] in OPERABLE
        for i in range(n):
            fix=w['type']=='fixed'; mov=op and ((n==2 and i==1) or (n==4 and i in(1,2))); tr=0 if fix or w['type']=='awning' else (.017 if (i%2==0) == (n==2 or i<2) else -.017)
            if n==4 and not fix: tr=.017 if i in(0,3) else -.017
            u0,u1=A0+pw*i-(0 if i==0 or fix else st*.5),A0+pw*(i+1)+(0 if i==n-1 or fix else st*.5); S.dyn=f'win:{w["id"]}:{i}' if mov else None; e=.0 if not fix else 0
            v0,v1=fc+tr-.014,fc+tr+.014
            if fix:
                if i: B(u0-.02,yb,fc-.03,u0+.02,yt,fc+.03)
                B(u0+(.02 if i else 0),yb,fc-.006,u1-(.02 if i<n-1 else 0),yt,fc+.006,'glass',0,8,0)
            else:
                B(u0,yb,v0,u0+st,yt,v1);B(u1-st,yb,v0,u1,yt,v1);B(u0+st,yt-st,v0,u1-st,yt,v1);B(u0+st,yb,v0,u1-st,yb+st,v1); B(u0+st,yb+st,fc+tr-.004,u1-st,yt-st,fc+tr+.004,'glass' if y0<1.4 else 'glass_flute',0,8,0)
            if mov: sgn=-1 if i==1 else 1; DYN.append(dict(key=S.dyn,type='win',id=w['id'],name=w['name'],slide=[sgn*(pw-st),0.] if ax=='x' else [0.,sgn*(pw-st)],rect=[round(v,3) for v in((u0,v0,u1,v1) if ax=='x' else (v0,u0,v1,u1))],open=w['open'],wall=g,zone=S.zone))
            S.dyn=None
        # ---- covers
        if not w['cover']: continue
        key='cur:'+w['id']; top=y1-.02
        if w['cover']=='curtain':
            face=c1 if inside>0 else c0; recess=w['id'] in('W01','W17'); cc=face-inside*.055 if recess else face+inside*.062
            top=(y1-.02) if recess else (CEIL.get(zn,2.7) if zn not in('social','master') else (2.70 if zn=='social' else 2.68))-.012; ex=-.012 if recess else (.07 if w['type']!='fixed' else -.03)
            U0,U1=a-ex,b+ex; W_=U1-U0; fab='sheer' if zn=='social' else 'sheer'; ys=np.linspace(.012,top,10); stack=max(.15,.085*W_)
            if not recess: B(U0-.02,top,cc-.05,U1+.02,top+.012,cc+.05,'lac_white')
            for s in(-1,1):
                hw=W_/2; N=max(24,int(hw/.017)); t=np.linspace(0,1,N+1); amp0,amp1=.026,.040; pl=max(4,round(hw/.115)); ph=t*pl*2*PI; V=[]
                for (span,amp,k) in((hw+.0,amp0,0.),(stack,amp1,.35)):
                    u=t*span; P=[]
                    for y in ys:
                        yy=(y-ys[0])/(ys[-1]-ys[0]); f_=1-.25*yy; off=amp*f_*np.sin(ph)+amp*.25*np.sin(ph*.5+1)*(1-yy); uu=u+k*.0; P.append(np.stack([uu if s<0 else -uu,np.full(N+1,y),off],1))
                    V.append(np.array(P).transpose(1,0,2))
                L_=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(V[0][:,0],axis=0),axis=1))]); uv=np.stack(np.broadcast_arrays(L_[:,None],ys[None]),-1); ms=[]
                for v in V:
                    mm=smooth(Mesh(v,np.zeros(v.shape),uv,grid(N,9)),False)
                    if mm.n[:,2].mean()*inside*(1 if ax=='x' else 1)<0: mm.n=-mm.n; mm.f=mm.f[:,[0,2,1]]
                    o=U0 if s<0 else U1
                    if ax=='x': mm.v=mm.v+np.array([o,0,cc],np.float32)
                    else: mm.v=np.stack([mm.v[:,2]+cc,mm.v[:,1],mm.v[:,0]+o],1).astype(np.float32); mm.n=mm.n[:,[2,1,0]]; mm.f=mm.f[:,[0,2,1]]
                    ms.append(mm)
                S.dyn=key; S.cls=10; S.add(ms[0],fab,morph=ms[1],wall=g); S.dyn=None; S.cls=5
        else:
            face=c1 if inside>0 else c0; cc=face-inside*.05; B(a+.01,y1-.075,cc-.035,b-.01,y1-.002,cc+.035,'lac_white'); ms=[]
            for lo in(y0+.012,y1-.075-.16*(y1-y0)):
                ys=np.linspace(lo,y1-.07,9); us=np.linspace(a+.02,b-.02,7); U,Y=np.meshgrid(us,ys,indexing='ij'); v=np.stack([U,Y,np.full(U.shape,cc)],-1) if ax=='x' else np.stack([np.full(U.shape,cc),Y,U],-1); nn=np.zeros(v.shape); nn[...,2 if ax=='x' else 0]=inside; ms.append(Mesh(v,nn,np.stack([U,Y],-1),grid(6,8)).fix())
            S.dyn=key; S.cls=10; S.add(ms[0],'sheer',morph=ms[1],wall=g); S.dyn=None; S.cls=5
        DYN.append(dict(key=key,type='cover',id=w['id'],name=w['name'],kind=w['cover'],open=True,zone=S.zone,wall=g,p=[m,1.4,cc] if ax=='x' else [cc,1.4,m],width=w['width'],area=round(w['width']*(y1-y0),2)))
