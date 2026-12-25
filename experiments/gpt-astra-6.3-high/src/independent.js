for(let [i,pose] of Object.entries({5:[505,55,203,589,54,152],6:[536,55,245,594,54,272],17:[641,72,424,685,32,425],7:[79,71,270,179,51,215],24:[429,50,853,600,39,800]})){
 let data=await p.evaluate(arr=>{api.manual(true);api.navigation(1);api.resize(2560,1440);if(arr[1]===55){api.cam.zoom=.69;api.cam.updateProjectionMatrix()}api.cam.position.set(...arr.slice(0,3));api.cam.lookAt(...arr.slice(3));api.render();return api.r.domElement.toDataURL('image/jpeg',.94).split(',')[1]},pose)
 require('fs').writeFileSync('gallery/extra'+i+'.jpg',Buffer.from(data,'base64'))
}
