import * as T from 'three';import {V,ss,lerp,clamp,veter,doek,tex,toeval} from './hulp.js';
export function maakMotor(ctx){
 const s=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,100),ROOD=0xd3200f;s.background=new T.Color(ROOD);s.environment=ctx.envRood;
 const r=toeval(11);const korrel=tex(doek(256,256,(g,w,h)=>{const d=g.createImageData(w,h);for(let i=0;i<d.data.length;i+=4){const v=120+r()*110;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)}),false,[3,3]);
 const groef=tex(doek(8,256,(g,w,h)=>{for(let y=0;y<h;y++){g.fillStyle=`hsl(0,0%,${50+r()*45}%)`;g.fillRect(0,y,w,1)}}),false,[1,2]);
 const M=(c,m,ro,x={})=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:ro,...x});
 const alu=M(0xc9ccce,1,.5,{bumpMap:korrel,bumpScale:.8,roughnessMap:korrel}),alu2=M(0xa9adb0,1,.62,{bumpMap:korrel,bumpScale:1.4}),staal=M(0xe6e8ea,1,.2,{roughnessMap:groef,bumpMap:groef,bumpScale:.25}),chroom=M(0xffffff,1,.06),zwart=M(0x17181a,.35,.42,{bumpMap:korrel,bumpScale:.4}),messing=M(0xe0a83a,1,.28),wit=M(0xf5f3ec,0,.22),pak=M(0x2f6b55,0,.8),rubber=M(0x101112,0,.65);
 const E=new T.Group();s.add(E);const D=[];
 const mesh=(g,m,p)=>{const x=new T.Mesh(g,m);x.castShadow=x.receiveShadow=true;if(p)p.add(x);return x};
 const deel=(huis,weg,draai,t0,...ms)=>{const g=new T.Group();ms.forEach(m=>g.add(m));E.add(g);const d={g,huis,weg,draai,t0};D.push(d);return g};
 const lat=(pts,n=48)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),n);
 const extr=(sh,d,b=.015)=>new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:28});
 const rr=(w,h,q,gat)=>{const x=-w/2,y=-h/2,a=new T.Shape();a.moveTo(x+q,y);a.lineTo(x+w-q,y);a.absarc(x+w-q,y+q,q,-Math.PI/2,0);a.lineTo(x+w,y+h-q);a.absarc(x+w-q,y+h-q,q,0,Math.PI/2);a.lineTo(x+q,y+h);a.absarc(x+q,y+h-q,q,Math.PI/2,Math.PI);a.lineTo(x,y+q);a.absarc(x+q,y+q,q,Math.PI,Math.PI*1.5);if(gat){const p=new T.Path();p.absarc(0,0,gat,0,Math.PI*2,true);a.holes.push(p)}return a};
 const plat=(sh,d,b)=>{const g=extr(sh,d,b);g.rotateX(-Math.PI/2);return g};
 const cyl=(a,b,h,n=40)=>new T.CylinderGeometry(a,b,h,n);
 const bout=(L=.3)=>{const g=new T.Group();mesh(cyl(.028,.028,L,14),staal,g).position.y=-L/2;const k=mesh(cyl(.058,.058,.05,6),staal,g);k.position.y=.02;mesh(cyl(.075,.075,.012,20),staal,g).position.y=-.008;return g};
 const peer=(gat)=>{const a=new T.Shape();a.absarc(0,0,.86,Math.PI*.78,Math.PI*2.22);a.lineTo(.56,.78);a.lineTo(-.56,.78);a.closePath();if(gat){const p=new T.Path();p.absarc(0,0,gat,0,Math.PI*2,true);a.holes.push(p)}return a};
 for(const k of[1,-1]){const g=new T.Group();const a=mesh(extr(peer(.62),.26,.03),alu2,g);a.position.z=k>0?.02:-.28;const b=mesh(extr(peer(.2),.06,.02),alu2,g);b.position.z=k>0?.3:-.36;
  const lager=mesh(new T.TorusGeometry(.2,.045,14,40),staal,g);lager.position.z=k*.4;for(let i=0;i<8;i++){const h=i/8*Math.PI*2+.2;const rb=mesh(new T.BoxGeometry(.4,.035,.05),alu2,g);rb.position.set(Math.cos(h)*.45,Math.sin(h)*.45,k*.385);rb.rotation.z=h}
  for(let i=0;i<9;i++){const h=Math.PI*(.8+i*.175);const o=mesh(cyl(.07,.07,.34,18),alu2,g);o.rotation.x=Math.PI/2;o.position.set(Math.cos(h)*.9,Math.sin(h)*.9,k*.17);if(k>0){const bb=bout(.3);bb.rotation.x=Math.PI/2;bb.position.set(Math.cos(h)*.9,Math.sin(h)*.9,.37);deel(V(),V(0,0,2.9+(i%3)*.22),V(0,0,3),.05+i*.02,bb)}}
  deel(V(),V(0,0,k*1.35),V(),.12,g)}
 deel(V(),V(0,0,.62),V(),.2,mesh(extr(peer(.63),.012,0),pak));
 const kruk=new T.Group();for(const z of[-.17,.17]){const a=mesh(cyl(.56,.56,.13,64),staal,kruk);a.rotation.x=Math.PI/2;a.position.z=z;const c=mesh(cyl(.2,.2,.02,40),zwart,kruk);c.rotation.x=Math.PI/2;c.position.set(0,-.32,z+Math.sign(z)*.066)}
 for(const [z,l] of[[-.75,1.05],[.7,.95]]){const a=mesh(cyl(.1,.1,l,28),staal,kruk);a.rotation.x=Math.PI/2;a.position.z=z}const pen=mesh(cyl(.09,.09,.4,24),chroom,kruk);pen.rotation.x=Math.PI/2;pen.position.y=.3;
 deel(V(),V(),V(),0,kruk);
 const sh=new T.Shape();sh.absarc(0,0,.17,Math.PI*.62,Math.PI*2.38);sh.lineTo(.055,.93);sh.absarc(0,1.02,.11,-Math.PI*.3,Math.PI*1.3);sh.closePath();for(const [y,q] of[[0,.1],[1.02,.062]]){const p=new T.Path();p.absarc(0,y,q,0,Math.PI*2,true);sh.holes.push(p)}
 const st=mesh(extr(sh,.09,.012),staal);st.position.z=-.045;const stang=new T.Group();stang.add(st);E.add(stang);
 const zui=new T.Group();mesh(lat([[0,.2],[.38,.17],[.425,.14],[.425,.1],[.4,.1],[.4,.075],[.425,.075],[.425,.04],[.4,.04],[.4,.015],[.425,.015],[.425,-.26],[.39,-.28],[.36,-.26],[.36,.05],[0,.05]],64),alu,zui);
 for(const y of[.0875,.0275]){const a=mesh(new T.TorusGeometry(.414,.0115,8,64,6.1),zwart,zui);a.rotation.x=Math.PI/2;a.position.y=y}const pp=mesh(cyl(.06,.06,.8,24),chroom,zui);pp.rotation.x=Math.PI/2;pp.position.y=-.08;E.add(zui);
 deel(V(),V(0,.85,0),V(),.24,mesh(lat([[.445,.72],[.52,.72],[.52,1.98],[.445,1.98],[.445,.72]],64),staal));
 const ribG=plat(rr(1.62,1.5,.3,.5),.042,.012);for(let i=0;i<9;i++)deel(V(0,.86+i*.122,0),V(0,.85+(i-4)*.085,0),V(0,(i-4)*.05,0),.24+(i%3)*.01,mesh(ribG,alu));
 deel(V(0,.79,0),V(0,.46,0),V(),.24,mesh(plat(rr(1.2,1.2,.2,.5),.012,0),pak));
 const kop=new T.Group();mesh(plat(rr(1.3,1.24,.24),.12,.02),alu,kop);const rk=plat(rr(1.66,1.54,.32),.036,.012);for(let i=0;i<4;i++){const a=mesh(rk,alu,kop);a.position.y=.16+i*.1;a.scale.setScalar(1-i*.045);a.scale.y=1}mesh(cyl(.2,.26,.5,32),alu,kop).position.y=.3;deel(V(0,2,0),V(0,1.62,0),V(0,.5,0),.36,kop);
 for(let i=0;i<4;i++){const x=(i&1?1:-1)*.56,z=(i&2?1:-1)*.5;const b=bout(1.5);deel(V(x,2.56,z),V(0,2.35+i*.08,0),V(0,5,0),.42+i*.02,b)}
 const bg=new T.Group();mesh(cyl(.075,.075,.24,24),staal,bg).position.y=-.1;mesh(cyl(.135,.135,.14,6),staal,bg).position.y=.09;mesh(lat([[0,.15],[.1,.15],[.105,.2],[.08,.24],[.085,.3],[.075,.33],[.08,.38],[.07,.41],[.075,.46],[.055,.55],[0,.56]],32),wit,bg).position.y=0;mesh(cyl(.035,.035,.13,16),messing,bg).position.y=.61;const el=mesh(cyl(.018,.018,.08,10),messing,bg);el.position.y=-.26;const hk=mesh(new T.TorusGeometry(.05,.014,8,14,Math.PI*.6),staal,bg);hk.position.set(.02,-.27,0);hk.rotation.z=-Math.PI*.5;
 const bd=deel(V(0,2.58,0),V(0,2.25,0),V(0,9,0),.5,bg);
 const vonk=new T.PointLight(0x9fd0ff,0,4);bg.add(vonk);vonk.position.y=-.3;const vk=new T.Mesh(new T.IcosahedronGeometry(.05,1),new T.MeshBasicMaterial({color:new T.Color(6,10,18)}));vk.position.set(.01,-.31,0);bg.add(vk);
 const tand=(n,R,d,gat,sp)=>{const a=new T.Shape(),h=Math.PI*2/n;for(let i=0;i<n;i++){const q=i*h;for(const [k,rad] of[[-.27,R-.07],[-.16,R],[.16,R],[.27,R-.07]]){const x=Math.cos(q+k*h)*rad,y=Math.sin(q+k*h)*rad;i+k==-.27?a.moveTo(x,y):a.lineTo(x,y)}}a.closePath();const g0=new T.Path();g0.absarc(0,0,gat,0,Math.PI*2,true);a.holes.push(g0);for(let i=0;i<sp;i++){const q=i/sp*Math.PI*2,p=new T.Path();p.absarc(Math.cos(q)*R*.58,Math.sin(q)*R*.58,R*.19,0,Math.PI*2,true);a.holes.push(p)}return extr(a,d,.01)};
 const t1=mesh(tand(16,.31,.1,.09,0),staal),t2=mesh(tand(38,.74,.1,.1,6),messing),t3=mesh(tand(20,.39,.12,.08,5),staal);
 const T1=deel(V(0,0,.52),V(0,0,2),V(),.1,t1),T2=deel(V(-.62,-.76,.52),V(-.5,-.25,2.6),V(),.08,t2),T3=deel(V(-1.42,-1.42,.5),V(-1,-.5,2.1),V(),.06,t3);
 const vw=new T.Group();const sch=mesh(cyl(.66,.66,.1,64),zwart,vw);sch.rotation.x=Math.PI/2;for(let i=0;i<18;i++){const h=i/18*Math.PI*2,b=mesh(new T.BoxGeometry(.24,.02,.17),alu,vw);b.position.set(Math.cos(h)*.52,Math.sin(h)*.52,-.12);b.rotation.z=h+.5}const nf=mesh(cyl(.15,.17,.2,6),staal,vw);nf.rotation.x=Math.PI/2;nf.position.z=-.12;mesh(new T.TorusGeometry(.65,.03,10,64),staal,vw).position.z=-.2;const VW=deel(V(0,0,-.62),V(0,0,-2.3),V(),.1,vw);
 const cb=new T.Group();const hs=mesh(cyl(.2,.2,.62,32),alu,cb);hs.rotation.z=Math.PI/2;mesh(lat([[.12,0],[.2,0],[.26,.08],[.34,.12],[.34,.15],[.24,.13],[.12,.05]],40),messing,cb).rotation.z=-Math.PI/2;cb.children.at(-1).position.x=.3;mesh(cyl(.17,.17,.5,28),alu2,cb).position.y=.3;mesh(cyl(.12,.12,.08,20),messing,cb).position.y=.58;mesh(cyl(.21,.19,.34,28),alu2,cb).position.y=-.32;mesh(cyl(.05,.05,.08,6),messing,cb).position.y=-.53;deel(V(1.12,1.2,0),V(1.5,.95,0),V(.9,0,0),.2,cb);
 const uk=new T.CatmullRomCurve3([V(-.72,1.15,0),V(-1.05,1.12,.02),V(-1.4,.7,.1),V(-1.42,-.1,.2),V(-1.1,-.95,.15),V(0,-1.25,.05),V(1.3,-1.22,0),V(2.4,-1,0)]);
 const ug=new T.TubeGeometry(uk,160,.13,24),pa=ug.attributes.position,no=ug.attributes.normal;for(let i=0;i<=160;i++){const t=i/160,k=ss(.5,.72,t)*.17-ss(.86,.97,t)*.14;for(let j=0;j<=24;j++){const q=i*25+j;pa.setXYZ(q,pa.getX(q)+no.getX(q)*k,pa.getY(q)+no.getY(q)*k,pa.getZ(q)+no.getZ(q)*k)}}ug.computeVertexNormals();
 const ut=new T.Group();mesh(ug,chroom,ut);const fl=mesh(cyl(.24,.24,.06,6),staal,ut);fl.rotation.z=Math.PI/2;fl.position.set(-.8,1.15,0);deel(V(),V(-1.5,.2,0),V(0,-.35,0),.16,ut);
 const vl=new T.Mesh(new T.PlaneGeometry(80,80),new T.ShadowMaterial({color:0x3a0300,opacity:.5}));vl.rotation.x=-Math.PI/2;vl.position.y=-2.1;vl.receiveShadow=true;s.add(vl);
 const L=new T.DirectionalLight(0xfff4e8,2.6);L.position.set(4,9,6);L.castShadow=true;L.shadow.mapSize.set(ctx.lo?1024:2048,ctx.lo?1024:2048);Object.assign(L.shadow.camera,{left:-6,right:6,top:8,bottom:-4,near:1,far:26});L.shadow.bias=-.0006;L.shadow.normalBias=.02;L.shadow.radius=5;s.add(L);s.add(new T.HemisphereLight(0xffd8cc,0x5a0a04,.7));
 let kabel=null,laatst=-1,oud=null;const maakK=(y)=>{if(kabel){E.remove(kabel);kabel.lijf.geometry.dispose();oud=kabel.lijf.material}kabel=veter([V(0,y+.6,0),V(0,y+.95,.02),V(.25,y+1.3,.2),V(.9,y+1.2,.5),V(1.5,y+.55,.3),V(2.1,lerp(y,1.6,.5),-.4),V(2.9,2.2,-1.2),V(4.6,2.7,-2.2),V(9,2.5,-3.4),V(16,3.2,-3),V(30,6,-2)],.05,{punt:false,seg:ctx.lo?210:330,stof:kabel?.lijf.material||oud});kabel.groei(1);E.add(kabel)};
 const dop=mesh(lat([[0,.2],[.05,.2],[.065,.12],[.1,.05],[.1,-.12],[.06,-.14]],28),rubber);E.add(dop);
 let hoek=0;
 return {s,cam,film:1,vig:.35,bloei:.16,update(p,t,dt){
  const e=1-ss(.3,.62,p),aan=ss(.6,.68,p),w=ctx.asp<.8;hoek+=dt*(1.1+aan*11)+ctx.dS*3.2;
  for(const d of D){const k=ss(0,1,clamp((e-d.t0*.55)/(1-.55*.5)));d.g.position.copy(d.weg).multiplyScalar(k).add(d.huis);d.g.rotation.set(d.draai.x*k,d.draai.y*k,d.draai.z*k)}
  kruk.rotation.z=hoek;const sx=-Math.sin(hoek)*.3,sy=Math.cos(hoek)*.3,L2=1.02,ph=Math.asin(sx/L2);stang.position.set(sx,sy,0);stang.rotation.z=ph;zui.position.y=sy+Math.cos(ph)*L2+.08;
  T1.rotation.z=hoek;T2.rotation.z=-hoek*16/38+.02;T3.rotation.z=hoek*16/20;VW.rotation.z=hoek;
  const top=Math.pow(Math.max(0,Math.cos(hoek)),30);vonk.intensity=top*(6+e*10);vk.scale.setScalar(.01+top*(.6+Math.sin(t*90)*.4));vk.visible=e>.03;
  const by=bd.position.y;if(Math.abs(by-laatst)>.02){laatst=by;maakK(by)}dop.position.set(0,by+.72,0);
  const tr=aan*.012;E.position.set(Math.sin(t*71)*tr,-.45-e*1.5+Math.sin(t*93)*tr,0);E.rotation.y=-.75+p*1.5+ctx.mx*.25;E.rotation.x=0;vl.position.y=-2.1-e*.3;
  const duik=ss(.86,1,p),inn=1-ss(0,.16,p);const dist=lerp(w?15.5+e*6.5:10.2+e*4.6,2.2,duik)+inn*5;const zij=w?0:lerp(-1,1,ss(.42,.6,p))*(1.35+e*.55)*(1-duik);
  cam.position.set(Math.sin(.18)*dist,1.7+ctx.my*.8+duik*.6,dist);cam.lookAt(zij,(w?-1.5-e*.35:.05-e*.12)*(1-duik)+duik*1.6,0)}}}
