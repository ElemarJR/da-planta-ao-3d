"""Persistent shooting daemon for fast iteration: POST /shot (lines: out WxH shots...), POST /eval (js), POST /reload"""
import asyncio,sys,os; sys.path.insert(0,os.path.dirname(__file__)); import shoot
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        st={}
        async def boot(): 
            if st: await st['b'].close()
            st['b'],st['pg'],_=await shoot.boot(p,1280,720,'manual&nowarm&noss&q=high')
        await boot(); lock=asyncio.Lock()
        async def h(r,w):
            line=(await r.readline()).decode().split(); n=0
            while (l:=(await r.readline()).decode().strip()):
                if l.lower().startswith('content-length'): n=int(l.split(':')[1])
            body=(await r.readexactly(n)).decode(); out=''
            async with lock:
                try:
                    if line[1]=='/reload': await boot()
                    elif line[1]=='/eval': out=str(await st['pg'].evaluate(body))
                    else:
                        a=body.split(); os.makedirs(a[0],exist_ok=True); W,H=map(int,a[1].split('x'))
                        for s in a[2:]: await shoot.shot(st['pg'],s,W,H,a[0])
                except (Exception,SystemExit) as e: out='ERR '+str(e)[:1500]
            w.write(f'HTTP/1.1 200 OK\r\nContent-Length: {len(out.encode())}\r\n\r\n{out}'.encode()); await w.drain(); w.close()
        s=await asyncio.start_server(h,'127.0.0.1',9333); print('up',flush=True); await s.serve_forever()
asyncio.run(main())
