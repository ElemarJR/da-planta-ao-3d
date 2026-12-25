import fs from 'node:fs'
const file=process.argv[2]||'benchmark-local.json'
const d=JSON.parse(fs.readFileSync(file))
const modes=['Residence','Film','Study'],fmt=n=>n.toFixed(3)
const rows=d.runs.map(({mode,main:m})=>[modes[mode],m.buffer.join('×'),m.stats.raf.n,...['mean','p50','p95','p99','max','fps'].map(k=>fmt(m.stats.raf[k])),m.stats.raf.over50].join(' | '))
const times=d.runs.flatMap(({mode,main:m})=>['wall','cpu','gpu'].map(k=>{const v=m.stats[k];return v?[modes[mode],k,v.n,...['mean','p50','p95','p99','max'].map(k=>fmt(v[k]))].join(' | '):modes[mode]+' | '+k+' | unsupported'}))
const mem=d.runs.flatMap(({mode,...rest})=>Object.entries(rest).map(([phase,r])=>[modes[mode],phase,r.afterGC.usedSize,r.afterGC.backingStorageSize,Math.max(...r.samples.map(a=>a[1])),r.memory.geometries,r.memory.textures,r.programs,r.after.compileShader-r.before.compileShader,r.after.linkProgram-r.before.linkProgram,r.actions.length].join(' | ')))
const ok=d.runs.length===3&&d.runs.every(({main:m})=>m.buffer[0]>=1920&&m.buffer[1]>=1080&&m.stats.raf.mean<=16.7&&m.stats.raf.p99<=25&&m.stats.raf.max<=50)
console.log(`# Gate 4 • Technical measurements

Raw data in [${file}](${file}). Captured ${d.date} using headless Google Chrome ${d.chrome} with ${d.startup.renderer}.

\`\`\`
${d.system.trim()}
\`\`\`

Runtime archive measured as the standalone HTML entry point, ${d.bytes} bytes. SHA-256 \`${d.sha256}\`. Navigation load event completed after ${fmt(d.startup.load)} ms. Decoded plan and explicit initial render plus two animation callbacks after ${fmt(d.startup.ready)} ms. One local launch, including instrumentation. No cold disk cache assumption. Initial shader compilations ${d.startup.shaderStats.compileShader}, program links ${d.startup.shaderStats.linkProgram}. Requests ${JSON.stringify(d.requests)}. Console ${JSON.stringify(d.console)}. Runtime errors ${JSON.stringify(d.errors)}.

## Frame pacing

Intervals in ms from animation timestamps. FPS is 1000 divided by the mean. The resolution and interval thresholds on this run ${ok?'were met':'were not all demonstrated'}. Hardware acceptance requires independent confirmation on the M3 Pro.

Mode | WebGL buffer | Frames | Mean | Median | p95 | p99 | Max | FPS | >50 ms
---|---|---:|---:|---:|---:|---:|---:|---:|---:
${rows.join('\n')}

## Callback spacing, submission and GPU elapsed time in ms

Mode | Metric | Samples | Mean | Median | p95 | p99 | Max
---|---|---:|---:|---:|---:|---:|---:
${times.join('\n')}

## Memory and resource counts

Sizes in bytes. JS and backing storage measured after explicit garbage collection between sweeps. Peak sampled JS usage comes from one sample each second before collection. Geometry, texture and program counts from Three.js. Compile and link columns count WebGL calls during each sweep. Full process and GPU resident memory are unmeasured.

Mode | Phase | JS | Backing | Sampled peak | Geometries | Textures | Programs | Compile | Link | Actions
---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:
${mem.join('\n')}
`)
