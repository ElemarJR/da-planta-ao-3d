import * as T from 'three'
// Project a matched pair of cylindrical skyline plates. Far greater than the apartment,
// their virtual radius gives modest camera translation without moving the horizon.
export function harbor(day,night,park,dusk,twins){
 const material=new T.ShaderMaterial({
 uniforms:{lightTower:{value:twins[0]},darkTower:{value:twins[1]},park:{value:park},dusk:{value:dusk},day:{value:day},night:{value:night},sunlight:{value:1},cinema:{value:0}},
 depthWrite:false,side:T.BackSide,
 vertexShader:`varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w*.999999;}`,
 fragmentShader:`varying vec3 ray;
 uniform sampler2D day,night,park,dusk,lightTower,darkTower;
 uniform float sunlight,cinema;
 vec4 sharpen(sampler2D plate,vec2 coord){
 vec4 src=texture2D(plate,coord);
 vec2 h=vec2(.85)/vec2(textureSize(plate,0));
 vec4 blur=.25*(texture2D(plate,coord+h)+texture2D(plate,coord-h)+texture2D(plate,coord+vec2(h.x,-h.y))+texture2D(plate,coord+vec2(-h.x,h.y)));
 return vec4(max(vec3(0.),src.rgb+clamp((src.rgb-blur.rgb)*.36,vec3(-.04),vec3(.04))),src.a);
 }
 void main(){
 vec3 d=normalize(ray);
 vec3 shift=(cameraPosition-vec3(360.,68.,540.))*.000027;
 vec3 dir=normalize(d+shift);
 float az=atan(-dir.x,dir.z)/3.14159265;
 float u=mod(az+.661,2.);
 float coast=u>1.5?u-2.:u;
 float town=u<.5?u+1.:u-1.;
 float angle=asin(clamp(dir.y,-1.,1.));
 float v=.556+angle*.89;
 if(angle<-.19)v=.387*exp((angle+.19)*2.30);
 if(angle>.29)v=1.-.186*exp(-4.78*(angle-.29));
 // Join at opposite edges of the skyline. Narrow the overlap along facades.
 float width=.005+.016*smoothstep(.835,.947,v);
 float mixCity=smoothstep(.5-width,.5+width,abs(coast-.5));
 vec2 uv=vec2(.021+.962*coast,v);
 vec2 pv=vec2(.116+.751*town,v);
 vec3 a=mix(sharpen(day,uv).rgb,sharpen(park,pv).rgb,mixCity);
 vec3 b=mix(sharpen(night,uv).rgb,sharpen(dusk,pv).rgb,mixCity);
 // Two nearer towers flank the bay, with stronger translational parallax than the horizon.
 vec3 eyeDir=normalize(d+shift*3.45);
 float ta=atan(-eyeDir.x,eyeDir.z)/3.14159265+.661;
 float offset=fract(ta+.5)-.5;
 bool hotel=abs(ta-1.)<.5;
 float top=hotel?.42:.365;
 float elevation=asin(clamp(eyeDir.y,-1.,1.));
 float ty=.96+(elevation-top)*1.14;
 if(ty<.31)ty=.31*exp((ty-.31)*3.226);
 float tx=offset*(hotel?3.95:4.38);
 vec2 pos=vec2((hotel?.243:.739)+clamp(tx,-.219,.219),clamp(ty,.004,.999));
 float gate=(1.-smoothstep(.214,.22,abs(tx)))*(1.-smoothstep(.968,.985,ty));
 vec4 A=sharpen(lightTower,pos),B=sharpen(darkTower,pos);
 a=mix(a,A.rgb*.91+vec3(.022,.04,.062),gate*smoothstep(.20,.82,A.a));
 b=mix(b,B.rgb*.94+vec3(.003,.007,.021),gate*smoothstep(.20,.82,B.a));
 a=mix(a,vec3(dot(a,vec3(.21,.72,.07))),.20);
 b=mix(b,vec3(dot(b,vec3(.21,.72,.07))),.1);
 a*=mix(vec3(1.09,1.08,1.05),vec3(1.13,.83,.67),cinema);
 b*=mix(.89,.69,cinema);
 vec3 outColor=mix(b,a,sunlight);
 outColor=mix(outColor,mix(vec3(.014,.032,.093),vec3(.32,.59,.92),sunlight),smoothstep(.925,1.,v));
 outColor=mix(outColor,mix(vec3(.006,.019,.03),vec3(.041,.085,.084),sunlight),1.-smoothstep(.012,.075,v));
 gl_FragColor=vec4(outColor,1.);
 #include <colorspace_fragment>
 }`
 })
 let mesh=new T.Mesh(new T.SphereGeometry(2000,48,24),material)
 mesh.frustumCulled=false;mesh.renderOrder=999
 return mesh
}
