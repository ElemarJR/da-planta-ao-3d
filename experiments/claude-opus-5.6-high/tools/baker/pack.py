"""bake/*.f32 -> compact runtime textures. HI res: sky+AO, 12 slots. LO res (half): 8 sun keys, chroma, directions.
value = (byte/255)^2 * scale[zone][channel]; scales go to build/bake_rt.json"""
import numpy as np,json,cv2,os,sys
NC=40-6+0; NC=4+8+16+3+6; meta=json.load(open('build/bake_meta.json')); R=meta['res']; NZ=len(meta['zones']); rt=json.load(open('build/scene_rt.json')); os.makedirs('build/lm',exist_ok=True); rng=np.random.default_rng(1)
Q=int(os.environ.get('JQ','95'))
def load(n,w): return np.memmap(f'build/bake_{n}.f32',np.float32,'r').reshape(-1,w)
sets={'A':load('A',NC),'B':load('B',NC)}
if os.path.exists('build/bake_Au.f32') and '--nou' not in sys.argv: sets['U']=load('Au',NC)
zone={k:np.fromfile(f"build/bake_{'A' if k!='B' else 'B'}.zone",np.uint8) for k in sets}
for k in zone: # dilate zone ids into gutters
    z=zone[k].reshape(R,R).copy()
    for _ in range(4):
        e=z==255
        for s,a in((1,0),(-1,0),(1,1),(-1,1)): t=np.roll(z,s,a); m=e&(z==255)&(t!=255); z[m]=t[m]
    zone[k]=z.ravel()
V=load('V',NC+1); back=np.array(V[:,-1]); V=np.array(V[:,:NC]); vz=np.zeros(len(V),np.uint8)
# ---- vertex data: repair buried vertices, weld, smooth over the mesh
blob=open('build/scene_rt.bin','rb').read(); arr=lambda o,n,t:np.frombuffer(blob,t,n,o)
import scipy.sparse as sp
for g in rt['groups']:
    if g['kind']!='V': continue
    n,f=g['nv'],arr(g['idx'],g['nf']*3,np.uint32).reshape(-1,3).astype(int); ids=arr(g['ids'],g['nv']*8,np.uint8).reshape(-1,8)
    for b,pk,nk in((g['vb'],'pos','nor'),(g['vb2'],'pos2' if 'pos2' in g else 'pos','nor2' if 'nor2' in g else 'nor')):
        if b==g['vb2'] and g['vb']==g['vb2'] and pk=='pos2': continue
        vz[b:b+n]=ids[:,0]; p=arr(g[pk],n*3,np.float32).reshape(-1,3); q=arr(g[nk],n*4,np.int8).reshape(-1,4)[:,:3]/127.
        key=np.concatenate([np.round(p*2000),np.round(q*1.6)],1).astype(np.int64); _,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.ravel(); m=inv.max()+1
        W=sp.csr_matrix((np.ones(n),(inv,np.arange(n))),shape=(m,n)); w0=(back[b:b+n]<.4)*1.+1e-4; X=(W@(V[b:b+n]*w0[:,None]))/np.asarray(W@w0)[:,None]; wt=np.asarray(W@w0)
        e=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]); e=inv[e]; nn=np.zeros((m,3)); nn[inv]=q; pp=np.zeros((m,3)); pp[inv]=p; c=np.clip((nn[e[:,0]]*nn[e[:,1]]).sum(1),0,1)**6; L=np.linalg.norm(pp[e[:,0]]-pp[e[:,1]],axis=1); c=c*np.exp(-(L/.14)**2)
        A=sp.csr_matrix((np.r_[c,c],(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(m,m)); wv=np.minimum(wt,1.)
        for _ in range(3): d=np.asarray(A@wv)+wv*1.2+1e-9; X=(A@(X*wv[:,None])+1.2*X*wv[:,None]+1e-9*X)/d[:,None]; wv=np.minimum(wv+.3*(np.asarray(A.sum(1)).ravel()>0),1.)
        V[b:b+n]=X[inv]
sets['V']=V; zone['V']=vz
CH=[0,1,2,3]+list(range(4,12))+list(range(12,24)); sc=np.full((NZ,24),1e-4)
for k,B in sets.items():
    zi=[np.where(zone[k]==z)[0] for z in range(NZ)]
    for c,ch in enumerate(CH):
        col=np.array(B[:,ch])
        for z in range(NZ):
            if len(zi[z])<20: continue
            v=col[zi[z]]; q=np.partition(v,int(.997*(len(v)-1)))[int(.997*(len(v)-1))]*1.15; sc[z,c]=max(sc[z,c],q if c!=3 else 1.3)
    del zi
sc[:,:3]=sc[:,:3].max(1,keepdims=True)
sc=np.minimum(sc,60)
scf=sc.astype(np.float32)
def ench(B,z,c): v=np.sqrt(np.clip(np.array(B[:,CH[c]])/scf[np.minimum(z,NZ-1),c],0,1)); v[z==255]=0; return v
def quant(x): return (x*255+rng.random(x.shape,dtype=np.float32)).clip(0,255).astype(np.uint8)
def chroma(B): c=np.maximum(np.array(B[:,28:31]),0); m=c.max(1,keepdims=True); return np.where(m>1e-6,c/np.maximum(m,1e-9),1.).astype(np.float32)
def dirs(B,i): return np.clip(np.array(B[:,[31,32,34,35][i]])*.5+.5,0,1)
sz=0
def jpg(name,im): 
    global sz; fn=f'build/lm/{name}.jpg'; cv2.imwrite(fn,im[...,::-1],[cv2.IMWRITE_JPEG_QUALITY,Q,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444]); sz+=os.path.getsize(fn)
HI=[0,1,2,3]+list(range(12,24)); LO=list(range(4,12))
for k in sets:
    B=sets[k]; z=zone[k]
    if k=='V':
        W=2048; H=-(-len(B)//W); o=np.zeros((8,W*H,4),np.uint8); ch=chroma(B)
        for i,c in enumerate(HI+LO): o[i//4,:len(B),i%4]=quant(ench(B,z,c))
        for i in range(3): o[6,:len(B),i]=quant(ch[:,i])
        o[6,:len(B),3]=quant(dirs(B,0))
        for i in range(3): o[7,:len(B),i]=quant(dirs(B,i+1))
        o.reshape(8,H,W,4).tofile('build/lm/V.bin'); zz=np.full(W*H,255,np.uint8); zz[:len(B)]=z; zz.tofile('build/lm/Vz.bin'); vh=H; continue
    im=[quant(ench(B,z,c)).reshape(R,R) for c in HI]+[np.zeros((R,R),np.uint8)]*2
    for i in range(6): jpg(f'{k}_hi{i}',np.dstack(im[i*3:i*3+3]))
    dn=lambda v:cv2.resize(v.reshape(R,R).astype(np.float32),(R//2,R//2),interpolation=cv2.INTER_AREA); ch=chroma(B)
    im=[quant(dn(ench(B,z,c))) for c in LO]+[quant(dn(ch[:,i])) for i in range(3)]+[quant(dn(dirs(B,i))) for i in range(4)]+[np.zeros((R//2,R//2),np.uint8)]*3; del ch
    for i in range(6): jpg(f'{k}_lo{i}',np.dstack(im[i*3:i*3+3]))
    cv2.imwrite(f'build/lm/{k}_zone.png',z.reshape(R,R))
json.dump(dict(scale=np.round(sc,6).tolist(),vh=vh,res=R,sets=[k for k in sets if k!='V']),open('build/bake_rt.json','w'),separators=(',',':')); print('lightmaps %.1f MB, vertex %.1f MB'%(sz/1e6,os.path.getsize('build/lm/V.bin')/1e6))
