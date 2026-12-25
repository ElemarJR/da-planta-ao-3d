"""One-shot refinement: shifts each distinct wall coordinate line by the length-weighted mean face offset measured in
evidence/fidelity/wall_face_offsets.csv. The same coordinate map is applied to every rect so shared edges stay shared.
Writes tools/canonical/refinement.json, consumed by plan_trace.py."""
import csv,json,os,sys,collections
sys.path.insert(0,os.path.dirname(__file__)); import plan_trace as T
off={(r['wall'],r['face']):(float(r['offset_px']),float(r['length_px'])) for r in csv.DictReader(open('evidence/fidelity/wall_face_offsets.csv'))}
acc=collections.defaultdict(list); W={**T.STRUCT,**T.WALLS}
for (w,f),(o,l) in off.items():
    i='WNES'.index(f); acc[('x' if f in'WE' else 'y',T.RAW[w][i])].append((W[w][i]+o,l))
out={'x':{},'y':{}}
for (ax,c),v in acc.items():
    L=sum(l for _,l in v)
    if L>=9: m=sum(t*l for t,l in v)/L; out[ax][c]=round(c+max(-2.4,min(2.4,m-c)),2)
json.dump({ax:sorted(out[ax].items()) for ax in'xy'},open('tools/canonical/refinement.json','w'))
