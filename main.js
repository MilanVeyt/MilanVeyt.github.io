import * as T from 'three';import {ss,lerp,clamp,studio} from './hulp.js';import {PROJECTEN} from './data.js';
import {maakHero} from './hero.js';import {maakWerk,WERK0,WERKD} from './werk.js';import {maakBouw} from './bouw.js';import {maakHaven} from './haven.js';import {maakTop} from './top.js';import {maakKamer} from './kamer.js';
const $=i=>document.getElementById(i),rust=matchMedia('(prefers-reduced-motion:reduce)').matches;
function plat(){document.documentElement.classList.add('no3d');const m=$('plat');m.innerHTML='<h1>Milan Veyt</h1><p style="margin-top:20px;max-width:52ch">Bij elk probleem zoek ik de oplossing en bouw die zelf. Met marketing, communicatie en AI. Vanaf 22 maart 2027 zoek ik een stage.</p><p style="margin-top:20px"><a href="over/">Over mij</a>, <a href="blog/">blog</a></p>'+PROJECTEN.map(p=>`<article><h2>${p.naam}</h2><p>${p.tekst}</p>${p.beeld.map(b=>`<img loading="lazy" width="1280" height="800" alt="${p.naam}" src="img/${b}.webp">`).join('')}</article>`).join('')}
$('ogen').innerHTML=[15,55,95,135].map(y=>`<circle cx="20" cy="${y}" r="9"/><circle cx="100" cy="${y}" r="9"/>`).join('');
let r;try{r=new T.WebGLRenderer({canvas:$('gl'),antialias:false,powerPreference:'high-performance',alpha:false})}catch(e){plat()}
if(r)start().catch(e=>{console.error(e);plat()});
async function start(){
 const lo=matchMedia('(pointer:coarse)').matches||Math.min(screen.width,screen.height)<700;
 let af=0;const nodig=PROJECTEN.map(p=>p.beeld[0]);const tot=nodig.length+3;const tel=()=>{af++;const k=af/tot;$('vet').style.strokeDashoffset=1-k;$('pct').textContent=Math.round(k*100)+'%'};$('vet').style.transition='stroke-dashoffset .35s';
 const plaatje=(u)=>new Promise((ok,nee)=>{const i=new Image();i.onload=()=>{tel();ok(i)};i.onerror=()=>nee(new Error(u));i.src=u});
 const img={};await Promise.all([...nodig.map(async b=>{img[b]=await plaatje(`img/${b}-k.webp`)}),document.fonts.load('40px Breed').then(tel),document.fonts.load('600 20px Tekst').then(tel)]);
 const vanBeeld=(i,srgb=true)=>{const t=new T.Texture(i);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return t};
 const cache={},laadTex=(b)=>cache[b]||(cache[b]=(()=>{const t=img[b]?vanBeeld(img[b]):new T.Texture();t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;new T.ImageLoader().load(`img/${b}.webp`,i=>{t.dispose();t.image=i;t.needsUpdate=true});return t})());
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.autoClear=true;r.outputColorSpace=T.LinearSRGBColorSpace;
 const SX=96,SY=54,sd=new Uint8Array(SX*SY),sf=new Float32Array(SX*SY),st=new T.DataTexture(sd,SX,SY,T.RedFormat);st.minFilter=st.magFilter=T.LinearFilter;st.unpackAlignment=1;
 const ctx={lo,rust,asp:1,asp0:innerWidth/innerHeight,mx:0,my:0,intro:rust?1:0,dS:0,zweef:-1,tijd:{value:0},snel:{value:0},res:{value:new T.Vector2()},spoor:{value:st},tex:{img},
  env:studio(r,0x2a2d30,[[0,9,0,12,5,9],[-9,3,3,4,10,6],[9,2,4,3,9,4],[0,2,9,9,2,3]]),envRood:studio(r,0x360602,[[0,9,2,9,2.2,7,0xfff6ee],[-9,3,3,2,11,6.5,0xfff6ee],[9,4,1,1.4,12,5,0xffe9dc],[3,1,9,1,6,1.6],[0,-9,0,14,14,.22,0xff3010],[-3,5,-9,3,7,2.5]])};
 const Z={hero:maakHero(ctx),werk:maakWerk(ctx),bouw:maakBouw(ctx),haven:maakHaven(ctx),top:maakTop(ctx)},kamer=maakKamer(ctx);
 const N=PROJECTEN.length,H=[];let q=0;for(const [k,l] of[['hero',1.7],['werk',N*1.8],['bouw',6.5],['haven',7.8],['top',3.3]]){H.push({k,a:q,b:q+l});q+=l}const EIND=q,HT=.36;ctx.duur={haven:5.6+2*HT,top:3.3+HT,samen:2*HT};
 const deelVan=k=>H.find(h=>h.k===k),pv=(h,S)=>{const a=h.a?h.a-HT:0,l=(h.b===EIND?h.b:h.b+HT)-a,s=clamp(S-a,0,l);if(h.k!=='haven')return s/l;const e=1/ctx.duur.haven,g=(1-e*2.2)/(l-2.2),q=Math.max(0,s-l+2.8);return clamp(g*s+(e-g)*(q<1.2?q*q/2.4:q-.6))};
 const KORT=.824;$('hoogte').style.height=(EIND*KORT+1)*100+'svh';
 const fs=new T.Mesh(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)));fs.frustumCulled=false;const fsS=new T.Scene();fsS.add(fs);const fsC=new T.Camera();
 const vs='varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';const mt=(f,u)=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false});
 const RT=(s=0,d=false)=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:s,depthBuffer:d,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
 const A=RT(lo||devicePixelRatio>1.1?2:4,true),B=RT(lo||devicePixelRatio>1.1?2:4,true),C0=RT(),Bz=RT(0,true),Az=RT(0,true),bl=[0,1,2,3,4].map(()=>RT());
 A.m=lo?null:RT(A.samples,true);B.m=lo?null:RT(A.samples,true);const U=()=>({value:null});
 const mg={tA:U(),tB:U(),uK:{value:0},uAsp:{value:1},uHoek:{value:0},uS:{value:0},uT:ctx.tijd,uC:{value:new T.Vector2(.5,.5)},uR:{value:new T.Vector2()},uF:{value:new T.Vector2(1,1)}};const mengs=[0,1,2,3,4].map(i=>mt(`#define MM ${i}
varying vec2 v;uniform sampler2D tA,tB;uniform float uK,uAsp,uHoek,uS,uT;uniform vec2 uC,uR,uF;
  float h1(float x){return fract(sin(x*91.7)*4375.5);}
  vec4 leesA(vec2 q){return texture2D(tA,clamp(q,.001,.999)*uF.x);}vec4 leesB(vec2 q){return texture2D(tB,clamp(q,.001,.999)*uF.y);}
  void main(){vec2 q=v;float s=clamp(abs(uS),0.,1.);
   float rij=floor(v.y*150.);float b=step(.80,h1(rij+floor(uT*20.)))*s;q.x+=(h1(rij*1.7+floor(uT*20.))-.5)*b*.05;
   vec4 a=vec4(0.);float som=0.;for(int i=-2;i<=2;i++){float w=1.-abs(float(i))*.28;a+=leesA(q+vec2(0.,float(i)*uS*.008))*w;som+=w;}a/=som;
   if(MM<1){gl_FragColor=a;return;}
   if(MM<2){gl_FragColor=mix(a,leesB(q),uK);return;}
   if(MM<3){
    vec2 d=(v-uC)*vec2(uAsp,1.);float R=uK*uK*(1.3+uAsp);float l=length(d);float br=.02+R*.085;vec4 c=l<R?leesB(uC+(v-uC)*1.):a;
    float x=(l-R)/br;if(x>0.&&x<1.){float h=sqrt(max(1.-pow(x*2.-1.,2.),0.));vec2 n2=normalize(d+1e-5);vec3 n=normalize(vec3(n2*(x*2.-1.),h));float li=max(dot(n,normalize(vec3(-.5,.7,.6))),0.);float an=atan(d.y,d.x);vec3 m=vec3(.95,.66,.2)*(.12+.75*li)+vec3(1.,.9,.65)*pow(li,18.)*1.6+vec3(.5,.35,.12)*pow(abs(sin(an*2.+n.x*3.)),6.)*.6;c=vec4(m,1.);}
    else if(x>=1.)c.rgb*=mix(1.,.55,exp(-(x-1.)*2.2)*step(.001,uK));gl_FragColor=c;return;}
   if(MM<4){
    vec2 d=v-.5;vec4 x=vec4(0.),y=vec4(0.);float z=sin(uK*3.1416);for(int i=0;i<12;i++){float f=float(i)/12.;x+=leesA(.5+d*(1.-f*uK*.75));y+=leesB(.5+d*(1.+f*(1.-uK)*.6));}
    vec4 c=mix(x/12.,y/12.,smoothstep(.42,.6,uK));float l=length(d*vec2(uAsp,1.));c.rgb+=vec3(1.6,1.25,.95)*pow(z,3.)*exp(-l*(4.2-z*2.4))*1.25;gl_FragColor=c;return;}
   vec2 d=(v-.5)*vec2(uAsp,1.)*2.;float ca=cos(uHoek),sa=-sin(uHoek);vec2 e=mat2(ca,sa,-sa,ca)*d;vec2 w=abs(e)-uR;float m=max(w.x,w.y);float aa=fwidth(m);
   vec4 c=leesB(.5+(v-.5)*1.);float k=1.-smoothstep(-aa,aa,m);c.rgb*=1.+.0*k;float dicht=clamp(a.a,0.,1.);k=1.-dicht;gl_FragColor=vec4(a.rgb+c.rgb*k,1.);gl_FragColor.rgb+=vec3(1.,.36,.06)*exp(-max(m,0.)*7.)*(1.-k)*.7*(1.-uK);}`,
  mg));
 const neer=mt('varying vec2 v;uniform sampler2D t;uniform vec2 p;uniform float d;void main(){vec4 c=texture2D(t,v)*4.;c+=texture2D(t,v+p);c+=texture2D(t,v-p);c+=texture2D(t,v+vec2(p.x,-p.y));c+=texture2D(t,v-vec2(p.x,-p.y));c/=8.;if(d>0.){c=min(c,vec4(12.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(d,d+.9,l);}gl_FragColor=c;}',{t:U(),p:{value:new T.Vector2()},d:{value:0}});
 const op=mt('varying vec2 v;uniform sampler2D t,o;uniform vec2 p;void main(){vec4 c=texture2D(t,v+vec2(p.x*2.,0.))+texture2D(t,v-vec2(p.x*2.,0.))+texture2D(t,v+vec2(0.,p.y*2.))+texture2D(t,v-vec2(0.,p.y*2.));c+=2.*(texture2D(t,v+p)+texture2D(t,v-p)+texture2D(t,v+vec2(p.x,-p.y))+texture2D(t,v-vec2(p.x,-p.y)));gl_FragColor=c/12.*.95+texture2D(o,v);}',{t:U(),o:U(),p:{value:new T.Vector2()}});
 const op2=[RT(),RT(),RT(),RT()];
 const eind=mt(`varying vec2 v;uniform sampler2D t,b;uniform float uF,uV,uB,uT,uS,uAsp,uO,uP;uniform vec2 uG;
  float lm(vec2 q){return dot(sqrt(min(textureLod(t,q,0.).rgb,1.)),vec3(.3,.59,.11));}
  vec3 film(vec3 x){x*=.92;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec2 d=v-.5;float ab=(.0009+abs(uS)*.004)*dot(d,d)*4.;vec2 e=d*ab;vec3 c=vec3(texture2D(t,v+e).r,texture2D(t,v).g,texture2D(t,v-e).b);
  if(uG.x>0.){float a1=lm(v-uG),a2=lm(v+vec2(uG.x,-uG.y)),a3=lm(v+vec2(-uG.x,uG.y)),a4=lm(v+uG),a0=lm(v),lo=min(a0,min(min(a1,a2),min(a3,a4))),hi=max(a0,max(max(a1,a2),max(a3,a4)));
   if(hi-lo>max(.05,hi*.12)){vec2 g=vec2(a3+a4-a1-a2,a1+a3-a2-a4);g=clamp(g/(min(abs(g.x),abs(g.y))+max((a1+a2+a3+a4)*.03125,.0078)),-8.,8.)*uG;
    #define HAAL(q) min(vec3(textureLod(t,(q)+e,0.).r,textureLod(t,q,0.).g,textureLod(t,(q)-e,0.).b),2.)
    vec3 h1=.5*(HAAL(v-g*.1667)+HAAL(v+g*.1667)),h2=h1*.5+.25*(HAAL(v-g*.5)+HAAL(v+g*.5));float l2=dot(sqrt(min(h2,1.)),vec3(.3,.59,.11));c=l2<lo||l2>hi?h1:h2;}}
 c+=texture2D(b,v).rgb*uB*.3;
  c*=1.-uO*smoothstep(mix(.74,.42,uP),.12*(1.-uP)+.02,v.y);c=mix(min(c,1.),film(c),uF);c*=1.-uV*smoothstep(.25,1.05,length(d*vec2(mix(1.,uAsp,.35),1.))*1.35);
  c=mix(12.92*c,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
  float g=fract(sin(dot(gl_FragCoord.xy+fract(uT)*61.,vec2(12.9898,78.233)))*43758.5453);c+=(g-.5)*.028;gl_FragColor=vec4(c,1.);}`,{t:U(),b:U(),uF:{value:0},uV:{value:0},uB:{value:0},uT:ctx.tijd,uS:{value:0},uAsp:{value:1},uO:{value:0},uP:{value:0},uG:{value:new T.Vector2()}});
 const pas=(m,doel)=>{fs.material=m;r.setRenderTarget(doel);r.render(fsS,fsC)};
 let W,HH,VH,dpr=Math.min(devicePixelRatio||1,lo?2:1.75);
 function maat(){W=innerWidth;const nh=innerHeight;if(!lo||!HH||Math.abs(nh-HH)>140||W!==maat.w){HH=nh;maat.w=W}VH=$('hoogte').offsetHeight/(EIND*KORT+1)*KORT;r.setPixelRatio(1);const w=Math.max(2,Math.round(W*dpr)),h=Math.max(2,Math.round(innerHeight*dpr));r.setSize(w,h,false);for(const t of[A,B,C0,Bz,Az])t.setSize(w,h);if(A.m)for(const t of[A.m,B.m])t.setSize(Math.round(w*.72),Math.round(h*.72));bl.forEach((t,i)=>t.setSize(Math.max(2,w>>(i+1)),Math.max(2,h>>(i+1))));op2.forEach((t,i)=>t.setSize(Math.max(2,w>>(i+1)),Math.max(2,h>>(i+1))));
  ctx.asp=W/innerHeight;ctx.res.value.set(w,h);mg.uAsp.value=eind.uniforms.uAsp.value=ctx.asp;for(const z of[...Object.values(Z),kamer]){z.cam.aspect=ctx.asp}}
 maat();addEventListener('resize',maat);
 const mu={x:0,y:0,ax:false,px:.5,py:.5,t:-9};
 addEventListener('pointermove',e=>{mu.x=e.clientX/W*2-1;mu.y=1-e.clientY/innerHeight*2;mu.px=e.clientX/W;mu.py=1-e.clientY/innerHeight;mu.t=performance.now()/1000;mu.ax=true},{passive:true});
 let S=0,open=-1,kt=0,teken=true,tijd=0,vorig=performance.now()/1000;const doelS=()=>clamp(scrollY/VH,0,EIND);S=doelS();
 const naar=(s,zacht=true)=>scrollTo({top:s*VH,behavior:zacht&&!rust?'smooth':'auto'});
 const werkS=(i)=>{const h=deelVan('werk'),a=h.a-HT,b=h.b+HT;return a+(b-a)*(WERK0+WERKD*i)};
 document.querySelectorAll('[data-naar]').forEach(b=>b.onclick=()=>{const n=b.dataset.naar;naar(n==='werk'?werkS(0):n==='bouw'?deelVan('bouw').a+1.05:EIND)});
 $('merk').onclick=e=>{e.preventDefault();naar(0)};
 const km=$('km'),kmB=km.querySelector('b'),kmI=km.querySelector('i');let greep=null;
 const sleep=e=>{const k=km.getBoundingClientRect();scrollTo(0,clamp((e.clientY-greep-k.top)/k.height)*EIND*VH)};
 km.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();km.focus({preventScroll:true,focusVisible:false});const b=kmI.getBoundingClientRect(),m=b.top+b.height/2;greep=Math.abs(e.clientY-m)<30?e.clientY-m:0;try{km.setPointerCapture(e.pointerId)}catch{}km.classList.add('vast');if(!greep)sleep(e)});
 km.addEventListener('pointermove',e=>{if(greep!==null)sleep(e)});
 for(const n of['pointerup','pointercancel','lostpointercapture'])km.addEventListener(n,()=>{greep=null;km.classList.remove('vast')});
 const halte=()=>{const l=[...PROJECTEN.map((_,i)=>werkS(i)),...Ts.filter(t=>t.h.k!=='werk'&&t.h.k!=='hero'&&t.n<9).map(t=>{const a=t.h.a-HT;return a+(t.h.b+(t.h.b===EIND?0:HT)-a)*(t.v+t.n)/2}),EIND].sort((a,b)=>a-b);return l.find(x=>x>S+.12)??EIND};
 $('pijl').onclick=()=>naar(halte());
 const midden=new T.Vector2(.5,.5);
 function kies(k){kamer.ga(k);[...$('duim').children].forEach((b,i)=>b.setAttribute('aria-current',i===kamer.i))}
 function toon(i,hash=true){const P=PROJECTEN[i];if(!P)return;const p=Z.werk.plek(i);midden.set(clamp(p.x*.5+.5,.1,.9),clamp(p.y*.5+.5,.1,.9));kamer.zet(P,laadTex);open=i;$('pn').textContent=P.naam;$('ps').textContent=P.soort;$('pt').textContent=P.tekst+' ';if(P.link){const a=document.createElement('a');a.href=P.link[1];a.target='_blank';a.rel='noopener';a.textContent=P.link[0];$('pt').append(a)}
  const d=$('duim');d.replaceChildren();const n=kamer.n;for(let k=0;k<n;k++){const b=document.createElement('button');const im=P.video?(k?P.beeld[k-1]:P.beeld[0]):P.beeld[k];b.style.backgroundImage=`url(img/${im}.webp)`;b.setAttribute('aria-label',P.video&&!k?'Speel de video':`Beeld ${k+1} van ${n}`);if(P.video&&!k)b.className='film';b.onclick=()=>kies(k);d.append(b)}d.style.display=n>1?'':'none';kies(0);
  document.body.classList.add('vast');$('kamer').classList.add('open');$('laag').inert=true;$('laag').style.opacity=0;$('dicht').focus({preventScroll:true});if(hash)history.replaceState(null,'','#'+P.id)}
 function sluit(){if(open<0)return;const i=open;open=-1;kamer.stop();document.body.classList.remove('vast');$('kamer').classList.remove('open');$('laag').inert=false;$('laag').style.opacity=1;history.replaceState(null,'','#werk');naar(werkS(i),false);S=doelS();$('ko').focus({preventScroll:true})}
 $('ko').onclick=()=>toon(Z.werk.actief);$('dicht').onclick=sluit;
 let neerX=null;addEventListener('pointerdown',e=>{neerX=[e.clientX,e.clientY]});
 addEventListener('pointerup',e=>{if(!neerX)return;const dx=e.clientX-neerX[0],dy=e.clientY-neerX[1];neerX=null;if(e.target.closest?.('button,a,#km'))return;
  if(open>=0){if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy))kies(kamer.i+(dx<0?1:-1));else if(Math.hypot(dx,dy)<8&&e.clientY<innerHeight*.7)kies(kamer.i+(e.clientX>W/2?1:-1));return}
  const h=huidig();if(Math.hypot(dx,dy)<8&&h.k==='hero')Z.hero.tik();if(Math.hypot(dx,dy)<8&&h.k==='werk'){const i=Z.werk.raak(e.clientX/W*2-1,1-e.clientY/innerHeight*2);if(i>=0)toon(i)}});
 $('kamer').style.touchAction='none';
 addEventListener('keydown',e=>{if(open>=0){if(e.key==='Escape')sluit();if(e.key==='ArrowRight')kies(kamer.i+1);if(e.key==='ArrowLeft')kies(kamer.i-1);if(e.key==='Tab'){const f=[...$('kamer').querySelectorAll('button,a')].filter(x=>x.offsetParent),a=f.indexOf(document.activeElement);e.preventDefault();f[(a+(e.shiftKey?-1:1)+f.length)%f.length].focus()}}
  else if(huidig().k==='werk'&&(e.key==='ArrowRight'||e.key==='ArrowLeft'))naar(werkS(clamp(Z.werk.actief+(e.key==='ArrowRight'?1:-1),0,N-1)))});
 const huidig=()=>H.find(h=>S<h.b)||H.at(-1);
 const Ts=[...document.querySelectorAll('.t')].map(e=>({e,h:deelVan(e.dataset.s),v:+e.dataset.v,n:+e.dataset.n,m:e.matches('.links,.rechts')}));let kn=-1,kmN=-1,fgL=null;
 function teksten(){const w=W<=760;for(const t of Ts){const p=t.h.k===huidig().k||S>t.h.a-HT&&S<t.h.b+HT?pv(t.h,S):-5;const sp=(t.h.k==='werk'?.02:.05);let o=Math.min(ss(t.v,t.v+sp,p),1-ss(t.n-sp,t.n,p));if(p===-5)o=0;if(t.h.k==='hero')o*=ss(.45,.95,ctx.intro);if(t.h.k==='werk')o*=Z.werk.tekst;const mk=o.toFixed(3)+(p<(t.v+t.n)/2)+w;if(mk===t.mk)continue;t.mk=mk;
   t.e.style.opacity=o;t.e.style.visibility=o>.01?'visible':'hidden';const y=(p<(t.v+t.n)/2?1:-1)*(1-o)*46;t.e.style.transform=`translateY(${t.m&&!w?`calc(-50% + ${y}px)`:y+'px'})`;t.e.style.clipPath=o<.99?`inset(-10% -10% ${(1-o)*60-10}% -10%)`:'none'}
  const a=Z.werk.actief;if(a!==kn){kn=a;$('kn').textContent=PROJECTEN[a].naam;$('kz').textContent=PROJECTEN[a].kort}
  const licht=S>deelVan('werk').a-.06&&S<deelVan('werk').b-.04;if(licht!==fgL){fgL=licht;document.documentElement.style.setProperty('--fg',licht?'#111':'#f2f3ee')}
  const f=S/EIND,n=Math.round(f*100);if(n!==kmN){kmN=n;kmB.textContent=n+' km';km.setAttribute('aria-valuenow',n);km.setAttribute('aria-valuetext',n+' km')}kmB.style.top=kmI.style.top=f*100+'%';
  const o=ss(.6,1,ctx.intro)*(1-ss(EIND-.75,EIND-.3,S))*.85;$('pijl').style.opacity=o;$('pijl').style.visibility=o>.02?'visible':'hidden'}
 const KW=20,KH=40,klein=new T.WebGLRenderTarget(KW,KH,{depthBuffer:false}),kp=new Uint8Array(KW*KH*4),kleur={pijl:[217,220,216],balk:[242,243,238]},donker={};let kB=false,kN=0,stil=0;
 const achter=(x0,x1,y0,y1)=>{const c=[0,0,0];let n=0;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++,n++)for(let k=0;k<3;k++)c[k]+=kp[(y*KW+x)*4+k];return c.map(v=>v/n)};
 function meet(){stil=ctx.dS?0:stil+1;const nu=performance.now();if(kB||nu-kN<(stil<90?240:900))return;kN=nu;kB=true;pas(eind,klein);r.readRenderTargetPixelsAsync(klein,0,0,KW,KH,kp).then(()=>{kB=false;
   for(const [n,vak] of[['pijl',[8,11,0,2]],['balk',[KW-2,KW-1,13,26]]]){const c=achter(...vak),l=(c[0]*.3+c[1]*.59+c[2]*.11)/255;
    donker[n]=l>(donker[n]?.5:.6);const d=donker[n]?[26,30,32]:[236,239,236],k=donker[n]?.66:.8;kleur[n]=kleur[n].map((v,i)=>lerp(v,lerp(c[i],d[i],k),.6))}
   $('pijl').style.color=`rgb(${kleur.pijl.map(Math.round)})`;km.style.setProperty('--balk',`rgb(${kleur.balk.map(Math.round)})`)},()=>{})}
 function stap(dt){
  tijd+=dt;ctx.tijd.value=tijd;const dS=doelS();const oud=S;S=rust?dS:lerp(S,dS,1-Math.exp(-dt*9.5));if(Math.abs(dS-S)<.0004)S=dS;ctx.dS=S-oud;
  const v=clamp((S-oud)/Math.max(dt,.004)*.28*KORT,-1,1);ctx.snel.value=lerp(ctx.snel.value,v,1-Math.exp(-dt*9));ctx.intro=Math.min(1,ctx.intro+(teken===2?dt/3.2:0));
  ctx.mx=lerp(ctx.mx,mu.x*(lo?.35:1),1-Math.exp(-dt*3.5));ctx.my=lerp(ctx.my,mu.y*(lo?.35:1),1-Math.exp(-dt*3.5));
  kt=clamp(kt+(open>=0?1:-1)*dt/(rust?.01:.95));teksten();beeld(dt)}
 function spoor(dt){let x=mu.px,y=mu.py;const nu=performance.now()/1000;if(!mu.ax||nu-mu.t>2.6){const a=tijd*.55;x=.52+Math.cos(a)*(ctx.asp<.8?.26:.13);y=(ctx.asp<.8?.5:.42)+Math.sin(a*1.7)*.1}
  const d=Math.exp(-dt*1.15),R=ctx.asp<.8?.13:.19;for(let j=0;j<SY;j++)for(let i=0;i<SX;i++){const k=j*SX+i,dx=((i+.5)/SX-x)*ctx.asp,dy=(j+.5)/SY-y;sf[k]=Math.max(sf[k]*d,Math.exp(-(dx*dx+dy*dy)/(R*R)));sd[k]=sf[k]*255}st.needsUpdate=true}
 let fijn=1,uit=null,zuinig=false;function scene(z,p,dt,rt,g){z.update(p,tijd,dt);z.cam.updateProjectionMatrix();z.stip??=(l=>{z.s.traverse(o=>{if(o.isPoints&&o.material.size)l.push([o.material,o.material.size])});return l})([]);for(const [m,n] of z.stip)m.size=n*fijn;
  const kl=fijn<.73&&rt.m,f=kl?1:fijn;if(kl)rt=rt.m;const w=Math.round(rt.width*f),h=Math.round(rt.height*f);rt.viewport.set(0,0,w,h);ctx.res.value.set(w,h);if(g){const x=Math.floor(g[0]*w),y=Math.floor(g[1]*h);rt.scissor.set(x,y,Math.max(1,Math.ceil(g[2]*w)-x),Math.max(1,Math.ceil(g[3]*h)-y))}else rt.scissor.set(0,0,w,h);rt.scissorTest=!!g||f<1;r.setRenderTarget(rt);r.render(z.s,z.cam);uit=rt.texture;return f}
 function beeld(dt){
  const h=huidig(),i=H.indexOf(h);let a=h,b=null,k=0,m=0;
  if(S>h.b-HT&&i<4){b=H[i+1];k=(S-h.b+HT)/(2*HT)}else if(S<h.a+HT&&i>0){a=H[i-1];b=h;k=(S-h.a+HT)/(2*HT)}
  let za=Z[a.k],zb=b&&Z[b.k],pa=pv(a,S),pb=b?pv(b,S):0;
  if(b){m={hero:1,werk:2,bouw:3,haven:4}[a.k];if(m===1)k=ss(.52,.95,k);if(m===2)k=ss(0,1,k)}
  if(a.k==='haven'){const p=pa;if(p>.42){m=4;zb=Z.top;pb=b?pb:0}}
  const u=mg;u.uC.value.set(.5,.5);
  if(kt>0){m=2;k=ss(0,1,kt);za=Z.werk;pa=pv(deelVan('werk'),S);zb=kamer;pb=0;u.uC.value.copy(midden)}
  fijn=kt>0||za===Z.werk&&!b?1:Math.round((1-.28*ss(.04,.3,Math.abs(ctx.snel.value)))*50)/50;
  const enkelB=kt>=1;if(a.k==='hero'||b?.k==='hero')spoor(dt);
  if(ctx.lo===false&&open<0&&a.k==='werk'&&mu.ax)ctx.zweef=Z.werk.raak(mu.x,mu.y);else ctx.zweef=-1;document.body.style.cursor=ctx.zweef>=0?'pointer':'';
  if(enkelB){u.uF.value.x=scene(kamer,0,dt,A);u.tA.value=uit;za=kamer;m=0;zb=null}else{u.uF.value.x=scene(za,pa,dt,zuinig&&za.glad?Az:A);u.tA.value=uit;ctx.poort=m===4?Z.haven.deur:null;if(m&&zb&&(k>0||m===4)){u.uF.value.y=scene(zb,pb,dt,m===4&&(fijn<1||Z.haven.afst>5)||zuinig&&zb.glad?Bz:B,m===4&&Z.haven.gat);u.tB.value=uit}else if(m!==4){m=0}}
  if(m===4){const hv=Z.haven,f=1/(Math.max(hv.afst,.02)*Math.tan(hv.cam.fov*Math.PI/360));u.uR.value.set(1.2*f,3*f);u.uHoek.value=hv.hoek;k=ss(9,.8,hv.afst)}
  u.uK.value=k;const hv=deelVan('haven'),rem=1-.5*ss(hv.a-HT,hv.a+HT,S)*(1-ss(hv.b-HT,hv.b+HT,S));u.uS.value=rust||kt>0?0:ctx.snel.value*.44*rem;
  let C=C0;if(!m&&fijn===1&&Math.abs(u.uS.value)<.002)C=zuinig&&za.glad?Az:A;else pas(mengs[m],C);
  const mix=(n)=>m&&zb?lerp(za[n],zb[n],k):za[n];
  const gloed=mix('bloei');let o=bl[4];if(gloed>.01){let bron=C;bl.forEach((t,j)=>{neer.uniforms.t.value=bron.texture;neer.uniforms.p.value.set(1/bron.width,1/bron.height);neer.uniforms.d.value=j?0:.82;pas(neer,t);bron=t});
  for(let j=3;j>=0;j--){op.uniforms.t.value=o.texture;op.uniforms.o.value=bl[j].texture;op.uniforms.p.value.set(1/o.width,1/o.height);pas(op,op2[j]);o=op2[j]}}
  eind.uniforms.t.value=C.texture;eind.uniforms.b.value=o.texture;eind.uniforms.uF.value=mix('film');eind.uniforms.uV.value=mix('vig');eind.uniforms.uB.value=gloed;eind.uniforms.uP.value=a.k==='hero'?1:0;eind.uniforms.uO.value=kt>0?0:Math.max(ctx.asp<.8?a.k==='haven'?.8*(1-ss(.7,.8,pa)):a.k==='hero'?.8*(1-ss(.36,.5,pa))*ss(.3,.8,ctx.intro):0:a.k==='hero'?.6*(1-ss(.36,.5,pa)):0,ss(.1,.24,pv(deelVan('top'),S))*.62+ss(.5,.72,pv(deelVan('top'),S))*.3);eind.uniforms.uS.value=u.uS.value;eind.uniforms.uG.value.set(1/C.width,1/C.height).multiplyScalar(zuinig&&(za.glad||m&&zb?.glad)?1:0);pas(eind,null);meet()}
 let traag=.016,n=0,vast=false,vorigT=0,vorigD=0,rustT=1e9;const meter=location.hash==='#meting'?document.body.appendChild(Object.assign(document.createElement('div'),{style:'position:fixed;left:10px;top:70px;z-index:9;background:#000;color:#fff;padding:6px 10px;font-size:14px'})):null;const gx=r.getContext(),ge=gx.getExtension('WEBGL_debug_renderer_info'),kaart=ge?gx.getParameter(ge.UNMASKED_RENDERER_WEBGL):'';zuinig=!lo&&/Intel/.test(kaart);function lus(ts){requestAnimationFrame(lus);const nu=(ts||performance.now())/1000;let dt=Math.max(0,nu-vorig);vorig=nu;if(document.hidden)return;if(teken===2&&dt<.1&&nu>rustT&&Math.abs(ctx.dS)<.0004){traag=lerp(traag,dt,.08);const grens=lo?.043:.0235,min=lo?1.3:.8;if(++n>(traag>.075?24:70)&&!vast){n=0;if(!zuinig&&!lo&&traag>.0205){zuinig=true;vorigT=0}else if(vorigT&&traag>vorigT*.88){dpr=vorigD;vast=true;maat()}else if(traag>grens&&dpr>min+.02){vorigT=traag;vorigD=dpr;dpr=Math.max(min,dpr*(traag>.075?.72:.85));maat()}else vorigT=0}if(meter)meter.textContent=Math.round(1/traag)+' beelden/s, scherpte '+dpr.toFixed(2)+', '+kaart}stap(Math.min(dt,.05))}
 const straks=[...Object.values(Z),kamer];const eerst=location.hash?straks.splice(0):straks.splice(0,1);for(const z of eerst){if(z!==kamer)z.update(.3,0,.016);r.compile(z.s,z.cam)}tel();
 const proef=RT(A.samples,true);const warm=async()=>{for(const t of[A.m,B,B.m,Bz,Az])if(t)r.initRenderTarget(t);for(const q of mengs){await new Promise(requestAnimationFrame);pas(q,proef)}r.setRenderTarget(null);for(const z of straks){await new Promise(k=>setTimeout(k,60));if(z!==kamer&&!Object.values(Z).some(q=>q===z&&huidig().k!=='hero'))z.update(.3,tijd,.016);try{r.setRenderTarget(proef);const c=r.compileAsync(z.s,z.cam);r.setRenderTarget(null);await c}catch{}
   if(z!==kamer&&huidig().k==='hero'){r.setRenderTarget(proef);r.render(z.s,z.cam);r.setRenderTarget(null)}
   const ts=new Set();z.s.traverse(o=>{for(const mt of[o.material].flat())if(mt){for(const v of Object.values(mt))if(v?.isTexture)ts.add(v);for(const v of Object.values(mt.uniforms||{}))if(v.value?.isTexture)ts.add(v.value)}});
   for(const t of ts)if(t.image&&!t.isRenderTargetTexture){r.initTexture(t);await new Promise(requestAnimationFrame)}rustT=Math.max(rustT,performance.now()/1000+1.5)}};
 const hs=location.hash.slice(1),hi=PROJECTEN.findIndex(p=>p.id===hs);if(hi>=0){naar(werkS(hi),false);S=doelS()}else if(hs==='werk'){naar(werkS(0),false);S=doelS()}else if(hs==='contact'){naar(EIND,false);S=doelS();ctx.intro=1}
 lus();setTimeout(()=>{$('laden').classList.add('weg');teken=2;rustT=performance.now()/1000+3.5;setTimeout(warm,600);if(hi>=0){ctx.intro=1;toon(hi,false)}},450);
}
