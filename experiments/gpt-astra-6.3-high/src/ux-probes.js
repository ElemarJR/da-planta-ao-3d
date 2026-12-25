for(let check of ['poses','model','bench','steer','chairs']){
 await p.reload()
 await p.waitForSelector('#loading',{state:'detached'})
 let fs=require('fs')
 const log=[]
 const print=(...args)=>log.push(require('util').format(...args))
 await eval('(async()=>{'+fs.readFileSync('ux-'+check+'.js','utf8').replaceAll('console.log','print')+'})()')
 fs.writeFileSync('regression/ux-'+check+'.txt',log.join('\n')+'\n')
 console.log(check,log.length)
}
