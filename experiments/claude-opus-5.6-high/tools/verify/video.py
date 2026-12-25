"""Records footage from the running application by stepping its clock (every frame is a real render of the live scene).
usage: video.py tour|demo out.mp4 WxH fps [start_s end_s]   (segments can be rendered in parallel and concatenated)"""
import asyncio,sys,os,subprocess,base64,time; sys.path.insert(0,os.path.dirname(__file__)); import shoot
from playwright.async_api import async_playwright
STEP='''async([n,dt])=>{const A=app,o=[];for(let i=0;i<n;i++){if(window.__act){window.__act(window.__t||0)}window.__t=(window.__t||0)+dt;A.frame(dt);A.R.gl.finish();o.push(A.cv.toDataURL('image/jpeg',.93).slice(23))}return o}'''
# Feature demonstration: real application calls on a timeline, interface visible. [time, action]; ramps run every frame between two times.
DEMO='''()=>{const A=app,n=A.nav,k=(c,v)=>()=>{n.k[c]=v},E=[[0,()=>{A.restore();const s=n.start();n.mode='walk';n.pos=[...s.pos];n.yaw=n.ty=s.yaw;n.pitch=n.tp=s.pitch}],[.6,k('KeyW',1)],[3.2,k('KeyW',0)],
[5,()=>A.setMode('cine')],[7.6,()=>A.setMode('model')],[10,()=>A.setMode('photo')],[11.5,()=>n.goRoom('gourmet')],[15.5,()=>n.goRoom('master')],[19.5,()=>n.setMode('free')],[20,k('KeyE',1)],[21.6,k('KeyE',0)],[21.6,k('KeyS',1)],[23,k('KeyS',0)],
[24,()=>n.setMode('orbit')],[27,()=>n.view({az:0,el:Math.PI/2-.0005})],[29.5,()=>n.view({az:.62,el:.8,d:30})],[31.5,()=>{A.autoWalls=true;A.ui.sync()}],[34.5,()=>{A.autoWalls=false;A.ui.sync()}],[38.6,()=>{A.cutH=2.9;A.ui.sync()}],
[39.4,()=>A.compare()],[40.4,()=>{A.cmpM='swipe';A.ui.sync()}],[45.5,()=>A.exitCompare(false)],[46.5,()=>{A.setFurn(false);A.ui.sync()}],[49.5,()=>{A.setFurn(true);A.ui.sync()}],[50.5,()=>{A.dims=true;A.ui.sync()}],[53,()=>{A.dims=false;A.ui.sync()}],
[53.5,()=>n.goRoom('suite2')],[57.5,()=>{A.covers().forEach(d=>A.st.dynG[d.key]=0);A.ui.sync()}],[61,()=>{A.covers().forEach(d=>A.st.dynG[d.key]=1);A.ui.sync()}],[67.2,()=>{A.allLights(false);A.ui.sync()}],[69,()=>{A.allLights(true);A.ui.sync()}],[70.5,()=>n.goRoom('social')],[75,()=>A.setMode('cine')]];
const Rm=[[3.4,4.8,u=>{n.ty=n.start().yaw-.5*u}],[34.8,38.2,u=>{A.cutH=2.85-1.65*Math.sin(u*Math.PI);if(u>=1)A.cutH=2.9}],[40.6,45,u=>{A.swipe=.5-.5*Math.cos(u*Math.PI*2)*.96}],[62,66.5,u=>A.setHour(9.6+10*u,true)]];
let i=0;window.__act=t=>{while(i<E.length&&E[i][0]<=t)E[i++][1]();for(const[a,b,f]of Rm)if(t>=a&&t<=b+.06)f(Math.min(1,(t-a)/(b-a)))};window.__demo=79}'''
async def main():
    kind,out,res,fps=sys.argv[1:5]; W,H=map(int,res.split('x')); fps=float(fps); a,b_=(float(sys.argv[5]),float(sys.argv[6])) if len(sys.argv)>6 else (0,1e9)
    async with async_playwright() as p:
        ui=kind=='demo'
        b,pg,_=await shoot.boot(p,W,H,'manual&nowarm&noss&q=high')
        await pg.evaluate(f"()=>{{app.force=[{W},{H}];app.setQ('high');app.R.q.faces=3;for(let i=0;i<4;i++)app.frame(.03,true)}}")
        if kind=='tour': await pg.evaluate(f"()=>{{app.ui.root.hidden=true;app.tour.start();app.tour.t=0}}"); total=await pg.evaluate("app.tour.total"); 
        else: await pg.evaluate(DEMO); total=79.
        # fast-forward simulation without drawing so that segments start in the right state
        if a>0: await pg.evaluate("([t,dt])=>{const A=app,d=A.draw,e=A.R.render;A.R.render=()=>{};for(let x=0;x<t;x+=dt){if(window.__act)window.__act(x);window.__t=x+dt;A.frame(dt)};A.R.render=e;A.R.dirty.relight=A.R.dirty.shadow=A.R.dirty.walls=true;A.R.probeAll();A.requeue();const k=A.R.q.faces;A.R.q.faces=200;A.draw(0,true);A.R.q.faces=k;A.snapExp=true}",[a,1/fps])
        end=min(b_,total); N=int(round((end-a)*fps)); ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',out],stdin=subprocess.PIPE); t=time.time()
        if ui: # canvas plus HTML interface: composited by the browser
            await pg.evaluate("()=>{document.body.classList.add('ready')}")
            for i in range(N):
                await pg.evaluate("dt=>{const A=app;window.__act(window.__t||0);window.__t=(window.__t||0)+dt;A.frame(dt);A.ui.frame()}",1/fps); ff.stdin.write(await pg.screenshot(type='jpeg',quality=93))
                if i%20==0: print(f'{i}/{N} {(time.time()-t)/(i+1):.2f}s/frame',flush=True)
            N=0
        for i in range(0,N,4):
            for f in await pg.evaluate(STEP,[min(4,N-i),1/fps]): ff.stdin.write(base64.b64decode(f))
            if i%40==0: print(f'{i}/{N} {(time.time()-t)/(i+4):.2f}s/frame',flush=True)
        ff.stdin.close(); ff.wait(); await b.close(); print('done',out)
asyncio.run(main())
