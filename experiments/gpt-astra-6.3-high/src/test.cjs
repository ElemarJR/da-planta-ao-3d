const {chromium}=require('playwright')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-precise-memory-info']})
try{
let p=await b.newPage({viewport:{width:1536,height:960}})
p.on('console',m=>console.log(m.text().slice(-800)));p.on('pageerror',console.log)
await p.context().setOffline(true)
await p.goto('file://'+process.cwd()+'/index.html')
await p.waitForTimeout(750)
await eval('(async()=>{'+process.argv[2]+'})()')
}finally{await b.close()}
})()
