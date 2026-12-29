import * as T from 'three';
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const lerp=(a,b,t)=>a+(b-a)*t;
export const RUIS=`
vec3 _m(vec3 x){return x-floor(x*(1./289.))*289.;}vec2 _m(vec2 x){return x-floor(x*(1./289.))*289.;}vec3 _p(vec3 x){return _m(((x*34.)+1.)*x);}
float ruis(vec2 v){const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);vec2 i=floor(v+dot(v,C.yy)),x0=v-i+dot(i,C.xx);vec2 i1=x0.x>x0.y?vec2(1.,0.):vec2(0.,1.);vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=_m(i);vec3 p=_p(_p(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;vec3 x=2.*fract(p*C.www)-1.,h=abs(x)-.5,ox=floor(x+.5),a0=x-ox;m*=1.79284291400159-.85373472095314*(a0*a0+h*h);vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);}
float lijn(float x,float w){float f=max(fwidth(x),1e-5);float a=abs(fract(x-.5)-.5);return mix(1.-smoothstep(w-f*.6,w+f*.6,a),w*2.,smoothstep(.45,1.1,f));}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`;
const P=new Uint8Array(512);{let s=7;const a=[...Array(256).keys()];for(let i=255;i>0;i--){s=(s*16807)%2147483647;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
export function n2(x,y){const X=Math.floor(x),Y=Math.floor(y);x-=X;y-=Y;const u=x*x*x*(x*(x*6-15)+10),v=y*y*y*(y*(y*6-15)+10);
 const g=(h,a,b)=>{const t=h/256*6.2831853;return Math.cos(t)*a+Math.sin(t)*b};const A=P[(X&255)+P[Y&255]],B=P[(X+1&255)+P[Y&255]],C=P[(X&255)+P[Y+1&255]],D=P[(X+1&255)+P[Y+1&255]];
 return lerp(lerp(g(A,x,y),g(B,x-1,y),u),lerp(g(C,x,y-1),g(D,x-1,y-1),u),v)*1.4}
export function toeval(s){return()=>{s=(s*16807)%2147483647;return s/2147483647}}
export function ordenen(g,nx,ny){const l=[];for(let c=0;c<nx;c+=12)for(let y=ny-1;y>=0;y--)for(let x=c;x<Math.min(nx,c+12);x++){const a=x+(nx+1)*y,b=a+nx+1;l.push(a,b,a+1,b,b+1,a+1)}g.setIndex(l);return g}
export function doek(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c}
export function tex(c,srgb=true,rep){const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep)}return t}
const vlecht=(bump)=>doek(64,64,(g,w,h)=>{g.fillStyle=bump?'#000':'#e0ac00';g.fillRect(0,0,w,h);
 for(let y=-1;y<5;y++)for(let x=-1;x<5;x++){const px=x*16+(y%2?8:0),py=y*16;const r=g.createRadialGradient(px+8,py+8,1,px+8,py+8,12);
  if(bump){r.addColorStop(0,'#fff');r.addColorStop(1,'#000')}else{r.addColorStop(0,'#ffe04a');r.addColorStop(.7,'#fcc916');r.addColorStop(1,'#b98700')}
  g.save();g.translate(px+8,py+8);g.rotate((y%2?1:-1)*.75);g.fillStyle=r;g.beginPath();g.ellipse(0,0,11,6.2,0,0,7);g.translate(-px-8,-py-8);g.fill();g.restore()}});
let vc,vb;
export function veter(pts,r=.03,{gesloten=false,seg=0,punt=true,ruw=.75,stof=null,dik=null}={}){
 const kr=pts.getPoint?pts:new T.CatmullRomCurve3(pts,gesloten,'centripetal');const L=kr.getLength();seg=seg||Math.min(900,Math.ceil(L/r*.7));
 const geo=new T.TubeGeometry(kr,seg,r,8,gesloten);
 if(dik){const p=geo.attributes.position,uv=geo.attributes.uv,c=V(),q=V();let som=0;const u=[0];for(let i=1;i<=seg;i++){som+=1/dik((i-.5)/seg);u.push(som)}
  for(let i=0;i<=seg;i++){kr.getPointAt(i/seg,c);const f=dik(i/seg);for(let j=0;j<=8;j++){const k=i*9+j;q.fromBufferAttribute(p,k).sub(c).multiplyScalar(f).add(c);p.setXYZ(k,q.x,q.y,q.z);uv.setX(k,u[i]/seg)}}}
 vc=vc||vlecht(0);vb=vb||vlecht(1);const rep=[Math.round(L/r/5),1];
 const m=new T.Mesh(geo,stof||new T.MeshStandardMaterial({map:tex(vc,true,rep),bumpMap:tex(vb,false,rep),bumpScale:2.2,roughness:ruw}));m.castShadow=true;m.frustumCulled=false;
 const g=new T.Group();g.add(m);let kop;if(punt){kop=new T.Mesh(new T.CylinderGeometry(r*.72,r*.55,r*9,12),new T.MeshStandardMaterial({color:0x1a1a1a,roughness:.25,metalness:.3}));kop.geometry.translate(0,r*4,0);g.add(kop)}
 const q=V(0,1,0);g.groei=(p,van=0)=>{p=clamp(p);const a=Math.floor(clamp(van)*seg);geo.setDrawRange(a*48,Math.max(0,Math.floor(p*seg)-a)*48);g.visible=p>.002;if(kop){const t=Math.floor(p*seg)/seg;kr.getPointAt(t,kop.position);if(dik)kop.scale.setScalar(dik(t));kop.quaternion.setFromUnitVectors(q,kr.getTangentAt(t))}};
 g.kr=kr;g.lijf=m;g.kop=kop;return g}
export function sliert(n=70){const geo=new T.BufferGeometry(),p=new Float32Array((n+1)*27),no=new Float32Array((n+1)*27),uv=new Float32Array((n+1)*18),ix=[];for(let i=0;i<n;i++)for(let j=0;j<8;j++){const a=i*9+j,b=a+9;ix.push(a,b,a+1,b,b+1,a+1)}
 geo.setIndex(ix);geo.setAttribute('position',new T.BufferAttribute(p,3));geo.setAttribute('normal',new T.BufferAttribute(no,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));
 vc=vc||vlecht(0);vb=vb||vlecht(1);const m=new T.Mesh(geo,new T.MeshStandardMaterial({map:tex(vc,true,[1,1]),bumpMap:tex(vb,false,[1,1]),bumpScale:2.2,roughness:.75}));m.frustumCulled=false;const t=V(),N=V(),B=V(),op=V(.3,1,.2).normalize();
 m.vorm=(q,dik,deel=1)=>{let u=0;for(let i=n;i>=0;i--){t.copy(q[Math.min(n,i+1)]).sub(q[Math.max(0,i-1)]).normalize();N.copy(op).addScaledVector(t,-op.dot(t)).normalize();B.crossVectors(t,N);const r=dik(i/n);if(i<n)u-=q[i].distanceTo(q[i+1])/r/5;
   for(let j=0;j<=8;j++){const a=j/8*6.2831853,k=i*9+j,c=Math.cos(a),s=Math.sin(a),x=N.x*c+B.x*s,y=N.y*c+B.y*s,z=N.z*c+B.z*s;p[k*3]=q[i].x+x*r;p[k*3+1]=q[i].y+y*r;p[k*3+2]=q[i].z+z*r;no[k*3]=x;no[k*3+1]=y;no[k*3+2]=z;uv[k*2]=u;uv[k*2+1]=j/8}}
  for(const a of Object.values(geo.attributes))a.needsUpdate=true;geo.setDrawRange(0,Math.floor(deel*n)*48)};m.n=n;return m}
export function studio(r,wand,strips){const s=new T.Scene();s.add(new T.Mesh(new T.BoxGeometry(20,20,20),new T.MeshBasicMaterial({color:wand,side:T.BackSide})));
 for(const [x,y,z,w,h,k,c=0xffffff] of strips){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)}
 const p=new T.PMREMGenerator(r),t=p.fromScene(s,.03).texture;p.dispose();return t}
export function ruis(x,y){const f=Math.floor,C=.211324865405187,F=.366025403784439,m=a=>a-f(a/289)*289,pp=a=>m((a*34+1)*a);let q=(x+y)*F,ix=f(x+q),iy=f(y+q),t=(ix+iy)*C,x0=x-ix+t,y0=y-iy+t,a=x0>y0?1:0,b=1-a;const P=[[x0,y0,0,0],[x0-a+C,y0-b+C,a,b],[x0-1+2*C,y0-1+2*C,1,1]];ix=m(ix);iy=m(iy);let r=0;for(const [X,Y,i,j] of P){let k=Math.max(.5-X*X-Y*Y,0);k*=k;k*=k;const p=pp(pp(iy+j)+ix+i),w=p*.024390243902439,g=2*(w-f(w))-1,h=Math.abs(g)-.5,o=f(g+.5),c=g-o;k*=1.79284291400159-.85373472095314*(c*c+h*h);r+=k*(c*X+h*Y)}return 130*r}
export function smelt(g){g.updateMatrixWorld(true);const terug=g.matrixWorld.clone().invert(),per=new Map(),weg=[];
 (function loop(o){if(o.userData.los)return;for(const k of o.children)loop(k);if(o.isMesh){per.has(o.material)||per.set(o.material,[]);per.get(o.material).push(o);weg.push(o)}})(g);
 for(const [mat,l] of per){const deel=l.map(o=>{const q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();return q.applyMatrix4(new T.Matrix4().multiplyMatrices(terug,o.matrixWorld))});const uit=new T.BufferGeometry();
  for(const [n,k] of[['position',3],['normal',3],['uv',2]]){const a=new Float32Array(deel.reduce((x,q)=>x+q.attributes.position.count*k,0));let i=0;for(const q of deel){a.set(q.attributes[n].array,i);i+=q.attributes.position.count*k}uit.setAttribute(n,new T.BufferAttribute(a,k))}
  const m=new T.Mesh(uit,mat);m.castShadow=m.receiveShadow=true;g.add(m);deel.forEach(q=>q.dispose())}
 weg.forEach(o=>{o.removeFromParent();o.geometry.dispose()});return g}
