import * as T from 'three';import {V,RUIS,ss,veter,clamp,lerp,doek,tex,ruis,ordenen} from './hulp.js';import {maakSchoen} from './schoen.js';
const PLAT=.98;
export function maakHero(ctx){
 const s=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,90),D=new T.Color(0x0b0c0d),Wt=new T.Color(0xeceeed);s.background=D.clone();s.environment=ctx.env;s.environmentIntensity=.5;
 const U={uSpoor:ctx.spoor,uRes:ctx.res,uVet:{value:0},uT:{value:0},uInv:{value:new T.Matrix4()},uG:{value:[0,1,2,3].map(()=>new T.Vector3(0,0,-99))},uH:{value:0},uZ:{value:0}};
 const zon=new T.DirectionalLight(0xfff3e0,2.1);zon.position.set(-3.5,6,4.5);zon.castShadow=true;zon.shadow.autoUpdate=false;zon.shadow.mapSize.set(1024,1024);Object.assign(zon.shadow.camera,{left:-3,right:3,top:3,bottom:-2,near:1,far:16});zon.shadow.bias=-.0008;zon.shadow.normalBias=.015;s.add(zon);const tg=new T.DirectionalLight(0xffc46a,1.1);tg.position.set(5,3,-4);s.add(tg);
 const schoen=maakSchoen(ctx,U),houder=new T.Group();houder.add(schoen);s.add(houder);
 const land=`uniform float uT,uZ;uniform vec3 uG[4];
 float ring(vec2 p){float h=0.;for(int i=0;i<4;i++){float a=uT-uG[i].z;if(a<0.||a>4.5)continue;float d=length(p-uG[i].xy);float x=d-a*3.4;h+=.3*exp(-x*x*3.2)*exp(-a*.75)*(1.-smoothstep(3.,4.5,a))*cos(x*5.);}return h;}
 attribute vec4 aL;float land(vec2 p){return mix(aL.x,aL.y,aL.z*(1.-smoothstep(uZ,uZ+2.6,abs(p.x))))+aL.w;}`;
 const gm=new T.ShaderMaterial({uniforms:U,vertexShader:land+`varying vec3 vW;varying float vR;void main(){vec3 p=position;vR=ring(p.xz);p.y=land(p.xz)+vR-.012;vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:RUIS+`uniform float uT,uVet,uH;uniform vec3 uG[4];uniform sampler2D uSpoor;uniform vec2 uRes;varying vec3 vW;varying float vR;
  void main(){vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));if(n.y<0.)n=-n;float d=length(vW.xz*vec2(.62,1.));float a0=uT-uG[0].z;
   float k=vW.y*7.5;float dik=1.-step(.5,mod(floor(k+.5),5.));float a=lijn(k,.04+.035*dik+uVet*uVet*.5+clamp(abs(vR)*.9,0.,.2))*(.2+.34*dik+abs(vR)*2.6);a+=(lijn(vW.x*.8,.006)+lijn(vW.z*.8,.006))*.07;
   float mist=exp(-max(length(vW-cameraPosition)-9.,0.)*.16);a*=mix(mist,1.,uVet);
   vec2 q=(vW.xz-vec2(.02,0.))/vec2(1.62,.5);float sch=exp(-dot(q,q)*1.5)*(1.-clamp(uH*1.2,0.,.8));a*=1.-sch*.75*(1.-uVet);
   vec3 lijnen=vec3(.93,.95,.9)*mix(a,max(a,1.),smoothstep(.75,1.,uVet));
   vec2 sc=gl_FragCoord.xy/uRes;float r=texture2D(uSpoor,sc).r;float rw=1.-smoothstep(.08,.14,abs(r-.37));if(rw>0.)r+=ruis(sc*vec2(7.,5.)+uT*.15)*.05*rw;float fr=max(fwidth(r),1e-4);float o=smoothstep(-fr,fr,r-.37)*(1.-uVet);float rn=(1.-smoothstep(1.1*fr,2.2*fr,abs(r-.37)))*(1.-uVet);
   if(o>.001){float g3=ruis(vW.xz*17.),g4=ruis(vW.xz*17.+.3);n=normalize(n+vec3((g3-g4)*.2,0.,(g3-g4)*.2));}float li=max(dot(n,normalize(vec3(-.45,.75,.55))),0.);vec3 gr=vec3(.012,.0105,.008)*(.3+li*1.5)*mix(.2,1.,mist)*(1.-sch*.85)+vec3(1.,.62,.03)*a*1.7;
   vec3 c=mix(lijnen,gr,o);c=mix(c,vec3(1.,.62,.02)*mix(.35,1.,mist),rn);c+=vec3(.0033,.0037,.004)*(1.-uVet);c=mix(c,vec3(.83,.85,.84),smoothstep(.85,1.,uVet));gl_FragColor=vec4(c,1.);}`});
 const gx=ctx.lo?260:310,gy=ctx.lo?200:234,gg=ordenen(new T.PlaneGeometry(34,26,gx,gy),gx,gy);gg.rotateX(-Math.PI/2);gg.translate(0,0,-7);
 {const q=gg.attributes.position,l=new Float32Array(q.count*4);for(let k=0;k<q.count;k++){const x=q.getX(k),z=q.getZ(k),ver=ss(1.2,5.5,Math.hypot(x*.62,z));l[k*4]=(ruis(x*.21+5,z*.21+2)*.85+ruis(x*.55+9,z*.55+9)*.32+ruis(x*1.3,z*1.3)*.09)*(.16+ver*1.15);
  const pl=1-ss(-2.75,-1.55,z+ruis(x*.35,3)*.28);l[k*4+1]=pl?PLAT+ruis(x*.6,z*.6)*.05:0;l[k*4+2]=pl;const ach=1-ss(-14,-6,z);l[k*4+3]=ach?ach*(1.2+ruis(x*.16+30,z*.16+30)*2.2):0}gg.setAttribute('aL',new T.BufferAttribute(l,4))}
 const grond=new T.Mesh(gg,gm);grond.frustumCulled=false;s.add(grond);
 const uitsnede=u=>{const g=new T.PlaneGeometry(1.5*u,1.14),q=g.attributes.uv;g.translate(.75*u-.75,1.5*.44-.75,0);for(let k=0;k<4;k++)q.setXY(k,q.getX(k)*u,.06+q.getY(k)*.76);return g};
 const lt=[],nm=new T.Group();s.add(nm);const mc=document.createElement('canvas').getContext('2d');mc.font='200px Breed';for(const woord of['Milan','Veyt']){let x=0;[...woord].forEach((c,i)=>{const b=mc.measureText(c).width/200,adv=mc.measureText(woord.slice(0,i+1)).width/200;const t=tex(doek(384,384,g=>{g.font='256px Breed';g.fillStyle='#fff';g.fillText(c,32,288)}));
   const m=new T.Mesh(uitsnede(Math.min(1,(44+b*256)/384)),new T.ShaderMaterial({transparent:true,uniforms:{uM:{value:t},uVet:U.uVet,uA:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D uM;uniform float uVet,uA;void main(){float a=texture2D(uM,v).a;if(a<.02)discard;gl_FragColor=vec4(mix(vec3(.93,.94,.9),vec3(.83,.85,.84),uVet)*(.72+.28*smoothstep(.2,.6,v.y)),a*uA);}'}));m.geometry.translate(.75-.125,.75-.375,0);nm.add(m);lt.push({m,x:adv-b,b,w:woord==='Milan'?0:1,j:0})})}
 const br=['Milan','Veyt'].map(k=>mc.measureText(k).width/200);
 const Y0=-.42,HX=ctx.asp0<.8?0:.55,e=schoen.userData.los.clone().applyAxisAngle(V(0,1,0),Y0);e.x+=HX;
 const hgt=(x,z)=>{const d=Math.hypot(x*.62,z),ver=ss(1.2,5.5,d);return (ruis(x*.21+5,z*.21+2)*.85+ruis(x*.55+9,z*.55+9)*.32+ruis(x*1.3,z*1.3)*.09)*(.16+ver*1.15)};
 const pad=[[.1,.2],[-.15,.55],[-.75,.62],[-1.05,.95],[-.5,1.2],[-.2,.85],[.5,.55],[1.3,.62],[2.3,.1],[3.5,.2],[5.2,-.5],[8,-.4]].map(([x,z],k)=>V(e.x+x,Math.max(.0,hgt(e.x+x,e.z+z))+.035+(k===4||k===5?.05:0),e.z+z));
 const ruw=new T.CatmullRomCurve3([e.clone(),V(e.x+.05,.42,e.z+.12),...pad],false,'centripetal'),fijn=ruw.getSpacedPoints(160).map((q,k)=>{if(q.y<.3&&k>12)q.y=Math.max(q.y,hgt(q.x,q.z)+.04);return q});
 const staart=veter(fijn,.03,{seg:ctx.lo?420:700,punt:false});s.add(staart);staart.lijf.material.emissive=new T.Color(0x2a1c00);const Lk=schoen.userData.los,nu=V();
 const G=U.uG.value;let gi=0,stap=-99,wacht=0,ooit=false;const stamp=(t)=>{G[gi++%4].set(0,0,t)};
 const o={s,cam,glad:true,film:0,vig:.5,bloei:.3,tik(){wacht=1},update(p,t,dt){
  const w=ctx.asp<.8,i=ctx.intro,d=ctx.mx,vt=ss(.5,.86,p);U.uT.value=t;U.uVet.value=vt;s.background.lerpColors(D,Wt,ss(.7,1,vt));
  const val=clamp((i-.12)/.26);if(i<1&&!ooit&&val>=1){ooit=true;stamp(t);stap=t-.6}if(ctx.intro>=1&&!ooit){ooit=true;stamp(t-1.2);stap=t-1.8}
  if(t<stap)stap=t-1.2;const a=(t-stap);if(ooit&&(a>4.6||wacht&&a>.75)&&p<.4){stap=t;wacht=0;o._l=false}const q=t-stap;let y=0,rz=0,druk=0;
  if(!ooit){y=5*(1-val*val);rz=-.35*(1-val)}else if(q<.62&&q>=0){const k=q/.62;y=Math.sin(Math.pow(k,.8)*Math.PI)*.62;rz=lerp(-.38,.3,ss(.1,.75,k))*(1-ss(.82,1,k))*Math.sin(Math.min(1,k*1.4)*1.57);if(k>.98)y=0}
  else if(q<1.1){if(!o._l){o._l=true;stamp(t)}druk=Math.sin(clamp((q-.62)/.48)*Math.PI*1.0)*Math.exp(-(q-.62)*5)*.13}
  const sl=[y,rz,druk,d,p,i,w].map(x=>(+x).toFixed(4)).join();zon.shadow.needsUpdate=sl!==o.sl;o.sl=sl;U.uH.value=y;houder.position.set(HX,y,0);houder.rotation.set(0,Y0+d*.22-p*.9,0);schoen.rotation.z=rz;schoen.scale.set(1+druk*.35,1-druk,1+druk*.35);houder.updateMatrixWorld(true);U.uInv.value.copy(schoen.matrixWorld).invert();
  schoen.userData.veter.groei(clamp((i-.4)/.4));staart.groei(clamp((i-.74)/.26)*(ooit?1:0));staart.visible=i>.74;
  const pa=staart.lijf.geometry.attributes.position;if(!o.b)o.b=pa.array.slice();const nS=pa.count/9,lm=Math.floor(nS*.13);nu.copy(Lk).applyMatrix4(schoen.matrixWorld).sub(e);const gs=G.filter(g=>t-g.z>=0&&t-g.z<4.5);if(gs.length||nu.lengthSq()>1e-7||o.vuil){for(let k=0;k<nS;k++){const f=k<lm?1-ss(0,1,k/lm):0,n0=k*27,X=o.b[n0],Z=o.b[n0+2];let h=0;const opg=ss(lm*.55,lm,k);if(opg)for(const g of gs){const a=t-g.z,x=Math.hypot(X-g.x,Z-g.y)-a*3.4,q=x*x*3.2;if(q<9)h+=.3*Math.exp(-q-a*.75)*(1-ss(3,4.5,a))*Math.cos(x*5)}h=Math.max(h,0)*opg;for(let j=0;j<9;j++){const n=n0+j*3;pa.array[n]=o.b[n]+nu.x*f;pa.array[n+1]=o.b[n+1]+nu.y*f+h;pa.array[n+2]=o.b[n+2]+nu.z*f}}pa.needsUpdate=true;o.vuil=gs.length>0||nu.lengthSq()>1e-7}
  const gr=w?1.18:1.42,z=-3.5;U.uZ.value=w?2.6:5.2;const sp=w?0:.36,tot=w?0:(br[0]+br[1]+sp)*gr;lt.forEach((l)=>{const bx=w?-br[l.w]*gr/2:-tot/2+(l.w?(br[0]+sp)*gr:0),X=bx+l.x*gr,cx=X+l.b*gr/2;let h=0;const dd=Math.hypot(cx-houder.position.x,z);for(const g of G){const u=t-g.z-dd/3.4;if(u>0&&u<1.1)h=Math.max(h,Math.sin(u/1.1*Math.PI)*.42*Math.exp(-(t-g.z)*.35))}
   l.m.position.set(X,PLAT+h+(w?(l.w?.62:1.72):.33),z+(w?(l.w?.25:0):0));l.m.scale.setScalar(gr);l.m.rotation.z=h*.16*(cx>0?-1:1);l.m.material.uniforms.uA.value=ss(.42,.62,i-Math.abs(cx)*.025)*(1-ss(.5,.7,p))});
  const D2=w?12.6:7.5,k=ss(.2,1,p),il=1-ss(0,.9,i);cam.fov=32;cam.position.set((w?0:.35)+d*.7,(w?2.9:2.25)+ctx.my*.45+k*.9+il*1.2,D2-k*3.4+il*1.5);cam.lookAt(w?0:.12,(w?.78:1.06)+k*-.3,w?-.5:-.4);
  const sk=ooit?Math.exp(-Math.max(0,t-G[(gi-1)%4].z)*7)*.035:0;cam.position.y+=Math.sin(t*70)*sk}};return o}
