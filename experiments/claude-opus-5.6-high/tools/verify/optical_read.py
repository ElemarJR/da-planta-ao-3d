"""Decodes the benchmark page's grey-cell grid from screenshots: optical_read.py out.json shot_page0.jpg [shot_page1.jpg ...]"""
import sys,zlib,json,numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates
buf={}; ramp=(np.arange(250)%16)*17.
for f in sys.argv[2:]:
    a=np.asarray(Image.open(f).convert('L')).astype(float); W=a.shape[1]; best=(1e9,)
    s0=W/1728
    for s in np.linspace(s0*.985,s0*1.015,61) if '--scale' not in sys.argv else [1.]:
        for y in np.arange(44,62,1.):
            xs=(np.arange(250)+.5)*6*s
            for x0 in np.arange(8,16,.5):
                r=map_coordinates(a,[np.full(250,y),x0+xs],order=1); e=np.abs(r-ramp).mean()
                if e<best[0]: best=(e,s,x0,y)
    e,s,x0,y=best; ys=[q for q in np.arange(y-5,y+5,.5) if np.abs(map_coordinates(a,[np.full(250,q),x0+(np.arange(250)+.5)*6*s],order=1)-ramp).mean()<e*1.6+2]; yc=np.mean(ys)
    X=x0+(np.arange(250)+.5)*6*s; Y=yc+np.arange(98)*6*s; G=0
    for d in(-.8,0,.8):
        for q in(-.8,0,.8): G=G+map_coordinates(a,np.meshgrid(Y+d,X+q,indexing='ij'),order=1)/9
    q=np.clip(np.round(G/17),0,15).astype(int); h=q[1,:8]; n=int(''.join('%x'%v for v in h[2:]),16); print(f[-24:],'calibration',round(e,2),'scale',round(s,4),'page',h[0]+1,'of',h[1],'bytes',n,'worst cell',np.abs(G/17-q).max().round(2)); buf[int(h[0])]=(q[2:].ravel(),n)
z=np.concatenate([buf[k][0] for k in sorted(buf)]); n=buf[0][1]; b=bytes((z[:2*n:2]*16+z[1:2*n:2]).astype(np.uint8)); o=json.loads(zlib.decompress(b,-15)); json.dump(o,open(sys.argv[1],'w'))
for r in o['runs']: print(r['mode'],r['frames'],{k:round(v,1) for k,v in r['frame_ms'].items()},'over25',r['over25'],'over50',r['over50'],'cpu',{k:round(v,1) for k,v in r['cpu_ms'].items()},'hid',r['visibility_changes'],r['suspended_gaps'])
