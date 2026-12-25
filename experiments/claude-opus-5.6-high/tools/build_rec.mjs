// Builds the film recorder (rec.html + rec.js) next to the application in dist/
import {build} from 'esbuild';import fs from 'fs';
await build({entryPoints:['src/rec/main.js'],bundle:true,minify:true,format:'iife',target:'es2022',outfile:'dist/rec.js',loader:{'.css':'text','.woff2':'dataurl'}});fs.copyFileSync('src/rec/rec.html','dist/rec.html');console.log('rec.js',fs.statSync('dist/rec.js').size);
