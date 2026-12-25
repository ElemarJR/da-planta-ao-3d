"""Recover the metric scale of the plan from the floor-tile module (independent of the trace)."""
import cv2,numpy as np,json
g=cv2.cvtColor(cv2.imread('model/original_plan.png'),cv2.COLOR_BGR2GRAY).astype(float)
def comb(p,lo,hi):
    p=p.reshape(1,-1); p=(cv2.GaussianBlur(p,(0,0),5)-cv2.GaussianBlur(p,(0,0),.8)).ravel(); x=np.arange(len(p))
    return max((np.interp(np.arange(ph,len(p)-1,P),x,p).mean(),P) for P in np.arange(lo,hi,.02) for ph in np.arange(0,P,.25))[1]
r=dict(x_dining=comb(np.median(g[865:905,490:665],0),20,27),x_south=comb(np.median(g[862:950,490:560],0),20,27),x_laundry=comb(np.median(g[320:355,388:615],0),20,27),y_social=comb(np.median(g[742:945,492:512],1),40,54))
px=np.mean([r['x_dining'],r['x_south'],r['x_laundry']]); 
out=dict(pitches_px={k:round(float(v),3) for k,v in r.items()},ratio=round(float(r['y_social']/px),4),m_per_px_if_60cm=round(.6/px,6),
 cross_checks_m={'queen mattress width (59 px, std 1.58)':round(59*.6/px,3),'king mattress width (74 px, std 1.93)':round(74*.6/px,3),'WC length (25.5 px, std 0.65)':round(25.5*.6/px,3),'suite door leaf (30.5 px, std 0.80)':round(30.5*.6/px,3),'counter depth (24.5 px, std 0.60-0.65)':round(24.5*.6/px,3)})
json.dump(out,open('evidence/scale.json','w'),indent=1); print(json.dumps(out,indent=1))
