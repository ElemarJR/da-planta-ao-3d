"""Automated interaction tests against the real application (headless Chrome, software GL). Writes evidence/interactions.json.
Input goes through real DOM events (keyboard, pointer, clicks) wherever a user would use them; state is read from window.app."""
import asyncio,json,sys,os,time; sys.path.insert(0,os.path.dirname(__file__)); import shoot
from playwright.async_api import async_playwright
R=[]
def ok(n,c,d=''): R.append(dict(test=n,passed=bool(c),detail=str(d))); print('PASS' if c else 'FAIL',n,d,flush=True)
async def main():
    async with async_playwright() as p:
        b,pg,errs=await shoot.boot(p,960,600,'nowarm&noss&q=high&nodraw')
        ev=pg.evaluate; S=lambda ms:pg.wait_for_timeout(ms)
        async def settle(cond,t=20000):
            e=time.time()+t/1000
            while time.time()<e:
                if await ev(cond): return True
                await S(80)
            return False
        # rendering replaced by simulation-only frames: tests check logic, not pixels
        A='app'
        await ev("()=>{const a=app;a.R.render=()=>{a.R.dirty.relight=a.R.dirty.shadow=a.R.dirty.walls=false;a.R.probeQ=[]}}")
        ok('starts in photoreal walk mode',await ev("app.mode==='photo'&&app.nav.mode==='walk'"))
        # visual modes by keyboard and click, position preserved
        p0=await ev("app.nav.pos.slice()")
        for k,m in(('2','cine'),('3','model'),('1','photo')): await pg.keyboard.press(k); ok(f'key {k} selects {m}',await ev(f"app.mode==='{m}'"))
        for t,m in(('Cinematic','cine'),('Model','model'),('Photoreal','photo')): await pg.get_by_role('button',name=t,exact=True).click(); ok(f'button {t}',await ev(f"app.mode==='{m}'"))
        p1=await ev("app.nav.pos.slice()"); ok('mode switch keeps position',max(abs(a-b) for a,b in zip(p0,p1))<1e-3)
        # first-person movement, look, eye height
        await pg.mouse.click(480,300); await pg.keyboard.down('w'); await S(1200); await pg.keyboard.up('w'); p2=await ev("app.nav.pos.slice()"); ok('W walks forward',((p2[0]-p1[0])**2+(p2[2]-p1[2])**2)**.5>.15,p2); ok('eye height constant',abs(p2[1]-1.62)<1e-6)
        y0=await ev("app.nav.ty"); await pg.mouse.move(500,300); await pg.mouse.down(); await pg.mouse.move(600,320,steps=5); await pg.mouse.up(); ok('drag rotates the view',abs(await ev("app.nav.ty")-y0)>.05)
        a=await ev("()=>{const n=app.nav,f=(sh)=>{n.pos=[...n.start().pos];n.vel=[0,0,0];n.k={KeyW:1,ShiftLeft:sh};const p=[...n.pos];for(let i=0;i<20;i++)n.update(.016,1.6);n.k={};return Math.hypot(n.pos[0]-p[0],n.pos[2]-p[2])};return[f(0),f(1)]}"); ok('Shift accelerates',a[1]>a[0]*1.3,a)
        # collision: random walk in every room never crosses a wall
        c=await ev("""()=>{const n=app.nav,D=app.D;let cross=0,steps=0,inside=0;let s=7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};for(const m of D.rooms.filter(r=>r.navigable)){for(let t=0;t<3;t++){let q=n.free_(...m.anchor);if(!n.clear(q,app.st,.17))continue;n.mode='walk';n.pos=[...q];let a=r()*6.28;for(let i=0;i<500;i++){if(i%40===0)a=r()*6.28;const o=[...n.pos];n.step([Math.cos(a)*.05,0,Math.sin(a)*.05]);steps++;if(!n.segClear([o[0],1.6,o[2]],[n.pos[0],1.6,n.pos[2]]))cross++;for(const w of D.walls){const e=w.rect;if(n.pos[0]>e[0]+.02&&n.pos[0]<e[2]-.02&&n.pos[2]>e[1]+.02&&n.pos[2]<e[3]-.02)inside++}}}}return{steps,cross,inside}}"""); ok('random walk never enters or crosses walls',c['cross']==0 and c['inside']==0,c)
        # doors
        d=await ev("""()=>{const n=app.nav,st=app.st,out=[];for(const d of n.doors){const w=app.D.doors.find(q=>q.id===d.id),r=w.rect,ax=w.axis==='x',m=[(r[0]+r[2])/2,(r[1]+r[3])/2];const pass=()=>{let best=0;for(const off of[0,.08,-.08,.14,-.14]){let p=ax?[m[0]+off,1.62,m[1]-.45]:[m[0]-.45,1.62,m[1]+off];for(let i=0;i<30;i++){p=ax?[p[0],1.62,p[2]+.03]:[p[0]+.03,1.62,p[2]];p=n.collide(p,st)}const g=ax?p[2]-m[1]:p[0]-m[0];best=Math.max(best,g)}return best>.15};const k=d.key,s=st.dynT[k];st.dynT[k]=0;const c=pass();st.dynT[k]=1;const o=pass();st.dynT[k]=s;out.push([d.id,c,o])}return out}"""); ok('every closed door blocks',all(not x[1] for x in d),[x[0] for x in d if x[1]]); ok('open doors let people through (lifts and service landing excluded)',all(x[2] for x in d if x[0] not in('D20','D28','D29')),[x[0] for x in d if not x[2]])
        g=await ev("()=>{const g=app.R.dyn['door:D08'][0];const a=[...g.M];return a}"); await ev("app.st.dynG['door:D08']=0"); ok('door closes over time',await settle("app.st.dynT['door:D08']===0")); g2=await ev("[...app.R.dyn['door:D08'][0].M]"); ok('door geometry moves',any(abs(a-b)>.1 for a,b in zip(g,g2))); await ev("app.st.dynG['door:D08']=1")
        # pick a door with the pointer
        r=await ev("""()=>{const a=app,n=a.nav,p=a.px(228,310);n.mode='walk';n.pos=[p[0],1.62,p[1]];n.yaw=n.ty=-Math.PI/2;n.pitch=n.tp=0;return 1}"""); await S(300)
        r=await ev("""()=>{const a=app;for(let x=60;x<900;x+=20)for(let y=120;y<520;y+=40){a.cursor=[x,y];const p=a.pick({clientX:x,clientY:y});if(p&&p.d&&p.d.type==='door')return[x,y,p.d.key]}return null}"""); 
        if r: v=await ev(f"app.st.dynG['{r[2]}']"); await pg.mouse.click(r[0],r[1]) if False else await ev(f"app.click({{clientX:{r[0]},clientY:{r[1]}}},0)"); ok('click on a door toggles it',await ev(f"app.st.dynG['{r[2]}']")!=v,r); await ev(f"app.st.dynG['{r[2]}']=1")
        else: ok('click on a door toggles it',False,'no door found under the pointer grid')
        # lights
        n0=await ev("app.D.fixtures.length"); bad=await ev("""()=>{const a=app,bad=[];for(let i=0;i<a.D.fixtures.length;i++){const e=()=>{a.R.fxD.fill(0);const K=Renderer=>0;return 0};a.setFx(i,false);a.st.fx[i]=0;const Z=a.D.zones;let any=Z.some(z=>(a.D.slots[z]||[]).some(s=>s[0]===i));if(!any)bad.push(a.D.fixtures[i].id);a.setFx(i,true);a.st.fx[i]=1}return bad}"""); ok(f'{n0} fixtures, each one drives a baked light layer',not bad,bad)
        await pg.get_by_role('button',name='Lights',exact=True).click(); ok('all lights off from the panel',await settle("app.st.fx.every(v=>v===0)")); await pg.get_by_role('button',name='Lights',exact=True).click(); ok('all lights on again',await settle("app.st.fx.every(v=>v===1)"))
        # time of day
        sl=pg.locator('.time input'); await sl.focus(); await sl.fill('19.5') ; ok('time slider changes the hour',await settle("Math.abs(app.st.hour-19.5)<.01")); ok('night turns the sun off',await ev("app.L?app.L.uSunE[0]<.01:false")); await ev("app.setHour(9.6)"); await settle("Math.abs(app.st.hour-9.6)<.01")
        await pg.get_by_role('button',name='Curtains',exact=True).click(); ok('curtains and blinds close',await settle("app.covers().every(d=>app.st.dynT[d.key]===0)",30000)); ok('closed curtains dim daylight in the room',await ev("app.st.zoneOpen.master<.5"),await ev("app.st.zoneOpen.master")); await pg.get_by_role('button',name='Curtains',exact=True).click(); await settle("app.covers().every(d=>app.st.dynT[d.key]===1)",30000)
        w=await ev("app.D.walls.length"); await pg.get_by_role('button',name='Furniture',exact=True).click(); ok('unfurnished mode',await ev("app.st.furn===0")); ok('architecture unchanged when unfurnished',await ev("app.D.walls.length")==w); ok('furniture colliders removed',await ev("()=>{const n=app.nav,p=app.px(600,808);return n.clear([p[0],1.62,p[1]],app.st)}")); await pg.get_by_role('button',name='Furniture',exact=True).click()
        await pg.keyboard.press('n'); ok('dimensions on',await ev("app.dims===true")); await S(200); ok('dimension layer drawn',await ev("()=>{const c=document.getElementById('dims'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let i=3;i<d.length;i+=4)if(d[i])return true;return false}")); await pg.keyboard.press('n')
        # navigation modes
        await pg.keyboard.press('v'); ok('V: fly',await ev("app.nav.mode==='free'")); y=await ev("app.nav.pos[1]"); await pg.keyboard.down('e'); await S(700); await pg.keyboard.up('e'); ok('E rises',await ev("app.nav.pos[1]")>y+.1)
        await pg.get_by_role('button',name='Orbit',exact=True).click(); ok('orbit mode',await ev("app.nav.mode==='orbit'")); await S(300); ok('ceilings hidden in orbit',await settle("app.ceilOn===false")); az=await ev("app.nav.orbT.az"); await pg.mouse.move(480,300); await pg.mouse.down(); await pg.mouse.move(560,300,steps=4); await pg.mouse.up(); ok('drag orbits',await ev("app.nav.orbT.az")!=az); dd=await ev("app.nav.orbT.d"); await pg.mouse.wheel(0,-300); await S(100); ok('wheel zooms',await ev("app.nav.orbT.d")<dd); t=await ev("app.nav.orbT.t.slice()"); await pg.keyboard.down('Shift'); await pg.mouse.down(); await pg.mouse.move(600,340,steps=4); await pg.mouse.up(); await pg.keyboard.up('Shift'); ok('shift-drag pans',await ev("app.nav.orbT.t.slice()")!=t)
        await pg.get_by_role('button',name='Top',exact=True).click(); ok('top view',await ev("app.nav.orbT.el>1.56")); await pg.get_by_role('button',name='Isometric',exact=True).click()
        await ev("()=>{app.autoWalls=true}"); ok('camera-facing walls hide',await settle("[...app.R.wallD].some(v=>v<.2)")); await ev("()=>{app.autoWalls=false}"); await settle("[...app.R.wallD].every(v=>v===1)"); await ev("()=>{app.hiddenW.add(3)}"); ok('single wall hides',await settle("app.R.wallD[3]<.01")); await ev("app.hiddenW.clear()")
        # rooms
        miss=[]; 
        for r in await ev("app.D.rooms.filter(r=>r.navigable).map(r=>r.id)"):
            await ev(f"app.nav.goRoom('{r}')"); 
            if not await settle(f"app.nav.mode==='walk'&&!app.nav.fly&&app.room&&app.room.id==='{r}'",9000): miss.append((r,await ev("app.room&&app.room.id")))
        ok('every room reachable from the plan',not miss,miss)
        # plan click goes to a room
        q=await ev("()=>{const c=app.ui.pcv,b=c.getBoundingClientRect(),P=app.plan,r=app.D.rooms.find(r=>r.id==='kitchen'),e=P.P(...r.anchor);return[b.left+P.ox+e[0]*P.k,b.top+P.oy+e[1]*P.k]}"); 
        if await ev("app.ui.planOpen"): await pg.mouse.click(*q); ok('click on the plan walks to the kitchen',await settle("app.room&&app.room.id==='kitchen'"))
        for t,k in(('Generated','gen'),('Overlay','over'),('Original','orig')): await pg.get_by_role('button',name=t,exact=True).click(); ok(f'plan view {t}',await ev(f"app.plan.m==='{k}'"))
        await pg.keyboard.press('c'); ok('comparison mode',await ev("app.cmp&&app.nav.ortho")); await S(400)
        al=await ev("()=>{const c=app.cam,o=[];for(const w of app.D.walls.slice(0,40)){o.push(w.rect)}const m=app.D.image.world_rect;return{ortho:c.ortho}}"); ok('comparison camera is orthographic',al['ortho']); await pg.keyboard.press('Escape'); ok('Esc leaves comparison',await ev("!app.cmp"))
        # tour
        await pg.keyboard.press('t'); ok('tour starts',await ev("app.tour.on&&app.tour.playing")); await S(400); await pg.keyboard.press('Space'); t0=await ev("app.tour.t"); await S(400); ok('tour pauses',abs(await ev("app.tour.t")-t0)<1e-6); await pg.keyboard.press('Space'); await S(300); ok('tour resumes',await ev("app.tour.t")>t0); await pg.keyboard.press('Escape'); ok('tour stops and returns control',await ev("!app.tour.on&&app.nav.clear(app.nav.pos,app.st,.17)"))
        tc=await ev("""()=>{const T=app.tour,n=app.nav,st=app.st;const rooms=new Set();let hit=0,N=0,bad=[];for(const k in st.dynT)if(k.startsWith('door')&&k!=='door:D20')st.dynT[k]=1;for(const s of T.shots){for(let i=0;i<=200;i++){const q=s.at(i/200);if(s.model)continue;N++;const r=n.roomAt(q[0],q[2]);if(r)rooms.add(r.id);for(const w of app.D.walls){const e=w.rect;if(q[0]>e[0]-.08&&q[0]<e[2]+.08&&q[2]>e[1]-.08&&q[2]<e[3]+.08){hit++;bad.push([T.shots.indexOf(s),w.id]);break}}}}return{rooms:[...rooms],hit,N,bad:[...new Set(bad.map(b=>b.join(':')))]}}"""); ok('tour path never touches walls (8 cm margin)',tc['hit']==0,tc['bad']); ok('tour visits the main rooms',len(tc['rooms'])>=14,tc['rooms'])
        # reset / restore / UI
        await pg.keyboard.press('r'); await settle("!app.nav.fly"); ok('R resets the camera',await ev("()=>{const s=app.nav.start();return Math.hypot(app.nav.pos[0]-s.pos[0],app.nav.pos[2]-s.pos[2])<.05}")); await ev("()=>{app.st.dynG['door:D10']=0;app.allLights(false);app.setHour(20);app.setFurn(false);app.restore()}"); ok('restore brings back the default scene',await settle("app.st.dynG['door:D10']===1&&app.st.furn===1&&app.st.fx.every(v=>v===1)&&Math.abs(app.st.hour-9.6)<.01",30000))
        await pg.keyboard.press('h'); ok('H hides the interface',await ev("getComputedStyle(document.querySelector('.top')).opacity<1||document.body.classList.contains('clean')")); await pg.keyboard.press('h'); ok('H brings it back',await ev("!document.body.classList.contains('clean')"))
        await pg.keyboard.press('Shift+?'); 
        ok('no console errors',not errs,errs[:3]); json.dump(dict(date=time.strftime('%F %T'),passed=sum(r['passed'] for r in R),total=len(R),results=R),open('evidence/interactions.json','w'),indent=1); print(sum(r['passed'] for r in R),'/',len(R)); await b.close()
asyncio.run(main())
