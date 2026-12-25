import * as T from 'three';import {V,ss,lerp,clamp,veter,doek,tex,toeval,RUIS} from './hulp.js';
const LICHT={blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor};
export function maakHaven(ctx){
 const s=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.1,220),MIST=0x06323c;s.background=new T.Color(MIST);s.fog=new T.FogExp2(MIST,.021);
 const r=toeval(5);
 const vlek=(g,w,h,n,kl,mx)=>{for(let i=0;i<n;i++){g.globalAlpha=r()*mx;g.fillStyle=kl;g.fillRect(r()*w,r()*h,1+r()*w*.3,1+r()*2)}g.globalAlpha=1};
 const etiket=(g,x,y,b,h)=>{g.fillStyle='#eceae2';g.fillRect(x,y,b,h);g.fillStyle='#1b1b1b';for(let k=x+b*.1;k<x+b*.9;){const d=1+r()*3.2;g.fillRect(k,y+h*.16,d,h*.42);k+=d+1+r()*2.6}g.fillRect(x+b*.1,y+h*.7,b*.5,h*.1)};
 const doos=(g,x,y,b,h,merk)=>{const l=88+r()*16;g.fillStyle=`hsl(${21+r()*6},${44+r()*10}%,${l*.55}%)`;g.fillRect(x,y,b,h);const k=g.createLinearGradient(0,y,0,y+h);k.addColorStop(0,'#fff3');k.addColorStop(.2,'#fff0');k.addColorStop(.7,'#0000');k.addColorStop(1,'#0005');g.fillStyle=k;g.fillRect(x,y,b,h);
  g.fillStyle='#e3cfa0b0';g.fillRect(x+b*.44,y,b*.12,h*.34);g.fillStyle='#0004';g.fillRect(x+b*.44,y+h*.34,b*.12,2);if(merk&1)etiket(g,x+b*.6,y+h*.42,b*.3,h*.26);
  if(merk&2){g.strokeStyle='#2a1a0cc0';g.lineWidth=Math.max(2,b*.018);for(const q of[.16,.28]){g.beginPath();g.moveTo(x+b*q,y+h*.8);g.lineTo(x+b*q,y+h*.52);g.moveTo(x+b*(q-.04),y+h*.6);g.lineTo(x+b*q,y+h*.51);g.lineTo(x+b*(q+.04),y+h*.6);g.stroke()}g.beginPath();g.moveTo(x+b*.1,y+h*.84);g.lineTo(x+b*.34,y+h*.84);g.stroke()}
  g.strokeStyle='#1a0f06b0';g.lineWidth=3;g.strokeRect(x+1,y+1,b-2,h-2)};
 const lading=(n,m,folie)=>doek(384,384,(g,w,h)=>{g.fillStyle='#120b06';g.fillRect(0,0,w,h);const H=h*.88;for(let y=0;y<m;y++)for(let x=0;x<n;x++)doos(g,x*w/n,y*H/m,w/n,H/m,n===1?3:[1,2,0,1][Math.floor(r()*4)]);vlek(g,w,H,60,'#000',.09);
  if(folie){const k=g.createLinearGradient(0,0,w,H);for(let i=0;i<=12;i++)k.addColorStop(i/12,i%2?'#dff4f600':'#dff4f638');g.fillStyle=k;g.fillRect(0,0,w,H)}
  g.fillStyle='#0c0805';g.fillRect(0,H,w,h-H);g.fillStyle='#a9824e';g.fillRect(0,H,w,h*.03);g.fillRect(0,h*.975,w,h*.025);for(const x of[0,.43,.86])g.fillRect(w*x,H,w*.14,h-H)});
 const bovenkant=doek(256,256,(g,w,h)=>{g.fillStyle='#9a7146';g.fillRect(0,0,w,h);vlek(g,w,h,90,'#3a220e',.16);g.fillStyle='#e0cb9c';g.fillRect(0,h*.44,w,h*.12);g.fillStyle='#0005';g.fillRect(0,h*.495,w,3);g.strokeStyle='#2a180a';g.lineWidth=5;g.strokeRect(0,0,w,h)});
 const mt=(f,x={})=>new T.MeshStandardMaterial({map:tex(f),roughness:.86,metalness:0,...x}),dk=mt(bovenkant),SOORT=[lading(1,1),lading(2,3),lading(3,4,true)].map(f=>{const k=mt(f);return[k,k,dk,dk,k,k]});
 const kl=[0xffffff,0xe9d7c0,0xd6bfa2,0xfff0dc,0xc7ad90,0xb9c6c6].map(c=>new T.Color(c));
 const NIV=1.92,LAGEN=17,VAK=2.75,DIEP=1.12,GANG=3.22,m=new T.Matrix4(),vul=[[],[],[]],staal=[[],[]];
 const ZA=-46.75,VAKKEN=22;
 for(const kant of[-1,1])for(let rij=0;rij<(ctx.lo?4:6);rij++){const X=kant*(GANG+DIEP/2+rij*1.3+Math.floor(rij/2+.5)*2.6),dicht=rij<2,binnen=rij===0;
  for(let v=0;v<=VAKKEN;v++){const z=ZA+v*VAK;for(const d of dicht?[-1,1]:[-kant])staal[0].push([X+d*DIEP/2,LAGEN*NIV/2+.4,z,.11,LAGEN*NIV+.8,.13]);if(v===VAKKEN)break;const zm=z+VAK/2;
   for(let y=0;y<LAGEN;y++){if(!binnen&&y<LAGEN-6&&Math.abs(zm)<40&&zm<8&&rij>0)continue;
    let q=z+.12;while(q<z+VAK-.9){const b=r()<.35?1.2:.8;if(q+b>z+VAK-.08)break;if(r()<.1){q+=b;continue}const h=NIV*(.5+r()*.34),k=b>1?(r()<.45?0:2):(r()<.5?1:r()<.6?0:2);vul[k].push([X+(r()-.5)*.12,y*NIV+.1+h/2,q+b/2,DIEP*.94,h,b*.94]);q+=b+.05}}}
  for(let y=1;y<=LAGEN;y++)for(const d of dicht?[-1,1]:[-kant])staal[1].push([X+d*(DIEP/2+.02),y*NIV-.02,ZA+VAKKEN*VAK/2,.07,.15,VAKKEN*VAK])}
 for(const [x,z,h,b] of[[-2.35,-4.4,1.3,1.1],[2.3,-5.2,1.6,1.2],[-2.3,4.6,1.5,1.2],[2.4,4.5,1.1,1],[-2.4,-9,1.7,1.2],[2.3,-11,1.3,1.2],[-2.3,10,1.4,1.2],[2.4,11,1.7,1.2]])vul[1+(h>1.4)].push([x,h/2+.02,z,b,h,b]);
 const kist=new T.BoxGeometry(1,1,1),blok=(lijst,mat,kleur)=>{const im=new T.InstancedMesh(kist,mat,lijst.length);lijst.forEach(([x,y,z,a,b,c],i)=>{m.makeScale(a,b,c).setPosition(x,y,z);im.setMatrixAt(i,m);if(kleur)im.setColorAt(i,kl[Math.floor(r()*kl.length)])});im.frustumCulled=false;s.add(im);return im};
 vul.forEach((l,i)=>blok(l,SOORT[i],true));
 blok(staal[0],new T.MeshStandardMaterial({color:0x1f5f86,roughness:.5,metalness:.35}));blok(staal[1],new T.MeshStandardMaterial({color:0xe8590c,roughness:.45,metalness:.2,emissive:0xe8590c,emissiveIntensity:.07}));
 const grond=new T.Mesh(new T.PlaneGeometry(200,200),new T.MeshStandardMaterial({color:0x2a3a3c,roughness:.4,metalness:.1}));grond.rotation.x=-Math.PI/2;s.add(grond);
 blok([-1,1].map(k=>[k*2.98,.02,ZA+VAKKEN*VAK/2,.12,.02,VAKKEN*VAK]),new T.MeshStandardMaterial({color:0xffc400,roughness:.6}));
 const spant=[];for(let z=-60;z<=16;z+=6){spant.push([0,46.4,z,70,.35,.3],[0,45.2,z,70,.16,.16]);for(let x=-33;x<=33;x+=3)spant.push([x,45.8,z,.1,1.2,.1])}blok(spant,new T.MeshStandardMaterial({color:0x17444d,roughness:.7}));
 const buis=[];for(const x of[-13.4,-6.7,0,6.7,13.4])for(let z=-60;z<=10;z+=5)buis.push([x,43.6,z,.22,.1,2.6]);blok(buis,new T.MeshBasicMaterial({color:new T.Color(2.2,2.9,2.8)}));
 ['2022','2023','2024','2025'].forEach((j,i)=>{const t=tex(doek(1024,400,(g,w,h)=>{g.fillStyle='#fff';g.font='330px Breed';g.textAlign='center';g.textBaseline='middle';g.fillText(j,w/2,h/2+16,w-20);g.globalCompositeOperation='destination-out';for(let k=0;k<500;k++){g.globalAlpha=r()*.7;g.fillRect(r()*w,r()*h,1+r()*9,1+r()*4)}}));
  const k=i%2?-1:1;const q=new T.Mesh(new T.PlaneGeometry(5.6,2.2),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.7,color:i===3?0xffd21f:0xaeb6b4,emissive:i===3?0xffb000:0xffffff,emissiveMap:t,emissiveIntensity:i===3?.5:.16,polygonOffset:true,polygonOffsetFactor:-2}));q.position.set(k*(GANG-.14),[27.5,20.1,13.4,7][i]+.0,0);q.rotation.y=-k*Math.PI/2;q.rotation.order='YXZ';q.renderOrder=2;s.add(q);const bord=new T.Mesh(new T.BoxGeometry(5.9,2.3,.06),new T.MeshStandardMaterial({color:0x0b2f38,roughness:.6}));bord.position.copy(q.position);bord.position.x+=k*.06;bord.rotation.copy(q.rotation);s.add(bord)});
 const lp=[],lb=new T.InstancedMesh(new T.BoxGeometry(.1,.9,.1),new T.MeshBasicMaterial({color:new T.Color(2.6,3.4,3.3)}),44);let li=0;for(let y=0;y<11;y++)for(const [x,z] of[[-1,-1],[1,-1],[-1,1],[1,1]]){const q=[x*(GANG-.1),y*2.9+1.4+(x*z>0?1.3:0),z*2.75];m.makeTranslation(...q);lb.setMatrixAt(li++,m);lp.push(...q)}s.add(lb);lb.frustumCulled=false;
 for(const [x,y,z] of buis)lp.push(x,y,z);
 const stip=tex(doek(64,64,g=>{const k=g.createRadialGradient(32,32,0,32,32,32);k.addColorStop(0,'#fff');k.addColorStop(.18,'#ffffff90');k.addColorStop(.5,'#ffffff18');k.addColorStop(1,'#fff0');g.fillStyle=k;g.fillRect(0,0,64,64)}));
 const pg=new T.BufferGeometry();pg.setAttribute('position',new T.Float32BufferAttribute(lp,3));const gl=new T.Points(pg,new T.PointsMaterial({map:stip,size:2.6,transparent:true,depthWrite:false,...LICHT,color:0x8fe3dc,opacity:.55}));gl.frustumCulled=false;s.add(gl);
 const rn=ctx.lo?260:600,rg=new T.BufferGeometry(),ra=[];for(let i=0;i<rn;i++)ra.push((r()-.5)*7,r()*42,(r()-.5)*14);rg.setAttribute('position',new T.Float32BufferAttribute(ra,3));const stof=new T.Points(rg,new T.PointsMaterial({map:stip,color:0xcfeeea,size:.07,transparent:true,opacity:.5,...LICHT,depthWrite:false}));stof.frustumCulled=false;s.add(stof);
 const bun=new T.Mesh(new T.CylinderGeometry(1.1,2.9,34,32,1,true),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,...LICHT,uniforms:{uT:ctx.tijd,uO:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:RUIS+'varying vec2 v;uniform float uT,uO;void main(){float a=(.6+.4*ruis(vec2(v.x*7.,v.y*2.+uT*.12)))*smoothstep(0.,.2,v.y)*smoothstep(1.,.6,v.y);gl_FragColor=vec4(.35,.85,.85,1.)*a*uO;}'}));bun.position.y=17;s.add(bun);
 s.add(new T.HemisphereLight(0x7fd0d6,0x06222a,.85));const zon=new T.DirectionalLight(0xbdf2ef,1.5);zon.position.set(-14,30,9);s.add(zon);
 const mee=new T.PointLight(0xd6fff8,60,18,1.7);s.add(mee);const on=new T.PointLight(0xff7a18,0,20,1.4);on.position.set(0,2.2,0);s.add(on);
 const gloed=new T.Mesh(new T.PlaneGeometry(2.4,6),new T.MeshBasicMaterial({color:new T.Color(3,1.1,.25),fog:false,transparent:true,blending:T.NoBlending}));gloed.rotation.x=-Math.PI/2;gloed.position.y=2.6;s.add(gloed);
 const rk=mt(doek(512,256,(g,w,h)=>{g.fillStyle='#a87a49';g.fillRect(0,0,w,h);vlek(g,w,h,140,'#3a220e',.14);g.fillStyle='#fff2';for(let x=0;x<w;x+=8)g.fillRect(x,0,3,h)}),{side:T.DoubleSide,color:0x9c7350});
 for(const [x,z,w,d] of[[-1.27,0,.1,6.28],[1.27,0,.1,6.28],[0,-3.07,2.62,.1],[0,3.07,2.62,.1]]){const q=new T.Mesh(new T.BoxGeometry(w,2.7,d),rk);q.position.set(x,1.35,z);s.add(q)}
 for(const [x,z,l,b,a] of[[-1.3,0,6.2,1.25,0],[1.3,0,6.2,1.25,Math.PI],[0,-3.1,2.5,1.2,-Math.PI/2],[0,3.1,2.5,1.2,Math.PI/2]]){const g=new T.Group(),q=new T.Mesh(new T.BoxGeometry(b,.05,l),rk);q.position.x=-b/2;g.add(q);const k=new T.Group();k.rotation.y=a;k.position.set(x,2.7,z);g.rotation.z=.42;k.add(g);s.add(k)}
 const smal=ctx.asp0<.8,DX=smal?0:-.82,DZ=smal?-1.25:0;const pt=[V(-30,34,-30),V(-12,38,-14),V(-3,37.5,-3),V(0,35.5,0)];for(let i=0;i<=26;i++){const y=34-i*1.2,a=i*.62,R=.35+.95*Math.sin(i/26*Math.PI),e=ss(17,25,i);pt.push(V(lerp(Math.cos(a)*R,DX,e),y,lerp(Math.sin(a)*R*1.5,DZ,e)))}pt.push(V(DX,1.7,DZ),V(DX,.6,DZ));const v=veter(pt,.055,{seg:ctx.lo?500:900});
 v.lijf.material.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=outgoingLight/(1.+outgoingLight*vec3(.74,1.32,4.));\n#include <opaque_fragment>')};s.add(v);const deur=V(DX,2.6,DZ);let gD=1;for(let i=200;i>0;i--)if(v.kr.getPointAt(i/200).y>2.6){gD=i/200;break}
 const alf=new T.Color(3,1.1,.25);
 const kubus=h=>{h.fragmentShader=h.fragmentShader.replace('#include <common>','#include <common>\nvec3 kubus(vec3 n){vec3 q=n*n;return vec3(q.x*(n.x>0.?.093:.1478)+q.y*(n.y>0.?.4295:.0081)+q.z*(n.z>0.?.0922:.0196));}').replace('#include <lights_fragment_maps>','#include <lights_fragment_maps>\niblIrradiance+=PI*kubus(inverseTransformDirection(geometryNormal,viewMatrix));radiance+=kubus(inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix));')};
 s.traverse(q=>{for(const k of[q.material].flat())if(k?.isMeshStandardMaterial){if(q===v.lijf||q===v.kop){k.envMap=ctx.env;k.envMapIntensity=.18}else k.onBeforeCompile=kubus}});
 const hoek=[[-1.2,-3],[1.2,-3],[-1.2,3],[1.2,3]],e0=V();
 const o={s,cam,film:1,vig:.7,bloei:.95,hoek:0,afst:99,update(p,t,dt){
  const d=ss(.12,.36,p),w=ctx.asp<.8;const y=p<.3?lerp(40,33,ss(0,.3,p)):lerp(33,3.35,Math.pow(clamp((p-.3)/.66),1.12));
  const z=lerp(30,0,ss(0,.33,p));o.hoek=ss(.4,.98,p)*Math.PI*(w?1:.5);
  cam.fov=w?66:52;cam.position.set(Math.sin(p*5)*2*(1-d)+ctx.mx*.5*(1-ss(.8,.95,p)),y,z+ctx.my*.4*(1-ss(.8,.95,p)));
  const vooruit=V(-.1*(1-d),lerp(-.32,-1,d),lerp(-1,0,d)).normalize();const op=V(0,1-d,0).add(V(Math.sin(o.hoek),0,-Math.cos(o.hoek)).multiplyScalar(d)).normalize();cam.up.copy(op);cam.lookAt(cam.position.clone().add(vooruit));cam.up.set(0,1,0);
  mee.position.set(0,y-2.5,0);mee.intensity=60*d;on.intensity=80*ss(.35,.8,p);stof.position.set(Math.sin(t*.2)*.3,-((t*.12)%2),0);bun.material.uniforms.uO.value=.2*(1-ss(.55,.85,p));gl.material.opacity=.55*(1-ss(.8,.95,p)*.8);
  o.afst=y-2.6;const gr=clamp(.13+p*1.35);v.groei(gr);
  const gat=ss(.42,.5,p);gloed.material.opacity=1-gat;gloed.material.color.copy(alf).multiplyScalar(1-gat);
  cam.updateProjectionMatrix();cam.updateMatrixWorld();const e=deur.clone().project(cam);let x0=1,x1=0,y0=1,y1=0;for(const [x,z] of hoek){e0.set(x,2.6,z).project(cam);const a=e0.x*.5+.5,b=e0.y*.5+.5;x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}o.gat=[clamp(x0-.03),clamp(y0-.03),clamp(x1+.03),clamp(y1+.03)];o.deur={x:e.x,y:e.y,dik:.055/(o.afst*Math.tan(cam.fov*Math.PI/360)),afst:o.afst,p,start:(gD-.13)/1.35}}};return o}
