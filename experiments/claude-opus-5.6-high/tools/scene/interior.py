"""Interior design: rooms composed on the footprints drawn in the plan. px() helpers keep every placement tied to plan coordinates."""
from geo import *
from props import *
from arch import X,Z,MODEL,LOWC,CEIL,HS
import contextlib
FP=MODEL['drawn_furniture']
def ctr(k): r=FP[k]; return (r[0]+r[2])/2,(r[1]+r[3])/2,r[2]-r[0],r[3]-r[1]
def zone(S,z,r=None): S.zone,S.room=z,r or z
WX=lambda c:X(c)
# ================================================================= SOCIAL
def social(S):
    zone(S,'social'); lo=LOWC['social']
    # --- TV room -------------------------------------------------
    x,z,w,d=ctr('rug_tv'); S.add(extrude(poly_round(rect(x-w/2,z-d/2,x+w/2,z+d/2),.01,2),.0,.014,bev=.003),'rug_lattice',lm=True)
    r=FP['tv_console']; zw=Z(771.2); L=r[2]-r[0]-.02
    with S.at((r[0]+r[2])/2,zw+.0):
        # slatted timber wall behind the television
        n=int(L/.034); S.add(box(-L/2,.0,0,L/2,lo,.012,0,0),'ebony',lm=True)
        for i in range(n): S.add(box(-L/2+.034*i+.004,.0,.012,-L/2+.034*i+.026,lo,.036,.002,1),'freijo_slat',lm=False,cls=5)
        S.add(box(-L/2+.02,.26,.036,L/2-.02,.50,.40,.004,1),'walnut',lm=True); cab_fronts(S,-L/2+.03,L/2-.03,.27,.49,.40,4,'walnut')
        S.add(box(-L/2+.04,.246,.10,L/2-.04,.252,.115,0,0),'glow',fx='tv_led'); S.fixture('tv_led','TV wall backlight',[dict(t='line',p=(-L/2+.1,.23,.12),p1=(L/2-.1,.23,.12),d=(0,-.9,.3),lm=700)],kelvin=2700)
        S.add(rbox(1.66,.95,.022,.006,2).move(-.15,1.28,.075),'black_metal'); S.add(rbox(1.64,.93,.004,.001).move(-.15,1.28,.0875),'screen'); S.add(rbox(1.3,.07,.075,.02,3).move(-.15,.54,.27),'linen_dark')
        with S.at(L/2-.50,.24,0,.50): vase(S,0,.30,'ceramic_clay'); branches(S,.26,6,.42,3)
        with S.at(-L/2+.45,.24,0,.50): books(S,4,.28,.2,5)
        with S.at(-L/2+.80,.22,0,.50): bowl(S,.10,.05,'brass')
        S.collide(-L/2,0,L/2,.42,.6)
    for px in(92,107):
        with S.at(X(px),Z(789.5)): S.add(cushion(.36,.30,.36,.14,.02,px,.05).move(0,.07,0),'boucle_ivory'); S.add(cyl(.14,.07,24),'walnut'); S.collide(-.17,-.17,.17,.17,.4)
    r=FP['sofa_l']; w=r[2]-r[0]; dep=Z(949)-Z(906)
    with S.at((r[0]+r[2])/2,Z(949)-dep/2-.02,180): sofa(S,w-.04,dep,4,'boucle_taupe',[(-1.25,'linen_ivory',12,.50),(-.95,'velvet_rust',-6,.44),(.35,'linen_sand',5,.50),(1.22,'velvet_rust',-14,.46),(.92,'linen_ivory',4,.48)],(1,Z(906)-Z(883)-.04),1,.22,throw=(-.55,'knit_cream'))
    for k,s in(('chair_w1',1),('chair_w2',2)):
        x,z,w,d=ctr(k)
        with S.at(x,z,-90+(6 if s==1 else -6)): tub_chair(S,'boucle_ivory',.72,.76,s,'bronze','velvet_green' if s==2 else None)
    with S.at(X(251),Z(854.5)): S.add(cyl(.15,.02,28,.004),'nero'); S.add(cyl(.016,.50,12),'bronze'); S.add(cyl(.19,.02,36,.005).move(0,.50,0),'green'); 
    x,z,w,d=ctr('coffee_tv')
    with S.at(x,z): coffee(S,w,d,'walnut','travertine',1)
    zone(S,'social')
    with S.at(X(90),Z(873)): floor_lamp(S,'lamp_tv','TV room floor lamp',1.55)
    # --- living -----------------------------------------------------
    x,z,w,d=ctr('rug_center'); S.add(extrude(poly_round(rect(x-w/2,z-d/2,x+w/2,z+d/2),.01,2),0,.016,bev=.004),'wool_sand',lm=True)
    for k,s,a in(('eames1',4,96),('eames2',5,84)):
        x,z,w,d=ctr(k)
        with S.at(x+.02,z,a): lounge(S,seed=s)
        x,z,w,d=ctr('eames_ott1' if s==4 else 'eames_ott2')
        with S.at(x,z,a): ottoman(S)
    x,z,w,d=ctr('side_center')
    with S.at(x,z):
        S.add(rbox(w*.86,.44,d*.9,.02,3,.0).move(0,.22,0),'freijo',lm=True); S.collide(-w/2,-d/2,w/2,d/2,.45)
        with S.at(-.14,-.1,0,.44): table_lamp(S,'lamp_side','Reading lamp',.46,'ceramic_dark',420,.15)
        with S.at(.14,.12,20,.44): books(S,2,.22,.16,8)
    x,z,w,d=ctr('coffee')
    with S.at(x,z): coffee(S,w,d,'freijo','nero',2)
    r=FP['sofa_white']; x,z,w,d=ctr('sofa_white')
    with S.at(x,z,-90): sofa(S,d-.02,w-.01,3,'linen_ivory',[(-1.0,'velvet_green',10,.48),(-.74,'linen_sand',-4,.44),(.98,'linen_rose',-10,.48)],None,2,.20)
    x,z,w,d=ctr('sofa_console')
    with S.at(x,z,90):
        S.add(box(-d/2,.70,-w/2,d/2,.735,w/2,.006,2),'walnut',lm=True); [S.add(box(k-.02,0,-w/2+.02,k+.02,.70,w/2-.02,.004,1,.2),'walnut') for k in(-d/2+.25,d/2-.25)]; S.add(box(-d/2+.25,.16,-w/2+.05,d/2-.25,.185,w/2-.05,.004),'walnut',lm=True)
        with S.at(-.95,0,0,.735): table_lamp(S,'lamp_console','Console lamp',.56,'ceramic_clay',460,.17)
        with S.at(-.1,0,0,.735): vase(S,2,.24,'ceramic_matte'); branches(S,.2,7,.45,9)
        with S.at(.62,.0,8,.735): books(S,3,.27,.2,12)
        with S.at(.62,.0,0,.735+.09): S.add(sphere(.045,18,10).move(0,.045,0),'brass')
        with S.at(1.0,.02,0,.735): candle(S,.13); 
        with S.at(1.12,-.05,0,.735): candle(S,.08)
        for k,m in((-.55,'wicker'),(.1,'wicker'),(.65,'linen_sand')):
            S.add(rbox(.42,.24,.27,.03,3).move(k,.185+.12,0),m)
        S.collide(-d/2,-w/2,d/2,w/2,.8)
    # --- lift hall / entry --------------------------------------------
    x,z,w,d=ctr('entry_console')
    with S.at(X(467),z,90):
        hh=lo; D_=d+.10; n=int(D_/.034); S.add(box(-D_/2,0,0,D_/2,hh,.010,0,0),'ebony',lm=True); [S.add(box(-D_/2+.034*i+.004,0,.010,-D_/2+.034*i+.026,hh,.034,.002,1),'freijo_slat',cls=5) for i in range(n)]
        S.add(box(-d/2,.78,.034,d/2,.84,w,.006,2),'green',lm=True); S.add(box(-d/2+.03,.56,.034,d/2-.03,.78,w-.03,.004),'walnut',lm=True); [S.add(box(-d/2+.03+(d-.06)/3*i+.002,.565,w-.03,-d/2+.03+(d-.06)/3*(i+1)-.002,.776,w-.012,.002),'walnut',lm=True) for i in range(3)]
        with S.at(-.55,.2,0,.84): vase(S,1,.36,'ceramic_dark'); branches(S,.33,5,.55,21)
        with S.at(.15,.21,-6,.84): tray(S,.34,.2,'leather_cognac'); bowl(S,.07,.04,'brass')
        with S.at(.66,.2,0,.84): books(S,3,.24,.18,14)
        mirror(S,.86,.86,1.62,'m_entry','round','bronze','mirror_entry','Entry mirror halo',420); S.collide(-d/2,0,d/2,w,.9)
    zone(S,'social')
    with S.at(X(379),Z(737.3)): art(S,.40,1.05,2,'art_b','bronze',1.55)
    # accent wall next to lifts
    with S.at(X(446),Z(737.6)): art(S,.72,1.0,0,'art_a','walnut',1.55)
    for px,py in((349,756),(409,756),(273,790),(480,790),(480,870),(273,935),(480,935),(440,781),(340,945)): downlight(S,X(px),lo,Z(py),'down_hall','Lift hall and circulation downlights',520)
    # --- dining ----------------------------------------------------------
    x,z,w,d=ctr('dining')
    with S.at(x,z):
        P=ellipse(w/2,d/2,72,4.2); S.add(extrude(P,.715,.75,bev=.010),'walnut',lm=True); S.add(extrude([(a*.96,b*.94) for a,b in P],.690,.716,bev=.004),'ebony',lm=False)
        for s in(-1,1): S.add(extrude(ellipse(.20,.36,40,2.5),0,.69,bev=.006).move(s*w*.27,0,0),'walnut'); S.add(extrude(ellipse(.27,.44,40,2.5),0,.03,bev=.006).move(s*w*.27,0,0),'bronze')
        S.collide(-w/2+.1,-d/2+.1,w/2-.1,d/2-.1,.75); xs=[X(p)-x for p in(560,587,614,641)]
        for i,a in enumerate(xs):
            for s in(-1,1):
                with S.at(a,s*(d/2+.10),0 if s<0 else 180): dining_chair(S,'leather_black','ebony',i*3+s)
        for s in(-1,1):
            with S.at(s*(w/2+.10),0,90 if s<0 else -90): dining_chair(S,'leather_black','ebony',40+s)
        seats=[(a,s*(d/2-.24),0 if s>0 else 180) for a in xs for s in(-1,1)]+[(s*(w/2-.26),0,90*s) for s in(-1,1)]
        for a,b,yaw in seats:
            with S.at(a,b,yaw,.75): setting(S)
        for a in(X(571)-x,X(625)-x):
            with S.at(a,0,0,.75): vase(S,2,.17,'ceramic_dark'); branches(S,.14,9,.26,int(a*10)+60,'flower_red','berry')
        with S.at(0,0,0,.75): bowl(S,.17,.07,'ceramic_matte',['fruit','fruit_2'],4)
        with S.at(0,0,0,0): pendant_line(S,2.3,1.68,'pend_dining','Dining pendant',2300,HS,6)
    with S.at(X(579),Z(932)): plant(S,'palm',2.15,3,'ceramic_dark',.24,.42)
    with S.at(X(684),Z(890)): plant(S,'ficus',2.05,5,'ceramic_matte',.25,.44)
    # --- gourmet --------------------------------------------------------------
    zone(S,'social','gourmet'); a=FP['gour_table']; b=FP['gour_isl']; H=.90
    leg=lambda x0,z0,x1,z1,m:S.add(box(x0,0,z0,x1,H-.045,z1,.003),m,lm=True)
    P=[(a[0],a[1]),(b[0]-.004,a[1]),(b[0]-.004,b[3]+.004),(a[2],b[3]+.004),(a[2],a[3]),(a[0],a[3])]; S.add(extrude(poly_round(P,.012,3),H-.05,H,bev=.006),'freijo',lm=True)
    leg(a[0]+.02,a[1]+.02,a[0]+.07,a[1]+.9,'walnut'); leg(a[2]-.07,b[3]+.04,a[2]-.02,a[3]-.05,'walnut'); S.add(box(a[0]+.07,.70,a[3]-.40,a[2]-.07,H-.05,a[3]-.36,.003),'walnut',lm=True)
    S.add(box(b[0],H-.03,b[1],b[2],H,b[3],.004,2),'marble',lm=True); S.add(box(b[0]+.02,.08,b[1]+.03,b[2]-.02,H-.03,b[3]-.02,.002),'lac_taupe',lm=True); S.add(box(b[0]+.05,0,b[1]+.08,b[2]-.05,.08,b[3]-.05,0,0),'black_metal'); w_=b[2]-b[0]
    with S.at((b[0]+b[2])/2,b[1]+.03,180): cab_fronts(S,-w_/2+.02,w_/2-.02,.09,H-.04,0,4,'lac_taupe',handle='edge',rows=[.09,.36,.63,H-.04])
    with S.at(X(656.5),Z(657),0,H): hob(S,.62,.42)
    with S.at(X(622),Z(656),20,H): S.add(rbox(.34,.022,.22,.008,2).move(0,.011,0),'walnut'); [S.add(sphere(.036,14,9).move(u,.055,v),'fruit_2') for u,v in((-.08,.02),(.0,-.04),(.06,.04))]
    with S.at(X(575),Z(656),0,H): bowl(S,.15,.08,'ceramic_clay',['leaf_light','leaf'],9)
    with S.at(X(610),Z(692),0,H): vase(S,2,.18,'ceramic_blue'); branches(S,.15,6,.3,33)
    S.collide(a[0],a[1],a[2],a[3],.9)
    for px in(588,611,635.5,659):
        with S.at(X(px),Z(703)+.10,180): stool(S,'linen_ivory')
    for py in(667,686):
        with S.at(X(559)-.10,Z(py),90): stool(S,'linen_ivory')
    with S.at(X(588),Z(645)-.10,0): stool(S,'linen_ivory')
    with S.at((a[0]+a[2])/2,Z(680)): pendant_line(S,1.9,1.72,'pend_gourmet','Gourmet pendant',1500,HS,5)
    # back counter, sink, barbecue
    g=FP['gour_sink']; zb=Z(581); x0,x1=g[0],Z(0)*0+X(627); 
    slab_holes(S,x0,zb,x1,g[3],H-.03,H,[(X(579),Z(586),X(611),Z(602))],'marble'); sink(S,X(579),Z(586),X(611),Z(602),H-.03,'gunmetal'); S.add(box(x0+.01,.08,zb,x1,H-.215,g[3]-.03,.001),'lac_taupe',lm=True); 
    with S.at((x0+x1)/2,g[3]-.03): cab_fronts(S,-(x1-x0)/2+.01,(x1-x0)/2-.003,.09,H-.035,0,3,'lac_taupe',handle='edge')
    with S.at(X(595),Z(584),0,H): faucet(S,.36,.20)
    with S.at(X(620),Z(592),0,H): plant(S,'bush',.42,8,'ceramic_clay',.07,.12,'leaf_light')
    with S.at(X(567),Z(590),0,H): bottles(S,2,.08,4)
    S.collide(x0,zb,x1,g[3],.9)
    # floating shelves over the counter
    for y in(1.42,1.80):
        S.add(box(x0+.03,y,zb,x1-.02,y+.035,zb+.24,.004,1),'freijo',lm=True)
        q=np.random.default_rng(int(y*100)); xx=x0+.12
        while xx<x1-.15:
            with S.at(xx,zb+.12,0,y+.035): (vase(S,int(q.integers(0,4)),q.uniform(.12,.24),['ceramic_matte','ceramic_dark','ceramic_clay','ceramic_blue'][q.integers(0,4)]) if q.random()<.5 else [S.add(lathe([(0,0),(.05+.012*k,0),(.085,.035),(.082,.038),(.05,.006),(0,.006)],24).move(0,.022*k,0),'ceramic_matte') for k in range(4)])
            xx+=q.uniform(.19,.28)
    S.add(box(x0+.05,1.412,zb+.05,x1-.04,1.418,zb+.065,0,0),'glow',fx='gour_led'); S.fixture('gour_led','Gourmet counter light',[dict(t='line',p=(x0+.1,1.40,zb+.07),p1=(x1-.1,1.40,zb+.07),d=(0,-.9,.2),lm=650)],anchor=[(x0+x1)/2,1.41,zb+.1])
    k=[X(633),Z(582),X(665.5),Z(611.9)]; m=(k[0]+k[2])/2; S.add(box(k[0],0,k[1]+.05,k[2],.72,k[3]-.004,.002),'nero',lm=True); S.add(box(k[0],.72,k[1]+.05,k[2],.80,k[3]+.0,.003),'nero',lm=True); S.add(box(k[0]+.02,.78,k[1]+.07,k[2]-.02,.83,k[3]-.12,0,0),'soil')
    for i in range(18): S.add(tube([(k[0]+.03+i*.044,.93,k[1]+.08),(k[0]+.03+i*.044,.93,k[3]-.08)],.004,6),'steel')
    S.add(box(k[0],1.35,k[1]+.02,k[2],CEIL['gourmet'],k[3]+.012,.002),'nero',lm=True); S.add(box(k[0]+.01,1.32,k[3]-.03,k[2]-.01,1.35,k[3]+.015,.003),'bronze'); S.collide(k[0],k[1],k[2],k[3],2)
    for px,py in((575,618),(620,625),(665,625),(690,760),(690,650),(540,760),(540,650),(600,900),(660,900),(690,840)): downlight(S,X(px),CEIL['gourmet'],Z(py),'down_dining','Dining and gourmet downlights',520)
def coffee(S,w,d,wood,stone,seed):
    S.add(extrude(ellipse(w/2,d/2,64,3.4),.27,.32,bev=.012),wood,lm=True); S.add(extrude(ellipse(w*.30,d*.30,48,3),0,.27,bev=.006),wood,lm=False); 
    with S.at(w*.36,-d*.40,0): S.add(cyl(.20,.035,40,.008).move(0,.40,0),stone); S.add(lathe([(.06,0),(.05,.05),(.045,.34),(.07,.40)],24),stone)
    with S.at(-.16,.12,12,.32): y=books(S,3,.32,.24,seed)
    with S.at(-.16,.12,0,.32+y): S.add(lathe([(0,0),(.03,0),(.05,.03),(.03,.05),(.055,.10),(.05,.10),(.02,.05),(0,.05)],20),'brass')
    with S.at(.14,-.10,0,.32): vase(S,2 if seed==1 else 0,.20,'ceramic_dark' if seed==1 else 'ceramic_matte'); branches(S,.17,7,.30,seed*9,'flower_red' if seed==1 else 'leaf_light','berry' if seed==1 else 'leaf')
    with S.at(.20,.24,0,.32): bowl(S,.10,.045,'travertine'); S.collide(-w/2,-d/2,w/2,d/2,.4)
def setting(S):
    S.add(extrude(ellipse(.20,.145,28,8),0,.003,bev=.001),'linen_sand'); S.add(lathe([(0,.004),(.085,.004),(.13,.016),(.128,.019),(.085,.009),(0,.009)],32),'ceramic_matte'); S.add(lathe([(0,.010),(.06,.010),(.095,.022),(.093,.025),(.06,.014),(0,.014)],28),'ceramic_clay')
    S.add(rbox(.045,.012,.16,.005,2).move(0,.028,0),'linen_ivory'); [S.add(box(x-.006,.004,-.09,x+.006,.007,.10,.001),'brass') for x in(-.155,.155,.172)]
    S.add(lathe([(0,0),(.030,0),(.030,.002),(.004,.006),(.0035,.07),(.02,.085),(.036,.12),(.034,.17),(.033,.17),(.034,.12),(.018,.087),(0,.082)],18).move(.13,.0,-.17),'glass',cls=8)
# ================================================================= TERRACE / BALCONIES
def terrace(S):
    zone(S,'terrace')
    for k,s in(('ter_sofa_w',1),('ter_sofa_e',-1)):
        x,z,w,d=ctr(k)
        with S.at(x,z,90*s): out_sofa(S,d-.04,w-.02,int(5+s))
    for px,py in((286,970),(306,970),(370,970),(390,970)):
        with S.at(X(px),Z(py)+.02): S.add(lathe([(0,0),(.15,0),(.165,.02),(.12,.22),(.17,.43),(.165,.45),(0,.45)],32),'ceramic_clay'); S.collide(-.17,-.17,.17,.17,.45)
    x,z,w,d=ctr('ter_low')
    with S.at(x,z):
        S.add(box(-w/2,.0,-d/2,w/2,.40,d/2,.012,2,.2),'cement'); S.add(box(-w/2+.03,.38,-d/2+.03,w/2-.03,.405,d/2-.03,0,0),'soil'); L=[]; q=np.random.default_rng(3)
        for i in range(150): a=i*137.5; l=leafm(q.uniform(.12,.22),.035,q.uniform(.4,1.),.15,3); l.rot('z',q.uniform(15,75)).rot('y',a).move(q.uniform(-w/2+.08,w/2-.08),.40,q.uniform(-.09,.09)); L.append(l)
        S.add(join(L),'leaf'); S.add(join([sphere(q.uniform(.014,.026),8,6).move(q.uniform(-w/2+.05,w/2-.05),q.uniform(.50,.62),q.uniform(-.13,.13)) for _ in range(90)]),'flower_red'); S.collide(-w/2,-d/2,w/2,d/2,.5)
    with S.at(X(336),Z(1000)): S.add(cyl(.30,.03,48,.008).move(0,.36,0),'travertine'); S.add(lathe([(.16,0),(.15,.02),(.05,.10),(.05,.30),(.12,.36)],32),'travertine'); S.collide(-.3,-.3,.3,.3,.4)
    with S.at(X(333),Z(998),0,.39): tray(S,.30,.2,'freijo'); candle(S,.12)
    with S.at(X(238),Z(1029)-.12): plant(S,'olive',1.7,2,'ceramic_clay',.17,.36)
    with S.at(X(440),Z(1029)-.12): plant(S,'olive',1.6,6,'ceramic_clay',.17,.36)
    for px,py in((285,990),(393,990),(339,1025)): downlight(S,X(px),HS,Z(py),'down_terrace','Terrace downlights',480)
    for i,(z0,py) in enumerate((('balcony1',242),('balcony2',505),('balcony3',697))):
        zone(S,z0)
        with S.at(X(38),Z(py)+(.80 if i!=1 else .69)): plant(S,'olive' if i!=1 else 'bush',1.35 if i!=1 else .7,20+i,'ceramic_matte' if i else 'ceramic_blue',.15,.34)
        with S.at(X(41),Z(py)-.35): S.add(cyl(.17,.02,32,.005).move(0,.46,0),'bronze'); S.add(cyl(.012,.46,10),'bronze'); S.add(cyl(.13,.015,28,.004),'bronze'); S.collide(-.15,-.15,.15,.15,.5)
def out_sofa(S,w,d,seed):
    S.add(box(-w/2,.06,-d/2,w/2,.24,d/2,.02,3,.2),'wicker'); [S.add(box(s*(w/2-.05)-.05,.06,-d/2,s*(w/2-.05)+.05,.58,d/2,.025,3,.15),'wicker') for s in(-1,1)]; S.add(box(-w/2,.06,-d/2,w/2,.72,-d/2+.10,.025,3,.15),'wicker')
    for i in(-1,1): S.add(cushion(w/2-.11,.15,d-.14,.05,.02,seed+i,.08).move(i*(w/4-.05),.24,.05),'linen_ivory'); S.add(cushion(w/2-.12,.14,.42,.05,.03,seed+i+4,.07).rot('x',-74).move(i*(w/4-.05),.40,-d/2+.19),'linen_ivory')
    S.add(pillow(.44,.44,.15,seed,12).rot('x',-22).rot('y',10).move(-w/4,.60,-.02),'linen_rose'); S.add(pillow(.42,.32,.13,seed+2,12).rot('x',-22).rot('y',-8).move(w/4+.05,.56,.0),'linen_olive'); S.collide(-w/2,-d/2,w/2,d/2,.7)
# ================================================================= KITCHENS
def kitchen(S):
    zone(S,'kitchen'); H=.90; f=FP['fridge']; zb=Z(476)+.0; n=FP['kit_n']; e=FP['kit_e']; k=FP['kit_s']; xe=X(702)-.0; hh=CEIL['kitchen']
    # fridge column
    with S.at((f[0]+f[2])/2,zb):
        w=f[2]-f[0]; dd=f[3]-zb; S.add(box(-w/2,0,0,w/2,2.12,dd-.03,.003),'gunmetal',lm=True)
        for s in(0,1): S.add(box(-w/2+s*w/2+.002,.06,dd-.03,s*w/2-.002,2.10,dd+.005,.004,2),'steel',lm=True); xx=(-.04 if s==0 else .04); S.add(box(xx-.010,.70,dd+.03,xx+.010,1.75,dd+.045,.004,2,.2),'steel'); [S.add(box(xx-.008,y,dd,xx+.008,y+.03,dd+.035,.002),'steel') for y in(.74,1.68)]
        S.add(box(-w/2,2.13,0,w/2,hh,dd-.02,.002),'lac_sand',lm=True); S.collide(-w/2,0,w/2,dd,2)
    d1=n[3]-zb
    # north run
    x0,x1=n[0],n[2]; S.add(box(x0,H-.03,zb,xe,H,n[3],.004,2),'travertine',lm=True); S.add(box(x0,.09,zb,xe,H-.03,n[3]-.03,.001),'lac_sand',lm=True); S.add(box(x0,0,zb,xe,.09,n[3]-.08,0,0),'black_metal')
    L=X(678)-x0
    with S.at(x0+L/2,n[3]-.03): cab_fronts(S,-L/2,L/2,.10,H-.04,0,3,'lac_sand',handle='edge',rows=[.10,.37,.64,H-.04])
    with S.at((x0+xe)/2,zb):
        W=xe-x0; S.add(box(-W/2,1.52,0,W/2,hh,.34,.002),'freijo',lm=True); cab_fronts(S,-W/2,W/2,1.52,hh-.02,.34,4,'freijo'); S.add(box(-W/2+.05,1.512,.24,W/2-.05,1.518,.255,0,0),'glow',fx='kit_led'); S.fixture('kit_led','Kitchen worktop light',[dict(t='line',p=(-W/2+.1,1.50,.25),p1=(W/2-.1,1.50,.25),d=(0,-.95,-.1),lm=1100)],kelvin=3200)
    for i,px in enumerate((641,651,661)):
        with S.at(X(px),Z(486),0,H): plant(S,'bush',.34,30+i,'ceramic_matte',.055,.10,'leaf_light')
    with S.at(X(690),Z(486),0,H): S.add(rbox(.26,.32,.30,.03,3).move(0,.16,0),'steel'); S.add(rbox(.20,.06,.10,.01).move(0,.20,.17),'black_metal')
    # east run with sink under the window
    z0,z1=n[3],e[3]; slab_holes(S,e[0],z0,xe,z1,H-.03,H,[(X(681.5),Z(508),X(697),Z(541))],'travertine'); sink(S,X(681.5),Z(508),X(697),Z(541),H-.03,'gunmetal'); S.add(box(e[0]+.03,.09,z0,xe,H-.23,z1,.001),'lac_sand',lm=True)
    with S.at(e[0]+.03,(z0+z1)/2,-90): cab_fronts(S,-(z1-z0)/2,(z1-z0)/2,.10,H-.04,0,2,'lac_sand',handle='edge')
    with S.at(X(699),Z(524),-90,H): faucet(S,.40,.24)
    with S.at(X(692),Z(547),0,H): bottles(S,2,.07,8)
    # south run with hob
    zs=Z(577)-.0; S.add(box(k[0],H-.03,k[1],xe,H,zs,.004,2),'travertine',lm=True); S.add(box(k[0]+.02,.09,k[1]+.03,xe,H-.03,zs,.001),'lac_sand',lm=True); S.add(box(k[0]+.05,0,k[1]+.08,xe,.09,zs,0,0),'black_metal'); L=X(678)-k[0]-.02
    with S.at(k[0]+.02+L/2,k[1]+.03,180): cab_fronts(S,-L/2,L/2,.10,H-.04,0,5,'lac_sand',handle='edge',rows=[.10,.37,.64,H-.04])
    with S.at(X(654.5),Z(564.5),180,H): hob(S,.70,.48)
    with S.at(X(654.5),zs-.17,180): S.add(box(-.45,1.62,-.17,.45,1.70,.33,.004,2),'gunmetal',lm=True); S.add(box(-.20,1.70,-.17,.20,hh,.12,.004),'gunmetal',lm=True); S.add(box(-.30,1.612,.05,.30,1.618,.09,0,0),'glow',fx='kit_led')
    with S.at(X(587),Z(565),0,H): bowl(S,.17,.08,'ceramic_dark',['fruit','fruit','fruit_2'],2)
    with S.at(X(603),Z(561),-20,H): S.add(rbox(.36,.025,.24,.008,2).move(0,.0125,0),'walnut'); S.add(rbox(.20,.07,.09,.034,3).move(-.02,.06,.0),'food')
    with S.at(X(622),Z(568),0,H): S.add(cyl(.05,.16,20,.004),'ceramic_matte'); [S.add(tube([(0,.1,0),(.05*math.cos(a),.30,.05*math.sin(a))],.005,6),'freijo') for a in(0,1.5,3,4.4)]
    with S.at(X(690),Z(565),30,H): S.add(lathe([(0,0),(.085,0),(.09,.01),(.075,.13),(.03,.15),(0,.15)],24),'steel'); S.add(tube([(-.06,.13,0)]+arc((-.07,.2,0),(0,.29,0),(.07,.2,0),8)+[(.06,.13,0)],.007,8),'black_metal')
    y=1.50; S.add(box(k[0]+.05,y,zs-.22,X(634),y+.03,zs-.0,.003),'freijo',lm=True); xx=k[0]+.18; q=np.random.default_rng(6)
    while xx<X(630):
        with S.at(xx,zs-.11,180,y+.03): [vase(S,int(q.integers(0,4)),q.uniform(.12,.22),['ceramic_matte','ceramic_clay','ceramic_dark'][q.integers(0,3)])] if q.random()<.6 else [S.add(lathe([(0,0),(.045,0),(.08,.03),(.077,.033),(.045,.006),(0,.006)],24).move(0,.02*i,0),'ceramic_matte') for i in range(5)]
        xx+=q.uniform(.17,.25)
    S.collide(x0,zb,xe,n[3],.9);S.collide(e[0],z0,xe,z1,.9);S.collide(k[0],k[1],xe,zs,.9)
    for px,py in((560,505),(560,545),(600,525),(640,525),(540,490)): downlight(S,X(px),hh,Z(py),'down_kitchen','Kitchen downlights',620,kelvin=3200)
def laundry(S):
    zone(S,'laundry'); H=.90; c=FP['laundry_counter']; zb=Z(294.6); x0,x1=X(384.3),c[2]; zf=c[3]; hh=CEIL['laundry']
    holes=[(X(388),Z(300),X(399),Z(310)),(X(432),Z(300),X(443),Z(310)),(X(447),Z(300),X(458),Z(310))]; xa=X(462)
    slab_holes(S,x0,zb,xa,zf,H-.03,H,holes,'cement'); [sink(S,*h,H-.03,'steel' if i==0 else 'ceramic',.18 if i==0 else .28) for i,h in enumerate(holes)]; S.add(box(x0,.09,zb,xa,H-.33,zf-.03,.001),'lac_sage',lm=True)
    with S.at((x0+xa)/2,zf-.03): cab_fronts(S,-(xa-x0)/2,(xa-x0)/2,.10,H-.035,0,4,'lac_sage',handle='edge')
    with S.at(X(415),Z(305),0,H): hob(S,.52,.40,6)
    for h in holes: 
        with S.at((h[0]+h[2])/2,Z(297.4),0,H): faucet(S,.26,.15,'steel',.009)
    for i,px in enumerate((476,503)):
        with S.at(X(px),zb):
            w=.655; dp=zf-zb+.02; S.add(rbox(w,.86,dp,.02,3).move(0,.45,dp/2),'plastic_white',lm=False); S.add(lathe([(.17,0),(.21,.0),(.215,.02),(.19,.035),(.165,.03)],40).rot('x',90).move(0,.47,dp),'steel'); S.add(lathe([(0,.03),(.10,.028),(.165,.012)],36).rot('x',90).move(0,.47,dp),'black_glass'); S.add(rbox(w-.06,.075,.008,.003).move(0,.80,dp),'black_glass'); S.add(cyl(.025,.018,20).rot('x',90).move(-.2,.80,dp+.004),'steel')
    S.add(box(xa,H,zb,x1,H+.03,zf+.02,.004),'cement',lm=True); xb=X(517); S.add(box(xb,.09,zb,x1,H,zf-.03,.001),'lac_sage',lm=True)
    with S.at((xb+x1)/2,zf-.03): cab_fronts(S,-(x1-xb)/2,(x1-xb)/2,.10,H-.005,0,2,'lac_sage',handle='edge')
    folded(S,X(530),H+.03,Z(305),5,3,.34,.30); folded(S,X(545),H+.03,Z(305),3,5,.3,.3)
    with S.at((x0+x1)/2,zb): W=x1-x0; S.add(box(-W/2,1.55,0,W/2,hh,.33,.002),'lac_sage',lm=True); cab_fronts(S,-W/2,W/2,1.55,hh-.01,.33,8,'lac_sage'); S.add(box(-W/2+.05,1.542,.22,W/2-.05,1.548,.235,0,0),'glow',fx='laundry_led'); S.fixture('laundry_led','Laundry worktop light',[dict(t='line',p=(-W/2+.1,1.53,.23),p1=(W/2-.1,1.53,.23),d=(0,-.95,0),lm=1500)],kelvin=3300)
    S.collide(x0,zb,x1,zf+.03,.9)
    with S.at(X(585),Z(303)): S.add(rbox(.42,.56,.36,.03,3).move(0,.29,0),'wicker'); S.add(cushion(.36,.08,.30,.03,.03,4,.06).move(0,.54,0),'towel'); S.collide(-.22,-.18,.22,.18,.6)
    with S.at(X(543),Z(357)): pass
    for px,py in((410,338),(465,338),(520,338),(575,338),(543,385),(543,430)): downlight(S,X(px),hh,Z(py),'down_laundry','Service area downlights',560,kelvin=3300)
    with S.at(X(569),Z(393),-90): art(S,.6,.8,3,'art_a','oak',1.55)
    zone(S,'service_hall'); hh=CEIL['service_hall']
    with S.at(X(485),Z(433)+.0,180): S.add(box(-.62,.42,.02,.62,.46,.34,.006,2),'oak',lm=True); S.add(box(-.62,.0,.02,-.58,.42,.34,.003),'oak'); S.add(box(.58,.0,.02,.62,.42,.34,.003),'oak'); S.add(box(-.62,1.62,.0,.62,1.74,.02,.004),'oak'); [S.add(tube([(x,1.68,.02),(x,1.68,.08),(x,1.71,.09)],.008,8),'bronze') for x in(-.45,-.15,.15,.45)]; [S.add(shoe(1).move(-.3+k*.11,.0,.18),'leather_cognac') for k in(0,1)]; S.collide(-.62,0,.62,.36,.5)
    downlight(S,X(485),hh,Z(402),'down_shall','Service hall light',620)
def pantry(S):
    zone(S,'pantry'); q=np.random.default_rng(12); hh=CEIL['pantry']; n=FP['pantry_n']; w=FP['pantry_w']; zb=Z(475.9)
    def shelf(x0,z0,x1,z1,along):
        for y in(.32,.74,1.12,1.50,1.88):
            S.add(box(x0,y,z0,x1,y+.028,z1,.002),'freijo',lm=True); L=(x1-x0) if along=='x' else (z1-z0); t=.08
            while t<L-.08:
                a,b=(x0+t,(z0+z1)/2) if along=='x' else ((x0+x1)/2,z0+t); u=q.random()
                if y<.5: S.add(rbox(.24,.24,.22,.03,3).move(a,y+.15,b),'wicker'); t+=.30; continue
                if u<.45: r=q.uniform(.035,.05);h=q.uniform(.12,.2); S.add(cyl(r,h,18,.006).move(a,y+.028,b),['ceramic_matte','food','fruit_2','ceramic_clay','lac_sage'][q.integers(0,5)]); S.add(cyl(r*1.03,.02,18,.003).move(a,y+.028+h,b),'freijo'); t+=.11
                elif u<.75: S.add(lathe([(0,0),(.034,0),(.036,.01),(.036,.17),(.013,.22),(.013,.28),(0,.28)],16).move(a,y+.028,b),['wine_glass','ceramic_dark','lac_clay'][q.integers(0,3)]); t+=.085
                else: S.add(rbox(.10,.2,.14,.006).move(a,y+.13,b),['paper','lac_clay','lac_navy','lac_sand'][q.integers(0,4)]); t+=.12
    shelf(n[0]+.0,zb,X(513),n[3],'x'); shelf(X(467),n[3],w[2],Z(520.6),'z'); S.collide(n[0],zb,X(513),n[3],2);S.collide(X(467),n[3],w[2],Z(520),2); downlight(S,X(494),hh,Z(502),'down_pantry','Pantry light',520)
    zone(S,'cellar'); hh=CEIL['cellar']; r=FP['cellar_rack']; c=FP['cellar_n']; z0,z1=Z(527.3),Z(576.4); x1=X(513.6); x0=r[0]
    S.add(box(x1-.012,0,z0,x1,hh,z1,0,0),'freijo',lm=True)
    def rack(p0,p1,ax):
        L=p1-p0; nb=int(L/.115); 
        for row in range(13):
            y=.16+row*.165
            for i in range(nb):
                t=p0+(i+.5)*L/nb
                if q.random()<.86:
                    b=lathe([(0,0),(.036,.002),(.037,.01),(.037,.19),(.014,.245),(.014,.30),(.016,.302),(.016,.315),(0,.315)],14); m='wine_glass'; 
                    if ax=='z': b.rot('z',90); b.move(x1-.02,y,t); cap=cyl(.0165,.05,12).rot('z',90).move(x1-.02-.268,y,t)
                    else: b.rot('x',90); b.move(t,y,z0+.02); cap=cyl(.0165,.05,12).rot('x',90).move(t,y,z0+.02+.268)
                    S.add(b,m); S.add(cap,['velvet_rust','brass','black_metal'][q.integers(0,3)])
            for dd in(.07,.22):
                if ax=='z': S.add(tube([(x1-dd,y-.045,p0),(x1-dd,y-.045,p1)],.006,6),'brass')
                else: S.add(tube([(p0,y-.045,z0+dd),(p1,y-.045,z0+dd)],.006,6),'brass')
    rack(z0+.02,z1-.02,'z'); rack(X(467.6),x0-.05,'x')
    for a in(z0+.02,z1-.02,(z0+z1)/2): S.add(tube([(x1-.22,0,a),(x1-.22,hh,a)],.007,6),'brass')
    S.add(box(x1-.03,.02,z0+.03,x1-.02,hh-.05,z0+.036,0,0),'glow',fx='cellar_led'); S.add(box(X(468),hh-.03,z0+.33,x0,hh-.024,z0+.34,0,0),'glow',fx='cellar_led'); S.add(box(x1-.36,hh-.03,z0+.05,x1-.35,hh-.024,z1-.05,0,0),'glow',fx='cellar_led')
    S.fixture('cellar_led','Wine cellar lighting',[dict(t='line',p=(x1-.38,hh-.05,z0+.1),p1=(x1-.38,hh-.05,z1-.1),d=(.6,-.7,0),lm=1500),dict(t='line',p=(X(470),hh-.05,z0+.36),p1=(x0,hh-.05,z0+.36),d=(0,-.7,-.6),lm=1100)],kelvin=2500); S.collide(x0,z0,x1,z1,2);S.collide(X(467),z0,x0,Z(539),2)
# ================================================================= CIRCULATION
def circulation(S):
    zone(S,'linen'); l=FP['linen_ward']; hh=CEIL['linen']; w=l[2]-l[0]; zb=Z(590.3)
    with S.at((l[0]+l[2])/2,zb):
        d=l[3]-zb; S.add(box(-w/2,0,0,w/2,hh,d-.03,.001),'oak_pale',lm=True); cab_fronts(S,-w/2+.004,w/2-.004,.06,hh-.02,d-.03,8,'oak_pale',handle='bar'); S.add(box(-w/2,.02,d-.05,w/2,.055,d-.028,0,0),'black_metal'); S.collide(-w/2,0,w/2,d,2.4)
    with S.at((l[0]+l[2])/2,Z(642)-.0,180): S.add(box(-w/2+.1,.015,.0,w/2-.1,.022,.012,0,0),'glow',fx='linen_led'); [art(sx,.62,.62,q,sh,'bronze',1.5) for sx,q,sh in()]
    for i,px in enumerate((335,379,423)):
        with S.at(X(px),Z(642),180): art(S,.62,.82,[0,1,3][i],'art_b','oak',1.52)
    S.fixture('linen_led','Linen gallery floor wash',[dict(t='line',p=(l[0]+.1,.05,Z(641)),p1=(l[2]-.1,.05,Z(641)),d=(0,.3,-.9),lm=380)])
    for px in(320,379,438): downlight(S,X(px),hh,Z(627),'down_linen','Linen gallery downlights',430,30,tilt=(0,-.93,.36))
    zone(S,'corridor'); hh=CEIL['corridor']; c=FP['pass_counter']; zb=Z(294.8); x0,x1=X(250.4),X(378.6); zf=c[3]
    S.add(box(x0,.88,zb,x1,.915,zf,.005,2),'green',lm=True); S.add(box(x0,.08,zb,x1,.88,zf-.03,.001),'freijo',lm=True); S.add(box(x0,0,zb,x1,.08,zf-.07,0,0),'black_metal')
    with S.at((x0+x1)/2,zf-.03): W=x1-x0; cab_fronts(S,-W/2,W/2,.09,.87,0,6,'freijo',handle='edge'); S.collide(-W/2,-.5,W/2,.03,.9)
    with S.at((x0+x1)/2,zb): S.add(box(-W/2+.4,1.55,0,W/2-.05,1.585,.26,.004),'freijo',lm=True); S.add(box(-W/2+.45,1.542,.12,W/2-.10,1.548,.135,0,0),'glow',fx='coffee_led'); S.fixture('coffee_led','Coffee station light',[dict(t='line',p=(-W/2+.5,1.53,.14),p1=(W/2-.15,1.53,.14),d=(0,-.95,.1),lm=650)])
    q=np.random.default_rng(2)
    for i in range(9):
        with S.at(x0+.62+i*.29,zb+.13,0,1.585): (vase(S,int(q.integers(0,4)),q.uniform(.14,.26),['ceramic_matte','ceramic_clay','ceramic_dark','ceramic_blue'][q.integers(0,4)]) if i%2 else books(S,int(q.integers(4,7)),.2,.17,i+40,False,.23))
    with S.at(X(343),Z(303),0,.915): S.add(rbox(.24,.33,.30,.025,3).move(0,.165,0),'black_metal'); S.add(rbox(.16,.05,.10,.01,2).move(0,.21,.17),'steel'); S.add(box(-.09,0,.13,.09,.015,.24,.003),'steel'); [S.add(lathe([(0,0),(.022,0),(.034,.05),(.031,.05),(.02,.006),(0,.006)],16).move(k,.33,0),'ceramic') for k in(-.06,.02)]
    with S.at(X(276),Z(304),0,.915): tray(S,.38,.26,'walnut'); [S.add(lathe([(0,0),(.024,0),(.038,.055),(.035,.055),(.022,.006),(0,.006)],18).move(a,.012,b),'ceramic_clay') for a,b in((-.09,-.03),(.0,.05),(.09,-.03))]
    with S.at(X(315),Z(304),0,.915): vase(S,0,.26,'ceramic_matte'); branches(S,.23,7,.42,77)
    with S.at(X(362),Z(304),0,.915): bowl(S,.13,.065,'ceramic_dark',['fruit_2','fruit'],8)
    for px in(265,310,355): downlight(S,X(px),hh,Z(338),'down_corr','Private wing downlights',430)
    for py in(290,350,410,470,530,590,650): downlight(S,X(228),hh,Z(py),'down_corr','Private wing downlights',430)
    for i,(py,q_,sh) in enumerate(((410,1,'art_a'),(465,2,'art_b'),(520,3,'art_a'))):
        with S.at(X(250),Z(py),-90): art(S,.80,1.05,q_,sh,'walnut',1.52)
    with S.at(X(299),Z(357),180): art(S,1.2,.8,0,'art_b','walnut',1.5)
    # runner
    S.add(extrude(rect(X(217),Z(330),X(240),Z(640)),0,.010,bev=.002),'wool_rose',lm=True)
    # study niche
    zone(S,'corridor','study'); x0,x1=X(250.4),X(292.6); a=FP['study_desk']; zs=a[3]-.0
    S.add(box(x0,.72,a[1],x1,.755,Z(680.6),.004,2),'oak',lm=True); S.add(box(x0,.56,a[1]+.05,x0+.36,.72,Z(680.6),.002),'oak',lm=True)
    with S.at(X(271),Z(650),0): desk_chair(S,'velvet_rust','oak',8)
    with S.at(X(271),Z(669),180,.755): laptop(S)
    with S.at(X(286),Z(676),180,.755): table_lamp(S,'lamp_study','Study lamp',.40,'brass',300,.10)
    with S.at((x0+x1)/2,Z(680.7),180): [S.add(box(-(x1-x0)/2,y,0,(x1-x0)/2,y+.03,.24,.003),'oak',lm=True) for y in(1.35,1.72)]; [placebooks(S,-.45+k*.42,y+.03,.12,i*3+k) for i,y in enumerate((1.35,1.72)) for k in range(2)]
    t=FP['study_top']; zb=Z(590.5); S.add(box(x0,.0,zb,x1,.80,t[3],.002),'oak',lm=True); S.add(box(x0,.80,zb,x1,.83,t[3]+.01,.004),'oak',lm=True)
    with S.at((x0+x1)/2,t[3]): cab_fronts(S,-(x1-x0)/2+.004,(x1-x0)/2-.004,.06,.79,.0,2,'oak',handle='bar')
    with S.at((x0+x1)/2,zb): [S.add(box(-(x1-x0)/2,y,0,(x1-x0)/2,y+.03,.28,.003),'oak',lm=True) for y in(1.18,1.54,1.90)]; [placebooks(S,-.48+k*.36,y+.03,.14,i*5+k+50) for i,y in enumerate((1.18,1.54,1.90)) for k in range(3)]; S.add(box(-.5,2.24,0,.5,2.27,.28,.003),'oak',lm=True)
    with S.at(X(259),Z(598),0,.83): vase(S,3,.24,'ceramic_blue')
    with S.at(X(284),Z(598),0,.83): plant(S,'bush',.42,51,'ceramic_matte',.08,.13)
    S.collide(x0,zb,x1,t[3],.9);S.collide(x0,a[1],x1,Z(681),.8)
    zone(S,'lav_ante'); hh=CEIL['lav_ante']; downlight(S,X(228),hh,Z(726),'down_lante','Antechamber light',520)
    zone(S,'master_ante'); hh=CEIL['master_ante']; downlight(S,X(228),hh,Z(226),'down_mante','Master antechamber light',480)
def placebooks(S,x,y,z,seed):
    q=np.random.default_rng(seed+900)
    with S.at(x,z,0,y):
        if q.random()<.7: books(S,int(q.integers(4,8)),.2,.17,seed,False,.25)
        elif q.random()<.5: vase(S,int(q.integers(0,4)),q.uniform(.14,.24),['ceramic_matte','ceramic_clay','ceramic_dark'][q.integers(0,3)])
        else: books(S,3,.22,.16,seed)
def laptop(S): S.add(rbox(.32,.014,.22,.006,2).move(0,.008,0),'steel'); S.add(rbox(.32,.21,.008,.004,2).move(0,.105,0).rot('x',-16).move(0,.014,-.11),'steel'); S.add(rbox(.30,.19,.001,.0,0).move(0,.105,.005).rot('x',-16).move(0,.014,-.11),'screen'); S.add(box(-.14,.0155,-.09,.14,.016,.02,0,0),'black_metal')
# ================================================================= BEDROOMS
def master(S):
    zone(S,'master'); r=FP['rug_master']; S.add(extrude(poly_round(rect(*r),.01,2),0,.022,bev=.006),'wool_ivory',lm=True); b=FP['master_bed']; xc=(b[0]+b[2])/2; zw=Z(185.0); lo=LOWC['master']
    # panelled headboard wall
    x0,x1=X(251),X(437)
    with S.at((x0+x1)/2,zw,180):
        W=x1-x0; n=9; S.add(box(-W/2,0,0,W/2,1.30,.016,0,0),'ebony',lm=True)
        for i in range(n): S.add(cushion(W/n-.008,1.27,.055,.024,.008,i,.12).rot('x',0).move(-W/2+W/n*(i+.5),.02,.040),'linen_sand')
        S.add(box(-W/2,1.30,0,W/2,1.335,.09,.004,1,.4),'walnut'); S.add(box(-W/2+.05,1.336,.02,W/2-.05,1.342,.04,0,0),'glow',fx='head_led'); S.fixture('head_led','Headboard wash',[dict(t='line',p=(-W/2+.1,1.36,.05),p1=(W/2-.1,1.36,.05),d=(0,.95,.15),lm=850)],kelvin=2700)
    with S.at(xc,zw-1.05-.09,180): bed(S,1.93,2.03,'linen_white','linen_grey',['linen_white','linen_grey','velvet_ochre','linen_dark'],3,'linen_sand',1.0,2.06,'walnut','knit_cream')
    for k,s in(('master_bench_l',-1),('master_bench_r',1)):
        q=FP[k]; w=q[2]-q[0]; d=q[3]-q[1]-.08; x=(q[0]+q[2])/2
        with S.at(x,q[3]-.09-d/2,180):
            S.add(box(-w/2,.30,-d/2,w/2,.50,d/2,.005,2),'walnut',lm=True); S.add(box(-w/2+.004,.305,d/2,w/2-.004,.49,d/2+.016,.002),'walnut',lm=True); S.add(box(-w/2+.10,0,-d/2+.08,w/2-.10,.30,d/2-.12,.004),'black_metal'); S.collide(-w/2,-d/2,w/2,d/2,.5)
            with S.at(-s*.0-.12*s,-.02,0,.50): table_lamp(S,'lamp_mbed_'+('l' if s<0 else 'r'),'Bedside lamp, '+('left' if s<0 else 'right'),.50,'ceramic_matte' if s<0 else 'ceramic_matte',420,.16)
            with S.at(.26*s,.05,12,.50): y=books(S,2,.24,.17,31+s)
            if s>0:
                with S.at(.26*s,.05,0,.50+y): S.add(lathe([(0,0),(.026,0),(.036,.07),(.033,.07),(.024,.006),(0,.006)],16),'ceramic_clay')
            else:
                with S.at(.30*s,-.08,0,.50): vase(S,1,.16,'ceramic_dark')
    c=FP['master_console']; w=c[2]-c[0]
    with S.at((c[0]+c[2])/2,Z(53.2)):
        d=c[3]-Z(53.2); S.add(box(-w/2,.0,.0,w/2,.52,d,.006,2),'walnut',lm=True); cab_fronts(S,-w/2+.01,w/2-.01,.03,.51,d,4,'walnut'); S.add(rbox(1.46,.84,.024,.006,2).move(0,.99,.12),'black_metal'); S.add(rbox(1.44,.82,.004,.001).move(0,.99,.134),'screen'); S.add(box(-.35,.52,.08,.35,.57,.16,.004),'black_metal'); S.collide(-w/2,0,w/2,d,.6)
        with S.at(w/2-.22,d/2,0,.52): vase(S,2,.24,'ceramic_clay'); branches(S,.2,5,.4,88)
        with S.at(-w/2+.25,d/2,0,.52): books(S,3,.27,.2,61); 
        with S.at(-w/2+.55,d/2,0,.52): candle(S,.10)
    for k,a,s in(('arm1',38,1),('arm2',-128,2),('arm3',-52,3)):
        x,z,w,d=ctr(k)
        with S.at(x,z,a+(0 if s==1 else 0)): tub_chair(S,'boucle_ivory',.80,.82,s+10,'walnut','linen_sand' if s!=2 else 'velvet_ochre')
    x,z,w,d=ctr('side_master')
    with S.at(x+.05,z): S.add(cyl(.24,.025,44,.006).move(0,.48,0),'nero'); S.add(lathe([(.15,0),(.145,.015),(.02,.05),(.02,.44),(.08,.48)],28),'bronze'); S.collide(-.22,-.2,.24,.2,.5)
    with S.at(x-.05,z,0,.505): plant(S,'bush',.34,71,'ceramic_dark',.06,.10)
    with S.at(x+.12,z,-10,.505): books(S,2,.2,.15,72)
    with S.at(X(470),Z(171)): floor_lamp(S,'lamp_mfloor','Reading corner lamp',1.6)
    for px,py in((228,75),(228,110),(228,150),(460,60),(460,180),(340,58),(290,176),(385,176)): downlight(S,X(px),lo,Z(py),'down_master','Master bedroom downlights',420)
    with S.at(X(479),Z(108),-90): art(S,1.15,1.15,1,'art_a','walnut',1.62)
def closet(S):
    zone(S,'closet'); a=FP['ward_n']; b=FP['ward_s']; hh=CEIL['closet']-.12
    with S.at((X(255.4)+a[2])/2,(Z(191.4)+a[3])/2): wardrobe(S,a[2]-X(255.4),hh,a[3]-Z(191.4),4,'walnut',led='closet_led')
    with S.at((X(255.4)+X(477.8))/2,(b[1]+Z(289.8))/2,180): wardrobe(S,X(477.8)-X(255.4),hh,Z(289.8)-b[1],9,'walnut',led='closet_led')
    S.fixtures[-1]['name']='Closet shelf lighting'; r=FP['rug_closet']; S.add(extrude(rect(r[0],r[1]+.02,r[2],r[3]-.05),0,.018,bev=.005),'wool_grey',lm=True); x,z,w,d=ctr('closet_ottoman')
    with S.at(x,z): [S.add(cushion(w/3-.004,.20,d,.045,.02,i,.08).move(-w/2+w/3*(i+.5),.26,0),'leather_ivory') for i in range(3)]; S.add(box(-w/2+.02,.20,-d/2+.02,w/2-.02,.27,d/2-.02,.004),'walnut'); legs(S,w-.05,d-.05,.20,'bronze',.012,.010,.05,0); S.collide(-w/2,-d/2,w/2,d/2,.5)
    with S.at(x-.3,z,20,.47): S.add(rbox(.30,.24,.13,.05,3).move(0,.12,0),'leather_cognac'); S.add(tube([(-.09,.22,0)]+arc((-.09,.30,0),(0,.44,0),(.09,.30,0),9)+[(.09,.22,0)],.006,8),'leather_cognac')
    for px in(290,335,380): downlight(S,X(px),CEIL['closet'],Z(240),'down_closet','Closet downlights',420)
    for py in(205,250): downlight(S,X(445),CEIL['closet'],Z(py),'down_closet','Closet downlights',420)
    with S.at(X(478),Z(203),-90): pass
SUITES=dict(suite1=dict(bed='bed1',desk='desk1',a='ward1a',b='ward1b',sink='sink1',y0=170,y1=313,head=-1,sheets='linen_white',blk='linen_blue',pil=['linen_white','linen_blue','velvet_blue'],hd='linen_grey',rug='wool_ivory',rugr=(67,196,160,276),chair='linen_grey',wood='oak',thr=None,door='oak_pale',lamp='ceramic_blue',stone='marble'),
 suite2=dict(bed='bed2',desk='desk2',a='ward2a',b='ward2b',sink='sink2',y0=441,y1=570,head=1,sheets='linen_white',blk='linen_grey',pil=['linen_white','linen_rose','linen_sand'],hd='linen_rose',rug='wool_rose',rugr=(62,472,161,542),chair='linen_blue',wood='freijo',thr='knit_cream',door='lac_sand',lamp='ceramic_clay',stone='travertine'),
 suite3=dict(bed='bed3',desk='desk3',a='ward3a',b='ward3b',sink='sink3',y0=636,y1=765,head=1,sheets='linen_white',blk='linen_navy',pil=['linen_white','linen_navy','linen_sand'],hd='linen_navy',rug='wool_grey',rugr=(65,665,157,739),chair='linen_olive',wood='walnut',thr=None,door='oak_pale',lamp='ceramic_matte',stone='nero'))
def suites(S):
    for i,(k,c) in enumerate(SUITES.items()):
        zone(S,k); hh=CEIL[k]; b=FP[c['bed']]; xc=(b[0]+b[2])/2; N=c['head']<0; zw=Z(169.6) if N else (b[3]+.10 if 0 else (Z(570.2) if i==1 else Z(765.9))); yaw=0 if N else 180; sg=1 if N else -1
        r=c['rugr']; S.add(extrude(poly_round(rect(X(r[0]),Z(r[1]),X(r[2]),Z(r[3])),.01,2),0,.018,bev=.005),c['rug'],lm=True)
        with S.at(xc,zw+sg*(1.03+.085),yaw): bed(S,1.58,1.98,c['sheets'],c['blk'],c['pil'],20+i*7,c['hd'],1.02,1.72,c['wood'],c['thr'])
        xL,xR=X(60.6),X(163)
        for s,(u0,u1) in((-1,(xL,xc-.89)),(1,(xc+.89,xR))):
            w=u1-u0
            with S.at((u0+u1)/2,zw+sg*.23,yaw): 
                S.add(box(-w/2+.01,.34,-.22,w/2-.01,.50,.20,.004,2),c['wood'],lm=True); S.add(box(-w/2+.016,.345,.20,w/2-.016,.495,.215,.002),c['wood'],lm=True); S.collide(-w/2,-.22,w/2,.22,.5)
                with S.at(0,-.05,0,.50): table_lamp(S,f'lamp_{k}_{"l" if s<0 else "r"}',f'Suite {i+1} bedside lamp, '+('left' if s<0 else 'right'),.42,c['lamp'],330,.13)
                if s>0: 
                    with S.at(.08,.10,10,.50): books(S,2,.17,.13,90+i)
        # headboard rail
        with S.at((xL+xR)/2,zw,yaw): W=xR-xL; S.add(box(-W/2,.0,0,W/2,1.12,.022,.003),c['wood'],lm=True); S.add(box(-W/2,1.12,0,W/2,1.15,.05,.003,1,.4),c['wood'])
        with S.at(xc,zw,yaw): art(S,1.05,.62,[0,1,2][i],['art_b','art_a','art_b'][i],c['wood'],1.72)
        # desk
        d=FP[c['desk']]; zb=Z(313)-.0 if N else Z([0,440.6,635.8][i]); yw=180 if N else 0; dw=X(141.6)-X(60.6)
        with S.at((X(60.6)+X(141.6))/2,zb,yw):
            dd=.50; S.add(box(-dw/2,.72,0,dw/2,.755,dd,.005,2),c['wood'],lm=True); u=(1 if N else -1)*(-1); xs=-1 if N else 1
            S.add(box(xs*(dw/2-.45),.12,.02,xs*(dw/2-.0),.72,dd-.03,.002),c['wood'],lm=True); a_,b_=sorted((xs*(dw/2-.45),xs*(dw/2))); cab_fronts(S,a_+.003,b_-.003,.12,.715,dd-.03,1,c['wood'],handle='edge',rows=[.12,.32,.52,.715]); S.add(box(-xs*(dw/2)-.0,0,.03,-xs*(dw/2-.035),.72,dd-.03,.003),c['wood'],lm=True)
            S.add(box(-dw/2,1.32,0,dw/2,1.35,.24,.003),c['wood'],lm=True); S.add(box(-dw/2+.05,1.312,.10,dw/2-.05,1.318,.115,0,0),'glow',fx=f'desk_{k}'); S.fixture(f'desk_{k}',f'Suite {i+1} desk light',[dict(t='line',p=(-dw/2+.1,1.30,.12),p1=(dw/2-.1,1.30,.12),d=(0,-.95,.15),lm=480)])
            for j in range(4): placebooks(S,-dw/2+.16+j*.48,1.35,.12,i*20+j+7)
            with S.at(-.15,.27,0,.755): laptop(S)
            with S.at(dw/2-.24 if xs<0 else -dw/2+.24,.20,0,.755): (vase(S,1,.2,c['lamp']),branches(S,.17,5,.26,i+140))
            with S.at(-.15,dd-.05,180): desk_chair(S,c['chair'],c['wood'],i+60)
            S.collide(-dw/2,0,dw/2,dd,.8)
        # wardrobes facing the bed
        for w_,md,se in((c['a'],'half',i*3+11),(c['b'],'half',i*3+12)):
            q=FP[w_]; z0,z1=q[1],q[3]
            if w_=='ward1a': z0=Z(170.0)
            if w_=='ward1b': z1=Z(372.2)
            if w_=='ward2a': z1=Z(570.0)
            if w_=='ward2b': z0=Z(379)
            if w_=='ward3a': z1=Z(765.6)
            if w_=='ward3b': z0=Z(575)
            with S.at((X(177.5)+X(201.6))/2-.0,(z0+z1)/2,-90): wardrobe(S,z1-z0-.01,hh-.03,X(201.6)-X(177.5)-.05,se,c['wood'] if i!=2 else 'walnut',md,c['door'])
        # vanity in the dressing area
        q=FP[c['sink']]; top=N; zb=Z(372.2) if i==0 else Z([0,378.9,574.9][i]); yw=180 if N else 0; vw=X(176.8)-X(142.4)
        with S.at((X(142.4)+X(176.8))/2,zb,yw): S.fixed=True; vanity(S,vw,.50,c['stone'],c['wood'],1,f'm_{k}',f'vanity_{k}',f'Suite {i+1} vanity mirror',1.0); S.fixed=False
        for px,py in((75,(c['y0']+c['y1'])/2),(165,(c['y0']+c['y1'])/2-18),(165,(c['y0']+c['y1'])/2+22),(110,c['y0']+12 if not N else c['y1']-30),(160,(340 if N else [0,410,605][i]))): downlight(S,X(px),hh,Z(py),f'down_{k}',f'Suite {i+1} downlights',400)
def vanity(S,w,d,stone,wood,n,mid,fx,name,mh=1.0,y=.84,basinmat='ceramic',mw=None):
    S.add(box(-w/2,y-.06,0,w/2,y,d,.004,2),stone,lm=True); S.add(box(-w/2,.36,.0,w/2,y-.06,d-.03,.002),wood,lm=True); cab_fronts(S,-w/2+.003,w/2-.003,.37,y-.065,d-.03,2*n if w>1 else 2,wood,handle='edge')
    for i in range(n):
        x=-w/2+w*(i+.5)/n
        with S.at(x,d/2+.02,0,y): basin(S,.44 if n==1 else .50,.32,.115,basinmat)
        with S.at(x,.055,0,y): faucet(S,.27,.13,'bronze',.010)
    with S.at(-w/2+.10,.12,0,y): bottles(S,2,.075,int(abs(w)*100)+n)
    with S.at(w/2-.13,.16,0,y): S.add(rbox(.13,.10,.10,.02,3).move(0,.05,0),'towel')
    mirror(S,mw or w-.08,mh,1.60,mid,'rect','bronze',fx,name,620); S.collide(-w/2,0,w/2,d,.9)
# ================================================================= BATHROOMS
def baths(S):
    spec=[('bath1',318.2,372.4,'wc1','towel',-1),('bath2',378.9,433.6,'wc2','towel_clay',1),('bath3',574.9,629.0,'wc3','towel',1)]
    for i,(k,y0,y1,wc,tw,s) in enumerate(spec):
        zone(S,k); hh=CEIL[k]; wall=y1 if s<0 else y0; yaw=180 if s<0 else 0; opp=y0 if s<0 else y1; x=X(116.5)
        with S.at(x,Z(wall),yaw): toilet(S)
        with S.at(X(131),Z(wall),yaw,.72): roll(S)
        with S.at(X(76),Z(wall),yaw): shower(S)
        screen(S,X(97),Z(y0),Z(y1),s,'glass'); 
        with S.at(X(137.6),Z(wall+(-9 if s<0 else 9)),-90): pass
        # niche shelf and products in the shower
        with S.at(X(60) if i==0 else X(60),Z((y0+y1)/2),90): pass
        with S.at(X(88),Z(opp),0 if s<0 else 180): S.add(box(-.26,1.02,0,.18,1.045,.11,.003),['marble','travertine','cement'][i]); 
        with S.at(X(88),Z(opp),0 if s<0 else 180,1.045): 
            with S.at(-.15,.055): bottles(S,4,.075,i+30)
        with S.at(X(79),Z((y0+y1)/2)): S.add(rbox(.10,.004,.10,.001).move(0,.002,0),'steel')
        # high shelf with towels above the WC, artwork
        with S.at(x,Z(wall),yaw): S.add(box(-.36,1.42,0,.36,1.45,.18,.003),['oak','freijo','walnut'][i],lm=True); folded(S,-.16,1.45,.09,3,i+70,.28,.15) ; 
        with S.at(x+.2,Z(wall)+(-.09 if s<0 else .09),yaw,1.45): vase(S,i,.18,['ceramic_blue','ceramic_clay','ceramic_dark'][i])
        with S.at(X(110),Z(opp),0 if s<0 else 180): towel_rail(S,.5,1.15,tw,i) if i!=9 else None
        S.add(extrude(poly_round(rect(X(102),Z((y0+y1)/2)-.24+.0,X(130),Z((y0+y1)/2)+.24),.02,3),0,.014,bev=.004),tw)
        for px in(76,117): downlight(S,X(px),hh,Z((y0+y1)/2),f'down_{k}',f'Suite {i+1} bathroom downlights',430,38,kelvin=3000)
    # master bathroom
    zone(S,'master_bath'); hh=CEIL['master_bath']; t=FP['tub']; tx,tz=X(484.3),Z(134.3); R=1.66
    def corner(k,rr=.0,n=26):
        a=[(tx,tz),(tx+R*k,tz)]; R0=R*k; P=[(tx+.0,tz+.0),(tx+R0*1.0,tz)]+[(tx+R0*(.42+.58*math.sin(u)),tz+R0*(.42+.58*math.cos(u))) for u in np.linspace(PI/2,0,n)]+[(tx,tz+R0)]; return P
    zf=(t[3]-t[1])/R; f=lambda P:[(a,tz+(b-tz)*zf) for a,b in P]; body=f(corner(1)); hole=[(tx+.66+.50*math.cos(a)*(1.10+.12*math.cos(2*(a-PI/4))),tz+(.66+.50*math.sin(a)*(1.10+.12*math.cos(2*(a-PI/4))))*zf) for a in np.linspace(0,2*PI,48,endpoint=False)]
    S.add(extrude(body,0,.03,bev=0),'travertine'); S.add(extrude(body,.03,.55,[hole],.004),'wall_travertine',lm=False); S.add(extrude(body,.55,.60,[hole],.008),'ceramic',lm=True); c=np.array(hole).mean(0); g=lambda k:[tuple(c+(np.array(p)-c)*k) for p in hole]; m=smooth(loft([(.60,g(1.)),(.50,g(.97)),(.30,g(.90)),(.18,g(.80)),(.15,g(.60)),(.145,g(.1))],False,True)); 
    if m.n[-10:,1].mean()<0:m.n=-m.n;m.f=m.f[:,[0,2,1]]
    S.add(m.fix(),'ceramic'); S.add(Mesh([[a,.44,b] for a,b in g(.955)]+[[c[0],.44,c[1]]],[[0,1,0]]*49,[[a,b] for a,b in hole]+[[c[0],c[1]]],[[i,(i+1)%48,48] for i in range(48)]).fix(),'water',cls=8)
    for i in range(6): a=2*PI*i/6+.4; p=c+(np.array(hole[int(a/2/PI*48)%48])-c)*.945; S.add(sphere(.018,10,6).move(p[0],.36,p[1]),'chrome')
    with S.at(X(549),Z(140),200,.60): faucet(S,.24,.20)
    with S.at(X(490),Z(140),0,.60): candle(S,.12); 
    with S.at(X(497),Z(138.5),0,.60): candle(S,.07)
    with S.at(X(489),Z(150),0,.60): bottles(S,1,.1,3)
    with S.at(X(540),Z(166),40,.60): S.add(rbox(.26,.09,.18,.03,3).move(0,.045,0),'towel')
    S.collide(tx,tz,tx+R,tz+R*zf*.62,.6); S.collide(tx,tz,tx+R*.62,tz+R*zf,.6)
    v=FP['vanity_m']; w=X(561)-X(484.4)
    with S.at((X(484.4)+X(561))/2,Z(289.8),180): vanity(S,w,Z(289.8)-v[1],'nero','walnut',2,'m_master','vanity_master','Master vanity mirror',1.1,mw=w-.1)
    with S.at(X(561),Z(233),-90): pass
    with S.at(X(484.2),Z(258),90): towel_rail(S,.5,1.2,'towel',5)
    S.add(extrude(rect(X(505),Z(244),X(545),Z(262)),0,.016,bev=.005),'towel'); 
    with S.at(X(553),Z(212)): S.add(cyl(.17,.03,32,.006).move(0,.42,0),'walnut'); [S.add(tube([(.13*math.cos(a),0,.13*math.sin(a)),(.10*math.cos(a),.42,.10*math.sin(a))],.011,8),'walnut') for a in(.5,2.6,4.7)]; folded(S,0,.45,0,3,44,.26,.24); S.collide(-.15,-.15,.15,.15,.5)
    for px,py in((520,220),(545,150),(505,252),(540,252),(500,190)): downlight(S,X(px),hh,Z(py),'down_mbath','Master bathroom downlights',430,kelvin=2900)
    for k,y0,y1,wcy,scr,s,sh in(('wc_a',134.3,209,190,172.5,1,'A'),('wc_b',214,289.8,234,253,-1,'B')):
        zone(S,k); hh=CEIL[k]
        with S.at(X(616.6),Z(wcy),-90): toilet(S)
        with S.at(X(600),Z(209) if k=='wc_a' else Z(214),180 if k=='wc_a' else 0,.72): roll(S)
        with S.at(X(592),Z(y0) if s>0 else Z(y1),0 if s>0 else 180): shower(S)
        S.add(box(X(583),.03,Z(scr)-.005,X(616.6),2.05,Z(scr)+.005,0,0),'glass',cls=8); S.add(box(X(583),.0,Z(scr)-.012,X(616.6),.03,Z(scr)+.012,.002),'bronze'); S.add(box(X(583)-.012,0,Z(scr)-.012,X(583),2.06,Z(scr)+.012,.002,1,.4),'bronze'); S.collide(X(583),Z(scr)-.02,X(616),Z(scr)+.02,2)
        with S.at(X(617),Z(150 if s>0 else 276),-90): 
            if s>0: S.add(box(-.25,1.02,0,.25,1.045,.11,.003),'travertine')
        if s>0:
            with S.at(X(614),Z(157),-90,1.045): bottles(S,5,.08,41)
        with S.at(X(566.8),Z(160 if s>0 else 262),90): towel_rail(S,.42,1.15,'towel_clay' if s<0 else 'towel',7)
        for py in((152,190) if s>0 else (234,272)): downlight(S,X(592),hh,Z(py),f'down_{k}',f'Master WC {sh} downlights',420,38)
        with S.at(X(616.6),Z(wcy),-90): S.add(box(-.32,1.30,0,.32,1.325,.14,.003),'walnut'); 
        with S.at(X(613.5),Z(wcy),-90,1.325): vase(S,2,.15,'ceramic_dark')
    # powder room: the jewel box
    zone(S,'lavabo'); hh=CEIL['lavabo']
    with S.at(X(273.5),Z(687.2),0): toilet(S,'ceramic_dark')
    with S.at(X(292.8),Z(706),-90,.72): roll(S)
    with S.at(X(305.8),Z(750),-90):
        L=Z(764)-Z(736); S.add(box(-L/2,.80,.0,L/2,.92,.56,.006,2),'green',lm=True); 
        with S.at(0,.31,0,.92): basin(S,.40,.40,.13,'brass',2.)
        with S.at(0,.0,0,1.18): tap_wall(S)
        mirror(S,.58,.98,1.78,'m_lavabo','pill','brass','vanity_lavabo','Powder room mirror halo',900); S.collide(-L/2,0,L/2,.56,.9)
    with S.at(X(297),Z(741),0,.92): candle(S,.09)
    with S.at(X(254.2),Z(712),90): art(S,.5,.7,3,'art_b','brass',1.55)
    with S.at(X(273),Z(687.2),0): S.add(box(-.45,1.22,0,.45,1.25,.12,.003),'green',lm=True)
    with S.at(X(262),Z(689.6),0,1.25): vase(S,1,.24,'brass'); branches(S,.22,5,.3,91)
    with S.at(X(262),Z(737)): globe(S,1.95,'pend_lavabo','Powder room pendant',.085,620,hh)
    for px,py in((272,706),(292,750)): downlight(S,X(px),hh,Z(py),'down_lavabo','Powder room downlights',520,30)
    # staff suite
    S.fixed=False; zone(S,'staff'); hh=CEIL['staff']; b=FP['staff_bed']; L=b[2]-b[0]; w=b[3]-b[1]
    with S.at((b[0]+b[2])/2,(Z(372.4)+b[3])/2+.02,90): bed(S,.88,L-.1,'linen_white','linen_blue',['linen_white','velvet_blue'],90,'oak_pale' if 0 else 'linen_navy',.85,.92,'oak')
    q=FP['staff_shelf']; S.add(box(q[0]+.02,0,Z(372.4),q[2],.0+.55,q[3],.003),'oak',lm=True); S.collide(q[0],q[1],q[2],q[3],.6)
    with S.at((q[0]+q[2])/2,Z(385),0,.55): table_lamp(S,'lamp_staff','Staff bedroom lamp',.38,'ceramic_blue',300,.10)
    with S.at((q[0]+q[2])/2,Z(404),0,.55): books(S,3,.2,.15,55)
    r=FP['staff_ward']
    with S.at((X(575.4)+X(617.8))/2,(r[1]+Z(469.8))/2,180): wardrobe(S,X(617.8)-X(575.4),hh-.03,Z(469.8)-r[1]-.05,33,'oak','half','lac_sage')
    with S.at(X(596),Z(372.3),0): art(S,.62,.62,1,'art_a','oak',1.60)
    S.add(extrude(rect(X(585),Z(411),X(632),Z(432)),0,.012,bev=.003),'wool_ivory',lm=True)
    for px,py in((590,428),(630,428)): downlight(S,X(px),hh,Z(py),'down_staff','Staff bedroom downlights',420)
    S.fixed=True; zone(S,'staff_bath'); hh=CEIL['staff_bath']
    with S.at(X(701.8),Z(411.5),-90): toilet(S)
    with S.at(X(701.8),Z(434),-90): S.add(orient_out(loft([(.70,[(x*.17,.18+z*.17) for x,z in ellipse(1,1,32)]),(.84,[(x*.24,.23+z*.22) for x,z in ellipse(1,1,32)]),(.85,[(x*.24,.23+z*.22) for x,z in ellipse(1,1,32)])])),'ceramic'); mirror(S,.46,.70,1.55,'m_staff','rect','bronze','vanity_staff','Staff bathroom mirror',420); S.collide(-.22,0,.22,.44,.8)
    with S.at(X(700),Z(434),-90,.85): faucet(S,.2,.14,'steel',.009)
    with S.at(X(675),Z(372.3),0): shower(S)
    S.add(box(X(655),.03,Z(399)-.005,X(680),2.02,Z(399)+.005,0,0),'glass',cls=8); S.add(box(X(655),0,Z(399)-.012,X(680),.03,Z(399)+.012,.002),'steel'); S.collide(X(655),Z(399)-.02,X(680),Z(399)+.02,2)
    with S.at(X(654.8),Z(408),90): towel_rail(S,.36,1.2,'towel',11)
    for py in(387,424): downlight(S,X(678),hh,Z(py),'down_sbath','Staff bathroom downlights',420,38)
def screen(S,x,z0,z1,s,mat):
    L=z1-z0; a,b=(z0+L*.42,z1) if s<0 else (z0,z1-L*.42); S.add(box(x-.005,.03,a,x+.005,2.08,b,0,0),mat,cls=8); S.add(box(x-.012,0,a,x+.012,.03,b,.002,1,.4),'bronze'); e=a if s<0 else b; S.add(box(x-.012,0,e-.006,x+.012,2.09,e+.006,.002,1,.4),'bronze'); S.collide(x-.02,a,x+.02,b,2)
def all_rooms(S):
    for f in(social,terrace,kitchen,laundry,pantry,circulation,master,closet,suites,baths): S.fixed=f in(kitchen,laundry,baths); f(S); S.fixed=False
