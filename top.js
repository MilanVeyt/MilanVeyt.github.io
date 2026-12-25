import * as T from 'three';import {V,ss,lerp,clamp,veter,sliert,n2,RUIS,toeval,ordenen} from './hulp.js';
const PIEK=V(1.2,0,-20);
export function hoogte(x,z){let h=0,a=1,f=.085,w=1;for(let i=0;i<7;i++){let n=1-Math.abs(n2(x*f+13.7,z*f+4.1));n*=n;h+=n*a*w;w=clamp(n*1.5);a*=.48;f*=2.07}
 const d=Math.hypot((x-PIEK.x)*.9,z-PIEK.z);const dal=Math.exp(-(x*x)/7)*ss(-17,-4,z);return h*2.9-3.4+5.4*Math.exp(-d*d/26)+1.6*Math.exp(-d*d/160)-dal*2.1+Math.abs(x)*.05}
export function maakTop(ctx){
 const s=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.1,300);const zon=V(-.32,.1,-1).normalize();
 const LUCHT=RUIS+`uniform vec3 uZ;uniform float uT;vec3 lucht(vec3 d){float h=d.y;float z=max(dot(d,uZ),0.);vec3 c=mix(vec3(1.,.3,.04),vec3(.98,.4,.13),smoothstep(-.02,.1,h));c=mix(c,vec3(.2,.36,.44),smoothstep(.07,.36,h));c=mix(c,vec3(.02,.085,.15),smoothstep(.24,.85,h));
  c+=vec3(1.,.45,.1)*pow(z,9.)*.75+vec3(1.,.75,.35)*pow(z,90.)*1.1;return c;}`;
 const u={uZ:{value:zon},uT:ctx.tijd};
 const bol=new T.Mesh(new T.SphereGeometry(140,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:u,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:LUCHT+`varying vec3 v;void main(){vec3 d=normalize(v);vec3 c=lucht(d);float z=dot(d,uZ);c+=vec3(9.,6.,3.)*smoothstep(.99935,.99965,z);
  vec2 q=d.xz/(d.y+.16);float w=ruis(q*vec2(.5,1.7)+uT*.008)*.5+ruis(q*vec2(1.4,4.2)-uT*.012)*.3+ruis(q*vec2(3.,9.))*.14;w=smoothstep(.08,.75,w)*smoothstep(.02,.14,d.y)*(1.-smoothstep(.3,.75,d.y));c=mix(c,vec3(1.,.6,.34)*(.75+pow(max(z,0.),5.)*1.1),w*.62);
  float st=step(.9985,h21(floor(d.xy*190.)))*smoothstep(.45,.8,d.y);c+=st*.5;gl_FragColor=vec4(c,1.);}`}));bol.renderOrder=1;s.add(bol);
 const nx=ctx.lo?230:360,nz=ctx.lo?190:300,W=74,L=62,g=ordenen(new T.PlaneGeometry(W,L,nx,nz),nx,nz);g.rotateX(-Math.PI/2);g.translate(0,0,-20);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,hoogte(p.getX(i),p.getZ(i)));g.computeVertexNormals();
 s.add(new T.Mesh(g,new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:LUCHT+`varying vec3 vW,vN;void main(){vec3 n=normalize(vN);float k=ruis(vW.xz*3.1)+ruis(vW.xz*8.3)*.6+ruis(vW.xz*21.)*.35;float e=ruis(vW.xz*3.1+.08)+ruis(vW.xz*8.3+.2)*.6+ruis(vW.xz*21.+.5)*.35;n=normalize(n+vec3((k-e)*.4,0.,(k-e)*.35));
  vec3 zl=normalize(uZ+vec3(-.35,.3,.42));float l=max(dot(n,zl),0.);vec3 rots=mix(vec3(.075,.085,.095),vec3(.2,.16,.14),k*.35+.4);float sn=smoothstep(.52,.72,n.y+k*.07)*smoothstep(.2,2.2,vW.y+k*.4);vec3 al=mix(rots,vec3(.72,.76,.8),sn);
  vec3 c=al*(vec3(1.9,1.02,.52)*l*1.7+vec3(.13,.2,.27)*(.55+.45*n.y));
  float hl=lijn(vW.y*2.6,.028);float d=length(vW-cameraPosition);c=mix(c,vec3(1.,.72,.12)*(.35+l),hl*.55*(1.-smoothstep(5.,26.,d)));
  vec3 r=normalize(vW-cameraPosition);float f=1.-exp(-pow(d*.0215,1.8));f=clamp(f+exp(-(vW.y+2.6)*1.35)*smoothstep(3.,16.,d)*.5,0.,1.);c=mix(c,lucht(normalize(vec3(r.x,max(r.y,.0)+.015,r.z)))*.92,f);gl_FragColor=vec4(c,1.);}`})));
 s.environment=ctx.env;s.environmentIntensity=.45;const dl=new T.DirectionalLight(0xffb070,3.6);dl.position.set(-8,7,4);s.add(dl);const tg=new T.DirectionalLight(0xff6a20,2.4);tg.position.set(-5,2,-14);s.add(tg);s.add(new T.HemisphereLight(0xffc9a0,0x223340,.8));
 const ty=hoogte(PIEK.x,PIEK.z),r=toeval(3),st=new T.MeshStandardMaterial({color:0x4d4743,roughness:.95});let y=ty-.05;for(let i=0;i<6;i++){const R=.34-.045*i,gg=new T.IcosahedronGeometry(1,2),q=gg.attributes.position;for(let k=0;k<q.count;k++){const f=1+n2(q.getX(k)*1.4+i*9,q.getY(k)*1.4+q.getZ(k))*.3;q.setXYZ(k,q.getX(k)*f,q.getY(k)*f,q.getZ(k)*f)}gg.computeVertexNormals();const m=new T.Mesh(gg,st);m.scale.set(R*(1+r()*.3),R*.42,R*(1+r()*.2));m.position.set(PIEK.x+(r()-.5)*.08,y+R*.3,PIEK.z+(r()-.5)*.08);m.rotation.y=r()*6;s.add(m);y+=R*.66}
 const smal=ctx.asp0<.8,vl=(x,z)=>{let m=0;for(const d of[-.45,-.2,0,.2,.45])m=Math.max(m===0?-99:m,hoogte(x,z+d));return m};
 const pd=[];for(let i=0;i<=90;i++){const t=i/90,z=lerp(5,PIEK.z+.75,t),x=lerp(-.5,PIEK.x-.1,ss(.35,1,t))+Math.sin(t*17)*1.15*(1-t*.75)*ss(0,.12,t)*(1-ss(.85,1,t));pd.push(V(x,vl(x,z)+.05,z))}
 for(let k=0;k<3;k++)for(let i=1;i<90;i++)pd[i].y=Math.max((pd[i-1].y+pd[i].y*2+pd[i+1].y)/4,hoogte(pd[i].x,pd[i].z)+.05);
 const nP=pd.length;for(let i=1;i<=14;i++){const a=Math.PI/2-i/14*6.6,R=lerp(.72,.56,i/14);pd.push(V(PIEK.x+Math.cos(a)*R,Math.max(ty+.1+i/14*.42,hoogte(PIEK.x+Math.cos(a)*R,PIEK.z+Math.sin(a)*R)+.08),PIEK.z+Math.sin(a)*R))}
 const S=smal?.93:1.16,SY=ty+(smal?3.9:3.95),bp=[[-.3,-2.5,-.7],[-.62,-1.7,0],[-.35,-.9,.25],[0,-.05,.18],[-.9,.75,.42],[-2,1.18,.35],[-2.75,.72,0],[-2.5,-.12,-.25],[-1.3,-.22,-.1],[-.1,.02,.02],[.05,.2,.24],[.28,.02,.34],[.1,-.2,.26],[-.12,0,.1],[.2,.12,-.12],[1,.78,-.3],[2.1,1.15,-.1],[2.8,.66,.2],[2.45,-.16,.42],[1.25,-.24,.3],[.1,-.02,.1],[.42,-.85,.32],[.92,-1.6,.5],[1.15,-2.25,.3]].map(a=>V(PIEK.x+a[0]*S,SY+a[1]*S,PIEK.z+2.6+a[2]*S));
 const kr=new T.CatmullRomCurve3([...pd,...bp],false,'centripetal');kr.arcLengthDivisions=1400;
 let fP=0,fR=0;{const l=kr.getLengths(),n=l.length-1,m=pd.length+bp.length-1;fP=l[Math.round((nP-1)/m*n)]/l[n];fR=l[Math.round((nP+14+1)/m*n)]/l[n]}
 const dik=t=>lerp(.05,smal?.1:.12,ss(fP+.03,fR+.02,t))/.1,koord=veter(kr,.1,{seg:ctx.lo?1000:1700,dik});s.add(koord);
 const wind={value:0},D0=ty+1.2,D1=SY;const zwaai=(q,t)=>{const w=ss(D0,D1,q.y);q.x+=Math.sin(t*.7+q.y*.5)*.07*w;q.z+=Math.sin(t*.5+q.x*.8)*.12*w;q.y+=Math.sin(t*.8)*.05*w};
 koord.lijf.material.onBeforeCompile=h=>{h.uniforms.uW=wind;h.vertexShader='uniform float uW;\n'+h.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  float ww=smoothstep(${D0.toFixed(3)},${D1.toFixed(3)},position.y);transformed.x+=sin(uW*.7+position.y*.5)*.07*ww;transformed.z+=sin(uW*.5+transformed.x*.8)*.12*ww;transformed.y+=sin(uW*.8)*.05*ww;`)};
 const los=sliert(140);los.visible=false;los.material.emissive.set(0xffffff);los.material.emissiveMap=los.material.map;s.add(los);const lq=[...Array(141)].map(()=>V());
 const sg=new T.BufferGeometry(),sa=[];for(let i=0;i<(ctx.lo?260:600);i++)sa.push((r()-.5)*22,r()*11-2,r()*-24+6);sg.setAttribute('position',new T.Float32BufferAttribute(sa,3));const sn=new T.Points(sg,new T.PointsMaterial({color:0xffd2a0,size:.035,transparent:true,opacity:.7,depthWrite:false}));sn.frustumCulled=false;s.add(sn);const vlok={value:0};sn.material.onBeforeCompile=h=>{h.uniforms.uW=vlok;h.fragmentShader=h.fragmentShader.replace('#include <map_particle_fragment>','diffuseColor.a*=smoothstep(.5,.36,length(gl_PointCoord-.5));');h.vertexShader='uniform float uW;\n'+h.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  transformed.x=mod(position.x+uW*.7+11.,22.)-11.;transformed.y+=sin(uW*.4+position.z*.7)*.3;`).replace('gl_PointSize = size;','gl_PointSize = size*smoothstep(0.,1.5,11.-abs(transformed.x));')};
 const LAND=fP*.5,VOOR=.17,KLAAR=2.45,punt=koord.kop.clone();punt.visible=false;s.add(punt);let s0=-1.95;
 return {s,cam,glad:true,film:1,vig:.4,bloei:.55,update(p,t){const w=ctx.asp<.8,k=ss(0,.72,p);cam.fov=w?58:44;
  const z=lerp(7,w?-5.5:-7,k),x=Math.sin(k*3.1)*1.3+ctx.mx*.5;const gr=hoogte(x,z);const y=Math.max(lerp(1.1,ty*.62,k),gr+.75)+ctx.my*.3;cam.position.set(x,y,z);
  cam.lookAt(lerp(-.6,PIEK.x,k),lerp(1.4,ty+(w?1.4:lerp(1.6,2.25,ss(.5,1,k))),k),PIEK.z);
  const d=ctx.poort;if(d)s0=(d.start-1)*ctx.duur.haven;
  const af0=d?(d.p-1)*ctx.duur.haven:p*ctx.duur.top-ctx.duur.samen,q=clamp((af0-s0)/(KLAAR-s0)),sl=clamp(q/VOOR),tot=lerp(LAND,1,clamp((q-VOOR)/(1-VOOR)));let van=0;
  los.visible=!!d&&q>0;punt.visible=los.visible&&sl<1;if(d){cam.updateProjectionMatrix();cam.updateMatrixWorld();van=LAND*ss(.8,2.4,d.afst);
   const af=Math.min(d.afst*1.05,5),E=V(d.x,d.y,.5).unproject(cam).sub(cam.position),vr=V(0,0,-1).applyQuaternion(cam.quaternion);E.multiplyScalar(af/E.dot(vr)).add(cam.position);
   const J=kr.getPointAt(van),Tj=kr.getTangentAt(van),l=E.distanceTo(J),b1=E.clone().addScaledVector(vr,l*.35),b2=J.clone().addScaledVector(Tj.multiplyScalar(.3).addScaledVector(J.clone().sub(E).normalize(),.7).normalize(),-l*.3);b2.y+=l*.06;
   for(let i=0;i<=140;i++){const u=i/140,v=1-u;lq[i].set(0,0,0).addScaledVector(E,v*v*v).addScaledVector(b1,3*v*v*u).addScaledVector(b2,3*v*u*u).addScaledVector(J,u*u*u);if(i>8)lq[i].y=Math.max(lq[i].y,hoogte(lq[i].x,lq[i].z)+.05)}
   const r0=d.dik*af*Math.tan(cam.fov*Math.PI/360);los.material.emissiveIntensity=.38*ss(1,3,d.afst);los.vorm(lq,u=>lerp(r0,.05,ss(0,1,u)),sl);
   if(punt.visible){const i=Math.floor(sl*140),j=Math.max(i-1,0);punt.position.copy(lq[i]);punt.scale.setScalar(lerp(r0,.05,ss(0,1,i/140))/.1);punt.quaternion.setFromUnitVectors(V(0,1,0),V().subVectors(lq[j+1],lq[j]).normalize())}}
  wind.value=t;koord.groei(tot,van);if(d&&sl<1)koord.visible=false;zwaai(koord.kop.position,t);vlok.value=t}}}
