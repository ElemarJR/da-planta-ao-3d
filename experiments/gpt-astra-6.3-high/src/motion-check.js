for(let k=0;k<3;k++){
 await p.evaluate(k=>{api.manual(true);api.resize(1920,1080);api.navigation(1);api.treatment(k);api.animate(1)},k)
 for(let i=0;i<60;i++){
 let data=await p.evaluate(i=>{api.shot(4.25+i/30,60);api.render();return api.r.domElement.toDataURL('image/jpeg',.94).split(',')[1]},i)
 require('fs').writeFileSync('../work/clip'+i+'.jpg',Buffer.from(data,'base64'))
 }
 require('child_process').execFileSync('ffmpeg',['-loglevel','error','-y','-framerate','30','-i','../work/clip%d.jpg','-pix_fmt','yuv420p','-c:v','h264_videotoolbox','-b:v','12M','gallery/motion'+k+'.mp4'])
}
