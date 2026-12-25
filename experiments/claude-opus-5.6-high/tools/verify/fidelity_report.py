"""Writes docs/FIDELITY_REPORT.md from the canonical model, the plan measurements and the audit files."""
import json,csv,os,re
m=json.load(open('model/apartment.json')); s=json.load(open('evidence/fidelity/summary.json')); sc=json.load(open('evidence/scale.json')); S=m['coordinate_system']['m_per_px']
R={r['id']:r for r in m['rooms']}; D=m['doors'];W=m['windows']; T=m['topology']
L=[]; a=L.append
a('# Architectural fidelity report\n\nEverything below is generated from `model/apartment.json` (the single source of geometry) and `model/original_plan.png` by `tools/verify/fidelity.py` and `tools/verify/fidelity_report.py`. No dimension is printed on the plan, so every metre value depends on the scale in section 1 (assumption A01).\n')
a('## 1. Scale\n\nThe plan has no scale bar and no written dimension. The joints of the social-area floor repeat at a constant pitch, measured by autocorrelation (`tools/verify/measure_scale.py`):\n')
a('```json\n'+json.dumps(sc,indent=1)[:1500]+'\n```\n\n'+f'The 2:1 pitch matches a 60 x 120 cm porcelain slab, which gives **{S:.6f} m per pixel**. Doors (0.62 to 1.06 m), beds (1.6 to 1.9 m) and corridor (1.12 m) are plausible at that scale. If the slab were 50 x 100 cm, all sizes would shrink by 17 % and the proportions would not change.\n')
a(f"## 2. Wall position\n\n| Measure | Result |\n|---|---|\n| Wall faces with a readable edge in the plan | {s['faces']} |\n| Median absolute offset | {s['median_abs_px']:.2f} px ({s['median_abs_px']*S*1000:.0f} mm) |\n| 90th percentile | {s['p90_abs_px']:.2f} px ({s['p90_abs_px']*S*1000:.0f} mm) |\n| Largest | {s['max_abs_px']:.2f} px ({s['max_abs_px']*S*1000:.0f} mm) |\n| Modelled wall core that is wall-grey in the plan | {s['wall_core_grey']*100:.1f} % |\n")
a('The three largest offsets (S3-S north, K-N west, CL-W1 west) are at faces where the plan draws a shadow or a white joint next to the wall, so the automatic edge search locks on to the wrong line. The auditor measured those faces separately and accepted them (gate 1, G1-01). All individual values are in `evidence/fidelity/wall_face_offsets.csv`.\n')
a('Images: `evidence/fidelity/side_by_side.png` (plan and model from above), `overlay_walls.png` (model walls in red over the plan), `blend.png` (50 % mix). The application shows the same comparison live: open the plan and choose Original, Generated or Overlay.\n')
a('## 3. Dimensions\n\n| Dimension | Model (m) | Plan (m) | Deviation |\n|---|---|---|---|')
for n,_,_,mm,pm,d in s['dims']: a(f"| {n} | {mm:.3f} | {'' if pm is None else f'{pm:.3f}'} | {'' if d is None else f'{d+0:+.2f} %'} |")
mx=max(abs(d[5]) for d in s['dims'] if d[5] is not None); a(f'\nLargest deviation: {mx:.2f} %. Six of these plan values were read by the independent auditor, because the automatic edge search could not see both faces.\n')
a('## 4. Room by room\n\n| Room | Area (m2) | Size (m) | Height (m) | Doors and openings | Windows | Leads to |\n|---|---|---|---|---|---|---|')
for r in m['rooms']:
    b=r['bbox']; dd=[d['id'] for d in D if r['id'] in d['zones']]; ww=[w['id'] for w in W if w['zone']==r['id']]; to=sorted({t['b'] if t['a']==r['id'] else t['a'] for t in T if r['id'] in(t['a'],t['b'])})
    a(f"| {r['name']} (`{r['id']}`) | {r['area_m2']:.2f} | {b[2]-b[0]:.2f} x {b[3]-b[1]:.2f} | {r['ceiling_h']:.2f} | {', '.join(dd) or '-'} | {', '.join(ww) or '-'} | {', '.join(R[t]['name'] if t in R else t for t in to) or '-'} |")
t=m['totals']; a('\nTotals: '+', '.join(f"{k.replace('_',' ')} {v}" for k,v in t.items())+'.\n')
a('Room names and uses are an interpretation of the drawn furniture (the plan has no labels); see assumptions A02 and following.\n')
a('## 5. Doors and windows\n\n| Id | Type | Clear width (m) | Between | Drawn state |\n|---|---|---|---|---|')
for d in D: a(f"| {d['id']} {d['name']} | {d['kind']} | {d['clear_width']:.2f} | {R.get(d['zones'][0],{'name':d['zones'][0]})['name']} / {R.get(d['zones'][1],{'name':d['zones'][1]})['name']} | {d['default']} |")
a('\n| Id | Room | Width (m) | Sill to head (m) |\n|---|---|---|---|')
for w in W: q=w['rect']; a(f"| {w['id']} | {R[w['zone']]['name']} | {max(q[2]-q[0],q[3]-q[1]):.2f} | {w['sill']:.2f} to {w['head']:.2f} |")
a('\nSill and head heights are not on a plan. They are assumptions (A04).\n')
a('## 6. Sections and white-box\n\nThe C++ white-box (`tools/whitebox`) was built from the same model before any materials were made. Its images are in `evidence/whitebox`: `ortho_top.png`, sections A to D, two isometrics and six interior views. In the final application the section slider and the wall groups produce the same cuts with materials.\n')
a('## 7. Known deviations and interpretations\n\n- Ceiling heights, sills, heads, door heights and every vertical dimension are assumptions.\n- The lobby side of the lifts and stairs is only modelled as a closed volume (A03, A22).\n- Free-standing items that the plan does not draw (plants, lamps, art, tableware, curtains, rugs in some rooms) were added by the interior design. They do not change walls or openings.\n- `docs/ASSUMPTIONS.md` lists all of them with the evidence and the effect of being wrong.\n')
a('## 8. Independent audit\n\nReports are kept as the auditor wrote them:\n'); 
for f in sorted(os.listdir('evidence/gates')):
    if f.startswith('gate1'): v=re.search(r'[Vv]erdict:?\**:?\s*\**([A-Z]+)',open('evidence/gates/'+f).read()); a(f"- `evidence/gates/{f}`: {v.group(1) if v else 'see file'}")
open('docs/FIDELITY_REPORT.md','w').write('\n'.join(L)+'\n'); print(len(L),'lines; max dev',mx)
