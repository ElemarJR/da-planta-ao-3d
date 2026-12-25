"""Human-verified trace of the supplied floor plan, in ORIGINAL IMAGE PIXELS (736x1094).
Every rect is (x0, y0, x1, y1). This is the only place where architecture is authored.
build_model.py converts it to metres and writes model/apartment.json (single source of truth)."""

SCALE_M_PER_PX = 0.60 / 23.50          # 60x120 cm porcelain module, measured by comb fit (see verify/measure_scale.py)
ORIGIN_PX = (380.0, 540.0)             # px that maps to world (0,0); +X = plan right, +Z = plan down, +Y = up

# --- solid vertical elements ------------------------------------------------------------
STRUCT = {  # darker, thick blocks: read as columns / structural piers
 'C01a':(197,30.5,237.5,53),'C01b':(185,42,207.5,79),'C02a':(448,30.5,489,53),'C02b':(478,42,500.5,79),
 'C03a':(590,115,636.5,134),'C03b':(617,134,636.5,162),'C04a':(40,150.5,60,197),'C04b':(60,150.5,87,170),
 'C05':(40,290,60,337.5),'C06':(40,412,60,460),'C07':(40,541.5,60,590.5),'C08':(40,615,60,660),
 'C09a':(40,737,60,782.5),'C09b':(60,765,80,782.5),'C10a':(60,912,80,960),'C10b':(70,951,120,972.5),
 'C11':(213,951,260,970),'C12':(417.5,951,464.4,970),'C13a':(559,951,607.5,972.5),'C13b':(598,911,617,960),
 'C14':(701.5,558,719,623),'C15':(618,446,666.5,476),
 'K-N':(248.9,357,467,372.5),'K-W':(248.9,372.5,257.5,574),'K-S':(248.9,574,467,590),'K-E':(450.5,475.5,467,574),
 'E-N':(293,642,467,653),'E-W':(293,653,306.5,735),'E-E':(452,653,467,731)}
WALLS = {
 'M-N1':(237.5,44,248,53),'M-N2':(437,44,448,53),'M-W1':(200,79,207.5,85),'M-W2':(200.5,156,207.5,276),
 'M-E1':(478,79,486,134),'M-E2':(478,134,484,215),'M-E3':(478,243,484,290),
 'M-S1':(249,185,440,191),'M-S2':(471,185,478,191),
 'CL-W1':(249,191,255,223),'CL-W2':(249,252,255,290),'L-N1':(249,290,560,294.5),'L-N2':(560,290,625.5,302),
 'L-W':(379,294.5,384,321),'S1-N':(87,162,200.5,170),
 'CR-1':(201,307,207.5,445),'CR-2':(201,477,207.5,641),'CR-3':(201,673,207.5,771),
 'B1-N':(60,313,142,318),'B1-j':(137.5,318,142,323),'B1-E':(138,352,142,372.5),'B12':(45,372.5,201,378.5),
 'B2-E':(138,378.5,142,401),'B2-S':(60,433.5,142,439),'B2-j':(137.5,429,142,433.5),
 'S23':(60,569.5,201,574.5),'B3-E':(138,574.5,142,597),'B3-S':(60,629,142,634.5),'B3-j':(137.5,625,142,629),
 'S3-S':(80,765,201,771),
 'BW-1':(44,337.5,52,346),'BW-2':(44,406,52,412),
 'SW1a':(52,197,60,207),'SW1b':(52,278,60,290),'SW2a':(52,460,60,464),'SW2b':(52,539,60,541.5),'SW3b':(52,735,60,737),
 'D1a':(207.5,185,212,191),'D1b':(244,185,249,191),'D2a':(207.5,260,212,267),'D2b':(244,260,249,267),
 'D3a':(207.5,681,212,687),'D3b':(244,681,249,687),'D4a':(207.5,765,212,771),'D4b':(244,765,249,771),
 'LV-N':(249,681,293,687),'LV-W1':(249,687,254,731),'LV-W2':(249,760,254,765),'LV-S':(249,765,327,771),
 'SH-L1':(306,737,311,765),'SH-L2':(321,737,327,765),
 'E-S1':(306.5,731,332,737),'E-S2':(366,731,392,737),'E-S3':(426,731,467,737),'E-M':(376.5,653,382,731),
 'SH-N1':(467,357,519,363.5),'SH-N2':(513,363.5,519,377.5),'SH-N3':(467,372.6,513,374.6),
 'SV-1':(450.5,372.5,457,378),'SV-2':(450.5,419,457.5,433),'SV-3':(450.5,433,519,440),'SV-4':(512.5,419,519,433),
 'SH-E1':(512.5,440,519,468),'SH-E2':(450.5,468,519,475.5),'SH-E3':(450.5,440,457,468),
 'DK1a':(519,469,523.5,475.5),'DK1b':(557,469,569,475.5),
 'PT-E1':(514,475.5,519.5,493),'PT-E2':(514,516,519.5,577),'PT-S':(467,521,514,527),
 'WN-S1':(467,577,473,583),'WN-S2':(498,577,523.5,583),'KT-S':(557,577,701.5,581),
 'LH-W1':(293,590,297.5,608),'LH-W2':(293,637,297.5,642),'LH-E1':(460,590,466,608),'LH-E2':(460,637,467,642),
 'SB-N':(569,366,617.5,372),'SB-N2':(617.5,359,625.5,372),'SB-W1':(569,372,575,415.5),'SB-W2':(569,445,575,470),'SB-S':(569,470,618,476),
 'SB-P1':(649.5,365,654.5,415.5),'SB-P2':(649.5,440,654.5,446),'SB-Nb':(654.5,365,658,372),'SB-Nc':(687,365,709.5,372),
 'SB-E':(702,372,709.5,491),'SB-Ec':(696,372,702,399),'SH-S1':(666.5,446,702,449),'SH-S2':(666.5,470,702,476),
 'KT-E':(702,555,709.5,558),
 'BQ-1':(627,581,633,612),'BQ-2':(665.5,581,671,612),'BQ-3':(671,605,701.5,612),'BQ-4':(685.5,581,690,605),
 'LE-1':(617,162,625.5,177),'LE-2':(617,205,625.5,258),'LE-3':(617,286,625.5,290),'LE-4':(617,302,625.5,306),
 'MB-N1':(486,127,492,134),'MB-N2':(556,127,590,134),
 'MB-P1':(561,134,566.5,178),'MB-P2':(561,205,566.5,219.5),'MB-P3':(561,246,566.5,290),'MB-P4':(566.5,209,617,214),
 'FS-1':(120,951,125,958.5),'FS-2':(202,951,216.01,958.5),'FS-3':(257.01,951,270,958.5),'FS-4':(407,951,420.01,958.5),
 'FS-5':(460.01,951,474,958.5),'FS-6':(552,951,561.01,958.5),
 'TV-W1':(72,782.5,80,822),'TV-W2':(72,901,80,912)}

# --- openings: rect of the gap in the wall --------------------------------------------------
# hinge = px of hinge; open_to = px of leaf tip when open (as DRAWN); shut_to = leaf tip when closed
DOORS = [
 dict(id='D01',name='Master suite entry',rect=(212,185,244,191),kind='hinged',hinge=(212.5,187),shut_to=(243.5,187),open_to=(212.5,156),zones=('master','master_ante')),
 dict(id='D02',name='Master antechamber',rect=(212,260,244,267),kind='hinged',hinge=(212.5,262),shut_to=(243.5,262),open_to=(212.5,231),zones=('corridor','master_ante')),
 dict(id='D03',name='Walk-in closet, corridor side',rect=(249,223,255,252),kind='hinged',hinge=(254,223.8),shut_to=(254,251.5),open_to=(281.7,223.8),zones=('master_ante','closet')),
 dict(id='D04',name='Walk-in closet, bedroom side',rect=(440,185,471,191),kind='pocket',hinge=(440,188),shut_to=(471,188),open_to=(409,188),zones=('master','closet')),
 dict(id='D05',name='Master bathroom',rect=(478,215,484,243),kind='hinged',hinge=(483,242.3),shut_to=(483,215.5),open_to=(509.8,242.3),zones=('closet','master_bath')),
 dict(id='D06',name='Master WC and shower A',rect=(561,178,566.5,205),kind='hinged',hinge=(565.5,204.3),shut_to=(565.5,178.5),open_to=(591.3,204.3),zones=('master_bath','wc_a')),
 dict(id='D07',name='Master WC and shower B',rect=(561,219.5,566.5,246),kind='hinged',hinge=(565.5,220.3),shut_to=(565.5,245.5),open_to=(590.7,220.3),zones=('master_bath','wc_b')),
 dict(id='D08',name='Suite 1',rect=(201,276,207.5,307),kind='hinged',hinge=(202,306.3),shut_to=(202,276.5),open_to=(172.2,306.3),zones=('corridor','suite1')),
 dict(id='D09',name='Suite 1 bathroom',rect=(138,323,142,352),kind='hinged',hinge=(139,323.8),shut_to=(139,351.5),open_to=(111.3,323.8),zones=('suite1','bath1')),
 dict(id='D10',name='Suite 2',rect=(201,445,207.5,477),kind='hinged',hinge=(202,445.8),shut_to=(202,476.5),open_to=(171.3,445.8),zones=('corridor','suite2')),
 dict(id='D11',name='Suite 2 bathroom',rect=(138,401,142,429),kind='hinged',hinge=(139,428.3),shut_to=(139,401.5),open_to=(112.2,428.3),zones=('suite2','bath2')),
 dict(id='D12',name='Suite 3',rect=(201,641,207.5,673),kind='hinged',hinge=(202,641.8),shut_to=(202,672.5),open_to=(171.3,641.8),zones=('corridor','suite3')),
 dict(id='D13',name='Suite 3 bathroom',rect=(138,597,142,625),kind='hinged',hinge=(139,624.3),shut_to=(139,597.5),open_to=(112.2,624.3),zones=('suite3','bath3')),
 dict(id='D14',name='Private wing, inner door',rect=(212,681,244,687),kind='hinged',hinge=(212.5,686),shut_to=(243.5,686),open_to=(212.5,717),zones=('corridor','lav_ante')),
 dict(id='D15',name='Private wing, social door',rect=(212,765,244,771),kind='hinged',hinge=(212.5,766),shut_to=(243.5,766),open_to=(212.5,735),zones=('lav_ante','social')),
 dict(id='D16',name='Powder room',rect=(249,731,254,760),kind='hinged',hinge=(253,759.3),shut_to=(253,731.5),open_to=(280.8,759.3),zones=('lav_ante','lavabo')),
 dict(id='D17',name='Linen gallery, private side',rect=(293,608,297.5,637),kind='hinged',hinge=(297,636.3),shut_to=(297,608.5),open_to=(324.8,636.3),zones=('corridor','linen')),
 dict(id='D18',name='Linen gallery, social side',rect=(460,608,466,637),kind='hinged',hinge=(461,636.3),shut_to=(461,608.5),open_to=(433.2,636.3),zones=('linen','social')),
 dict(id='D19',name='Service kitchen, private side',rect=(379,321,384,357),kind='hinged',hinge=(379.5,356),shut_to=(379.5,321.5),open_to=(345,356),zones=('corridor','laundry')),
 dict(id='D20',name='Service entry (from building core)',rect=(450.5,378,457,419),kind='hinged',hinge=(451.5,378.8),shut_to=(451.5,418.5),open_to=(411.8,378.8),zones=('service_hall','core'),default='closed'),
 dict(id='D21',name='Service hall',rect=(513,377.5,519,419),kind='hinged',hinge=(514,378.3),shut_to=(514,418.5),open_to=(473.8,378.3),zones=('service_hall','laundry')),
 dict(id='D22',name='Kitchen, service side',rect=(523.5,469,557,475.5),kind='hinged',hinge=(524,470),shut_to=(556.5,470),open_to=(524,437.5),zones=('laundry','kitchen')),
 dict(id='D23',name='Kitchen, social side',rect=(523.5,577,557,583),kind='hinged',hinge=(524,578),shut_to=(556.5,578),open_to=(524,545.5),zones=('kitchen','social')),
 dict(id='D24',name='Pantry',rect=(514,493,519.5,516),kind='hinged',hinge=(515,515.3),shut_to=(515,493.5),open_to=(493.2,515.3),zones=('kitchen','pantry')),
 dict(id='D25',name='Wine cellar',rect=(473,577,498,583),kind='hinged',hinge=(473.5,578),shut_to=(497.5,578),open_to=(473.5,554),zones=('cellar','social'),leaf='glass'),
 dict(id='D26',name='Staff bedroom',rect=(569,415.5,575,445),kind='hinged',hinge=(574,444.3),shut_to=(574,416),open_to=(602.3,444.3),zones=('laundry','staff')),
 dict(id='D27',name='Staff bathroom',rect=(649.5,415.5,654.5,440),kind='hinged',hinge=(653.5,439.3),shut_to=(653.5,416),open_to=(676.8,439.3),zones=('staff','staff_bath')),
 dict(id='D28',name='Private lift, left',rect=(332,731,366,737),kind='hinged',hinge=(332.5,736),shut_to=(365.5,736),open_to=(332.5,769),zones=('social','lifts')),
 dict(id='D29',name='Private lift, right',rect=(392,731,426,737),kind='hinged',hinge=(425.5,736),shut_to=(392.5,736),open_to=(425.5,769),zones=('social','lifts')),
]
# windows: sill/head in metres; panels = number of glazed panels; type slide=walk-through sliding doors
WINDOWS = [
 dict(id='W01',name='Master north window',rect=(248,46,437,53),sill=0.0,type='slide',panels=4,zone='master',cover='curtain'),
 dict(id='W02',name='Master west window',rect=(200.5,85,207.5,156),sill=0.0,type='slide',panels=2,zone='master',cover='curtain'),
 dict(id='W03',name='Suite 1 balcony door',rect=(52,207,60,278),sill=0.0,type='slide',panels=2,zone='suite1',cover='curtain'),
 dict(id='W04',name='Suite 2 balcony door',rect=(52,464,60,539),sill=0.0,type='slide',panels=2,zone='suite2',cover='curtain'),
 dict(id='W05',name='Suite 3 balcony door',rect=(52,660,60,735),sill=0.0,type='slide',panels=2,zone='suite3',cover='curtain'),
 dict(id='W06',name='Suite 1 bathroom window',rect=(45,346,52,372.5),sill=1.5,type='awning',panels=1,zone='bath1',cover=None),
 dict(id='W07',name='Suite 2 bathroom window',rect=(45,378.5,52,406),sill=1.5,type='awning',panels=1,zone='bath2',cover=None),
 dict(id='W08',name='Suite 3 bathroom window',rect=(45,590.5,52,615),sill=1.5,type='awning',panels=1,zone='bath3',cover=None),
 dict(id='W09',name='Master bathroom window',rect=(492,127,556,134),sill=0.9,type='awning',panels=2,zone='master_bath',cover='blind'),
 dict(id='W10',name='WC A window',rect=(617,177,625.5,205),sill=1.5,type='awning',panels=1,zone='wc_a',cover=None),
 dict(id='W11',name='Shower B window',rect=(617,258,625.5,286),sill=1.5,type='awning',panels=1,zone='wc_b',cover=None),
 dict(id='W12',name='Service balcony door',rect=(619,306,625.5,359),sill=0.0,type='slide',panels=2,zone='laundry',cover='blind'),
 dict(id='W13',name='Staff bedroom window',rect=(624.5,365,649.5,372),sill=1.1,type='awning',panels=1,zone='staff',cover='blind'),
 dict(id='W14',name='Staff bathroom window',rect=(658,365,687,372),sill=1.5,type='awning',panels=1,zone='staff_bath',cover=None),
 dict(id='W15',name='Kitchen window',rect=(702,491,709.5,555),sill=1.05,type='awning',panels=2,zone='kitchen',cover='blind'),
 dict(id='W16',name='TV room west window',rect=(72,822,80,901),sill=0.0,type='slide',panels=2,zone='social',cover='curtain'),
 dict(id='W17',name='TV room south window',rect=(125,951,202,958.5),sill=0.0,type='slide',panels=2,zone='social',cover='curtain'),
 dict(id='W18',name='Terrace doors',rect=(270,951,407,958.5),sill=0.0,type='slide',panels=4,zone='social',cover='curtain',open=True),
 dict(id='W19',name='Social south window',rect=(474,951,552,958.5),sill=0.0,type='slide',panels=2,zone='social',cover='curtain'),
 dict(id='W20',name='East glazing',rect=(704,623,708.5,915.5),sill=0.0,type='fixed',panels=8,zone='social',cover='curtain'),
 dict(id='W21',name='South-east glazing',rect=(617,911.5,704,915.5),sill=0.0,type='fixed',panels=3,zone='social',cover='curtain'),
]
RAILS = [dict(id='R1',pts=[(237.5,32.5),(448,32.5)]),dict(id='R2',pts=[(188,79),(188,161.5)]),
 dict(id='R3',pts=[(40,195),(29,195),(29,290.5),(40,290.5)]),dict(id='R4',pts=[(40,460.5),(29,460.5),(29,542.5),(40,542.5)]),
 dict(id='R5',pts=[(40,655.5),(29,655.5),(29,737.5),(40,737.5)]),dict(id='R6',pts=[(120,966.5),(213,966.5)]),
 dict(id='R7',pts=[(464.5,966.5),(559,966.5)]),dict(id='R8',pts=[(231.3,970),(231.3,1025)]),
 dict(id='R9',pts=[(250,1045),(427,1045)]),dict(id='R10',pts=[(446.5,970),(446.5,1025)])]
LOW = {'P1':dict(rect=(222.5,1025,250,1053),h=1.10,kind='pier'),'P2':dict(rect=(427,1025,455.5,1053),h=1.10,kind='pier'),
 'P3':dict(rect=(637,150,662,160),h=2.6,kind='brise'),'P4':dict(rect=(652,160,662,372),h=2.6,kind='brise')}
# projecting slab / ledges (light grey bands around the plan)
SLABS = [(219,20,467,53),(175,64,200.5,162),(13,179,60,306),(13,444,60,559),(13,640,60,754),
 (96,951,222.5,982.5),(218,951,459,1057),(455,951,576,982.5),(617,623,721.5,928),(702,352,721.5,560),(702,547,731,634),(625.5,140,672,372)]
SHAFTS = {'SF1':(467,363.5,513,372.6),'SF2':(457,440,512.5,468),'SF3':(311,737,321,765),'SF4':(666.5,449,702,470),'SF5':(671,581,685.5,605),'SF6':(690,581,701.5,605)}

# --- rooms (clear floor area, union of rects) ----------------------------------------------
ROOMS = [
 dict(id='social',name='Living, TV and dining',kind='social',floor='stone',parts=[(80,771,467,951),(249,771,467,951),(466,590,467,642),(467,583,701.5,951),(327,737,467,771),(701.5,623,704,911.5),(467,583,557,951)],
      cut=[(598,911,617,951),(617,911.5,704,951),(557,583,701.5,612)],extra=[(557,612,627,951)],h=2.85),
 dict(id='gourmet',name='Gourmet bar and barbecue',kind='social',floor='stone',parts=[(557,581,704,745)],cut=[(627,581,701.5,612),(701.5,581,704,623)],h=2.85,sub='social'),
 dict(id='terrace',name='Terrace',kind='outdoor',floor='stone_out',parts=[(231,970,447,1045)],cut=[(231,1025,250,1045),(427,1025,447,1045)],extra=[(260,958.5,417.5,970)],h=2.85),
 dict(id='kitchen',name='Kitchen',kind='service',floor='stone',parts=[(519.5,472,702,577)],h=2.70),
 dict(id='pantry',name='Pantry',kind='service',floor='stone',parts=[(467,475.5,514,521)],h=2.50),
 dict(id='cellar',name='Wine cellar',kind='service',floor='stone',parts=[(467,527,514,577)],h=2.50),
 dict(id='laundry',name='Service kitchen and laundry',kind='service',floor='stone',parts=[(384,302,619,359),(384,294.5,560,302),(519,357,569,469)],extra=[(569,357,617.5,366)],h=2.60),
 dict(id='service_hall',name='Service hall',kind='service',floor='stone',parts=[(457,372.5,513,433)],h=2.50),
 dict(id='staff',name='Staff bedroom',kind='bedroom',floor='stone',parts=[(575,372,649.5,446),(575,446,618,470)],h=2.60),
 dict(id='staff_bath',name='Staff bathroom',kind='bath',floor='bath',parts=[(654.5,372,702,446)],cut=[(696,372,702,399)],h=2.50),
 dict(id='linen',name='Linen gallery',kind='circulation',floor='stone',parts=[(297.5,590,460,642)],h=2.50),
 dict(id='study',name='Study niche',kind='circulation',floor='wood',parts=[(249,590,293,681)],h=2.60,sub='corridor'),
 dict(id='lavabo',name='Powder room',kind='bath',floor='dark_stone',parts=[(254,687,293,765),(293,735,306,765)],h=2.50),
 dict(id='lav_ante',name='Powder room antechamber',kind='circulation',floor='wood',parts=[(207.5,687,249,765)],h=2.50),
 dict(id='corridor',name='Private wing gallery',kind='circulation',floor='wood',parts=[(207.5,267,252,681),(249,294.5,379,357)],h=2.60),
 dict(id='master_ante',name='Master antechamber',kind='circulation',floor='wood',parts=[(207.5,191,249,260)],h=2.60),
 dict(id='master',name='Master bedroom',kind='bedroom',floor='wood',parts=[(207.5,53,478,185)],h=2.85),
 dict(id='closet',name='Walk-in closet',kind='closet',floor='wood',parts=[(255,191,478,290)],h=2.60),
 dict(id='master_bath',name='Master bathroom',kind='bath',floor='bath',parts=[(484,134,561,290)],h=2.60),
 dict(id='wc_a',name='Master WC and shower A',kind='bath',floor='bath',parts=[(566.5,134,617,209)],h=2.50),
 dict(id='wc_b',name='Master WC and shower B',kind='bath',floor='bath',parts=[(566.5,214,617,290)],h=2.50),
 dict(id='suite1',name='Suite 1',kind='bedroom',floor='wood',parts=[(60,170,204,313),(142,313,201,372.5)],h=2.70),
 dict(id='bath1',name='Suite 1 bathroom',kind='bath',floor='bath',parts=[(52,337.5,138,372.5),(60,318,138,337.5)],h=2.50),
 dict(id='suite2',name='Suite 2',kind='bedroom',floor='wood',parts=[(60,439,201,569.5),(142,378.5,201,439)],h=2.70),
 dict(id='bath2',name='Suite 2 bathroom',kind='bath',floor='bath',parts=[(52,378.5,138,412),(60,412,138,433.5)],h=2.50),
 dict(id='suite3',name='Suite 3',kind='bedroom',floor='wood',parts=[(60,634.5,201,765),(142,574.5,201,634.5)],h=2.70),
 dict(id='bath3',name='Suite 3 bathroom',kind='bath',floor='bath',parts=[(52,590.5,138,615),(60,574.5,138,629)],h=2.50),
 dict(id='balcony1',name='Suite 1 balcony',kind='outdoor',floor='stone_out',parts=[(29,195,52,290)],cut=[(40,195,52,197)],h=2.85),
 dict(id='balcony2',name='Suite 2 balcony',kind='outdoor',floor='stone_out',parts=[(29,460,52,542.5)],h=2.85),
 dict(id='balcony3',name='Suite 3 balcony',kind='outdoor',floor='stone_out',parts=[(29,655.5,52,737.5)],cut=[(40,655.5,52,660)],h=2.85),
 dict(id='tech',name='Service balcony (AC condensers)',kind='outdoor',floor='concrete',parts=[(625.5,162,652,365)],h=2.85),
 dict(id='lifts',name='Private lifts',kind='core',floor='core',parts=[(306.5,653,376.5,731),(382,653,452,731)],h=2.85),
 dict(id='core',name='Building core: service lift, landing and stairs (common area)',kind='core',floor='core',parts=[(257.5,372.5,450.5,574)],h=2.85),
]
CORE = dict(lift=(258,373,338,460),stair=(258,470,450.5,574),stair_rail=(300,515,430,528))
BBQ_FIREBOX=(633,581,665.5,612)
# furniture explicitly drawn (footprints, used for layout and for the overlay check)
FURN_PLAN = {
 'master_bed':(297,88,370,185),'master_bench_l':(256,164,298,184),'master_bench_r':(370,164,411,184),'master_console':(283,52,383,65.5),
 'arm1':(212,58,250,96),'arm2':(438,57,476,96),'arm3':(438,117,476,156),'side_master':(449,99,477,115),'rug_master':(261,70,404,160),
 'ward_n':(255,191,411,214),'ward_s':(255,265,478,290),'closet_ottoman':(316,230,379,254),'rug_closet':(292,215,409,265),
 'tub':(484,134,550,206),'vanity_m':(484,267,561,290),
 'bed1':(77,172,144,246),'desk1':(60,293,142,313),'ward1a':(177,170,201,265),'ward1b':(177,311,201,372),'sink1':(142,352,177,372.5),'wc1':(108,347,125,372),
 'bed2':(77,487,144,566),'desk2':(60,440.8,142,460),'ward2a':(177,478,201,569),'ward2b':(177,379,201,443),'sink2':(142,378.5,177,400),'wc2':(108,379,125,405),
 'bed3':(77,686,144,763),'desk3':(60,636,142,655),'ward3a':(177,674,201,765),'ward3b':(177,575,201,638),'sink3':(142,574.5,177,596),'wc3':(108,575,125,602),
 'study_top':(249,590,293,606),'study_desk':(249,660,293,681),'linen_ward':(297.5,590,460,608),'pass_counter':(249,294.5,379,315),
 'laundry_counter':(384,295,559,316),'pantry_n':(467,476,512,487),'pantry_w':(467,487,479,521),'cellar_n':(467,527,500,539),'cellar_rack':(502,528,514,575),
 'fridge':(572,476,620,498),'kit_n':(620,476,702,499),'kit_e':(678,499,702,552),'kit_s':(562,552,702,577),
 'gour_sink':(562,581,627,606),'bbq':(633,582,665.5,606),'gour_table':(559,645,681,703),'gour_isl':(602,645,681,669),
 'entry_console':(467,646,483,726),'dining':(536,777,665,843),'sofa_white':(428,803,469,913),'sofa_console':(469,808,487,908),'coffee':(369,837,410,876),
 'rug_center':(298,798,448,918),'eames1':(281,804,324,846),'eames2':(281,872,324,913),'eames_ott1':(330,816,353,844),'eames_ott2':(330,873,353,901),'side_center':(281,847,310,871),
 'rug_tv':(90,796,248,918),'tv_console':(80,771,212,786),'sofa_l':(81,883,230,949),'coffee_tv':(145,830,187,869),'chair_w1':(226,823,257,851),'chair_w2':(226,858,257,887),
 'plant1':(563,912,595,952),'plant2':(668,870,703,912),'ter_sofa_w':(238,973,276,1037),'ter_sofa_e':(402,973,440,1037),'ter_low':(310,1023,366,1036),
 'wc_a':(591,182,616,198),'wc_b':(591,226,616,242),'lav_wc':(265,688,283,715),'lav_sink':(283,735,306,764),
 'ac1':(631,165,642,196),'ac2':(631,202,642,232),'ac3':(631,238,642,268),'ac4':(631,274,642,304),
 'screen1':(96.5,319,97.5,372),'screen2':(96.5,379,97.5,433),'screen3':(96.5,575,97.5,629),'screen_a':(567,172,617,173),'screen_b':(567,252.5,617,253.5),'screen_staff':(655,398.5,696,399.5),
 'staff_bed':(577,373,637,407),'staff_shelf':(637,372,648,414),'staff_ward':(575,447,617,470),'staff_wc':(675,404,701,419),'staff_sink':(684,424,702,445)}

RAW={**STRUCT,**WALLS}
# --- apply sub-pixel refinement (see refine_trace.py) to every architectural coordinate --------------------------
import json as _j,os as _o
_f=_o.path.join(_o.path.dirname(__file__),'refinement.json')
if _o.path.exists(_f):
    _r=_j.load(open(_f)); _X=dict(map(tuple,_r['x'])); _Y=dict(map(tuple,_r['y']))
    _x=lambda v:_X.get(v,v); _y=lambda v:_Y.get(v,v); _q=lambda r:(_x(r[0]),_y(r[1]),_x(r[2]),_y(r[3]))
    # corrections confirmed by the independent auditor (gate1_initial.md, G1-01): the automatic detector latched on the
    # outer light outline on these low-contrast lines
    _X.update({249:250.0,248.9:250.0,207.5:206.0}); _Y.update({569.5:570.4,765:766.1})
    for _d in (STRUCT,WALLS,SHAFTS):
        for _k in _d: _d[_k]=_q(_d[_k])
    for _k in DOORS+WINDOWS: _k['rect']=_q(_k['rect'])
    for _k in LOW.values(): _k['rect']=_q(_k['rect'])
    for _k in ROOMS:
        for _n in('parts','cut','extra'):
            if _n in _k:_k[_n]=[_q(v) for v in _k[_n]]
    BBQ_FIREBOX=_q(BBQ_FIREBOX)
