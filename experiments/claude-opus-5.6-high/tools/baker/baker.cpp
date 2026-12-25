// baker: global-illumination lightmap + vertex-light baker (C++17, Embree 4 ray queries, OIDN lightmap filter).
// Every quantity is baked as "G = irradiance / pi" for a separate light group, so the browser can re-light in real time:
//   sky (RGB, unit radiance dome) | model AO | 8 sun positions, INDIRECT only | NS fixture slots per zone (scalar) | chroma of fixtures | directional terms
// usage: baker scene.bin out_prefix spp_lm spp_vtx [mode]   mode: f = furnished, u = unfurnished (atlas A only)
#include <embree4/rtcore.h>
#include <OpenImageDenoise/oidn.hpp>
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cstring>
#include <vector>
#include <string>
#include <thread>
#include <atomic>
#include <algorithm>
#include <chrono>
using namespace std; typedef float F;
struct V{F x,y,z;}; static inline V operator+(V a,V b){return{a.x+b.x,a.y+b.y,a.z+b.z};} static inline V operator-(V a,V b){return{a.x-b.x,a.y-b.y,a.z-b.z};} static inline V operator*(V a,F s){return{a.x*s,a.y*s,a.z*s};} static inline V operator*(V a,V b){return{a.x*b.x,a.y*b.y,a.z*b.z};}
static inline F dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static inline V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};} static inline V nrm(V a){F l=sqrtf(dot(a,a));return a*(1/max(l,1e-12f));} static inline F lum(V a){return .2126f*a.x+.7152f*a.y+.0722f*a.z;}
const F PI=3.14159265f;
struct Rng{uint32_t s;F u(){s^=s<<13;s^=s>>17;s^=s<<5;return (s>>8)*(1.f/16777216.f);}};
static inline void onb(V n,V&t,V&b){F s=n.z>=0?1.f:-1.f,a=-1/(s+n.z),c=n.x*n.y*a;t={1+s*n.x*n.x*a,s*c,-s*n.x};b={c,s+n.y*n.y*a,-n.y};}
struct Emit{F t;V p,p1,d;F r,h,cone,lm;}; struct Win{F x0,y0,z0,x1,y1,z1,ax;};
vector<V> OV,ALB;vector<uint32_t>OF_;vector<int>OM,OFL; vector<Emit>EM;vector<int>FXR,SL;vector<Win>WN; int NZ,NS; RTCScene scn; vector<vector<int>> gtri; V SUN[8];
enum{MA=1,MF=2,MC=4,MS=8};
static F sky(V d){ if(d.y>0) return 1.f+.25f*(1-d.y)*(1-d.y); return .30f*(1-.5f*(-d.y)); }   // unit dome brighter at the horizon, city below
struct Hit{bool ok;V p,n;int m;bool back;};
static Hit trace(V o,V d,unsigned mask){ RTCRayHit r; r.ray={o.x,o.y,o.z,.0015f,d.x,d.y,d.z,0,1e6f,mask,0,0}; r.hit.geomID=RTC_INVALID_GEOMETRY_ID; r.hit.instID[0]=RTC_INVALID_GEOMETRY_ID; rtcIntersect1(scn,&r); Hit h; h.ok=r.hit.geomID!=RTC_INVALID_GEOMETRY_ID; if(!h.ok)return h; int t=gtri[r.hit.geomID][r.hit.primID]; h.p=o+d*r.ray.tfar; h.n=nrm({r.hit.Ng_x,r.hit.Ng_y,r.hit.Ng_z}); h.m=OM[t]; h.back=dot(h.n,d)>0; if(h.back){h.n=h.n*-1.f; if(OFL[t]&8)h.back=false;} return h;}
static bool occl(V o,V d,F tf,unsigned mask){ RTCRay r={o.x,o.y,o.z,.0015f,d.x,d.y,d.z,0,tf,mask,0,0}; rtcOccluded1(scn,&r); return r.tfar<0;}
struct WP{F P[32];};
static void winp(V x,V n,WP&w,F&sum){ sum=0; for(size_t i=0;i<WN.size();i++){auto&q=WN[i];V c={(q.x0+q.x1)/2,(q.y0+q.y1)/2,(q.z0+q.z1)/2};V d=c-x;F d2=dot(d,d);F A=(q.y1-q.y0)*(q.ax<.5f?q.x1-q.x0:q.z1-q.z0);F cw=fabsf(q.ax<.5f?d.z:d.x)/sqrtf(d2+1e-6f);F cn=dot(d,n)/sqrtf(d2+1e-6f);F e=sqrtf(A/(d2+A)); cn=max(cn+e*.8f,0.f); w.P[i]=cn*(cw+.02f)*A/(d2+A*.3f); sum+=w.P[i];} }
static F winpdf(V x,V d,const WP&w,F sum){ if(sum<=0)return 0; F p=0; for(size_t i=0;i<WN.size();i++){ if(w.P[i]<=0)continue; auto&q=WN[i];bool X=q.ax<.5f;F o=X?x.z:x.x,dd=X?d.z:d.x,pl=X?(q.z0+q.z1)/2:(q.x0+q.x1)/2; if(fabsf(dd)<1e-6f)continue;F t=(pl-o)/dd;if(t<=0)continue;F a=X?x.x+d.x*t:x.z+d.z*t,y=x.y+d.y*t;F a0=X?q.x0:q.z0,a1=X?q.x1:q.z1;if(a<a0||a>a1||y<q.y0||y>q.y1)continue;F A=(a1-a0)*(q.y1-q.y0);p+=w.P[i]/sum*t*t/(A*fabsf(dd));} return p;}
const int NC=4+8+16+3+6; // sky3 ao1 sun8 slots16 chroma3 dirDay3 dirNight3
struct Acc{F c[NC];F back;};
// fl: distance floor (m). Bounce vertices use a larger one: a few cm from a lamp they would only add fireflies.
static F lightG(const Emit&e,V x,V n,Rng&r,unsigned mask,V&l,F fl){
  V p; F I,wq=1;
  if(e.t==0){V t,b;onb(e.d,t,b);F a=r.u()*2*PI,q=sqrtf(r.u())*.03f;p=e.p+t*(q*cosf(a))+b*(q*sinf(a));}
  else if(e.t==1){ // equi-angular sampling along the strip removes the near-field 1/d^2 noise of coves
    V ld=e.p1-e.p;F L=sqrtf(dot(ld,ld));if(L<1e-4f)return 0;ld=ld*(1/L);F tp=dot(x-e.p,ld);V q=e.p+ld*tp-x;F D=max(sqrtf(dot(q,q)),max(.02f,fl)),a0=atanf(-tp/D),a1=atanf((L-tp)/D),t=D*tanf(a0+(a1-a0)*r.u());p=e.p+ld*(tp+t);wq=(a1-a0)*(D*D+t*t)/(D*L);}
  else if(e.t==2){F a=r.u()*2*PI;p=e.p+V{cosf(a)*e.r,(r.u()-.5f)*e.h,sinf(a)*e.r};}
  else{F z=r.u()*2-1,a=r.u()*2*PI,q=sqrtf(1-z*z);p=e.p+V{q*cosf(a),z,q*sinf(a)}*e.r;}
  V d=p-x;F d2=dot(d,d),dl=sqrtf(d2);l=d*(1/max(dl,1e-6f));F cn=dot(l,n);if(cn<=0)return 0;
  if(e.t==0){F c=-dot(l,e.d);if(c<=0)return 0;F m=logf(.5f)/logf(cosf(e.cone*PI/180));I=e.lm*(m+1)/(2*PI)*powf(c,m);}
  else if(e.t==1){F c=-dot(l,e.d);if(c<=0)return 0;I=e.lm/PI*c*wq;}
  else I=e.lm/(4*PI);
  F G=I*cn/(max(d2,max(fl*fl,e.t==1?.0012f:.012f))*PI*100.f); if(G<2e-5f)return 0; if(occl(x,l,dl-.012f,mask))return 0; return G;}
static void shade(V P,V N,int zone,int spp,unsigned mask,uint32_t seed,Acc&A,bool aoOnlyRays){
  memset(&A,0,sizeof A); Rng r{seed*2654435761u+1u}; if(!r.s)r.s=1; for(int i=0;i<4;i++)r.u(); F u0=r.u(),u1=r.u(); const int*sl=&SL[zone*NS];
  for(int s=0;s<spp;s++){ V x=P,n=N; V T={1,1,1}; V d0={0,0,0};
    for(int b=0;b<3;b++){ 
      x=x+n*.002f; F lt=lum(T);
      WP w;F sum;winp(x,n,w,sum);
      auto addSky=[&](F g,V d){A.c[0]+=T.x*g;A.c[1]+=T.y*g;A.c[2]+=T.z*g;V q=b?d0:d;F k=lt*g;A.c[31]+=q.x*k;A.c[32]+=q.y*k;A.c[33]+=q.z*k;};
      if(sum>1e-7f){ F q=r.u()*sum;size_t i=0;while(i+1<WN.size()&&q>w.P[i]){q-=w.P[i];i++;} auto&W=WN[i];bool X=W.ax<.5f;V y={X?W.x0+(W.x1-W.x0)*r.u():(W.x0+W.x1)/2,W.y0+(W.y1-W.y0)*r.u(),X?(W.z0+W.z1)/2:W.z0+(W.z1-W.z0)*r.u()};V d=nrm(y-x);F c=dot(d,n); if(c>0){F pn=winpdf(x,d,w,sum),pb=c/PI; if(pn>0&&!occl(x,d,1e6f,mask)) addSky(sky(d)*c/PI/pn*(pn/(pn+pb)),d);} }
      if(b){ for(int j=0;j<4;j++){int k=(j*2+(s&1));F c=dot(SUN[k],n);if(c>0){V sd=nrm(SUN[k]+V{r.u()-.5f,r.u()-.5f,r.u()-.5f}*.01f);if(!occl(x,sd,1e6f,mask)){F g=lt*c/PI*2;A.c[4+k]+=g;}}} }
      for(int k=0;k<NS;k++){int f=sl[k];if(f<0)continue;int o=FXR[f*2],c=FXR[f*2+1];int e=o+min(c-1,int(r.u()*c));V l;F g=lightG(EM[e],x,n,r,mask,l,b?.16f:0.f)*c;if(g>0){F q=lt*g;A.c[12+k]+=q;A.c[28]+=T.x*g;A.c[29]+=T.y*g;A.c[30]+=T.z*g;V dd=b?d0:l;A.c[34]+=dd.x*q;A.c[35]+=dd.y*q;A.c[36]+=dd.z*q;}}
      F a,q; if(b==0){a=u0+(s+.5f)*.7548776662f;q=u1+(s+.5f)*.5698402910f;a-=floorf(a);q-=floorf(q);}else{a=r.u();q=r.u();} V t,bb;onb(n,t,bb);F ph=2*PI*a,sr=sqrtf(q);V d=nrm(t*(sr*cosf(ph))+bb*(sr*sinf(ph))+n*sqrtf(max(0.f,1-q)));
      Hit h=trace(x,d,mask); if(!h.ok){F pb=max(dot(d,n),1e-6f)/PI,pn=winpdf(x,d,w,sum);addSky(sky(d)*pb/(pb+pn),d);break;}
      if(b==0){d0=d; if(h.back)A.back++;} if(h.back)break; T=T*ALB[h.m]; x=h.p;n=h.n; }
    // open-top ambient (architectural model lighting): ceilings removed, white clay bounces
    if(s%2==0){V x2=P,n2=N;F t2=1;for(int b=0;b<3;b++){x2=x2+n2*.002f;V t,bb;onb(n2,t,bb);F a=b?r.u():u0+s*.7548776662f,q=b?r.u():u1+s*.5698402910f;a-=floorf(a);q-=floorf(q);F ph=2*PI*a,sr=sqrtf(q);V d=nrm(t*(sr*cosf(ph))+bb*(sr*sinf(ph))+n2*sqrtf(max(0.f,1-q)));Hit h=trace(x2,d,mask&~(MC|MS));if(!h.ok){A.c[3]+=2*t2*(d.y>0?1.f:.45f);break;}if(h.back)break;t2*=.62f;x2=h.p;n2=h.n;}}
  }
  F k=1.f/spp;for(F&c:A.c)c*=k;A.back*=k;
  // tangent-space directional terms
  V t,b;onb(N,t,b);for(int j=0;j<2;j++){F*q=&A.c[31+3*j];V v={q[0],q[1],q[2]};F W=j?0:lum({A.c[0],A.c[1],A.c[2]});if(j)for(int i=0;i<NS;i++)W+=A.c[12+i];v=v*(1/max(W,1e-6f));F vz=max(dot(v,N),.25f);q[0]=max(-1.f,min(1.f,dot(v,t)/vz*.5f));q[1]=max(-1.f,min(1.f,dot(v,b)/vz*.5f));q[2]=0;}
}
template<class T>void rd(FILE*f,vector<T>&v,size_t n){v.resize(n);if(fread(v.data(),sizeof(T),n,f)!=n){puts("short read");exit(1);}}
int main(int n,char**v){ FILE*f=fopen(v[1],"rb");string out=v[2];int spl=atoi(v[3]),spv=atoi(v[4]);bool unf=n>5&&v[5][0]=='u'; int h[6];if(fread(h,4,6,f)!=6)return 1;NZ=h[4];NS=h[5];rd(f,OV,h[1]);rd(f,OF_,h[2]*3);rd(f,OM,h[2]);rd(f,OFL,h[2]);rd(f,ALB,h[3]);
  struct Atl{int res,n;vector<V>P,N;vector<F>U;vector<int>z;}AT[2]; for(auto&a:AT){int q[2];if(fread(q,4,2,f)!=2)return 1;a.res=q[0];a.n=q[1];rd(f,a.P,a.n*3);rd(f,a.N,a.n*3);rd(f,a.U,a.n*6);rd(f,a.z,a.n);}
  int nv;if(fread(&nv,4,1,f)!=1)return 1;vector<V>VP,VN;vector<int>VZ;rd(f,VP,nv);rd(f,VN,nv);rd(f,VZ,nv);int ne;if(fread(&ne,4,1,f)!=1)return 1;rd(f,EM,ne);int nf;if(fread(&nf,4,1,f)!=1)return 1;rd(f,FXR,nf*2);rd(f,SL,NZ*NS);int nw;if(fread(&nw,4,1,f)!=1)return 1;rd(f,WN,nw);fclose(f);
  // sun keys must match src/lighting.js : hours, plan-down = north, latitude 23.5 S, declination -8 deg
  F HR[8]={6.6f,8.f,9.5f,11.f,13.f,14.5f,16.f,17.4f};for(int i=0;i<8;i++){F la=-23.5f*PI/180,de=-8.f*PI/180,H=(HR[i]-12)*15*PI/180;F s=sinf(la)*sinf(de)+cosf(la)*cosf(de)*cosf(H);F no=cosf(la)*sinf(de)-sinf(la)*cosf(de)*cosf(H),ea=-cosf(de)*sinf(H);SUN[i]=nrm({-ea,max(s,.03f),no});}
  RTCDevice dev=rtcNewDevice("threads=2");scn=rtcNewScene(dev);rtcSetSceneBuildQuality(scn,RTC_BUILD_QUALITY_HIGH); int ms[4]={MA,MF,MC,MS};
  for(int g=0;g<4;g++){vector<int>t;for(size_t i=0;i<OM.size();i++){int fl=OFL[i];int c=(fl&8)&&!(fl&2)?3:(fl&2)?1:(fl&4)?2:0;if(c==g)t.push_back(i);} if(t.empty()){t.push_back(0);} RTCGeometry ge=rtcNewGeometry(dev,RTC_GEOMETRY_TYPE_TRIANGLE);rtcSetSharedGeometryBuffer(ge,RTC_BUFFER_TYPE_VERTEX,0,RTC_FORMAT_FLOAT3,OV.data(),0,12,OV.size());auto*ix=(uint32_t*)rtcSetNewGeometryBuffer(ge,RTC_BUFFER_TYPE_INDEX,0,RTC_FORMAT_UINT3,12,t.size());for(size_t i=0;i<t.size();i++)memcpy(ix+3*i,&OF_[3*t[i]],12);rtcSetGeometryMask(ge,ms[g]);rtcCommitGeometry(ge);rtcAttachGeometryByID(scn,ge,g);gtri.push_back(t);} rtcCommitScene(scn);
  unsigned mask=unf?(MA|MC|MS):(MA|MF|MC|MS); auto t0=chrono::steady_clock::now(); auto el=[&]{return chrono::duration<double>(chrono::steady_clock::now()-t0).count();};
  auto run=[&](size_t N,auto fn){atomic<size_t>nx{0};vector<thread>th;for(int k=0;k<2;k++)th.emplace_back([&]{for(;;){size_t i=nx.fetch_add(256);if(i>=N)break;for(size_t j=i;j<min(N,i+256);j++)fn(j);}});for(auto&t:th)t.join();};
  oidn::DeviceRef od=oidn::newDevice(oidn::DeviceType::CPU);od.set("numThreads",2);od.commit();
  for(int a=0;a<(unf?1:2);a++){auto&t=AT[a];int R=t.res;vector<int>own(R*R,-1);vector<char>pr(R*R,0);vector<V>TP(R*R),TN(R*R);
    for(int i=0;i<t.n;i++){F*U=&t.U[i*6];F x0=min({U[0],U[2],U[4]})-1,x1=max({U[0],U[2],U[4]})+1,y0=min({U[1],U[3],U[5]})-1,y1=max({U[1],U[3],U[5]})+1;F de=(U[2]-U[0])*(U[5]-U[1])-(U[4]-U[0])*(U[3]-U[1]);if(fabsf(de)<1e-9f)continue;
      for(int y=max(0,(int)y0);y<=min(R-1,(int)y1);y++)for(int x=max(0,(int)x0);x<=min(R-1,(int)x1);x++){F px=x+.5f,py=y+.5f;F b1=((px-U[0])*(U[5]-U[1])-(U[4]-U[0])*(py-U[1]))/de,b2=((U[2]-U[0])*(py-U[1])-(px-U[0])*(U[3]-U[1]))/de,b0=1-b1-b2;int p=2;
        if(b0<-1e-4f||b1<-1e-4f||b2<-1e-4f){F bd=1e9f,c0=0,c1=0,c2=0;for(int e=0;e<3;e++){int i0=e,i1=(e+1)%3;F ax=U[2*i0],ay=U[2*i0+1],bx=U[2*i1]-ax,by=U[2*i1+1]-ay;F q=((px-ax)*bx+(py-ay)*by)/max(bx*bx+by*by,1e-12f);q=max(0.f,min(1.f,q));F dx=ax+q*bx-px,dy=ay+q*by-py,dd=dx*dx+dy*dy;if(dd<bd){bd=dd;F B[3]={0,0,0};B[i0]=1-q;B[i1]=q;c0=B[0];c1=B[1];c2=B[2];}}if(bd>1.2f)continue;p=1;b0=c0;b1=c1;b2=c2;}
        int k=y*R+x;if(pr[k]>=p)continue;pr[k]=p;own[k]=i;V*P=&t.P[i*3];V*Nn=&t.N[i*3];V c=(P[0]+P[1]+P[2])*(1/3.f);V q=P[0]*b0+P[1]*b1+P[2]*b2;if(p==1)q=q+(c-q)*.02f;TP[k]=q;TN[k]=nrm(Nn[0]*b0+Nn[1]*b1+Nn[2]*b2);}}
    vector<int>L;for(int k=0;k<R*R;k++)if(own[k]>=0)L.push_back(k);vector<F>B((size_t)R*R*NC,0.f);vector<char>ok(R*R,0);
    run(L.size(),[&](size_t j){int k=L[j];Acc A;shade(TP[k],TN[k],t.z[own[k]],a==0&&!unf?spl*2:spl,mask,k*7+a*13+1,A,false);if(A.back<.35f){ok[k]=1;memcpy(&B[(size_t)k*NC],A.c,sizeof A.c);}else ok[k]=2;});
    printf("atlas %c%s: %zu texels %.0fs\n",'A'+a,unf?" unfurnished":"",L.size(),el());fflush(stdout);
    // dilate (6 rings) so filtering and bilinear lookups never touch empty texels
    for(int it=0;it<6;it++){vector<int>ad;for(int k=0;k<R*R;k++)if(ok[k]!=1){int x=k%R,y=k/R,c=0;F s[NC]={0};for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){int X=x+dx,Y=y+dy;if(X<0||Y<0||X>=R||Y>=R)continue;int q=Y*R+X;if(ok[q]==1){c++;for(int i=0;i<NC;i++)s[i]+=B[(size_t)q*NC+i];}}if(c){for(int i=0;i<NC;i++)B[(size_t)k*NC+i]=s[i]/c;ad.push_back(k);}}for(int k:ad)ok[k]=1;}
    if(spl>=8){vector<F>I(R*R*3),O(R*R*3); auto dn=[&](int c0,int c1,int c2,bool dir){for(int k=0;k<R*R;k++){F*b=&B[(size_t)k*NC];I[3*k]=b[c0];I[3*k+1]=b[c1];I[3*k+2]=b[c2];if(dir)for(int i=0;i<3;i++)I[3*k+i]=I[3*k+i]*.5f+.5f;}
        oidn::FilterRef fl=od.newFilter("RTLightmap");fl.setImage("color",I.data(),oidn::Format::Float3,R,R);fl.setImage("output",O.data(),oidn::Format::Float3,R,R);fl.set("directional",dir);fl.commit();fl.execute();const char*er;if(od.getError(er)!=oidn::Error::None)printf("oidn %s\n",er);
        for(int k=0;k<R*R;k++){F*b=&B[(size_t)k*NC];F o[3]={O[3*k],O[3*k+1],O[3*k+2]};if(dir)for(F&q:o)q=q*2-1;b[c0]=o[0];b[c1]=o[1];b[c2]=o[2];}};
      dn(0,1,2,false);dn(4,5,6,false);dn(7,8,9,false);dn(10,11,3,false);for(int s=0;s<NS;s+=3)dn(12+s,12+min(s+1,NS-1),12+min(s+2,NS-1),false);dn(28,29,30,false);dn(31,32,33,true);dn(34,35,36,true);}
    printf("  denoised %.0fs\n",el());fflush(stdout);
    FILE*o=fopen((out+(a?"_B":"_A")+(unf?"u":"")+".f32").c_str(),"wb");fwrite(B.data(),4,B.size(),o);fclose(o);vector<unsigned char>zm(R*R,255);for(int k=0;k<R*R;k++)if(own[k]>=0)zm[k]=t.z[own[k]];o=fopen((out+(a?"_B":"_A")+".zone").c_str(),"wb");fwrite(zm.data(),1,zm.size(),o);fclose(o);}
  if(!unf){vector<F>B((size_t)nv*(NC+1));run(nv,[&](size_t j){Acc A;shade(VP[j],nrm(VN[j]),VZ[j],spv,mask,j*11+3,A,false);memcpy(&B[j*(NC+1)],A.c,sizeof A.c);B[j*(NC+1)+NC]=A.back;});FILE*o=fopen((out+"_V.f32").c_str(),"wb");fwrite(B.data(),4,B.size(),o);fclose(o);printf("vertices %d %.0fs\n",nv,el());}
}
