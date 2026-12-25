"""Renders stills from the real application in headless Chrome.
usage: shoot.py out_dir WxH shot [shot...]    shot = name:mode:hour:px:py:heading[:pitch[:height[:fov]]]  or name:mode:hour:orbit:az:el:dist
options via env: LANG_=pt, Q=high|max, UI=1 keeps the interface, JS='...' runs before shooting"""
import sys,os,asyncio,base64,time,http.server,threading,functools
from playwright.async_api import async_playwright
ROOT=os.path.join(os.path.dirname(__file__),'../../dist')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def serve(port=0):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory=ROOT)); threading.Thread(target=s.serve_forever,daemon=True).start(); return s.server_address[1]
ARGS=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog']
async def boot(p,w,h,q='manual&q=high',lang='en',log=True):
    b=await p.chromium.launch(args=ARGS); pg=await b.new_page(viewport=dict(width=w,height=h)); errs=[]
    pg.on('console',lambda m:(errs.append(m.text),print('console',m.type,m.text[:600])) if m.type in('error','warning') and 'ReadPixels' not in m.text else None); pg.on('pageerror',lambda e:(errs.append(str(e)),print('PAGEERROR',str(e)[:1500])))
    pg.set_default_timeout(900000); await pg.goto(f'http://127.0.0.1:{serve()}/index.html?{q}&lang={lang}'); await pg.wait_for_function('window.app&&(window.app.ready||document.getElementById("loadt").textContent.startsWith("Could"))')
    if not await pg.evaluate('!!app.ready'): print(await pg.evaluate('Object.values(app.R.P||{}).map(p=>{try{p.use();return null}catch(e){return e.message.slice(0,700)}}).filter(Boolean).join("\\n")')); sys.exit(1)
    return b,pg,errs
POSE='''([m,h,a,W,H,q])=>{const A=app,n=A.nav;A.tour.stop(true);A.setMode(m);A.R.sm.model=m==='model'?1:0;A.R.sm.cine=m==='cine'?1:0;if(Math.abs(A.st.hour-h)>1e-3){A.setHour(h,true);A.st.lamp=-1}
 if(a[0]==='orbit'){if(n.mode!=='orbit')n.setMode('orbit');n.fly=null;Object.assign(n.orb,{az:+a[1],el:+a[2],d:+a[3],t:a[4]?A.px(+a[4],+a[5]).flatMap((v,i)=>i?[.6,v]:[v]):[.2,.5,.2]});n.orbT={...n.orb,t:[...n.orb.t]};A.R.sm.orbit=1;A.R.sm.open=1}
 else{const p=A.px(+a[0],+a[1]);n.mode='free';n.fly=null;n.pos=[p[0],+(a[4]||1.55),p[1]];n.yaw=n.ty=+a[2]*Math.PI/180;n.pitch=n.tp=(+(a[3]||-3))*Math.PI/180;n.fov=n.fovT=+(a[5]||64);A.R.sm.orbit=0;A.R.sm.open=0}}'''
async def shot(pg,s,W,H,out,ui=False,settle=3,ext='jpg'):
    f=s.split(':'); await pg.evaluate(POSE,[f[1],float(f[2]),f[3:],W,H,0]); t=time.time()
    d=await pg.evaluate('''async([W,H,n,ui])=>{const A=app;A.force=[W,H];A.setQ(A.qmode);for(let i=0;i<n;i++)A.frame(i?.3:0,i<2);const r=A.R;let k=0;const P0=r.probeQ.length;while(r.probeQ.length&&(!window.__fast||P0-r.probeQ.length<window.__fast)&&r.sm.model<.9&&k++<200){A.R.q.faces=12;A.frame(0)}A.frame(.3,true);A.ui.frame();return A.cv.toDataURL('image/jpeg',.93)}''',[W,H,settle,ui])
    p=f'{out}/{f[0]}.jpg'; open(p,'wb').write(base64.b64decode(d.split(',')[1])); print(f[0],'%.1fs'%(time.time()-t),flush=True); return p
async def main():
    out=sys.argv[1]; W,H=map(int,sys.argv[2].split('x')); os.makedirs(out,exist_ok=True)
    async with async_playwright() as p:
        b,pg,e=await boot(p,W if os.environ.get('UI') else 1280,H if os.environ.get('UI') else 720,'manual&nowarm&noss&q='+os.environ.get('Q','high'),os.environ.get('LANG_','en'))
        if os.environ.get('JS'): print(await pg.evaluate(os.environ['JS']))
        for s in sys.argv[3:]: await shot(pg,s,W,H,out)
        await b.close()
if __name__=='__main__': asyncio.run(main())
