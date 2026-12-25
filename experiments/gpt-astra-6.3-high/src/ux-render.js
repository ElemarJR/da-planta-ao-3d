await p.waitForSelector('#loading',{state:'detached'})
await p.selectOption('#rooms','21')
for(let style of [0,1,2]){
 await p.click('#styles'+style)
 await p.waitForTimeout(240)
 console.log(await p.evaluate(()=>[tag.textContent,document.querySelector('#styles .on').textContent,api.r.getContext().getError()]))
 await p.screenshot({path:'regression/ux-dining-'+style+'.jpg'})
}
