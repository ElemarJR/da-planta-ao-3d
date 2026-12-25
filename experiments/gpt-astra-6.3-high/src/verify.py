from PIL import Image,ImageDraw
import json
m=json.load(open('model.json'))
im=Image.new('L',(736,1094));r=ImageDraw.Draw(im);r.polygon(m['outline'],1)
for x,z,u,v in m['cores']+m['columns']:r.rectangle((x-8,z-8,u+8,v+8),0)
for axis,c,t,a,b,k in m['walls']+m['openings']:
 if k in ['door','slider','pass']:continue
 l=t/2+8
 r.rectangle((a-8,c-l,b+8,c+l) if axis=='x' else (c-l,a-8,c+l,b+8),0)
ImageDraw.floodfill(im,(225,700),2)
for room in m['rooms']:
 print(room['name'],room['metres'],im.getpixel(tuple(room['pose'][:2]))==2)
