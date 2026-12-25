"""Performance report from raw benchmark JSON files (measured, never estimated). usage: perf_report.py evidence/performance/*.json"""
import sys,json,os,glob,numpy as np
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
F=sorted(sys.argv[1:]) or sorted(glob.glob('evidence/performance/bench_*.json')); L=[]; a=L.append; NM={'photo':'Photorealistic','cine':'Cinematic','model':'Architectural model'}
dec=lambda r:np.array([int(r['raw36'][i:i+2],36)/10 for i in range(0,len(r['raw36']),2)]) if r.get('raw36') else np.array(r['raw'])
size=lambda d:sum(os.path.getsize(os.path.join(p,f)) for p,_,q in os.walk(d) for f in q)
a('# Performance report\n'); a('All numbers are measurements taken by the application itself (`src/bench.js`) in a real browser. Raw frame intervals of every run are stored next to this report in `evidence/performance`. The specified machine is an **Apple M3 Pro; none was available**. The runs below used the machine named in each section, so target-hardware verification stays **pending**.\n')
a('## Method\n\n- 60 s scripted walk through every significant room, one run per visualization mode, after an 8 s warm-up lap of the same route.\n- During the walk the script opens all doors, moves the sun from 16:12 to 17:36 and to 10:00, closes and opens all curtains and blinds, switches all lights off and on, and closes and opens one door.\n- Drawing buffer fixed at 1920 x 1080, 4x MSAA, quality preset "high". Adaptive quality is off during the benchmark, so nothing is reduced silently.\n- Frame interval = time between two presented frames (`requestAnimationFrame`). CPU = JavaScript time inside the frame. GPU = `EXT_disjoint_timer_query_webgl2`, when the browser exposes it; with several frames in flight it includes waiting and overstates the cost.\n- To repeat: open `index.html?bench=1`, or `?bench=full` for the memory runs. In a sandboxed page use `#bench-1`.\n')
os.makedirs('evidence/performance',exist_ok=True)
for f in F:
    d=json.load(open(f)); i=d['info']; n=os.path.basename(f)[:-5]
    a(f"## Run `{n}`\n\n| | |\n|---|---|\n| GPU | {i['gpu']} |\n| Browser | {i['ua'].split(') ')[-1]} |\n| Logical cores | {i['cores']} |\n| Screen | {i['screen'][0]} x {i['screen'][1]} at {i['dpr']}x |\n| Date | {i['date']} |\n| Load to first interactive frame | {i['load_ms']/1000:.1f} s (includes download when served from the web) |\n")
    a('| Mode | Frames | Average | Median | p95 | p99 | Maximum | Average FPS | > 25 ms | > 50 ms | Suspended |\n|---|---|---|---|---|---|---|---|---|---|---|')
    fig,ax=plt.subplots(1,3,figsize=(15,3.6))
    for k,r in enumerate(d['runs']):
        v=dec(r); m=r['frame_ms']; a(f"| {NM[r['mode']]} | {r['frames']} | {m['avg']:.2f} ms | {m['median']:.2f} | {m['p95']:.2f} | {m['p99']:.2f} | {m['max']:.1f} | {r['fps_avg']:.1f} | {r['over25']} | {r['over50']} | {r.get('suspended_gaps','n/a')} |")
        ax[k].hist(np.minimum(v,60),bins=np.arange(0,60.5,.5),color='#B0562F',log=True); ax[k].axvline(16.7,color='#444',lw=1,ls='--'); ax[k].axvline(25,color='#999',lw=1,ls='--'); ax[k].set_title(NM[r['mode']]); ax[k].set_xlabel('frame interval (ms), last bin = 60 or more'); ax[k].set_ylabel('frames (log)')
    plt.tight_layout(); plt.savefig(f'evidence/performance/{n}_hist.png',dpi=110); plt.close(); a(f'\n![Frame-interval distribution](../evidence/performance/{n}_hist.png)\n')
    a('| Mode | Requirement: average <= 16.7 | p99 <= 25 | no frame > 50 | CPU avg / p99 | GPU timer avg / p99 | Draw calls | Triangles | JS heap before / after |\n|---|---|---|---|---|---|---|---|---|')
    ok=lambda b:'met' if b else '**not met**'; mb=lambda x:'n/a' if x is None else f'{x/1e6:.0f}'
    for r in d['runs']:
        m=r['frame_ms'];g=r['gpu_ms']; a(f"| {NM[r['mode']]} | {ok(m['avg']<=16.7)} | {ok(m['p99']<=25)} | {ok(r['over50']==0)} | {r['cpu_ms']['avg']:.2f} / {r['cpu_ms']['p99']:.1f} ms | {'n/a' if not g else '%.1f / %.1f ms'%(g['avg'],g['p99'])} | {r['draws_avg']:.0f} | {r['tris_avg']/1e3:.0f} k | {mb(r['heap_before'])} / {mb(r['heap_after'])} MB |")
    if d.get('memory'): a('\nRepeated walks (20 s each), JS heap after each: '+', '.join(f"{mb(x['heap'])} MB" for x in d['memory'])+'.')
    a('')
a(f"## Size\n\n`dist` = {size('dist')/1e6:.1f} MB: "+', '.join(f"{n} {os.path.getsize('dist/'+n)/1e6:.2f} MB" for n in sorted(os.listdir('dist')) if os.path.isfile('dist/'+n))+f", assets {size('dist/assets')/1e6:.1f} MB. All assets load once at start; there is no streaming and no network request afterwards. Shaders are compiled during loading and each mode is drawn once before the first frame is shown.\n")
if os.path.exists('docs/_perf_notes.md'): a(open('docs/_perf_notes.md').read())
open('docs/PERFORMANCE_REPORT.md','w').write('\n'.join(L)); print('ok',len(F))
