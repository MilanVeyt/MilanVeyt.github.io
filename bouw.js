import * as T from 'three';import {V,ss,lerp,clamp,veter,doek,tex,toeval,smelt} from './hulp.js';
export function maakBouw(ctx){
 const s=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,100),ROOD=0xd3200f;s.background=new T.Color(ROOD);s.environment=ctx.envRood;
 const r=toeval(11);const korrel=tex(doek(256,256,(g,w,h)=>{const d=g.createImageData(w,h);for(let i=0;i<d.data.length;i+=4){const v=120+r()*110;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)}),false,[3,3]);
 const M=(c,m,ro,x={})=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:ro,...x});
 const alu=M(0xc9ccce,1,.46,{bumpMap:korrel,bumpScale:.5}),alu2=M(0x9da1a5,1,.55),staal=M(0xe6e8ea,1,.2),zwart=M(0x17181a,.3,.45),toets=M(0xffffff,.2,.55),spatie=M(0x1c1d20,.2,.55),messing=M(0xe0a83a,1,.28),print=M(0x1f5a44,.2,.6),chip=M(0x111214,.4,.3),geel=M(0xfcc916,.1,.5);
 const E=new T.Group();s.add(E);const D=[];
 const mesh=(g,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;o.position.set(x,y,z);if(p)p.add(o);return o};
 const vorm=(w,h,q)=>{const x=-w/2,y=-h/2,a=new T.Shape();a.moveTo(x+q,y);a.lineTo(x+w-q,y);a.absarc(x+w-q,y+q,q,-Math.PI/2,0);a.lineTo(x+w,y+h-q);a.absarc(x+w-q,y+h-q,q,0,Math.PI/2);a.lineTo(x+q,y+h);a.absarc(x+q,y+h-q,q,Math.PI/2,Math.PI);a.lineTo(x,y+q);a.absarc(x+q,y+q,q,Math.PI,Math.PI*1.5);return a};
 const plaat=(w,d,h,q=.14,b=.012)=>{const klein=w*d<2,g=new T.ExtrudeGeometry(vorm(w,d,q),{depth:h,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:klein?1:3,curveSegments:klein?4:12});g.rotateX(-Math.PI/2);g.translate(0,-h/2,0);return g};
 const cyl=(a,b,h,n=32)=>new T.CylinderGeometry(a,b,h,n);
 const deel=(huis,weg,draai,t0,...ms)=>{const g=new T.Group();ms.forEach(m=>g.add(m));smelt(g);E.add(g);D.push({g,huis,weg,draai,t0});return g};
 const W=4.3,Dp=2.9;
 const bodem=new T.Group();mesh(plaat(W,Dp,.07,.16,.015),alu,bodem);for(const x of[-1.75,1.75])for(const z of[-1.1,1.1])mesh(cyl(.09,.08,.04),zwart,bodem,x,-.055,z);deel(V(0,0,0),V(0,-1.35,0),V(0,-.12,0),.3,bodem);
 const rand=vorm(W,Dp,.16),gat=vorm(W-.14,Dp-.14,.11);rand.holes.push(gat);const rg=new T.ExtrudeGeometry(rand,{depth:.13,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3,curveSegments:20});rg.rotateX(-Math.PI/2);
 const romp=new T.Group();mesh(rg,alu,romp,0,.04,0);for(let i=0;i<3;i++)mesh(new T.BoxGeometry(.02,.05,i?.14:.24),zwart,romp,-W/2-.006,.11,-.6+i*.3);deel(V(),V(0,-.6,0),V(),.27,romp);
 const acc=new T.Group();for(let i=0;i<4;i++){mesh(plaat(.86,.9,.08,.08),zwart,acc,-1.38+i*.92,0,.66);mesh(plaat(.3,.08,.02,.02),geel,acc,-1.38+i*.92,.055,.66)}deel(V(0,.09,0),V(0,-.8,.25),V(0,.08,0),.24,acc);
 const pb=new T.Group();mesh(plaat(3.9,1.2,.04,.08),print,pb,0,0,-.62);mesh(plaat(.62,.62,.09,.04),chip,pb,-.3,.06,-.62);mesh(plaat(.4,.4,.02,.02),staal,pb,-.3,.115,-.62);
 for(let i=0;i<4;i++)mesh(plaat(.2,.34,.06,.02),chip,pb,.35+i*.27,.05,-.7);for(let i=0;i<46;i++)mesh(plaat(.05+r()*.07,.04,.04,.01),r()<.3?messing:chip,pb,-1.75+r()*3.5,.04,-1.12+r()*.95);
 for(let i=0;i<9;i++)mesh(new T.BoxGeometry(.012,.006,.5+r()*.5),messing,pb,-1.6+i*.13,.026,-.6);
 deel(V(0,.1,0),V(0,-.22,-.15),V(.1,0,0),.18,pb);
 const fan=new T.Group();mesh(new T.TorusGeometry(.34,.035,12,48),alu2,fan).rotation.x=Math.PI/2;const rad=new T.Group();rad.userData.los=true;fan.add(rad);mesh(cyl(.09,.09,.09),staal,rad);for(let i=0;i<11;i++){const h=i/11*Math.PI*2,b=mesh(new T.BoxGeometry(.24,.07,.022),zwart,rad,Math.cos(h)*.2,0,-Math.sin(h)*.2);b.rotation.y=h+.45}
 smelt(rad);fan.position.set(1.45,0,-.62);const fg=new T.Group();fg.add(fan);deel(V(0,.17,0),V(.9,.15,-.2),V(0,0,-.3),.14,fg);
 deel(V(0,.2,0),V(0,.42,0),V(),.12,mesh(plaat(W,Dp,.06),alu));
 const TEKEN=[['esc','1','2','3','4','5','6','7','8','9','0','-','\u232b'],['tab','A','Z','E','R','T','Y','U','I','O','P','$'],['Q','S','D','F','G','H','J','K','L','M','\u23ce'],['\u21e7','W','X','C','V','B','N',',','.','\u21e7']];const K=[],rijen=[];
 const blad=tex(doek(1024,768,(g)=>{g.textAlign='center';g.textBaseline='middle';TEKEN.flat().forEach((c,i)=>{g.fillStyle=c==='\u23ce'?'#1c1d20':'#c9cdc6';g.font=(c.length>1?'600 34px':'600 58px')+' Tekst,sans-serif';g.fillText(c,i%8*128+64,Math.floor(i/8)*128+67)})}));
 TEKEN.forEach((rij,j)=>{const n=rij.length,bw=3.7/n,im=new T.InstancedMesh(plaat(bw-.06,.25,.05,.045,.008),toets,n);im.castShadow=im.receiveShadow=true;im.frustumCulled=false;E.add(im);rijen.push(im);
  rij.forEach((c,i)=>{const x=-1.85+bw*(i+.5),z=-1.02+j*.31;im.setColorAt(i,new T.Color(c==='\u23ce'?0xfcc916:0x1c1d20));K.push({im,i,huis:V(x,.27,z),weg:V(x*.22,1.05+r()*.55,z*.25),draai:V((r()-.5)*1.1,(r()-.5)*.8,(r()-.5)*1.1),t0:.02+r()*.12,f:i*.55+j})})});
 const lg=new T.BufferGeometry(),lp=new T.BufferAttribute(new Float32Array(K.length*12),3),lu=[],li=[];K.forEach((_,i)=>{const u=i%8/8,v=1-Math.floor(i/8)/6;lu.push(u,v,u+.125,v,u,v-1/6,u+.125,v-1/6);const o=i*4;li.push(o,o+2,o+1,o+2,o+3,o+1)});lp.setUsage(T.DynamicDrawUsage);lg.setAttribute('position',lp);lg.setAttribute('uv',new T.Float32BufferAttribute(lu,2));lg.setIndex(li);
 const letters=new T.Mesh(lg,new T.MeshBasicMaterial({map:blad,transparent:true,depthWrite:false}));letters.frustumCulled=false;letters.renderOrder=2;E.add(letters);
 const Mt=new T.Matrix4(),Qt=new T.Quaternion(),Et=new T.Euler(),Pt=V(),EEN=V(1,1,1),h=V(),HOEKJES=[[-.11,-.11],[.11,-.11],[-.11,.11],[.11,.11]];let toetsStand='';
 const zetToetsen=(e,slag)=>{const nu=e.toFixed(4)+(slag?slag.map(x=>x.toFixed(2)).join():'');if(nu===toetsStand)return;toetsStand=nu;K.forEach((q,i)=>{const k=ss(0,1,clamp((e-q.t0*.55)/(1-.55*.5)));Pt.copy(q.weg).multiplyScalar(k).add(q.huis);if(slag)Pt.y-=slag[i]*.035;Et.set(q.draai.x*k,q.draai.y*k,q.draai.z*k);Mt.compose(Pt,Qt.setFromEuler(Et),EEN);q.im.setMatrixAt(q.i,Mt);HOEKJES.forEach(([x,z],n)=>{h.set(x,.036,z).applyMatrix4(Mt);lp.setXYZ(i*4+n,h.x,h.y,h.z)})});rijen.forEach(m=>m.instanceMatrix.needsUpdate=true);lp.needsUpdate=true};
 deel(V(0,.27,.22),V(0,.92,.3),V(),.08,mesh(plaat(1.5,.24,.05,.04,.008),spatie));
 deel(V(0,.245,.86),V(0,.8,.9),V(-.18,0,0),.06,mesh(plaat(1.4,.8,.02,.08,.006),M(0x5d6166,.9,.18)));
 for(let i=0;i<8;i++){const x=(i%4-1.5)*1.3,z=i<4?-1.25:1.25;const b=new T.Group();mesh(cyl(.03,.03,.26,12),staal,b,0,-.13);mesh(cyl(.075,.075,.05,6),staal,b);deel(V(x,.27,z),V(x*.3,1.9+(i%3)*.2,z*.3),V(0,4,0),.3+i*.02,b)}
 const as=mesh(cyl(.075,.075,3.4),alu2);as.rotation.z=Math.PI/2;deel(V(0,.27,-1.46),V(0,.3,-.75),V(),.2,as);
 const lid=new T.Group();lid.position.set(0,.34,-1.45);E.add(lid);
 const achter=new T.Group();mesh(plaat(W,Dp,.08),alu,achter,0,.05,Dp/2);const lus=[[-.05,0],[-.3,-.22],[-.56,-.14],[-.54,.12],[-.28,.14],[0,0],[.28,-.14],[.54,-.12],[.56,.14],[.3,.22],[.05,0]].map(([x,z],i)=>V(x,i===5?.03:0,z));const strik=new T.Group();const eerst=veter(lus,.032,{punt:false,seg:90});strik.add(eerst);for(const k of[-1,1]){const u=veter([V(0,.02,0),V(k*.12,0,.2),V(k*.2,0,.42),V(k*.34,0,.56)],.032,{stof:eerst.lijf.material,seg:24});u.groei(1);strik.add(u)}strik.children[0].groei(1);strik.position.set(0,.135,Dp/2);strik.userData.los=true;achter.add(strik);smelt(achter);lid.add(achter);
 const REGELS=['const probleem = zoek();','let werkt = false;','','while (!werkt) {','  const idee = bedenk(probleem);','  bouw(idee);','  werkt = test(idee);','}','','toon(oplossing);'],TOT=REGELS.join('').length,EINDEN=[[92,0]];
 const st=tex(doek(1280,800,(g)=>{g.scale(1.25,1.25);g.fillStyle='#101214';g.fillRect(0,0,1024,640);
  g.fillStyle='#2a2d31';g.fillRect(0,0,1024,52);[0,1,2].forEach(i=>{g.fillStyle=['#d3200f','#fcc916','#6f7478'][i];g.beginPath();g.arc(34+i*30,26,9,0,7);g.fill()});
  g.fillStyle='#181b1f';g.fillRect(0,52,14,588);g.fillStyle='#fcc916';g.fillRect(0,70,5,44);g.font='600 34px ui-monospace,Consolas,monospace';g.textBaseline='middle';
  REGELS.forEach((t,i)=>{const y=106+i*47;g.fillStyle='#565b60';g.fillText(String(i+1).padStart(2,' '),24,y);for(let n=1;n<=t.length;n++)EINDEN.push([92+g.measureText(t.slice(0,n)).width,i]);
   let x=92;for(const w of t.split(/(\s+|[().{};!=])/)){g.fillStyle=/^(const|let|while)$/.test(w)?'#ff5a46':/^(zoek|bedenk|bouw|test|toon)$/.test(w)?'#fcc916':'#eef0ea';g.fillText(w,x,y);x+=g.measureText(w).width}});
  g.fillStyle='#fcc916';g.beginPath();g.roundRect(690,524,290,76,38);g.fill();g.fillStyle='#101214';g.font='700 36px Tekst,sans-serif';g.fillText('Het werkt',752,563)}));
 const uT={value:new T.Vector4(92,0,0,0)},schrijf=(n,c)=>uT.value.set(...EINDEN[n],c,n>=TOT?1:0);
 const glas=new T.MeshBasicMaterial({map:st,color:0x555555});glas.onBeforeCompile=q=>{q.uniforms.uT=uT;q.uniforms.uG={value:new T.Color(0xfcc916)};q.uniforms.uZ={value:new T.Color(0x101214)};
  q.fragmentShader='uniform vec4 uT;uniform vec3 uG,uZ;\n'+q.fragmentShader.replace('#include <map_fragment>',`vec4 sd=texture2D(map,vMapUv);vec2 q=vec2(vMapUv.x*1024.,(1.-vMapUv.y)*640.);float rij=floor((q.y-82.5)/47.);
  if(q.x>688.&&q.x<982.&&q.y>522.&&q.y<602.){if(uT.w<.5)sd.rgb=uZ;}else if(q.x>86.&&q.y>82.5&&(rij>uT.y||rij==uT.y&&q.x>uT.x+1.))sd.rgb=uZ;
  if(uT.z>.5&&q.x>uT.x+4.&&q.x<uT.x+20.&&abs(q.y-106.-uT.y*47.)<19.)sd.rgb=uG;diffuseColor*=sd;`)};
 const paneel=new T.Group();mesh(plaat(W-.08,Dp-.08,.03,.12,.006),zwart,paneel,0,-.012,Dp/2);const beeld=new T.Mesh(new T.PlaneGeometry(W-.24,Dp-.28),glas);beeld.rotation.x=Math.PI/2;beeld.position.set(0,-.038,Dp/2);paneel.add(beeld);const oog=mesh(new T.CircleGeometry(.028,20),chip,paneel,0,-.042,Dp-.085);oog.rotation.x=Math.PI/2;lid.add(paneel);
 const poort=new T.Group();mesh(new T.BoxGeometry(.04,.09,.3),zwart,poort);deel(V(W/2+.008,.11,.35),V(1.1,-.2,0),V(),.22,poort);
 const kabel=veter([V(W/2+4,-.3,12),V(W/2+2,-.2,8),V(W/2+.75,-.09,4.8),V(W/2+.2,-.09,3.1),V(W/2+.55,-.09,1.9),V(W/2+.72,-.06,.95),V(W/2+.5,.1,.45),V(W/2+.36,.11,.35)],.05,{seg:ctx.lo?220:340});E.add(kabel);
 const vl=new T.Mesh(new T.PlaneGeometry(80,80),new T.ShadowMaterial({color:0x3a0300,opacity:.5}));vl.rotation.x=-Math.PI/2;vl.receiveShadow=true;s.add(vl);
 const L=new T.DirectionalLight(0xfff4e8,2.4);L.position.set(4,9,6);L.castShadow=true;L.shadow.mapSize.set(ctx.lo?1024:1536,ctx.lo?1024:1536);L.shadow.autoUpdate=false;Object.assign(L.shadow.camera,{left:-6,right:6,top:8,bottom:-4,near:1,far:26});L.shadow.bias=-.0006;L.shadow.normalBias=.02;L.shadow.radius=5;s.add(L);s.add(new T.HemisphereLight(0xffd8cc,0x5a0a04,.8));
 let stand='';return {s,cam,glad:true,film:1,vig:.35,bloei:.14,update(p,t,dt){
  const e=1-ss(.2,.56,p),open=ss(.56,.68,p),typ=clamp((p-.63)/.2),w=ctx.asp<.8;
  for(const d of D){const k=ss(0,1,clamp((e-d.t0*.55)/(1-.55*.5)));d.g.position.copy(d.weg).multiplyScalar(k).add(d.huis);d.g.rotation.set(d.draai.x*k,d.draai.y*k,d.draai.z*k)}
  const k1=ss(0,1,clamp(e*1.25-.12)),k2=ss(0,1,clamp(e*1.2));
  achter.position.set(0,k2*2.95,-k2*.6);achter.rotation.x=-k2*.12;paneel.position.set(0,k1*2.25,-k1*.35);paneel.rotation.x=-k1*.06;
  lid.rotation.x=-1.86*open;rad.rotation.y=-t*(1+open*9);
  zetToetsen(e,open>.9&&typ<1?K.map(q=>Math.pow(Math.max(0,Math.sin(t*13+q.f*2.7)),24)):null);
  beeld.material.color.setScalar(lerp(.15,1,ss(.5,1,open)));
  schrijf(Math.floor(TOT*typ),open>.5&&Math.floor(t*2)%2?1:0);
  kabel.position.set(poort.parent.position.x-W/2-.008,poort.parent.position.y-.11,0);kabel.groei(1);
  E.position.set(0,-.55-e*.55,0);E.rotation.y=-.62+p*1.15+ctx.mx*.22;vl.position.y=E.position.y-.11-e*1.45;const nu=[e,open,E.rotation.y].map(x=>x.toFixed(3)).join();if(nu!==stand){stand=nu;L.shadow.needsUpdate=true}
  const duik=ss(.88,1,p),inn=1-ss(0,.16,p);const dist=lerp(w?21+e*4:12.4+e*3.4,3,duik)+inn*5;const zij=w?0:lerp(-1,1,ss(.44,.6,p))*(2.15+e*.1)*(1-duik);
  cam.position.set(Math.sin(.16)*dist,dist*.36+ctx.my*.8,dist);cam.lookAt(zij,(w?-1.6-e*.4:.15+e*.35)*(1-duik)+duik*1.2,0)}}}
