from PIL import Image,ImageDraw,ImageFont
import json
m=json.load(open('model.json'))
img=Image.new('RGB',(2320,1570),'#f8f6f0');r=ImageDraw.Draw(img)
def label(x,y,s,n=26,c='#2b413d'):
 try:f=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',n)
 except:f=ImageFont.load_default(size=n)
 r.text((x,y),s,fill=c,font=f)
label(90,55,'FORMA     /     WALL SECTIONS',43)
label(90,125,'Nominal envelope cuts    ·    height 2.85 m    ·    inferred scale 45 px/m    ·    dry and wet partitions shown at the same scale')
for j,(axis,u,name) in enumerate([('z',229,'WEST TO EAST     /     Oak suite, dressing and spa'),('z',845,'WEST TO EAST     /     Lounge, salon and dining'),('x',110,'NORTH TO SOUTH     /     Bedroom wing, baths and lounge')]):
 y=550+435*j
 label(90,y-332,name+f'     /     {axis} = {u} px',31)
 intervals=[]
 for (x1,z1),(x2,z2) in zip(m['outline'],m['outline'][1:]+m['outline'][:1]):
  if axis=='x':x1,z1,x2,z2=z1,x1,z2,x2
  if min(z1,z2)<=u<max(z1,z2):intervals.append(x1)
 v=sorted(intervals)
 for a,b in zip(v[::2],v[1::2]):
  for h in [0,258]:r.rectangle((65+a*2,y-h,65+b*2,y-h+7),'#425b52')
 for ax,c,t,a,b,k in m['walls']+m['openings']:
  if ax!=axis or not a<=u<b or k=='pass':continue
  x=65+c*2
  if c in [29,653]:r.line((x,y,x,y-92),'#599fac',4)
  elif k=='window':
   l=122 if b-a<80 else 14
   r.rectangle((x-t,y-256,x+t,y-228),'#243e38')
   r.rectangle((x-t,y-l,x+t,y),'#243e38')
   r.line((x,y-l,x,y-228),'#599fac',4)
  elif k=='glass':r.line((x,y,x,y-192),'#599fac',4)
  else:r.rectangle((x-t,y-256,x+t,y-(198 if k=='door' else 0)),'#243e38')
 for i in range(0,1100,90):
  x=65+i*2
  r.line((x,y+13,x,y+22),'#5c6d60',2)
  label(x,y+27,str(i//45)+' m',19)
label(90,1492,'Blue denotes glazing. Positions along each baseline are measured from image zero. Cabinetry, columns, finishes and furniture are omitted.',24)
img.save('sections.png')
