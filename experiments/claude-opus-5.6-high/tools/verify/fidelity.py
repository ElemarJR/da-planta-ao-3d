"""Compares canonical model against the raster plan: wall-face offsets, wall-mask agreement, overlay images, dimension table."""
import cv2,numpy as np,json,csv,os
m=json.load(open('model/apartment.json')); im=cv2.imread('model/original_plan.png'); S=m['coordinate_system']['m_per_px'];ox,oy=m['coordinate_system']['origin_px']
px=lambda x,z:(x/S+ox,z/S+oy); os.makedirs('evidence/fidelity',exist_ok=True)
hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV); g=cv2.cvtColor(cv2.GaussianBlur(im,(0,0),.5),cv2.COLOR_BGR2GRAY).astype(float)
# 1. sub-pixel wall-face localisation: for every wall face take the strongest gradient within +-3px of the modelled face
rows=[]
WG=None
def face(axis,c,a,b,sgn,half):
    """distance (px) between the modelled face and the place where the plan stops being wall-grey, walking outwards from the wall core"""
    a,b=a+1.5,b-1.5
    if b-a<4: return None
    ins=min(half,3.0); t=np.arange(-ins,3.6,.125); n=max(5,int(b-a)); s=np.linspace(a,b,n)
    X,Y=(np.meshgrid(c+sgn*t,s) if axis=='x' else np.meshgrid(s,c+sgn*t)); X=X-.5;Y=Y-.5
    q=cv2.remap(im.astype(np.float32),X.astype(np.float32),Y.astype(np.float32),cv2.INTER_LINEAR); q=np.median(q,axis=0 if axis=='x' else 1)
    core=q[0]; 
    if core.max()-core.min()>12 or not 95<core.mean()<172: return None      # core is not wall-grey here (window line, label, shadow)
    d=np.abs(q-core).max(1); 
    if d.max()<25: return None                                              # no visible boundary (wall meets wall, grey slab)
    k=np.argmax(d>min(24,d.max()*.5)); return float(t[k]),float(d.max())
for w in m['walls']:
    x0,y0=px(*w['rect'][:2]);x1,y1=px(*w['rect'][2:])
    for nm,ax,c,a,b,s in(('W','x',x0,y0,y1,-1),('E','x',x1,y0,y1,1),('N','y',y0,x0,x1,-1),('S','y',y1,x0,x1,1)):
        r=face(ax,c,a,b,s,(x1-x0 if ax=='x' else y1-y0)/2)
        if r: rows.append((w['id'],nm,round(c,2),round(b-a,1),round(r[0]*s,2),round(r[0]*s*S*1000,1),round(r[1],1)))
o=np.array([r[4] for r in rows]); 
with open('evidence/fidelity/wall_face_offsets.csv','w') as f: w=csv.writer(f);w.writerow(['wall','face','model_px','length_px','offset_px','offset_mm','edge_strength']);w.writerows(rows)
# 2. wall mask agreement
wm=np.zeros(im.shape[:2],np.uint8)
def rect(M,r,v):
    a=px(*r[:2]);b=px(*r[2:]); sh=4; cv2.rectangle(M,tuple(int(round((q-.5)*16)) for q in (min(a[0],b[0])+.5,min(a[1],b[1])+.5)),tuple(int(round((q-1)*16)) for q in (max(a[0],b[0])+.5,max(a[1],b[1])+.5)),v,-1,cv2.LINE_8,sh)
for w in m['walls']: rect(wm,w['rect'],255)
gray=(np.abs(im.astype(int).max(2)-im.astype(int).min(2))<10)&(g>105)&(g<166)
er=cv2.erode(wm,np.ones((3,3)))>0
print('modelled wall core that is wall-grey in the plan: %.1f%%'%(100*gray[er].mean()))
# 3. dimensions: measured face-to-face from image (via offsets) vs model
off={(r[0],r[1]):r[2]+r[4] for r in rows}
W={w['id']:w for w in m['walls']}
D=[('Overall width, west pier to east pier','C09a','W','C14','E'),('Overall depth, master north pier to south pier','C01a','N','C13a','S'),
('Master bedroom depth','C01a','S','M-S1','N'),('Master bedroom width','M-W2','E','M-E1','W'),('Suite 1 width','C04a','E','CR-1','W'),('Suite 1 depth (north wall to desk wall)','S1-N','S','B1-N','N'),
('Suite 2 depth (desk wall to south wall)','B2-S','S','S23','N'),('Suite 3 depth (desk wall to south wall)','B3-S','S','S3-S','N'),('Bath 1 depth','B1-N','S','B12','N'),('Bath 2 depth','B12','S','B2-S','N'),('Bath 3 depth','S23','S','B3-S','N'),
('Corridor clear width','CR-2','E','K-W','W'),('Building core width','K-W','W','K-E','E'),('Building core depth','K-N','N','K-S','S'),('Lift shafts, clear width','E-W','E','E-E','W'),('Master bath width','M-E3','E','MB-P3','W'),
('Master bath depth','MB-N2','S','L-N1','N'),('Closet depth','M-S1','S','L-N1','N'),('Kitchen depth','C15','S','KT-S','N'),('Wine cellar + pantry length','SH-E2','S','WN-S2','N'),('Powder room depth','LV-N','S','LV-S','N'),
('Staff room depth (to block)','SB-N','S','C15','N'),('Linen gallery depth','K-S','S','E-N','N'),('Social area depth, lift wall to south pier','E-S3','S','C12','N'),('Social width, west pier to south-east pier','C10a','E','C13b','W'),('South piers C11-C12 clear','C11','E','C12','W'),('South piers C12-C13 clear','C12','E','C13a','W')]
REF={'Corridor clear width':44.0,'Suite 2 depth (desk wall to south wall)':129.4,'Suite 3 depth (desk wall to south wall)':130.1,'Powder room depth':79.2,'Building core width':214.93,'South piers C11-C12 clear':159.41,'South piers C12-C13 clear':96.07} # independent readings from evidence/gates/gate1_initial.md and gate1_reassessment_1.md
ax=lambda f:0 if f in'WE' else 1
tab=[]
for n,a,fa,b,fb in D:
    ra=W[a]['rect'];rb=W[b]['rect']; i=ax(fa); ma=ra[i] if fa in'WN' else ra[i+2]; mb=rb[i] if fb in'WN' else rb[i+2]
    model=abs(mb-ma)
    if n in REF: im_=REF[n]*S; tab.append((n,f'{a}.{fa}',f'{b}.{fb}',round(model,3),round(im_,3),round((model-im_)/im_*100,2)))
    elif (a,fa) in off and (b,fb) in off: im_=abs(off[(b,fb)]-off[(a,fa)])*S; tab.append((n,f'{a}.{fa}',f'{b}.{fb}',round(model,3),round(im_,3),round((model-im_)/im_*100,2)))
    else: tab.append((n,f'{a}.{fa}',f'{b}.{fb}',round(model,3),None,None))
with open('evidence/fidelity/dimensions.csv','w') as f: w=csv.writer(f);w.writerow(['dimension','from','to','model_m','plan_measured_m','deviation_pct']);w.writerows(tab)
json.dump(dict(faces=len(rows),median_abs_px=float(np.median(abs(o))),p90_abs_px=float(np.percentile(abs(o),90)),max_abs_px=float(abs(o).max()),wall_core_grey=float(gray[er].mean()),dims=tab),open('evidence/fidelity/summary.json','w'),indent=1)
print('faces',len(rows),'median|off|',np.median(abs(o)),'p90',np.percentile(abs(o),90)); 
for r in sorted(rows,key=lambda r:-abs(r[4]))[:28]: print(r)
for t in tab: print(t)
# 4. overlays
top=cv2.imread('evidence/whitebox/ortho_top.png'); big=cv2.resize(im,(1472,2188),interpolation=cv2.INTER_CUBIC)
mask=cv2.imread('evidence/whitebox/ortho_cutmask.png',0); ov=big.copy(); red=np.zeros_like(big);red[:]=(40,40,235); k=(mask<128); ov[k]=(ov[k]*.45+red[k]*.55).astype(np.uint8)
e=cv2.Canny(mask,50,150)>0; ov[e]=(0,0,160)

for k,r in m['drawn_furniture'].items():
    a=px(*r[:2]);b=px(*r[2:]); cv2.rectangle(ov,(int(a[0]*2),int(a[1]*2)),(int(b[0]*2),int(b[1]*2)),(200,120,0),1,cv2.LINE_AA)
cv2.imwrite('evidence/fidelity/overlay_walls.png',ov); cv2.imwrite('evidence/fidelity/side_by_side.png',np.hstack([big,top])); cv2.imwrite('evidence/fidelity/blend.png',cv2.addWeighted(big,.5,top,.5,0))
