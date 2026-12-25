// All GLSL. Shared chunks first, then the über surface shader used by the three visual modes.
export const COMMON=`
const float PI=3.14159265;
float sat(float x){return clamp(x,0.,1.);} vec3 sat3(vec3 x){return clamp(x,0.,1.);} float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void onb(vec3 n,out vec3 t,out vec3 b){float s=n.z>=0.?1.:-1.,a=-1./(s+n.z),c=n.x*n.y*a;t=vec3(1.+s*n.x*n.x*a,s*c,-s*n.x);b=vec3(c,s+n.y*n.y*a,-n.y);}
vec2 octE(vec3 n){n/=abs(n.x)+abs(n.y)+abs(n.z);vec2 p=n.y>=0.?n.xz:(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.);return p*.5+.5;}
vec3 octD(vec2 e){e=e*2.-1.;vec3 n=vec3(e.x,1.-abs(e.x)-abs(e.y),e.y);if(n.y<0.){vec2 q=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.);n.x=q.x;n.z=q.y;}return normalize(n);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.;a*=.5;}return s;}`;
export const SKY=`
uniform vec3 uSun,uSunCol,uSkyZen,uSkyHor,uSkyGlow,uHaze;uniform float uNight,uCloud;
vec3 skyBase(vec3 d){float y=max(d.y,0.);float mu=max(dot(d,uSun),0.);vec3 c=mix(uSkyHor,uSkyZen,pow(y,.42));float az=max(dot(normalize(vec3(d.x,0.02,d.z)),normalize(vec3(uSun.x,.02,uSun.z))),0.);c+=uSkyGlow*(pow(az,3.)*exp(-y*5.5)*.8+pow(mu,12.)*.35*exp(-y*2.));return c;}
vec3 skyCol(vec3 d,bool disc){vec3 c=skyBase(d);if(d.y>0.){vec2 p=d.xz/(d.y+.12);float n=fbm(p*1.1+3.),m=fbm(p*2.7+n*1.5);float k=smoothstep(.50,.86,n*.62+m*.38+uCloud)*smoothstep(.0,.16,d.y);vec3 lit=uSunCol*.055*(.35+.65*smoothstep(.75,.3,m))+uSkyHor*.75;c=mix(c,lit,k*.72);
 if(uNight>.01){vec2 g=octE(d)*420.;vec2 i=floor(g);float s=step(.9965,h12(i))*smoothstep(.45,.0,length(fract(g)-.5));c+=s*uNight*(1.-k)*vec3(.7,.8,1.)*.02;}}
 if(disc){float mu=dot(d,uSun);c+=uSunCol*(smoothstep(.99985,.99993,mu)*8.+pow(max(mu,0.),900.)*.35)*step(0.,d.y);}return c;}`;
export const VS_SURF=COMMON+`
layout(location=0)in vec3 aPos;layout(location=1)in vec3 aNor;layout(location=2)in vec2 aUv;layout(location=3)in vec4 aI;layout(location=4)in vec4 aJ;
#ifdef LM
layout(location=5)in vec2 aUv2;centroid out vec2 vUv2;
#else
layout(location=6)in float aVi;uniform sampler2D uVIrr,uVDir;uniform float uVoff[2];centroid out vec4 vIrr;centroid out vec3 vDirW;
#endif
#ifdef MORPH
layout(location=7)in vec3 aPos2;layout(location=8)in vec3 aNor2;
#endif
uniform mat4 uVP,uModel;uniform float uT;uniform sampler2D uMat,uWall;uniform float uShadowPass;
out vec3 vP;centroid out vec3 vN;centroid out vec2 vUv;flat out vec4 m0,m1,m2,m3;flat out vec4 vI;flat out vec4 vJ;
void main(){vec3 p=aPos,n=aNor;
#ifdef MORPH
 p=mix(aPos,aPos2,uT);n=mix(aNor,aNor2,uT);
#endif
 p=(uModel*vec4(p,1.)).xyz;n=mat3(uModel)*n;int w=int(aI.w+.5);float ws=texelFetch(uWall,ivec2(w,0),0).r;if(w>0&&p.y>0.)p.y*=ws;
 vP=p;vN=n;vUv=aUv;vI=aI;vJ=aJ;int m=int(aI.y+.5);m0=texelFetch(uMat,ivec2(0,m),0);m1=texelFetch(uMat,ivec2(1,m),0);m2=texelFetch(uMat,ivec2(2,m),0);m3=texelFetch(uMat,ivec2(3,m),0);
#ifdef LM
 vUv2=aUv2;
#else
 int i0=int(aVi+uVoff[0]+.5),i1=int(aVi+uVoff[1]+.5);ivec2 a=ivec2(i0&2047,i0>>11),b=ivec2(i1&2047,i1>>11);vIrr=mix(texelFetch(uVIrr,a,0),texelFetch(uVIrr,b,0),uT);vec4 d=mix(texelFetch(uVDir,a,0),texelFetch(uVDir,b,0),uT);vec3 t,bb,nn=normalize(n);onb(nn,t,bb);d.xy=d.xy*2.-1.;vDirW=t*d.x+bb*d.y;
#endif
 gl_Position=uVP*vec4(p,1.);}`;
export const FS_SURF=COMMON+SKY+`
in vec3 vP;centroid in vec3 vN;centroid in vec2 vUv;flat in vec4 m0,m1,m2,m3;flat in vec4 vI;flat in vec4 vJ;
#ifdef LM
centroid in vec2 vUv2;uniform sampler2D uIrr,uDir;
#else
centroid in vec4 vIrr;centroid in vec3 vDirW;
#endif
layout(location=0)out vec4 oC;
uniform sampler2DArray uAlb,uNrm,uProbe;uniform sampler2DShadow uShadow;uniform sampler2D uPlanar,uFxT,uProbeT,uMirror,uZoneT;
uniform mat4 uSVP;uniform vec4 uMirPl;uniform vec3 uCam,uSunE,uSkyE;uniform vec4 uClip,uCutaway;uniform float uModel3,uPlanarOn,uOpenTop,uQual,uPass,uLodMax,uMirrorId,uStudio,uDim;uniform vec2 uRes,uHi;uniform vec3 uStudioDir;uniform float uSoft;
float shadow(vec3 p,vec3 n,vec3 l){float b=.012+.03*(1.-sat(dot(n,l)));vec4 s=uSVP*vec4(p+n*b,1.);vec3 c=s.xyz*.5+.5;if(c.z>1.||c.x<0.||c.y<0.||c.x>1.||c.y>1.)return 1.;c.z-=.0004;float a=ign(gl_FragCoord.xy)*6.2832,r=uSoft;float t=0.;int N=uQual>1.5?24:uQual>.5?12:6;
 for(int i=0;i<N;i++){float q=sqrt((float(i)+.5)/float(N)),h=float(i)*2.399963+a;t+=texture(uShadow,vec3(c.xy+vec2(cos(h),sin(h))*q*r,c.z));}return t/float(N);}
vec3 probeS(int id,vec3 p,vec3 r,float lod){vec4 c=texelFetch(uProbeT,ivec2(0,id),0),a=texelFetch(uProbeT,ivec2(1,id),0),b=texelFetch(uProbeT,ivec2(2,id),0);vec3 rr=r;if(c.w>.5){vec3 q=clamp(p,a.xyz+.01,b.xyz-.01);vec3 t1=(b.xyz-q)/r,t0=(a.xyz-q)/r;vec3 m=max(t0,t1);float t=min(m.x,min(m.y,m.z));rr=q+r*t-c.xyz;}
 return textureLod(uProbe,vec3(octE(normalize(rr)),float(id)),lod).rgb;}
void main(){

#ifdef CUT
 if(vP.y>uCutaway.x)discard;
#endif
 int kind=int(m3.x+.5),pat=int(m2.y+.5),cls=int(vJ.x+.5);vec3 N=normalize(vN),V=normalize(uCam-vP);float dist=length(uCam-vP);
 if(!gl_FrontFacing){ if(uCutaway.x<50.&&cls!=10&&m2.w<.01){oC=vec4(mix(vec3(.020,.018,.017),vec3(.055,.052,.050),uModel3),1.);return;} N=-N; }
 // ---- material
 vec2 u=vUv*m1.w,dx=dFdx(u),dy=dFdy(u);vec4 al;vec3 nt;float tone=1.,groutA=0.;vec2 fw=fwidth(vUv);
 if(pat==1||pat==2||pat==3){vec2 S=pat==1?vec2(.6,1.2):pat==2?vec2(1.7,.142):vec2(.10);if(pat==1&&abs(N.y)<.5)S=vec2(1.2,.6);vec2 q=vUv/S;if(pat==2)q.x+=h12(vec2(floor(q.y),3.))*.93+floor(q.y)*.37;vec2 ce=floor(q),f=(q-ce)*S;vec2 e=min(f,S-f);float g=pat==1?.0015:pat==2?.0007:.0016;vec2 af=max(fw,vec2(1e-5));vec2 k=smoothstep(g-af*.75,g+af*.75,e);groutA=1.-min(k.x,k.y);groutA*=sat(g*3./max(max(af.x,af.y),1e-5));
  vec2 r=h22(ce+m0.w*7.);u+=r*vec2(3.1,5.7);tone=pat==1?.985+.03*r.x:pat==2?.86+.26*r.x:.84+.30*r.y;al=textureGrad(uAlb,vec3(u,m0.w),dx,dy);nt=textureGrad(uNrm,vec3(u,m0.w),dx,dy).xyz;if(pat==3)nt.xy+=(h22(ce*1.7+3.)-.5)*.055*sat(.02/max(af.x,.0001)*.1);}
 else{al=texture(uAlb,vec3(u,m0.w));nt=texture(uNrm,vec3(u,m0.w)).xyz;}
 vec3 base=al.rgb*m0.rgb*tone;if(cls==11)base=vec3(.16,.145,.13);float rough=clamp(nt.z*m1.x,.03,1.),metal=m1.y;
 if(groutA>0.){base=mix(base,base*(pat==3?.62:pat==1?.36:.45),groutA);rough=mix(rough,.85,groutA);}
 vec2 nx=(nt.xy*2.-1.)*m1.z;vec3 Ng=N;
 if(m1.z>0.&&uModel3<.99){vec3 q0=dFdx(vP),q1=dFdy(vP);vec2 s0=dFdx(vUv),s1=dFdy(vUv);vec3 T=q0*s1.y-q1*s0.y,B=q1*s0.x-q0*s1.x;float dt=s0.x*s1.y-s1.x*s0.y;T*=sign(dt);B*=sign(dt);T=normalize(T-N*dot(N,T)+1e-9);B=normalize(B-N*dot(N,B)+1e-9);if(abs(dt)>1e-14)N=normalize(N+(T*nx.x+B*nx.y)*(1.-uModel3));}
 if(pat==4){float q=sin(vUv.x*2.*PI/.016);N=normalize(N+vec3(q*.35)*(abs(Ng.x)>.5?vec3(0,0,1):vec3(1,0,0)));}
 float vv=max(length(fwidth(N)),0.);rough=min(1.,sqrt(rough*rough+min(vv*vv*.35,.18)));
 // ---- irradiance (already relit for the current time, lamps and curtains)
 vec4 irr;vec3 dW;
#ifdef LM
 irr=texture(uIrr,vUv2);{vec3 t,b;onb(Ng*(gl_FrontFacing?1.:-1.),t,b);vec2 d=texture(uDir,vUv2).xy*2.-1.;dW=t*d.x+b*d.y;}
#else
 irr=vIrr;dW=vDirW;
#endif
 irr=max(irr,0.);float ndir=max(.25,dot(N,Ng)+2.*dot(dW,N));vec3 E=irr.rgb*ndir;
 E+=uOpenTop*irr.a*uSkyE*.42*texelFetch(uZoneT,ivec2(int(vI.x+.5),0),0).b;
 vec3 L=uSun;float nl=dot(N,L),sh=0.;vec3 sunD=vec3(0);
 float trans=m2.w;
 if(uSunE.x+uSunE.y>1e-4&&(nl>0.||trans>0.)){sh=shadow(vP,Ng*(nl>0.?1.:-1.),L);float g=dot(Ng,L);sunD=uSunE*sh*(max(nl,0.)*smoothstep(-.02,.06,g)+trans*.55*max(-nl,0.));}
 if(cls==10){float z=texelFetch(uZoneT,ivec2(int(vI.x+.5),0),0).g;E+=uSkyE*trans*.32*z;}
 if(uOpenTop>.01&&texelFetch(uZoneT,ivec2(int(vI.x+.5),0),0).b<.5){E*=1.-.62*sat(uOpenTop*2.);sunD*=1.-.55*sat(uOpenTop*2.);}if(cls==11){E=vec3(1.6)*(1.-uOpenTop*0.)*mix(.45,1.,sat(irr.a*1.6));sunD=vec3(1.5)*sh*max(nl,0.);}
 vec3 col;
 if(uModel3<.995){
  vec3 F0=mix(vec3(.08*m2.z),base,metal),dif=base*(1.-metal);col=dif*(E+sunD);
  if(m2.x>0.){float f=pow(1.-sat(dot(N,V)),3.5);col+=m2.x*f*mix(vec3(lum(base)),base,.5)*(E+sunD)*.9;}
  float nv=sat(abs(dot(N,V))+1e-4);vec4 c0=vec4(-1,-.0275,-.572,.022),c1=vec4(1,.0425,1.04,-.04);vec4 r_=rough*c0+c1;float a4=min(r_.x*r_.x,exp2(-9.28*nv))*r_.x+r_.y;vec2 AB=vec2(-1.04,1.04)*a4+r_.zw;vec3 sp=F0*AB.x+AB.y*sat(50.*F0.g);
  vec3 R=reflect(-V,N);int pid=int(vJ.y+.5);vec3 env=vec3(0);float so=1.;
  if(uPass<.5&&pid<250){float lod=clamp((rough*1.55-.02)*uLodMax,0.,uLodMax);env=probeS(pid,vP,R,lod);vec3 pd=probeS(pid,vP,Ng,uLodMax);so=mix(sat(lum(E)*1.15/(lum(pd)+1e-4)),1.,.18+.35*(1.-rough));env*=so;}
  else if(pid>=250&&uPass<.5){env=skyCol(normalize(vec3(R.x,abs(R.y)+.02,R.z)),false)*.8;}
  else env=E*.8;
  if(uPlanarOn>.5&&vP.y<.06&&Ng.y>.9){vec2 s=gl_FragCoord.xy/uRes+N.xz*vec2(.05,-.05)*min(1.,3./dist);float lod=clamp(rough*rough*34.*min(1.,dist*.35+.25),0.,5.2);vec4 q=textureLod(uPlanar,s,lod);env=mix(env,q.rgb,sat(q.a)*smoothstep(.72,.45,rough));}
  col+=env*sp;
  if(sh>0.&&rough<.65&&nl>0.){vec3 H=normalize(L+V);float a=max(rough*rough,.004),nh=sat(dot(N,H)),d=nh*nh*(a*a-1.)+1.;float D=a*a/(PI*d*d),k=(rough+1.)*(rough+1.)/8.,Vv=.25/((nv*(1.-k)+k)*(sat(nl)*(1.-k)+k));vec3 Fr=F0+(1.-F0)*pow(1.-sat(dot(V,H)),5.);col+=min(D*Vv,40.)*Fr*nl*uSunE*sh*PI*.5;}
  if(kind==3&&uMirrorId>-.5&&abs(dot(vec4(vP,1.),uMirPl))<.02&&dot(Ng,uMirPl.xyz)>.9)col=texture(uMirror,gl_FragCoord.xy/uRes).rgb*vec3(.93,.96,.955);
 }else col=vec3(0);
 int fx=int(vI.z+.5);if(fx>0){vec4 f=texelFetch(uFxT,ivec2(fx,0),0);vec3 e=kind==2?f.rgb*f.a:vec3(0);if(kind==2){float fr=sat(abs(dot(Ng,V)));e*=mix(.55,1.,fr)*(m2.w>.1?al.rgb*.42:vec3(1.));if(m0.w<4.5&&m0.w>3.5)e*=al.rgb*.55;}col+=e*(1.-uModel3*.5);}
 // ---- architectural model treatment: plaster, limewood, frosted base
 if(uModel3>.005){vec3 w=vec3(.90,.875,.835),c=w;float gb=lum(base);
  if(cls==1){c=kind==1?(pat==2?mix(vec3(.62,.50,.375),vec3(.70,.58,.45),sat(gb*1.6)):vec3(.79,.775,.745)*(.93+.10*sat(gb*1.3))):w*.9;c*=1.-groutA*.22;}
  else if(cls==0||cls==2)c=w;else if(cls==5)c=vec3(.80,.785,.755);else if(cls==7)c=vec3(.60,.585,.56);else if(cls==6)c=vec3(.74,.725,.70);
  else if(cls==3||cls==4){vec3 g=mix(vec3(gb),base,.42);c=mix(vec3(.60,.475,.345),vec3(.80,.74,.655),smoothstep(.02,.65,gb));c=mix(c,g*1.1+.12,.38);}
  else if(cls==10)c=vec3(.88,.875,.86);
  float ao=irr.a;vec3 Ls=uStudioDir;float n2=dot(Ng,Ls),s2=n2>0.?shadow(vP,Ng,Ls):0.;vec3 li=vec3(1.0,.95,.88)*max(n2,0.)*s2*1.05+vec3(.93,.94,.96)*ao*(.92+.18*Ng.y)+vec3(1.,.93,.85)*.17;if(cls==2)li=vec3(1.,.97,.93)*(Ng.y<-.5?.80:.62)*(.55+.45*sat(ao*3.+.3));if(cls==11)c=vec3(.36,.335,.305);
  if(fx>0&&kind==2)li+=.8*texelFetch(uFxT,ivec2(fx,0),0).w*.02;float rim=pow(1.-sat(dot(Ng,V)),4.)*.05;col=mix(col,c*li+rim*ao,uModel3);}
 if(uHi.x>-.5&&abs(vI.x-uHi.x)<.5&&cls==1)col+=vec3(.95,.55,.22)*uHi.y*(.35+lum(col)*.4);
 oC=vec4(min(col,vec3(60.)),1.);}`;
export const FS_GLASS=COMMON+SKY+`
in vec3 vP;centroid in vec3 vN;centroid in vec2 vUv;flat in vec4 m0,m1,m2,m3;flat in vec4 vI;flat in vec4 vJ;centroid in vec4 vIrr;centroid in vec3 vDirW;out vec4 oC;
uniform sampler2DArray uProbe;uniform sampler2D uProbeT;uniform vec3 uCam,uSkyE;uniform vec4 uClip,uCutaway;uniform float uModel3,uLodMax,uPass;
// what a pane mirrors outdoors: sky above the roof line, hazy facades below it
vec3 outs(vec3 R){vec3 s=skyCol(normalize(vec3(R.x,abs(R.y)+.01,R.z)),false);float a=atan(R.z,R.x)*9.;float top=.10+.16*vn(vec2(floor(a*1.7),3.))*vn(vec2(floor(a*.6),7.));return mix(uHaze*mix(.34,.10,uNight)*(.8+.4*vn(vec2(floor(a*1.7),11.))),s,smoothstep(top-.012,top+.012,R.y));}
void main(){
#ifdef CUT
if(vP.y>uCutaway.x)discard;
#endif
vec3 N=normalize(vN),V=normalize(uCam-vP);if(dot(N,V)<0.)N=-N;int pat=int(m2.y+.5);bool fl=pat==4;if(fl){float q=sin(vUv.x*2.*PI/.016);N=normalize(N+q*.3*(abs(N.x)>.5?vec3(0,0,1):vec3(1,0,0)));}float f=.04+.96*pow(1.-sat(dot(N,V)),5.);f=min(1.,f*1.6);vec3 R=reflect(-V,N);vec3 e;int id=int(vJ.y+.5);
 if(id<250){vec4 c=texelFetch(uProbeT,ivec2(0,id),0),a=texelFetch(uProbeT,ivec2(1,id),0),b=texelFetch(uProbeT,ivec2(2,id),0);bool in_=all(greaterThan(uCam,a.xyz-.6))&&all(lessThan(uCam,b.xyz+.6));if(in_){vec3 q=clamp(vP,a.xyz+.02,b.xyz-.02);vec3 m=max((b.xyz-q)/R,(a.xyz-q)/R);R=q+R*min(m.x,min(m.y,m.z))-c.xyz;e=textureLod(uProbe,vec3(octE(normalize(R)),float(id)),fl?2.:.6).rgb;}else e=outs(R);}else e=outs(R);
 vec3 tint=m0.rgb;float body=fl?.38:lum(tint)<.35?.55:.045;vec3 c=e*f+tint*body*(fl?(uSkyE*.35+vIrr.rgb*.6):vIrr.rgb*.25);float a=sat(f*.75+body);if(uModel3>0.){vec3 g=vec3(.62,.72,.76);c=mix(c,g*.95*.30+f*.25,uModel3);a=mix(a,.30+f*.3,uModel3);}oC=vec4(c,a);}`;
export const VS_DEPTH=`layout(location=0)in vec3 aPos;layout(location=3)in vec4 aI;layout(location=4)in vec4 aJ;
#ifdef MORPH
layout(location=7)in vec3 aPos2;
#endif
uniform mat4 uVP,uModel;uniform float uT,uNoCeil;uniform sampler2D uWall;
void main(){vec3 p=aPos;
#ifdef MORPH
p=mix(aPos,aPos2,uT);
#endif
p=(uModel*vec4(p,1.)).xyz;int w=int(aI.w+.5);float ws=texelFetch(uWall,ivec2(w,0),0).r;if(w>0&&p.y>0.)p.y*=ws;gl_Position=uVP*vec4(p,1.);if(uNoCeil>.5&&aJ.x>1.5&&aJ.x<2.5)gl_Position=vec4(2.,2.,2.,1.);}`;
export const FS_DEPTH='void main(){}';
// relight: combine the baked groups into one irradiance target
export const FS_RELIGHT=COMMON+`in vec2 uv;layout(location=0)out vec4 oI;layout(location=1)out vec4 oD;uniform sampler2DArray uHiT,uLoT;uniform sampler2D uZone,uSlotT,uZoneT,uScaleT;uniform vec3 uSkyE,uSunE2;uniform float uW[8];uniform float uVtx;
void main(){ivec2 p=ivec2(gl_FragCoord.xy);int z=int(texelFetch(uZone,p,0).r*255.+.5);if(z==255){oI=vec4(0);oD=vec4(.5);return;}
 #define L(i) (uVtx>.5?texelFetch(uLoT,ivec3(p,i),0):texture(uLoT,vec3(uv,float(i))))
 #define H(i) texelFetch(uHiT,ivec3(p,i),0)
 vec4 zs=texelFetch(uZoneT,ivec2(z,0),0);vec4 s=H(0);float ss=texelFetch(uScaleT,ivec2(0,z),0).r;vec3 sky=s.rgb*s.rgb*ss;float ao=s.a*s.a*1.3;
 vec4 a=L(0),b=L(1);a*=a;b*=b;float si=0.;for(int k=0;k<4;k++){si+=a[k]*uW[k]*texelFetch(uScaleT,ivec2(4+k,z),0).r;si+=b[k]*uW[4+k]*texelFetch(uScaleT,ivec2(8+k,z),0).r;}
 vec3 n=vec3(0);for(int j=0;j<3;j++){vec4 q=H(1+j);q*=q;for(int k=0;k<4;k++)n+=q[k]*texelFetch(uSlotT,ivec2(j*4+k,z),0).rgb;}
 vec4 c=L(2);vec4 d=L(3);float mc=max(max(c.r,c.g),max(c.b,.001));vec3 ch=c.rgb/mc;n*=mix(vec3(1),ch/max(lum(ch),.05),.62);
 vec3 skc=sky/max(lum(sky),1e-5);vec3 day=(sky*uSkyE+si*mix(vec3(1),skc,.8)*uSunE2)*zs.r+uSkyE*zs.b*sky.g*.0;float ld=lum(day),ln=lum(n);
 oI=vec4(day+n,ao);vec2 dd=vec2(c.a,d.r),dn=d.gb;oD=vec4((dd*ld+dn*ln)/max(ld+ln,1e-6),0.,1.);}`;
export const FS_OCTA=COMMON+`in vec2 uv;out vec4 o;uniform sampler2D uF0,uF1,uF2,uF3,uF4,uF5;
void main(){vec3 d=octD(uv);vec3 a=abs(d);vec2 q;vec3 c;if(a.x>=a.y&&a.x>=a.z){if(d.x>0.){q=vec2(d.z,d.y)/a.x;c=texture(uF0,q*.5+.5).rgb;}else{q=vec2(-d.z,d.y)/a.x;c=texture(uF1,q*.5+.5).rgb;}}else if(a.y>=a.z){if(d.y>0.){q=vec2(d.x,d.z)/a.y;c=texture(uF2,q*.5+.5).rgb;}else{q=vec2(d.x,-d.z)/a.y;c=texture(uF3,q*.5+.5).rgb;}}else{if(d.z>0.){q=vec2(-d.x,d.y)/a.z;c=texture(uF4,q*.5+.5).rgb;}else{q=vec2(d.x,d.y)/a.z;c=texture(uF5,q*.5+.5).rgb;}}o=vec4(min(c,vec3(30.)),1.);}`;
export const FS_OCTBLUR=COMMON+`in vec2 uv;out vec4 o;uniform sampler2DArray uSrc;uniform float uLayer,uLod,uR;
void main(){vec3 n=octD(uv),t,b;onb(n,t,b);vec3 s=vec3(0);float w=0.;for(int i=0;i<24;i++){float q=sqrt((float(i)+.5)/24.)*uR,a=float(i)*2.399963;vec3 d=normalize(n+t*cos(a)*q+b*sin(a)*q);float k=max(dot(n,d),0.);s+=min(textureLod(uSrc,vec3(octE(d),uLayer),uLod).rgb,vec3(20.))*k;w+=k;}o=vec4(s/w,1.);}`;
export const VS_CITY=COMMON+`layout(location=0)in vec3 aPos;layout(location=1)in vec3 aNor;layout(location=5)in vec4 aA;layout(location=6)in vec4 aB;uniform mat4 uVP;out vec3 vP;out vec3 vN;out vec3 vL;flat out vec4 vB;flat out vec3 vS;void main(){vec3 s=vec3(aA.z,aB.x,aA.w);vec3 p=aPos*s;float c=cos(aB.y),q=sin(aB.y);vec3 r=vec3(c*p.x+q*p.z,p.y,-q*p.x+c*p.z);vP=r+vec3(aA.x,-62.,aA.y);vN=vec3(c*aNor.x+q*aNor.z,aNor.y,-q*aNor.x+c*aNor.z);vL=vec3(abs(aNor.x)>.5?p.z:p.x,p.y,abs(aNor.x)>.5?1.:0.);vB=aB;vS=s;gl_Position=uVP*vec4(vP,1.);}`;
export const FS_CITY=COMMON+SKY+`in vec3 vP;in vec3 vN;in vec3 vL;flat in vec4 vB;flat in vec3 vS;out vec4 o;uniform vec3 uCam,uSunE,uSkyE;uniform vec4 uClip;
void main(){vec3 N=normalize(vN);float d=length(vP-uCam);vec3 wall=mix(vec3(.62,.59,.55),mix(vec3(.70,.55,.44),vec3(.42,.45,.48),fract(vB.z*7.3)),fract(vB.z*3.7)*.75);wall*=.62+.45*fract(vB.z*13.1);vec3 e=vec3(0);float win=0.;
 float glz=0.;if(vB.w<.5&&abs(N.y)<.5){ // facades: ribbon windows, punched windows with balcony stacks, or curtain wall; floors every 3.1 m
  float st=fract(vB.z*9.7),bw=st<.35?1.5:1.7+1.9*fract(vB.z*5.1);vec2 g=vec2(vL.x/bw,vL.y/3.1),f=fract(g),i=floor(g),fw=max(fwidth(g),1e-4);float fade=sat(1.2-max(fw.x,fw.y)*1.7);vec2 lo=st<.35?vec2(.04,.34):st<.75?vec2(.15,.28):vec2(.035,.10),hi=st<.35?vec2(.96,.88):st<.75?vec2(.85,.86):vec2(.965,.93);
  vec2 k=smoothstep(lo-fw,lo+fw,f)*(1.-smoothstep(hi-fw,hi+fw,f));float av=(hi.x-lo.x)*(hi.y-lo.y);win=mix(av,k.x*k.y,fade);
  float col=mod(i.x+floor(fract(vB.z*23.)*4.),4.),bal=(st>=.35&&st<.75&&col<1.)?1.:0.;float r=h12(i+vB.zz*91.+vL.z*17.),r2=fract(r*57.);
  float edge=smoothstep(.06+fw.y,.06,f.y)*fade;wall*=mix(1.,1.14,edge);wall*=1.-.30*fade*smoothstep(.0,.16,.16-abs(f.y-hi.y-.04))*(st<.75?1.:0.);                              // slab edge and the shade under it
  if(bal>.5){float rail=smoothstep(.07,.09,f.y)*(1.-smoothstep(.36,.38,f.y));wall*=mix(1.,.52,fade*(1.-edge)*(1.-rail*.75));win*=mix(1.,1.-rail*.65,fade);}
  float blind=step(.52,r2)*fade*smoothstep(hi.y-(.12+.5*fract(r2*7.))*(hi.y-lo.y)-fw.y,hi.y-(.12+.5*fract(r2*7.))*(hi.y-lo.y)+fw.y,f.y);                                          // blinds pulled to different heights
  wall=mix(wall,vec3(.60,.57,.52)*(.7+.4*r2),blind*win*.75);glz=win*(1.-blind*.75);
  float on=mix(.30,step(.66,r),fade);e=uNight*on*mix(vec3(1.,.60,.27),vec3(.85,.9,1.),step(.90,fract(r*37.)))*(.30+.75*fract(r*11.))*win*(1.-.45*blind)*.55;win=glz;
  wall*=.94+.10*vn(vec2(vL.x*.35,vL.y*.09)+vB.z*40.);}
 vec3 li=uSkyE*(.34+.30*N.y)+uSunE*max(dot(N,uSun),0.)*.52;if(vB.w>.5&&vB.w<1.5){wall=mix(vec3(.055,.105,.035),vec3(.13,.19,.06),fract(vB.z*5.)*.6+.4*vn(vP.xz*1.7+vP.y*1.3));li*=.45+.55*sat(N.y*.6+.5);}
 if(vB.w>1.5){wall=vec3(.24,.235,.23);vec2 q=vP.xz/9.;float rd=smoothstep(.06,.02,abs(fract(vP.x/78.)-.5))+smoothstep(.06,.02,abs(fract(vP.z/64.)-.5));wall=mix(mix(vec3(.17,.20,.12),vec3(.30,.28,.25),step(.5,vn(q))),vec3(.17,.17,.18),sat(rd));e+=uNight*sat(rd)*vec3(1.,.55,.22)*(.10+.4*smoothstep(.8,1.,vn(vP.xz*.35)));}
 if(vB.w<.5&&N.y>.5){wall=vec3(.40,.385,.37)*(.6+.6*fract(vB.z*17.));}wall*=.60;vec3 c=wall*li;vec3 Vv=normalize(uCam-vP);vec3 R=reflect(-Vv,N);c=mix(c,skyBase(normalize(vec3(R.x,abs(R.y)+.02,R.z)))*(.10+.5*pow(1.-sat(dot(N,Vv)),3.))+uSkyE*.012,win*.88);c+=e;float fog=1.-exp(-max(d-60.,0.)*.00085);c=mix(c*mix(.55,1.,uNight),uHaze,fog*fog*.4+fog*.6);o=vec4(c,1.);}`;
export const FSV_FAR='out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,1.,1.);}';
export const FS_SKYBG=COMMON+SKY+`in vec2 uv;out vec4 o;uniform mat4 uIVP;uniform vec3 uCam;uniform float uModel3,uOrbit;uniform vec3 uBgA,uBgB;void main(){vec4 a=uIVP*vec4(uv*2.-1.,1.,1.);vec3 d=normalize(a.xyz/a.w-uCam);vec3 c=skyCol(d,true)*mix(.40,1.,uNight);if(d.y<0.)c=mix(c,uHaze,sat(-d.y*30.));float st=max(uOrbit,uModel3);if(st>0.){float r=length((uv-.5)*vec2(1.25,1.));vec3 g=mix(uBgA,uBgB,smoothstep(.0,.85,r+(.5-uv.y)*.30));c=mix(c,g,st);}o=vec4(c,0.);}`;
export const FS_GROUND=COMMON+`in vec2 uv;out vec4 o;void main(){o=vec4(0);}`;
// ------------------------------------------------ post
export const FS_AO=COMMON+`in vec2 uv;out vec4 o;uniform sampler2D uD;uniform mat4 uIP;uniform vec2 uPx;uniform vec4 uPrj;uniform float uR,uOrtho,uQual;
vec3 vp(vec2 t){float z=texture(uD,t).r;vec4 a=uIP*vec4(vec3(t,z)*2.-1.,1.);return a.xyz/a.w;}
void main(){float z=texture(uD,uv).r;if(z>=.99999){o=vec4(1,1,1,1);return;}vec3 p=vp(uv);vec3 r=vp(uv+vec2(uPx.x,0))-p,l=p-vp(uv-vec2(uPx.x,0)),t=vp(uv+vec2(0,uPx.y))-p,b=p-vp(uv-vec2(0,uPx.y));vec3 dx=abs(r.z)<abs(l.z)?r:l,dy=abs(t.z)<abs(b.z)?t:b;vec3 n=normalize(cross(dx,dy));
 float ph=ign(gl_FragCoord.xy)*PI,off=fract(ign(gl_FragCoord.yx+17.)+.37);float rad=uR*uPrj.x/(uOrtho>.5?1.:-p.z)*.5;rad=clamp(rad,uPx.y*3.,.25);vec3 V=uOrtho>.5?vec3(0,0,1):normalize(-p);float vis=0.;int S=uQual>.5?3:2,K=uQual>.5?6:4;
 for(int s=0;s<S;s++){float a=ph+PI*float(s)/float(S);vec2 d=vec2(cos(a),sin(a));vec2 h=vec2(-1.);for(int k=0;k<K;k++){float q=(float(k)+off)/float(K);q=q*q+.02;vec2 e=d*q*rad*vec2(uPx.x/uPx.y,1.);for(int j=0;j<2;j++){vec3 w=vp(uv+(j==0?e:-e))-p;float L=length(w);float c=dot(w/L,V);float f=sat(1.-L/uR);h[j]=max(h[j],mix(-1.,c,f*f*(3.-2.*f)*1.0));}}
  vec3 dv=vec3(d,0.),ax=normalize(cross(dv,V)),pn=n-ax*dot(n,ax),od=dv-V*dot(dv,V);float pl=length(pn)+1e-5,cn=clamp(dot(pn,V)/pl,-1.,1.),g=sign(dot(od,pn))*acos(cn);
  float h0=g+max(-acos(h.y)-g,-PI*.5),h1=g+min(acos(h.x)-g,PI*.5);vis+=pl*.25*((cn+2.*h0*sin(g)-cos(2.*h0-g))+(cn+2.*h1*sin(g)-cos(2.*h1-g)));}
 vis=sat(vis/float(S));o=vec4(pow(vis,1.15),0,0,1);}`;
export const FS_BLUR=COMMON+`in vec2 uv;out vec4 o;uniform sampler2D uT0,uD;uniform vec2 uDir;uniform vec2 uNF;float lz(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}
void main(){float z=lz(texture(uD,uv).r);vec4 s=texture(uT0,uv)*1.;float w=1.;for(int i=1;i<=4;i++)for(int j=-1;j<=1;j+=2){vec2 t=uv+uDir*float(i*j);float q=lz(texture(uD,t).r);float k=exp(-float(i*i)*.12)*exp(-abs(q-z)/(z*.02+.01));s+=texture(uT0,t)*k;w+=k;}o=s/w;}`;
export const FS_VOL=COMMON+`in vec2 uv;out vec4 o;uniform sampler2D uD;uniform sampler2DShadow uShadow;uniform mat4 uIVP,uSVP;uniform vec3 uCam,uSun,uSunE;uniform float uDens;
void main(){float z=texture(uD,uv).r;vec4 a=uIVP*vec4(vec3(uv,min(z,.99995))*2.-1.,1.);vec3 p=a.xyz/a.w,d=p-uCam;float L=min(length(d),16.);d=normalize(d);float s=0.,j=ign(gl_FragCoord.xy);const int N=20;for(int i=0;i<N;i++){vec3 q=uCam+d*L*(float(i)+j)/float(N);if(q.y>2.86||q.y<0.)continue;vec3 c=(uSVP*vec4(q,1.)).xyz*.5+.5;s+=texture(uShadow,vec3(c.xy,c.z-.0005));}float mu=dot(d,uSun),g=.55;float ph=(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.25;o=vec4(uSunE*s/float(N)*L*uDens*(.35+ph),1.);}`;
export const FS_DOWN=COMMON+`in vec2 uv;out vec4 o;uniform sampler2D uT0;uniform vec2 uPx;uniform float uFirst;void main(){vec2 p=uPx;vec4 s=texture(uT0,uv)*4.;s+=texture(uT0,uv+p)+texture(uT0,uv-p)+texture(uT0,uv+vec2(p.x,-p.y))+texture(uT0,uv+vec2(-p.x,p.y));s/=8.;if(uFirst>.5)s=min(s,vec4(24.))/(1.+lum(min(s.rgb,vec3(24.)))*.035);o=max(s,vec4(0));}`;
export const FS_UP=COMMON+`in vec2 uv;out vec4 o;uniform sampler2D uT0;uniform vec2 uPx;uniform float uK;void main(){vec2 p=uPx;vec4 s=(texture(uT0,uv+vec2(p.x,0)*2.)+texture(uT0,uv-vec2(p.x,0)*2.)+texture(uT0,uv+vec2(0,p.y)*2.)+texture(uT0,uv-vec2(0,p.y)*2.)+2.*(texture(uT0,uv+p)+texture(uT0,uv-p)+texture(uT0,uv+vec2(p.x,-p.y))+texture(uT0,uv+vec2(-p.x,p.y))))/12.;o=s*uK;}`;
export const FS_EXPO=COMMON+`in vec2 uv;out vec4 o;uniform sampler2D uT0,uPrev;uniform float uRate,uTarget,uMin,uMax,uLod;void main(){float s=0.,w=0.;for(int y=0;y<8;y++)for(int x=0;x<12;x++){vec2 p=(vec2(x,y)+.5)/vec2(12.,8.);float k=exp(-dot(p-.5,p-.5)*3.2);float l=lum(textureLod(uT0,p,0.).rgb);s+=log(clamp(l,.002,2.2))*k;w+=k;}float e=clamp(uTarget/exp(s/w),uMin,uMax);float q=texelFetch(uPrev,ivec2(0),0).r;if(!(q>0.))q=e;o=vec4(exp(mix(log(q),log(e),uRate)),0,0,1);}`;
// depth of field at half resolution: 1) colour + blur amount, 2) small disc gather that ignores samples sharper than their distance
export const FS_DOFA=COMMON+`in vec2 uv;out vec4 o;uniform sampler2D uT0,uD;uniform vec2 uNF;uniform float uFocus,uDof;float lz(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}
void main(){float z=lz(texture(uD,uv).r);o=vec4(min(texture(uT0,uv).rgb,vec3(12.)),sat((abs(z-uFocus)-uFocus*.35)/max(z,.4))*uDof);}`;
export const FS_DOFB=COMMON+`in vec2 uv;out vec4 o;uniform sampler2D uT0;uniform vec2 uR;void main(){vec4 c=texture(uT0,uv);vec3 s=c.rgb;float w=1.;for(int i=0;i<12;i++){float q=sqrt((float(i)+.5)/12.),a=float(i)*2.399963;vec4 t=texture(uT0,uv+vec2(cos(a),sin(a))*q*c.a*uR);float k=smoothstep(0.,.5,t.a/max(c.a*q,.01));s+=t.rgb*k;w+=k;}o=vec4(s/w,c.a);}`;
export const FS_FINAL=COMMON+`in vec2 uv;out vec4 o;uniform sampler2D uC,uA,uV,uB,uE,uD,uDf;uniform vec2 uPx,uRes,uNF;uniform float uModel3,uCine,uTime,uAO,uBloom,uFocus,uDof,uGrain,uExpo,uSharp,uOut,uFade;uniform vec3 uTintC;
float lz(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}
vec3 agx(vec3 v){v=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104)*v;v=clamp((log2(max(v,1e-10))+12.47393)/(4.026069+12.47393),0.,1.);vec3 x2=v*v,x4=x2*x2;return 15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;}
vec3 agxEotf(vec3 v){v=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116)*v;return v;}
vec3 look(vec3 c,vec3 sl,vec3 of,vec3 pw,float s){float l=lum(c);c=pow(max(c*sl+of,0.),pw);l=lum(c);return l+s*(c-l);}
vec3 scene(vec2 t){vec3 c=texture(uC,t).rgb;return c;}
void main(){vec2 t=uv;vec3 c=scene(t);float d=texture(uD,t).r;
 if(uSharp>0.){vec3 n=scene(t+vec2(0,uPx.y)),s=scene(t-vec2(0,uPx.y)),e=scene(t+vec2(uPx.x,0)),w=scene(t-vec2(uPx.x,0));vec3 a=(n+s+e+w)*.25;vec3 k=c/(1.+c)-a/(1.+a);c=max(c*(1.+uSharp*clamp(k,-.25,.25)),0.);}
 if(uDof>0.){float z=lz(d),co=sat((abs(z-uFocus)-uFocus*.35)/max(z,.4))*uDof;if(co>.02){vec4 q=texture(uDf,t);c=mix(c,q.rgb,smoothstep(.02,.16,co));}}
 float ao=mix(1.,texture(uA,t).r,uAO);c*=mix(vec3(ao),pow(vec3(ao),vec3(.86,.94,1.)),.6);
 vec3 v=texture(uV,t).rgb;c+=v;c=mix(c,texture(uB,t).rgb,uBloom);float ex=texelFetch(uE,ivec2(0),0).r*uExpo;c*=ex;
 vec3 g=agxEotf(look(agx(c*1.50),vec3(1.05,1.038,1.025),vec3(0),vec3(1.42,1.425,1.44),1.14));
 vec3 q=agxEotf(look(agx(c*1.30),vec3(1.02,1.,.985),vec3(-.004,-.001,.006),vec3(1.60,1.57,1.50),1.10));float ql=lum(q);q=mix(q,q*mix(vec3(.72,.98,1.16),vec3(1.03,1.0,.95),smoothstep(.02,.50,ql)),.75);
 vec3 m=1.-exp(-c*1.18);m=pow(m,vec3(1.04));m=mix(vec3(lum(m)),m,1.04);
 vec3 dsp=pow(max(mix(g,q,uCine),0.),vec3(1.));vec3 md=pow(max(m,0.),vec3(1./2.2));dsp=mix(dsp,md,uModel3);
 float vg=length((uv-.5)*vec2(1.,.82));dsp*=1.-mix(.10,.46,uCine)*(1.-uModel3*.75)*smoothstep(.36,.86,vg);
 float gr=(h12(gl_FragCoord.xy+fract(uTime)*417.)+h12(gl_FragCoord.yx+fract(uTime*1.7)*311.)-1.);dsp+=gr*(uGrain*uCine*(1.-dsp)*.75+1./255.);
 o=vec4(dsp*(1.-uFade),1.);}`;
export const FS_COPY=`in vec2 uv;out vec4 o;uniform sampler2D uT0;void main(){o=texture(uT0,uv);}`;
export const VS_LINE=`layout(location=0)in vec3 aPos;layout(location=2)in vec2 aUv;uniform mat4 uVP;out vec2 vUv;out vec3 vP;void main(){vUv=aUv;vP=aPos;gl_Position=uVP*vec4(aPos,1.);}`;
export const FS_LINE=`in vec2 vUv;in vec3 vP;out vec4 o;uniform vec4 uCol;void main(){o=uCol;}`;
export const FS_PLAN=`in vec2 vUv;in vec3 vP;out vec4 o;uniform sampler2D uT0;uniform float uOp,uSwipe,uGain;uniform vec2 uRes;void main(){if(gl_FragCoord.x/uRes.x>uSwipe)discard;vec3 c=texture(uT0,vUv).rgb;c=pow(c,vec3(2.2))*uGain;o=vec4(c,uOp);}`;
export const VS_CAP=`layout(location=0)in vec3 aPos;uniform mat4 uVP;uniform float uY;uniform sampler2D uWall;layout(location=3)in vec4 aI;void main(){vec3 p=aPos;int w=int(aI.w+.5);float ws=texelFetch(uWall,ivec2(w,0),0).r;float y0=aI.x*.05,y1=aI.y*.05*ws;float y=min(uY,y1);p.y=y;gl_Position=uVP*vec4(p,1.);if(uY<y0||ws<.03||(uY>=y1&&ws>.98&&y1<2.8))gl_Position=vec4(2.,2.,2.,1.);}`;
export const FS_CAP=`out vec4 o;uniform vec3 uCol;void main(){o=vec4(uCol,1.);}`;
