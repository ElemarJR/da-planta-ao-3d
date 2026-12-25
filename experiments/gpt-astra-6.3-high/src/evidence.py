import json,csv,re
from pathlib import Path
from PIL import Image
m=json.load(open('model.json'))
notes=['Large bed between side tables under wide window','Wardrobe aisles and central piece','Corner bath and twin vanity','Upper WC above divider','Lower WC below divider','Upper screened bay','Lower screened bay','Bed head at upper edge','Shower west of WC','Bed head at lower edge','Screen reversed for access','Bed head at lower edge','WC beside screened shower','Wood corridor along core','Counter west of tile transition','Counter east of transition','Single bed east of service door','Small shower and WC','Passage east of shaft','Three perimeter work runs','Island and stool row','Ten places by east glazing','Passage between cores','WC west of lift bank','Armchairs face sofa','Lounge by west window','Paired seats beyond slider']
with open('fidelity.md','w') as f:
 print('''# Registration and dimensions

See [source](plan.png), [trace](projection.png), [registered blend](overlay.png), [section at z 450](section450.png), [browser comparison](gallery/comparison.jpg), [assumptions](assumptions.md) and [additional sections](sections.png) and [release architectural review](architecture-release.md).

All views use the same 736 × 1094 image frame. Positive x points right and z points down in the plan. One scene unit corresponds to one image pixel. The model uses 45 pixels per estimated metre. These spans are axis-aligned zone references. Some are sub-zones of open rooms. No explicit source measurements exist, so relative errors against stated dimensions are undefined for every row. The 1% requirement has no applicable observations. Converting traced pixels to metres cannot independently validate the scale.

ID | Reference | Source interpretation | Width × depth in px | Estimated m | Evidence
---|---|---|---|---|---''',file=f)
 for i,r in enumerate(m['rooms']):
  a,b,c,d=r['bounds']
  assert r['metres']==[round((c-a)/45,2),round((d-b)/45,2)]
  for k in range(3):
   for j in range(3):assert Image.open(f'gallery/{k}-{j}-{i}.jpg').size==(2560,1440)
  print(f"{i} | {r['name']} | {notes[i]} | {c-a} × {d-b} | {r['metres'][0]:.2f} × {r['metres'][1]:.2f} | [day](gallery/0-0-{i}.jpg) · [night](gallery/1-1-{i}.jpg) · [study](gallery/2-2-{i}.jpg)",file=f)
 print('''\n## Opening register

Compare station values directly with the original bitmap. Axis is the direction of the run. Centre is the perpendicular coordinate. Span is a nominal inferred length before hardware and collision clearances.

Record | Type | Axis | Centre | Stations | Approx. m
---|---|---|---|---|---''',file=f)
 for i,(axis,c,t,a,b,k) in enumerate(m['openings']):print(f'{i} | {k} | {axis} | {c} | {a}–{b} | {(b-a)/45:.2f}',file=f)
 print('''\n## Circulation

The gallery joins the three west suites and their baths to the primary dressing aisle and open service counter. The primary room connects to the spa. Separate shower and WC bays branch from the spa. The scullery opens into the service hall and staff rooms, then kitchen, breakfast and dining. The entry passage connects to the gallery. The salon joins the lounge, dining zone and terrace. Lift and core interiors are excluded.

See [regression](regression/access.txt) for open and closed midpoint checks, [runtime model test](regression/gate1.json) for individual reachability and [initial failure](architecture3.md) for why separate checks of shower interiors matter. These checks sample a four-neighbour grid with camera radius 8 px, about 18 cm. Small accessories and some bedside details have no independent collision shapes. The section is an opaque wall schematic. Thin returns and nominal thicknesses come from raster bands rather than a BIM survey.''',file=f)
