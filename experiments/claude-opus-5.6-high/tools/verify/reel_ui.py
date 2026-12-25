"""Stills of the interface film at given times inside each block, with the interface and pointer composited exactly as in the recording. usage: reel_ui.py outdir block:t1,t2 ..."""
import asyncio,base64,os,sys,time; sys.path.insert(0,os.path.dirname(__file__)); import shoot
from playwright.async_api import async_playwright
async def main():
    out=sys.argv[1]; os.makedirs(out,exist_ok=True); W,H=960,540
    async with async_playwright() as p:
        b=await p.chromium.launch(args=shoot.ARGS); pg=await b.new_page(viewport=dict(width=1600,height=900)); pg.on('pageerror',lambda e:print('ERR',str(e)[:600],flush=True)); pg.on('console',lambda m:print('C',m.text[:300],flush=True) if m.type=='error' else None); pg.set_default_timeout(900000)
        await pg.goto(f'http://127.0.0.1:{shoot.serve()}/rec.html?nowarm&noss&q=high'); await pg.wait_for_function('window.app&&app.ready&&window.studio')
        await pg.evaluate(f"()=>{{studio.prep({W},{H},{{level:1,planar:.3,mirror:.5,faces:2}});window.RL=studio.rl;RL.dry=true;window.RR=app.R.render.bind(app.R)}}")
        want={a.split(':')[0]:[float(x) for x in a.split(':')[1].split(',')] for a in sys.argv[2:]}
        L=await pg.evaluate("__films[2].map((s,i)=>[i,s.b,s.n,s.d,!!s.cont])")
        for i,bl,n,d,cont in L:
            t=time.time(); r=await pg.evaluate("""async([i,fr])=>{const A=app,S=__films[2][i],o=[];const stub=()=>{const D=A.R.dirty;D.relight=D.shadow=D.walls=false;A.R.probeQ=[]};A.R.render=stub;RL.begin(S);const N=Math.round(S.d*30);let k=0,done=null;for(let j=0;j<N;j++){const cap=k<fr.length&&j/30>=fr[k];if(cap)A.R.render=RR;RL.step(1/30);studio.hand.after(1/30,j);if(cap){const D=A.R.dirty;D.relight=D.shadow=D.walls=true;A.snapExp=true;A.requeue();A.R.probeQ=A.R.probeQ.slice(0,1);A.R.q.faces=6;A.draw(0,true);const c=await studio.frame(S);o.push(c.toDataURL('image/jpeg',.88).slice(23));A.R.render=stub;k++}}return o}""",[i,want.get(bl,[])])
            for q,ti in zip(r,want.get(bl,[])): open(f'{out}/{bl}_{ti:05.1f}.jpg','wb').write(base64.b64decode(q))
            print(bl,n,'%.0fs'%(time.time()-t),flush=True)
        await b.close()
asyncio.run(main())
