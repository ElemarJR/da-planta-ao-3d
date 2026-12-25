"""Small stills of every shot of a film (start, middle, end), to check framing before the real recording. usage: reel_draft.py film out.jpg [filter] [WxH] [fracs]"""
import asyncio,base64,io,json,os,sys,time; sys.path.insert(0,os.path.dirname(__file__)); import shoot
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw
async def main():
    film,out=sys.argv[1:3]; flt=sys.argv[3] if len(sys.argv)>3 else ''; W,H=map(int,(sys.argv[4] if len(sys.argv)>4 else '480x270').split('x')); fr=[float(x) for x in (sys.argv[5] if len(sys.argv)>5 else '.04,.5,.96').split(',')]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=shoot.ARGS); pg=await b.new_page(viewport=dict(width=1600,height=900)); pg.on('pageerror',lambda e:print('ERR',str(e)[:600],flush=True)); pg.on('console',lambda m:print('C',m.text[:300],flush=True) if m.type=='error' else None); pg.set_default_timeout(900000)
        await pg.goto(f'http://127.0.0.1:{shoot.serve()}/rec.html?nowarm&noss&q=high'); await pg.wait_for_function('window.app&&app.ready&&window.studio')
        N=await pg.evaluate(f"(()=>{{const A=app;A.force=[{W},{H}];A.view=[1600,900,1];A.setQ('high');A.ss=1;A.size();window.RL=new __Reel(A);RL.dry=true;window.RR=A.R.render.bind(A.R);A.R.offline=true;return __films[{film}].map((s,i)=>[i,s.b,s.n,s.d])}})()")
        rows=[]; 
        for i,bl,n,d in N:
            if flt and bl not in flt.split(',') : 
                continue
            t=time.time(); r=await pg.evaluate("""async([f,i,fr])=>{const A=app,S=__films[f][i],o=[],dt=1/30;const stub=()=>{const D=A.R.dirty;D.relight=D.shadow=D.walls=false;A.R.probeQ=[]};A.R.render=stub;RL.begin(S);let k=0;const N=Math.round(S.d*30);for(let j=0;j<N;j++){const cap=k<fr.length&&j/N>=fr[k];if(cap){A.R.render=RR;const D=A.R.dirty;D.relight=D.shadow=D.walls=true;A.requeue();A.R.probeQ=A.R.probeQ.slice(0,2);A.R.q.faces=12;A.snapExp=true}RL.step(dt);if(cap){const D=A.R.dirty;D.relight=D.shadow=D.walls=true;A.snapExp=true;A.draw(0,true);const c=document.createElement('canvas');c.width=A.cv.width;c.height=A.cv.height;const g=c.getContext('2d');g.drawImage(A.cv,0,0);A.dimL.render(A.dims&&!A.tour.on);if(A.dims)g.drawImage(document.getElementById('dims'),0,0,c.width,c.height);const n=A.nav.pos;o.push([c.toDataURL('image/jpeg',.85).slice(23),A.nav.mode==='free'||A.nav.mode==='walk'?(A.nav.clear([n[0],1.6,n[2]],A.st,.12)?'':'!'):'']);A.R.render=stub;k++}}return o}""",[int(film),i,fr])
            ims=[]
            for (q,flag) in r: im=Image.open(io.BytesIO(base64.b64decode(q))); ims.append((im,flag))
            rows.append((f'{i} [{bl}] {n} {d}s',ims)); print(i,n,'%.0fs'%(time.time()-t),''.join(f for _,f in ims),flush=True)
        await b.close()
    w,h=320,180; C=2; R=(len(rows)+C-1)//C; s=Image.new('RGB',(C*(w*len(fr)+8),R*(h+14)),'white'); dr=ImageDraw.Draw(s)
    for k,(t,ims) in enumerate(rows):
        x,y=k%C*(w*len(fr)+8),k//C*(h+14); dr.text((x+2,y+1),t.encode('latin1','ignore').decode('latin1')+' '+''.join(f for _,f in ims),fill='black')
        for j,(im,_) in enumerate(ims): s.paste(im.resize((w,h)),(x+j*w,y+13))
    s.save(out,quality=88)
asyncio.run(main())
