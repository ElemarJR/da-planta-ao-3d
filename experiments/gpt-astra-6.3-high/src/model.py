import json
from PIL import Image,ImageDraw
walls=[]; openings=[];rooms=[]
def run(axis,c,t,a,*parts):
 for p in parts:
  b,k=(p,'wall') if type(p)==int else p
  assert b>a
  (walls if k=='wall' else openings).append([axis,c,t,a,b,k])
  a=b
def h(*a):run('x',*a)
def v(*a):run('z',*a)
def w(b):return b,'window'
def d(b):return b,'door'
def g(b):return b,'slider'
def p(b):return b,'pass'
outline=[[50,161],[196,161],[196,41],[483,41],[483,130],[627,130],[627,368],[704,368],[704,914],[602,914],[602,960],[448,960],[448,1046],[231,1046],[231,960],[78,960],[78,774],[50,774]]
h(41,21,196,237,w(449),483);v(196,21,41,79,w(161));v(483,10,41,130,186,d(221),294)
h(130,9,483,560,627);v(627,14,130,161,w(354),368);h(368,10,572,704)
v(704,12,368,490,w(554),559,624,w(908),914);h(914,9,602,704);v(602,10,914,960)
h(960,14,78,119,w(212),271,g(403),464,w(559),602)
v(231,14,960,1046);v(448,14,960,1046);h(1046,4,231,448)
v(78,12,774,821,w(901),913,960);h(774,16,50,210)
v(50,19,161,195,w(291),341,w(414),460,w(542),590,w(622),655,w(739),774)
h(161,15,50,202)
for a,b in [(195,291),(460,542),(655,739)]:
 v(29,3,a,b);h(a,3,29,50);h(b,3,29,50)
h(188,6,247,412,p(480));v(247,6,188,218,p(254),273);h(268,6,247,482)
h(294,7,482,560,625);v(563,5,130,(148,"glass"),p(175),d(208),217,d(250),p(276),(294,"glass"))
for y in [174,251]:h(y,4,563,625)
h(212,10,563,625)
v(653,4,161,365);h(161,4,627,653);h(365,4,627,653)
v(206,7,161,274,d(306),445,d(477),642,d(674),774)
for y in [318,432,573,630]:h(y,6,50,140)
for y in [318,377,573]:
 v(140,6,y,y+(7 if y==318 else 20),d(y+55))
 if y==377:v(96,3,y,p(406),(432,"glass"))
 else:v(96,3,y,(y+26,"glass"),p(y+55))
h(376,6,50,205)
h(365,16,248,518,d(565),571);v(252,10,365,596);h(596,12,252,460)
v(457,11,435,596);h(436,8,457,518);v(517,8,365,376,p(420),476);h(474,7,457,517)
h(646,11,298,462);v(462,12,646,733);h(730,9,298,313,(355,"lift"),390,(434,"lift"),462);v(299,10,646,765)
h(685,6,248,299);v(250,6,685,721,d(757),766);h(765,7,250,321)
v(572,7,368,416,d(447),472);h(472,8,572,704);v(652,6,368,410,d(443),472)

for line in """Primary|206 51 478 185 247 145 341 90
Dressing|250 191 478 265 453 236 276 226
Spa|487 135 560 290 534 228 512 156
North WC|566 176 620 206 577 191 609 191
South WC|566 218 620 249 577 233 607 233
Rain shower|566 135 620 172 579 154 602 141
Hand shower|566 253 620 290 579 271 602 283
Oak suite|60 169 202 315 164 286 102 206
Oak bath|60 321 137 373 126 359 66 335
Sage suite|60 435 202 570 157 462 97 544
Sage bath|60 379 137 429 125 393 66 418
Indigo suite|60 633 202 766 163 656 95 729
Indigo bath|60 576 137 627 123 613 66 588
Gallery|210 273 247 765 226 705 227 285
Laundry|250 293 378 357 277 338 365 299
Scullery|378 298 620 357 589 339 410 304
Staff|576 373 649 468 630 431 587 390
Staff bath|655 373 698 447 663 423 686 378
Service hall|522 368 568 474 544 448 555 330
Kitchen|462 478 698 605 543 514 673 570
Breakfast|489 612 698 749 513 720 640 667
Dining|489 750 698 909 510 884 619 798
Entry|256 603 457 640 276 621 444 621
Powder|253 688 294 761 271 740 270 697
Salon|260 771 489 950 387 934 355 833
Lounge|84 783 260 950 242 925 130 854
Terrace|238 968 441 1044 337 988 428 1017""".splitlines():
 n,s=line.split('|');a,b,c,e,x,z,u,l=map(int,s.split());rooms.append(dict(name=n,bounds=[a,b,c,e],pose=[x,z,u,l],metres=[round((c-a)/45,2),round((e-b)/45,2)]))
cores=[[252,365,457,596],[457,436,517,474],[299,646,462,730],[652,447,704,472],[305,730,325,765]]
columns=[[185,42,237,79],[449,42,500,79],[590,115,636,133],[40,151,87,169],[40,307,59,340],[40,437,59,462],[40,570,59,590],[40,753,81,782],[61,913,84,961],[212,953,270,971],[403,953,464,971],[559,943,615,971],[698,557,719,624]]
data=dict(outline=outline,walls=walls,openings=openings,rooms=rooms,cores=cores,columns=columns,pxPerM=45,height=2.85,axes="image x right, z down, y up. runs [direction,centre,width,start,end,type]")
json.dump(data,open('model.json','w'),indent=1)
im=Image.new('RGB',(736,1094),'white');r=ImageDraw.Draw(im);r.polygon(outline,'#ede8dc')
for rect in cores+columns:r.rectangle(rect,'#888888')
for axis,c,t,a,b,k in walls+openings:
 rect=[a,c-t/2,b,c+t/2] if axis=='x' else [c-t/2,a,c+t/2,b]
 if k!='pass':r.rectangle(rect,dict(window='skyblue',slider='cyan',door='#e5a050',glass='skyblue',lift='silver',wall='#253b46')[k])
for room in rooms:r.text(room['pose'][:2],room['name'],fill='black',anchor='mm')
im.save('projection.png');Image.blend(Image.open('plan.png').convert('RGB'),im,.45).save('overlay.png')
sec=Image.new('RGB',(736,160),'white');r=ImageDraw.Draw(sec);r.rectangle((50,141,704,149),'gray');r.rectangle((50,9,704,13),'gray')
for axis,c,t,a,b,k in walls+openings:
 if axis=='z' and a<=450<b:r.rectangle((c-t/2,13,c+t/2,141 if k=='wall' else 43),'black')
sec.save('section450.png')
