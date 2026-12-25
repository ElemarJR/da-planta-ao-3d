import * as T from 'three'
const library=ASSETS
function surface(file,normal=false){
 const t=new T.TextureLoader().load(library[file+(file.startsWith('towers')?'.png':'.jpg')])
 t.colorSpace=normal?T.NoColorSpace:T.SRGBColorSpace
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
}
export const diffuse={},normal={}
for(let [k,name] of Object.entries({cloth:'rough_linen',tile:'marble_01',wood:'white_oak_veneer',oak:'herringbone_parquet',plaster:'white_plaster_02'})){
 if(k!=='plaster')diffuse[k]=surface(name+'Diffuse')
 normal[k]=surface(name+'nor_gl',true)
}
export const twins=[surface('towers-day'),surface('towers-night')]
export const skyline=surface('bay-day'),evening=surface('bay-night'),park=surface('park-day'),dusk=surface('park-night')
for(let t of [skyline,evening,park,dusk,...twins])t.wrapS=t.wrapT=T.ClampToEdgeWrapping
// Screen-space sampling of the opaque prepass. Distances and radii are in plan units.
const depth=new T.DepthTexture(1,1,T.UnsignedIntType)
const target=new T.WebGLRenderTarget(1,1,{depthTexture:depth})
const depthOnly=new T.MeshDepthMaterial({side:T.DoubleSide,colorWrite:false})
const size=new T.Vector2()
export const ambient={reflected:{value:0},uDepth:{value:depth},uBuffer:{value:size},uProj:{value:new T.Vector4()}}
export function prepass(renderer,scene,camera,omit){
 renderer.getDrawingBufferSize(size)
 if(size.x!==target.width||size.y!==target.height)target.setSize(size.x,size.y)
 let p=camera.projectionMatrix.elements
 ambient.uProj.value.set(p[0],p[5],camera.near,camera.far)
 let backdrop=scene.background
 scene.background=null
 for(let mesh of omit)mesh.visible=false
 scene.overrideMaterial=depthOnly
 const enabled=renderer.shadowMap.enabled
 renderer.shadowMap.enabled=false
 renderer.setRenderTarget(target);renderer.render(scene,camera);renderer.setRenderTarget(null)
 renderer.shadowMap.enabled=enabled
 scene.overrideMaterial=null
 for(let mesh of omit)mesh.visible=true
 scene.background=backdrop
}
export const aoShader=`
uniform float reflected;uniform sampler2D uDepth;
uniform vec2 uBuffer;
uniform vec4 uProj;
float obscurance(vec3 pos, vec3 norm) {
 vec2 uv=gl_FragCoord.xy/uBuffer;
 float phase=6.28318*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 vec2 rot=vec2(cos(phase),sin(phase));
 float sum=0.;
 float radius=clamp(15.*uProj.y/(-pos.z)*.5*uBuffer.y,4.,55.);
 for(int i=0;i<28;i++){
  float f=(float(i)+.75)/28.;
  vec2 xy=uv+rot*(1.5+f*f*radius)/uBuffer;
  float z=texture2D(uDepth,clamp(xy,vec2(.001),vec2(.999))).r;
  float dep=uProj.z*uProj.w/(uProj.w-z*(uProj.w-uProj.z));
  vec3 d=vec3((xy*2.-1.)/uProj.xy,-1.)*dep-pos;
  float len=max(.02,length(d));
  sum+=max(0.,dot(d,norm)/len-.095-.06/len)*(1.-smoothstep(1.,24.,len));
  rot=mat2(-.737369,.67549,-.67549,-.737369)*rot;
 }
 return exp(-.117*sum);
}
`
