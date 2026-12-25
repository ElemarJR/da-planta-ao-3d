// whitebox: low-fidelity native renderer for geometric inspection of the canonical model.
// Pure C++17, no dependencies. Ray-casts axis-aligned boxes + floor polygons.
// usage: whitebox scene.txt out_dir     (scene.txt is produced by export_whitebox.py)
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cstring>
#include <string>
#include <vector>
#include <array>
#include <fstream>
#include <sstream>
#include <algorithm>
using namespace std;
struct V{double x,y,z;}; V operator+(V a,V b){return{a.x+b.x,a.y+b.y,a.z+b.z};} V operator-(V a,V b){return{a.x-b.x,a.y-b.y,a.z-b.z};} V operator*(V a,double s){return{a.x*s,a.y*s,a.z*s};}
double dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};} V norm(V a){return a*(1/sqrt(dot(a,a)));}
struct Box{V a,b;int cls;string id;}; struct Poly{vector<pair<double,double>> p;int cls;string id;};
vector<Box> B; vector<Poly> F;
V COL[]={{.42,.42,.44},{.62,.62,.64},{.80,.60,.38},{.55,.75,.88},{.25,.25,.27},{.70,.70,.72},{.90,.88,.84},{.76,.60,.44},{.88,.90,.92},{.80,.84,.78},{.72,.74,.78},{.93,.93,.90}};
bool inside(const Poly&P,double x,double z){bool c=false;size_t n=P.p.size();for(size_t i=0,j=n-1;i<n;j=i++){auto&a=P.p[i];auto&b=P.p[j];if((a.second>z)!=(b.second>z)&&x<(b.first-a.first)*(z-a.second)/(b.second-a.second)+a.first)c=!c;}return c;}
struct Hit{double t=1e30;V n{0,1,0};int cls=-1;bool cut=false;};
// clip: solids are only kept where dot(cn,p)<=cd ; the cut face is shaded as poche
Hit trace(V o,V d,V cn,double cd,bool clip){
  Hit h; double tc0=-1e30,tc1=1e30; bool startcut=false;
  if(clip){double dn=dot(cn,d),s=cd-dot(cn,o); if(fabs(dn)<1e-12){if(s<0)return h;} else if(dn<0){tc0=s/dn;} else tc1=s/dn;}
  for(auto&b:B){double t0=max(1e-6,tc0),t1=tc1;V n{0,0,0};bool cut=true;
    const double*O=&o.x,*D=&d.x,*A=&b.a.x,*C=&b.b.x;bool ok=true;
    for(int k=0;k<3&&ok;k++){ if(fabs(D[k])<1e-12){if(O[k]<A[k]||O[k]>C[k])ok=false;continue;}
      double p=(A[k]-O[k])/D[k],q=(C[k]-O[k])/D[k];double s=-1;if(p>q){swap(p,q);s=1;} if(p>t0){t0=p;n={0,0,0};(&n.x)[k]=s;cut=false;} t1=min(t1,q); if(t0>t1)ok=false;}
    if(ok&&t0<h.t){h.t=t0;h.cls=b.cls;h.cut=cut&&clip&&tc0>0;h.n=h.cut?cn:n;}}
  if(fabs(d.y)>1e-9){double t=-o.y/d.y;if(t>max(1e-6,tc0)&&t<min(h.t,tc1)){double x=o.x+t*d.x,z=o.z+t*d.z;for(auto&f:F)if(inside(f,x,z)){h.t=t;h.cls=f.cls;h.n={0,1,0};h.cut=false;break;}}}
  return h;}
struct Img{int w,h;vector<unsigned char>p;Img(int W,int H):w(W),h(H),p(W*H*3,255){} void save(string f){FILE*o=fopen(f.c_str(),"wb");fprintf(o,"P6\n%d %d\n255\n",w,h);fwrite(p.data(),1,p.size(),o);fclose(o);}};
void render(Img&im,V eye,V dir,V up,double hw,bool persp,V cn,double cd,bool clip,int aa,bool mask=false){
  dir=norm(dir);V r=norm(cross(dir,up)),u=cross(r,dir);V L=norm({-.45,.8,-.35});double hh=hw*im.h/im.w;
  #pragma omp parallel for schedule(dynamic,8)
  for(int y=0;y<im.h;y++)for(int x=0;x<im.w;x++){V c{0,0,0};for(int s=0;s<aa*aa;s++){
    double px=((x+(s%aa+.5)/aa)/im.w*2-1)*hw,py=(1-(y+(s/aa+.5)/aa)/im.h*2)*hh; V o=eye,d=dir; if(persp)d=norm(dir+r*px+u*py);else o=eye+r*px+u*py;
    Hit h=trace(o,d,cn,cd,clip); V k{1,1,1};
    if(h.cls>=0){ if(mask)k=(h.cut?V{0,0,0}:V{1,1,1}); else if(h.cut)k=h.cls==0?V{.10,.10,.11}:h.cls==1?V{.22,.22,.24}:h.cls==3?V{.2,.45,.7}:COL[h.cls]*.6;
      else{double l=.42+.45*max(0.,dot(h.n,L));V q=o+d*h.t+h.n*1e-4;Hit s2=trace(q,L,cn,cd,clip);if(s2.cls>=0)l=.42;l+=.13*fabs(h.n.y);k=COL[h.cls]*l;}}
    c=c+k;} double g=255./(aa*aa);auto q=&im.p[(y*im.w+x)*3];q[0]=min(255.,c.x*g);q[1]=min(255.,c.y*g);q[2]=min(255.,c.z*g);}}
int main(int n,char**v){ ifstream f(v[1]);string out=v[2],l;double wr[4]={0};int pw=736,ph=1094;vector<array<double,5>>views;vector<string>vn;
  while(getline(f,l)){stringstream s(l);string t;s>>t; if(t=="box"){Box b;s>>b.id>>b.cls>>b.a.x>>b.a.y>>b.a.z>>b.b.x>>b.b.y>>b.b.z;B.push_back(b);} else if(t=="poly"){Poly p;int k;s>>p.id>>p.cls>>k;while(k--){double x,z;s>>x>>z;p.p.push_back({x,z});}F.push_back(p);} else if(t=="world")for(double&q:wr)s>>q; else if(t=="view"){string id;array<double,5>a;s>>id;for(double&q:a)s>>q;views.push_back(a);vn.push_back(id);} }
  V c{(wr[0]+wr[2])/2,20,(wr[1]+wr[3])/2}; double hw=(wr[2]-wr[0])/2; V dn{0,-1,0},no{0,0,-1},up{0,1,0};
  {Img i(pw*2,ph*2);render(i,c,dn,no,hw,false,up,1.2,true,2);i.save(out+"/ortho_top.ppm");}
  {Img i(pw*2,ph*2);render(i,c,dn,no,hw,false,up,1.2,true,2,true);i.save(out+"/ortho_cutmask.ppm");}
  {Img i(1600,1200);render(i,V{16,22,20},V{-.62,-.8,-.72},up,14,false,up,2.84,true,2);i.save(out+"/iso_se.ppm");}
  {Img i(1600,1200);render(i,V{-16,22,-20},V{.62,-.8,.72},up,14,false,up,2.84,true,2);i.save(out+"/iso_nw.ppm");}
  // sections: A-A longitudinal x=-0.5 (looking left), B-B transverse z through social, C-C transverse z through suites
  double w4[4]={wr[0],wr[1],wr[2],wr[3]};
  for(int k=0;k<4;k++){Img i(1800,420);double xs[]={-3.9,4.2},zs[]={7.5,-8.2}; if(k<2)render(i,V{-20.*-1,1.4,(w4[1]+w4[3])/2},V{-1,0,0},up,14,false,V{1,0,0},xs[k],true,2); else render(i,V{(w4[0]+w4[2])/2,1.4,20},V{0,0,-1},up,10,false,V{0,0,1},zs[k-2],true,2); i.save(out+"/section_"+string(1,'A'+k)+".ppm");}
  for(size_t k=0;k<views.size();k++){auto&a=views[k];Img i(960,540);double y=a[2]*M_PI/180;render(i,V{a[0],1.6,a[1]},V{sin(y),-.05,cos(y)},up,tan(a[3]*M_PI/360),true,up,99,false,2);i.save(out+"/view_"+vn[k]+".ppm");}
  printf("boxes %zu polys %zu\n",B.size(),F.size());}
