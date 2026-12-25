import * as T from 'three'
// Display support confined to the external model view. The datum stays at y=0.
export function pedestal(outline){
 const g=new T.Group()
 const shape=new T.Shape(outline.map(([x,z])=>new T.Vector2(x,-z)))
 const foot=new T.ExtrudeGeometry(shape,{depth:10,bevelEnabled:false}).rotateX(-Math.PI/2)
 const slab=new T.Mesh(foot,new T.MeshStandardMaterial({color:0x765b45,roughness:.67}))
 slab.position.y=-10.3;g.add(slab)
 const c=document.createElement('canvas')
 c.width=c.height=1536
 let pen=c.getContext('2d')
 pen.fillStyle='#e2dfd8';pen.fillRect(0,0,1536,1536)
 pen.translate(400,224);pen.beginPath()
 for(let [x,z] of outline)pen.lineTo(x,z)
 pen.closePath();pen.fillStyle='#756557'
 for(let [blur,x,y,opacity] of [[58,6,12,.56],[20,3,7,.65],[6,0,0,.55]]){
  pen.shadowBlur=blur;pen.shadowColor='rgba(53,40,29,'+opacity+')';pen.shadowOffsetX=x;pen.shadowOffsetY=y;pen.fill()
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 const board=new T.Mesh(new T.PlaneGeometry(1536,1536),new T.MeshBasicMaterial({map,toneMapped:false,fog:false}))
 board.rotation.x=-Math.PI/2;board.position.set(368,-10.5,544);g.add(board)
 return g
}
