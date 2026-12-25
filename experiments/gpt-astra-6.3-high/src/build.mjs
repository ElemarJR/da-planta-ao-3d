import {build} from 'esbuild'
import fs from 'node:fs'
let js=(await build({define:{ASSETS:JSON.stringify(Object.fromEntries(fs.readdirSync('materials').map(f=>[f,'data:image/'+(f.endsWith('.png')?'png':'jpeg')+';base64,'+fs.readFileSync('materials/'+f).toString('base64')])))},entryPoints:['app.js'],bundle:true,minify:true,write:false})).outputFiles[0].text
fs.writeFileSync('index.html',fs.readFileSync('shell.html','utf8').replace('SOURCE',()=>fs.readFileSync('plan.png').toString('base64')).replace('BUNDLE',()=>js.replaceAll('</script','<\\/script')))
