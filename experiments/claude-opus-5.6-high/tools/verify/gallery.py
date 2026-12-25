"""Image gallery from the running application. usage: gallery.py out WxH modes(comma) hours(comma) [filter] ; env VIEWS=0,1,2"""
import asyncio,os,sys; sys.path.insert(0,os.path.dirname(__file__)); import shoot; from views import V
from playwright.async_api import async_playwright
async def main():
    out,res,modes,hours=sys.argv[1:5]; flt=sys.argv[5] if len(sys.argv)>5 else ''; W,H=map(int,res.split('x')); os.makedirs(out,exist_ok=True); vs=[int(i) for i in os.environ.get('VIEWS','0,1,2').split(',')]
    async with async_playwright() as p:
        b,pg,_=await shoot.boot(p,1280,720,'manual&nowarm&noss&q='+os.environ.get('Q','high'))
        for h in hours.split(','):
            for m in modes.split(','):
                for r,L in V.items():
                    if flt and flt not in r: continue
                    for i in vs:
                        v=L[i]; n=f"{r}_{i+1}_{m}_{'day' if float(h)<18 else 'night'}"
                        if os.path.exists(f'{out}/{n}.jpg') and not os.environ.get('FORCE'): continue
                        await shoot.shot(pg,f"{n}:{m}:{h}:"+':'.join(map(str,v)),W,H,out)
        if not flt:
            for h in hours.split(','):
                for m in modes.split(','):
                    d='day' if float(h)<18 else 'night'
                    for n,o in(('iso_se','.62:.8:33'),('iso_nw','-2.5:.75:33'),('low_south','.2:.42:27'),('top','0:1.5705:42')):
                        nm=f'00_model_{n}_{m}_{d}'
                        if not os.path.exists(f'{out}/{nm}.jpg'): await shoot.shot(pg,f'{nm}:{m}:{h}:orbit:{o}',W,H,out)
        await b.close()
asyncio.run(main())
