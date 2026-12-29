import * as T from 'three';import {V,ss,lerp,clamp,veter,doek,tex,toeval} from './hulp.js';
export function maakBouw(ctx){
 const s=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,100),ROOD=0xd3200f;s.background=new T.Color(ROOD);s.environment=ctx.envRood;
 const r=toeval(11);const korrel=tex(doek(256,256,(g,w,h)=>{const d=g.createImageData(w,h);for(let i=0;i<d.data.length;i+=4){const v=120+r()*110;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)}),false,[3,3]);
 const M=(c,m,ro,x={})=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:ro,...x});
 const alu=M(0xc9ccce,1,.46,{bumpMap:korrel,bumpScale:.5}),alu2=M(0x9da1a5,1,.55),staal=M(0xe6e8ea,1,.2),zwart=M(0x17181a,.3,.45),toets=M(0x1c1d20,.2,.55),messing=M(0xe0a83a,1,.28),print=M(0x1f5a44,.2,.6),chip=M(0x111214,.4,.3),geel=M(0xfcc916,.1,.5);
 const E=new T.Group();s.add(E);const D=[];
 const mesh=(g,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;o.position.set(x,y,z);if(p)p.add(o);return o};
 const vorm=(w,h,q)=>{const x=-w/2,y=-h/2,a=new T.Shape();a.moveTo(x+q,y);a.lineTo(x+w-q,y);a.absarc(x+w-q,y+q,q,-Math.PI/2,0);a.lineTo(x+w,y+h-q);a.absarc(x+w-q,y+h-q,q,0,Math.PI/2);a.lineTo(x+q,y+h);a.absarc(x+q,y+h-q,q,Math.PI/2,Math.PI);a.lineTo(x,y+q);a.absarc(x+q,y+q,q,Math.PI,Math.PI*1.5);return a};
 const plaat=(w,d,h,q=.14,b=.012)=>{const g=new T.ExtrudeGeometry(vorm(w,d,q),{depth:h,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:20});g.rotateX(-Math.PI/2);g.translate(0,-h/2,0);return g};
 const cyl=(a,b,h,n=32)=>new T.CylinderGeometry(a,b,h,n);
 const deel=(huis,weg,draai,t0,...ms)=>{const g=new T.Group();ms.forEach(m=>g.add(m));E.add(g);D.push({g,huis,weg,draai,t0});return g};
 const W=4.3,Dp=2.9;
 const bodem=new T.Group();mesh(plaat(W,Dp,.07,.16,.015),alu,bodem);for(const x of[-1.75,1.75])for(const z of[-1.1,1.1])mesh(cyl(.09,.08,.04),zwart,bodem,x,-.055,z);deel(V(0,0,0),V(0,-1.35,0),V(0,-.12,0),.3,bodem);
 const rand=vorm(W,Dp,.16),gat=vorm(W-.14,Dp-.14,.11);rand.holes.push(gat);const rg=new T.ExtrudeGeometry(rand,{depth:.13,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3,curveSegments:20});rg.rotateX(-Math.PI/2);
 const romp=new T.Group();mesh(rg,alu,romp,0,.04,0);for(let i=0;i<3;i++)mesh(new T.BoxGeometry(.02,.05,i?.14:.24),zwart,romp,-W/2-.006,.11,-.6+i*.3);deel(V(),V(0,-.6,0),V(),.27,romp);
 const acc=new T.Group();for(let i=0;i<4;i++){mesh(plaat(.86,.9,.08,.08),zwart,acc,-1.38+i*.92,0,.66);mesh(plaat(.3,.08,.02,.02),geel,acc,-1.38+i*.92,.055,.66)}deel(V(0,.09,0),V(0,-.8,.25),V(0,.08,0),.24,acc);
 const pb=new T.Group();mesh(plaat(3.9,1.2,.04,.08),print,pb,0,0,-.62);mesh(plaat(.62,.62,.09,.04),chip,pb,-.3,.06,-.62);mesh(plaat(.4,.4,.02,.02),staal,pb,-.3,.115,-.62);
 for(let i=0;i<4;i++)mesh(plaat(.2,.34,.06,.02),chip,pb,.35+i*.27,.05,-.7);for(let i=0;i<46;i++)mesh(plaat(.05+r()*.07,.04,.04,.01),r()<.3?messing:chip,pb,-1.75+r()*3.5,.04,-1.12+r()*.95);
 for(let i=0;i<9;i++)mesh(new T.BoxGeometry(.012,.006,.5+r()*.5),messing,pb,-1.6+i*.13,.026,-.6);
 deel(V(0,.1,0),V(0,-.22,-.15),V(.1,0,0),.18,pb);
 const fan=new T.Group();mesh(new T.TorusGeometry(.34,.035,12,48),alu2,fan).rotation.x=Math.PI/2;const rad=new T.Group();fan.add(rad);mesh(cyl(.09,.09,.09),staal,rad);for(let i=0;i<11;i++){const h=i/11*Math.PI*2,b=mesh(new T.BoxGeometry(.24,.07,.022),zwart,rad,Math.cos(h)*.2,0,-Math.sin(h)*.2);b.rotation.y=h+.45}
 fan.position.set(1.45,0,-.62);const fg=new T.Group();fg.add(fan);deel(V(0,.17,0),V(.9,.15,-.2),V(0,0,-.3),.14,fg);
 deel(V(0,.2,0),V(0,.42,0),V(),.12,mesh(plaat(W,Dp,.06),alu));
 const TEKEN=[['esc','1','2','3','4','5','6','7','8','9','0','-','\u232b'],['tab','A','Z','E','R','T','Y','U','I','O','P','$'],['Q','S','D','F','G','H','J','K','L','M','\u23ce'],['\u21e7','W','X','C','V','B','N',',','.','\u21e7']];const toetsen=[];
 const letter=(c,donker)=>new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(doek(128,128,(g,w,h)=>{g.fillStyle=donker?'#1c1d20':'#c9cdc6';g.font=(c.length>1?'600 34px':'600 58px')+' Tekst,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(c,w/2,h/2+3)}))});
 TEKEN.forEach((rij,j)=>{const n=rij.length,bw=3.7/n;for(let i=0;i<n;i++){const enter=j===2&&i===n-1;const k=mesh(plaat(bw-.06,.25,.05,.045,.008),enter?geel:toets);const x=-1.85+bw*(i+.5),z=-1.02+j*.31;const l=new T.Mesh(new T.PlaneGeometry(.22,.22),letter(rij[i],enter));l.rotation.x=-Math.PI/2;l.position.y=.036;k.add(l);deel(V(x,.27,z),V(x*.22,1.05+r()*.55,z*.25),V((r()-.5)*1.1,(r()-.5)*.8,(r()-.5)*1.1),.02+r()*.12,k);toetsen.push({k,f:i*.55+j})}});
 deel(V(0,.27,.22),V(0,.92,.3),V(),.08,mesh(plaat(1.5,.24,.05,.04,.008),toets));
 deel(V(0,.245,.86),V(0,.8,.9),V(-.18,0,0),.06,mesh(plaat(1.4,.8,.02,.08,.006),M(0x5d6166,.9,.18)));
 for(let i=0;i<8;i++){const x=(i%4-1.5)*1.3,z=i<4?-1.25:1.25;const b=new T.Group();mesh(cyl(.03,.03,.26,12),staal,b,0,-.13);mesh(cyl(.075,.075,.05,6),staal,b);deel(V(x,.27,z),V(x*.3,1.9+(i%3)*.2,z*.3),V(0,4,0),.3+i*.02,b)}
 const as=mesh(cyl(.075,.075,3.4),alu2);as.rotation.z=Math.PI/2;deel(V(0,.27,-1.46),V(0,.3,-.75),V(),.2,as);
 const lid=new T.Group();lid.position.set(0,.34,-1.45);E.add(lid);
 const achter=new T.Group();mesh(plaat(W,Dp,.08),alu,achter,0,.05,Dp/2);const lus=[[-.05,0],[-.3,-.22],[-.56,-.14],[-.54,.12],[-.28,.14],[0,0],[.28,-.14],[.54,-.12],[.56,.14],[.3,.22],[.05,0]].map(([x,z],i)=>V(x,i===5?.03:0,z));const strik=new T.Group();strik.add(veter(lus,.032,{punt:false}));for(const k of[-1,1]){const u=veter([V(0,.02,0),V(k*.12,0,.2),V(k*.2,0,.42),V(k*.34,0,.56)],.032);u.groei(1);strik.add(u)}strik.children[0].groei(1);strik.position.set(0,.135,Dp/2);achter.add(strik);lid.add(achter);
 const cv=doek(1536,960,()=>{}),g2=cv.getContext('2d'),st=tex(cv);g2.scale(1.5,1.5);const REGELS=['const probleem = zoek();','let werkt = false;','','while (!werkt) {','  const idee = bedenk(probleem);','  bouw(idee);','  werkt = test(idee);','}','','toon(oplossing);'];const TOT=REGELS.join('').length;
 let getekend=-1,knip=-1;const schrijf=(n,c)=>{if(n===getekend&&c===knip)return;getekend=n;knip=c;g2.fillStyle='#101214';g2.fillRect(0,0,1024,640);
  g2.fillStyle='#2a2d31';g2.fillRect(0,0,1024,52);[0,1,2].forEach(i=>{g2.fillStyle=['#d3200f','#fcc916','#6f7478'][i];g2.beginPath();g2.arc(34+i*30,26,9,0,7);g2.fill()});
  g2.fillStyle='#181b1f';g2.fillRect(0,52,14,588);g2.fillStyle='#fcc916';g2.fillRect(0,70,5,44);g2.font='600 34px ui-monospace,Consolas,monospace';g2.textBaseline='middle';let rest=n,cx=92,cy=106;
  for(let i=0;i<REGELS.length;i++){const t=REGELS[i].slice(0,Math.max(0,rest));g2.fillStyle='#565b60';g2.fillText(String(i+1).padStart(2,' '),24,106+i*47);
   let x=92;for(const w of t.split(/(\s+|[().{};!=])/)){g2.fillStyle=/^(const|let|while)$/.test(w)?'#ff5a46':/^(zoek|bedenk|bouw|test|toon)$/.test(w)?'#fcc916':'#eef0ea';g2.fillText(w,x,106+i*47);x+=g2.measureText(w).width}
   if(rest>0){cx=x;cy=106+i*47}rest-=REGELS[i].length}
  if(c){g2.fillStyle='#fcc916';g2.fillRect(cx+4,cy-19,16,38)}
  if(n>=TOT){g2.fillStyle='#fcc916';g2.beginPath();g2.roundRect(690,524,290,76,38);g2.fill();g2.fillStyle='#101214';g2.font='700 36px Tekst,sans-serif';g2.fillText('Het werkt',752,563)}
  st.needsUpdate=true};
 const paneel=new T.Group();mesh(plaat(W-.08,Dp-.08,.03,.12,.006),zwart,paneel,0,-.012,Dp/2);const beeld=new T.Mesh(new T.PlaneGeometry(W-.24,Dp-.28),new T.MeshBasicMaterial({map:st,color:0x555555}));beeld.rotation.x=Math.PI/2;beeld.position.set(0,-.038,Dp/2);paneel.add(beeld);const oog=mesh(new T.CircleGeometry(.028,20),chip,paneel,0,-.042,Dp-.085);oog.rotation.x=Math.PI/2;lid.add(paneel);
 const poort=new T.Group();mesh(new T.BoxGeometry(.04,.09,.3),zwart,poort);deel(V(W/2+.008,.11,.35),V(1.1,-.2,0),V(),.22,poort);
 const kabel=veter([V(W/2+4,-.3,12),V(W/2+2,-.2,8),V(W/2+.75,-.09,4.8),V(W/2+.2,-.09,3.1),V(W/2+.55,-.09,1.9),V(W/2+.72,-.06,.95),V(W/2+.5,.1,.45),V(W/2+.36,.11,.35)],.05,{seg:ctx.lo?220:340});E.add(kabel);
 const vl=new T.Mesh(new T.PlaneGeometry(80,80),new T.ShadowMaterial({color:0x3a0300,opacity:.5}));vl.rotation.x=-Math.PI/2;vl.receiveShadow=true;s.add(vl);
 const L=new T.DirectionalLight(0xfff4e8,2.4);L.position.set(4,9,6);L.castShadow=true;L.shadow.mapSize.set(ctx.lo?1024:2048,ctx.lo?1024:2048);Object.assign(L.shadow.camera,{left:-6,right:6,top:8,bottom:-4,near:1,far:26});L.shadow.bias=-.0006;L.shadow.normalBias=.02;L.shadow.radius=5;s.add(L);s.add(new T.HemisphereLight(0xffd8cc,0x5a0a04,.8));
 const gloed=new T.PointLight(0xdfe8ff,0,5);E.add(gloed);gloed.position.set(0,1.4,-.4);
 return {s,cam,film:1,vig:.35,bloei:.14,update(p,t,dt){
  const e=1-ss(.28,.56,p),open=ss(.56,.68,p),typ=clamp((p-.63)/.2),w=ctx.asp<.8;
  for(const d of D){const k=ss(0,1,clamp((e-d.t0*.55)/(1-.55*.5)));d.g.position.copy(d.weg).multiplyScalar(k).add(d.huis);d.g.rotation.set(d.draai.x*k,d.draai.y*k,d.draai.z*k)}
  const k1=ss(0,1,clamp(e*1.25-.12)),k2=ss(0,1,clamp(e*1.2));
  achter.position.set(0,k2*2.95,-k2*.6);achter.rotation.x=-k2*.12;paneel.position.set(0,k1*2.25,-k1*.35);paneel.rotation.x=-k1*.06;
  lid.rotation.x=-1.86*open;rad.rotation.y=-t*(1+open*9);
  for(const q of toetsen){const slag=open>.9&&typ<1?Math.pow(Math.max(0,Math.sin(t*13+q.f*2.7)),24):0;q.k.position.y=-slag*.035}
  beeld.material.color.setScalar(lerp(.15,1,ss(.5,1,open)));gloed.intensity=open*2.2;
  schrijf(Math.round(TOT*typ),open>.5&&Math.floor(t*2)%2?1:0);
  kabel.position.set(poort.parent.position.x-W/2-.008,poort.parent.position.y-.11,0);kabel.groei(1);
  E.position.set(0,-.55-e*.55,0);E.rotation.y=-.62+p*1.15+ctx.mx*.22;vl.position.y=E.position.y-.11-e*1.45;
  const duik=ss(.88,1,p),inn=1-ss(0,.16,p);const dist=lerp(w?21+e*4:12.4+e*3.4,3,duik)+inn*5;const zij=w?0:lerp(-1,1,ss(.44,.6,p))*(2.15+e*.1)*(1-duik);
  cam.position.set(Math.sin(.16)*dist,dist*.36+ctx.my*.8,dist);cam.lookAt(zij,(w?-1.6-e*.4:.15+e*.35)*(1-duik)+duik*1.2,0)}}}
