// Camera scout: ranks viewpoints for every room by tracing small depth/material images against the same geometry the light baker uses.
// usage: viewfinder build/scene.bin rooms.txt > poses.txt     rooms.txt: "id ceiling n x z x z ..."
#include <embree4/rtcore.h>
#include <cstdio>
#include <vector>
#include <string>
#include <cmath>
#include <algorithm>
#include <map>
using namespace std; typedef float F; struct V{F x,y,z;}; static V sub(V a,V b){return{a.x-b.x,a.y-b.y,a.z-b.z};} static V crs(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
template<class T>static void rd(FILE*f,vector<T>&v,size_t n){v.resize(n);if(fread(v.data(),sizeof(T),n,f)!=n)exit(1);}
int main(int,char**a){ FILE*f=fopen(a[1],"rb");int h[6];if(fread(h,4,6,f)!=6)return 1;vector<V>P;vector<unsigned>I;vector<int>M,L;rd(f,P,h[1]);rd(f,I,h[2]*3);rd(f,M,h[2]);rd(f,L,h[2]);fclose(f);
  RTCDevice dv=rtcNewDevice(0);RTCScene sc=rtcNewScene(dv);RTCGeometry g=rtcNewGeometry(dv,RTC_GEOMETRY_TYPE_TRIANGLE);V*vp=(V*)rtcSetNewGeometryBuffer(g,RTC_BUFFER_TYPE_VERTEX,0,RTC_FORMAT_FLOAT3,12,P.size()+1);copy(P.begin(),P.end(),vp);unsigned*ip=(unsigned*)rtcSetNewGeometryBuffer(g,RTC_BUFFER_TYPE_INDEX,0,RTC_FORMAT_UINT3,12,h[2]);copy(I.begin(),I.end(),ip);rtcCommitGeometry(g);rtcAttachGeometry(sc,g);rtcCommitScene(sc);
  auto shoot=[&](V o,V d,int&m,V&n){RTCRayHit r{};r.ray.org_x=o.x;r.ray.org_y=o.y;r.ray.org_z=o.z;r.ray.dir_x=d.x;r.ray.dir_y=d.y;r.ray.dir_z=d.z;r.ray.tnear=.001f;r.ray.tfar=60;r.ray.mask=-1;r.hit.geomID=RTC_INVALID_GEOMETRY_ID;rtcIntersect1(sc,&r);if(r.hit.geomID==RTC_INVALID_GEOMETRY_ID){m=-1;return 60.f;}unsigned t=r.hit.primID;m=M[t];n={r.hit.Ng_x,r.hit.Ng_y,r.hit.Ng_z};F l=sqrtf(n.x*n.x+n.y*n.y+n.z*n.z)+1e-9f;n={n.x/l,n.y/l,n.z/l};return r.ray.tfar;};
  FILE*q=fopen(a[2],"r");char id[64];F ch;int np; while(fscanf(q,"%63s %f %d",id,&ch,&np)==3){vector<pair<F,F>>R(np);F x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(auto&p:R){if(fscanf(q,"%f %f",&p.first,&p.second)!=2)return 1;x0=min(x0,p.first);x1=max(x1,p.first);z0=min(z0,p.second);z1=max(z1,p.second);}
    auto ins=[&](F x,F z){bool c=false;for(int i=0,j=np-1;i<np;j=i++)if((R[i].second>z)!=(R[j].second>z)&&x<(R[j].first-R[i].first)*(z-R[i].second)/(R[j].second-R[i].second)+R[i].first)c=!c;return c;};
    F ar=(x1-x0)*(z1-z0);bool sm=ar<9;F m=sm?.55f:0,st=max(.12f,sqrtf(ar/140)),EY=1.5f;struct S{F s,x,y,z,yaw,pit,fov,near,in;};vector<S>out;const int W=48,H=27;
    for(F x=x0-m+.05f;x<x1+m;x+=st)for(F z=z0-m+.05f;z<z1+m;z+=st){bool in=ins(x,z);if(!in&&!sm)continue;V o{x,EY,z};int mm;V n;bool ok=true;F mn=9;
        F fl=shoot(o,{0,-1,0},mm,n);if(fl<EY-.95f)continue;for(int k=0;k<24&&ok;k++){F t=k*.2618f;for(F y:{EY,1.15f}){F d=shoot({x,y,z},{sinf(t),0,-cosf(t)},mm,n);mn=min(mn,d);if(d<.16f)ok=false;}}if(!ok)continue;
        for(int k=0;k<30;k++)for(F pit:{sm?-.34f:-.16f,sm?-.18f:-.07f}){F yaw=k*.20944f,fov=sm?70:62,T=tanf(fov*.0087266f),as=16/9.f,sy=sinf(yaw),cy=cosf(yaw),sp=sinf(pit),cp=cosf(pit);int near=0,inr=0,low=0,edge=0,same=0,vert=0;map<int,int>hm;F sum=0;vector<F>dp(W*H);vector<int>mt(W*H);
          for(int j=0;j<H;j++)for(int i=0;i<W;i++){F u=(2*(i+.5f)/W-1)*T*as,v=(2*(j+.5f)/H-1)*T,ff=cp-v*sp,yy=sp+v*cp;V d{sy*ff+cy*u,yy,-cy*ff+sy*u};F l=sqrtf(d.x*d.x+d.y*d.y+d.z*d.z);d={d.x/l,d.y/l,d.z/l};int mm;V n;F t=shoot(o,d,mm,n);F zz=t/l;dp[j*W+i]=zz;mt[j*W+i]=mm;if(zz<.85f)near++;sum+=min(zz,7.f);hm[mm]++;F hx=x+d.x*t,hz=z+d.z*t;if(t<50&&hx>x0-.1f&&hx<x1+.1f&&hz>z0-.1f&&hz<z1+.1f&&(sm||ins(hx+d.x*-.05f,hz+d.z*-.05f))){inr++;if(EY+d.y*t<1.25f)low++;}if(i&&(mt[j*W+i-1]!=mm||fabsf(dp[j*W+i-1]-zz)>.12f*zz))edge++;}
          F N=W*H,E=0;if(sm&&inr<.38f*N)continue;int big=0;for(auto&e:hm){F p=e.second/N;E-=p*log2f(p);big=max(big,e.second);} F s=E*.8f+min(edge/N*6,1.5f)+min(sum/N,3.6f)*.45f+inr/N*2.4f+low/N*2.f-near/N*7-max(0.f,big/N-.45f)*3-(in?0:.35f);out.push_back({s,x,EY,z,yaw,pit,fov,near/N,inr/N});}}
    sort(out.begin(),out.end(),[](const S&a,const S&b){return a.s>b.s;});vector<S>sel;for(F gap:{1.1f,.7f,.4f}){for(auto&o:out){if(sel.size()>=4)break;bool k=true;for(auto&s:sel){F d=fmodf(fabsf(s.yaw-o.yaw),6.2832f);d=min(d,6.2832f-d);if(d<gap)k=false;}if(k)sel.push_back(o);}if(sel.size()>=4)break;}
    for(auto&s:sel)printf("%s %.3f %.3f %.3f %.3f %.1f %.1f %.0f near %.2f in %.2f\n",id,s.s,s.x,s.y,s.z,s.yaw*57.2958f,s.pit*57.2958f,s.fov,s.near,s.in);fflush(stdout);} }
