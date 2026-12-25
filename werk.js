import * as T from 'three';import {V,RUIS,ss,lerp,clamp,sliert,doek,tex,ruis} from './hulp.js';import {PROJECTEN} from './data.js';
const BW=2.4,BH=1.86,HX=BW/2-.108,HY=-.1,OOG=.24;
let AF=3.35;
const draai=(x,y,a,q)=>q.set(x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),0);
const veer=(o,k,doel,stijf,rem,dt)=>{for(let i=0;i<2;i++){o[k+'v']+=((doel-o[k])*stijf-o[k+'v']*rem)*dt/2;o[k]+=o[k+'v']*dt/2}};
export const WERK0=.165,WERKD=.735/(PROJECTEN.length-1);
export function maakWerk(ctx){
 const s=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,80);s.background=new T.Color(0xeceeed);s.environment=ctx.env;
 s.add(new T.HemisphereLight(0xffffff,0xc8ccd0,1.2));const zon=new T.DirectionalLight(0xffffff,1.8);zon.position.set(-3,5,6);s.add(zon);
 const RAS=.16,muur=new T.Mesh(new T.PlaneGeometry(150*RAS,80*RAS,150,80),new T.ShaderMaterial({uniforms:{uT:ctx.tijd},vertexShader:RUIS.replace(/float lijn[^\n]*/,'')+'varying vec2 v;varying float vH;void main(){v=position.xy+vec2(modelMatrix[3].x,0.);vH=ruis(v*.13+4.)*2.6+ruis(v*.4)*.7;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 v;varying float vH;uniform float uT;'+RUIS.match(/float lijn[^\n]*/)[0]+`void main(){float a=lijn((vH+uT*.03)*3.2,.03);vec3 c=vec3(.835,.85,.845)-a*.075;c*=1.-.06*smoothstep(3.,9.,abs(v.y));gl_FragColor=vec4(c,1.);}`}));muur.position.z=-1.6;s.add(muur);
 const KB=224,KH=174,kd=new Uint8Array(KB*KH*4);for(let j=0;j<KH;j++)for(let i=0;i<KB;i++){const x=i/KB,y=j/KH,k=ruis(x*7,y*5)+ruis(x*22,y*22)*.4-ruis(x*7+.05,y*5+.05)-ruis(x*22+.15,y*22+.15)*.4;kd[(j*KB+i)*4]=Math.max(0,Math.min(255,127.5+k*100));kd[(j*KB+i)*4+3]=255}
 const kreuk=new T.DataTexture(kd,KB,KH);kreuk.minFilter=kreuk.magFilter=T.LinearFilter;kreuk.needsUpdate=true;
 const bibs=[];
 const vs=RUIS.replace(/float lijn[^\n]*/,'')+`uniform float uT,uV,uZ,uH;varying vec2 vU;varying vec3 vN,vW;
 vec3 golf(vec2 q){float top=1.-q.y;float vast=smoothstep(0.,.12,top)+smoothstep(.0,.3,abs(abs(q.x-.5)-.42))*.12*(1.-top);
  float a=(.035+min(abs(uV),1.)*.2)*(.25+top);float z=sin(q.x*5.+uT*1.5+uZ+top*3.)*.6+sin(q.x*9.5-uT*2.1+uZ*2.)*.22+sin(top*5.5-uT*1.8+uZ)*.45;
  float hoek=pow(abs(q.x-.5)*2.,4.)*top*top;z=z*a*vast+hoek*.11+uH*top*.16;
  return vec3((q.x-.5)*${BW}-uV*top*top*.42,(q.y-1.)*${BH}+abs(uV)*top*top*.05,z);}
 void main(){vU=uv;vec3 p=golf(uv),a=golf(uv+vec2(.01,0.)),b=golf(uv+vec2(0.,.01));vN=normalize(mat3(modelMatrix)*cross(a-p,b-p));vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
 PROJECTEN.forEach((P,i)=>{
  const c=doek(1024,794,(g,w,h)=>{g.fillStyle='#fdfdfb';g.fillRect(0,0,w,h);g.fillStyle=P.kleur;g.fillRect(0,0,w,86);
   const L=parseInt(P.kleur.slice(1,3),16)*.3+parseInt(P.kleur.slice(3,5),16)*.59+parseInt(P.kleur.slice(5),16)*.11;g.fillStyle=L>130?'#111':'#fff';
   g.font='34px Breed';g.textBaseline='middle';g.fillText(P.naam,86,46);
   g.fillStyle='#111';g.textBaseline='alphabetic';   const im=ctx.tex.img[P.beeld[0]];const bh=h-86-128,kh=im.width*bh/w;g.drawImage(im,0,(im.height-kh)*.5,im.width,kh,0,86,w,bh);g.lineJoin='round';g.font='300px Breed';g.lineWidth=34;g.strokeStyle='#fdfdfb';g.fillStyle='#111';g.strokeText(i+1,40,h-36);g.fillText(i+1,40,h-36);
   g.font='600 34px Tekst';g.fillText(P.soort,330,h-52);
   g.fillStyle='#111';for(let k=0,x=w-40;k<26;k++){const b=[3,6,2,8,4][(k*7+i*3)%5];x-=b+4;g.fillRect(x,h-104,b,76)}
   for(const [x,y] of[[46,44],[w-46,44],[46,h-22+0*1],[w-46,h-22]]){if(y>200)continue;g.fillStyle='#0003';g.beginPath();g.arc(x,y,17,0,7);g.fill();g.fillStyle='#d9dcdc';g.beginPath();g.arc(x,y,13,0,7);g.fill()}});
  const u={uM:{value:tex(c)},uT:ctx.tijd,uV:ctx.snel,uZ:{value:i*2.3},uH:{value:0},uK:{value:kreuk}};
  const m=new T.Mesh(new T.PlaneGeometry(1,1,44,32),new T.ShaderMaterial({side:T.DoubleSide,uniforms:u,vertexShader:vs,fragmentShader:`uniform sampler2D uM,uK;varying vec2 vU;varying vec3 vN,vW;
   void main(){vec2 q=vU;vec2 d=abs(q-.5)*vec2(${BW},${BH})-vec2(${BW},${BH})*.5+.07;if(length(max(d,0.))>.07)discard;
   vec3 c=gl_FrontFacing?texture2D(uM,q).rgb:vec3(.8);vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;
   float k=(texture2D(uK,q).r-.5)*2.55;n=normalize(n+vec3(k*.33,k*.26,0.));
   float l=dot(n,normalize(vec3(-.45,.55,.8)));float sp=pow(max(dot(reflect(-normalize(vec3(-.45,.55,.8)),n),vec3(0.,0.,1.)),0.),26.);
   c*=.42+.66*smoothstep(-.1,1.,l);c+=sp*.07;gl_FragColor=vec4(c,1.);}`}));
  const y=1+[.1,-.12,.05,-.08,.12,-.04,.06][i%7],rot=[-.035,.03,-.02,.04,-.03,.02,-.03][i%7];m.frustumCulled=false;s.add(m);
  const sch=new T.Mesh(new T.PlaneGeometry(BW+1.2,BH+1.2),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uV:ctx.snel},vertexShader:'uniform float uV;varying vec2 v;void main(){v=position.xy;vec3 p=position;p.x-=uV*pow(.5-uv.y,2.)*.3;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
   fragmentShader:`varying vec2 v;void main(){vec2 d=abs(v)-vec2(${BW/2},${BH/2})+.1;float a=1.-smoothstep(-.28,.42,length(max(d,0.))+min(max(d.x,d.y),0.));gl_FragColor=vec4(.06,.09,.11,a*.34);}`}));
  s.add(sch);bibs.push({m,u,sch,y,rot,til:0,hoek:rot,hoekv:0,dy:0,dyv:0,L:[V(),V()],G:[V(),V()],g:[0,0]})});
 const pinK=new T.CatmullRomCurve3([V(0,-.035),V(.032,.02),V(.066,.12),V(.088,.215),V(.06,.292),V(0,.318),V(-.06,.292),V(-.088,.215),V(-.066,.12),V(-.032,.02)],true);
 const pin=new T.InstancedMesh(new T.TubeGeometry(pinK,56,.0125,8,true),new T.MeshStandardMaterial({color:0xc9ced2,metalness:1,roughness:.2}),PROJECTEN.length*2),M=new T.Matrix4(),M2=new T.Matrix4().makeRotationY(.92);pin.frustumCulled=false;s.add(pin);
 const DIK=.034,NV=ctx.lo?200:260,LANG=10.5,vet=sliert(NV),vq=[...Array(NV+1)].map(()=>V());s.add(vet);
 const kop=new T.Mesh(new T.CylinderGeometry(DIK*.72,DIK*.55,DIK*9,12).translate(0,DIK*4,0),new T.MeshStandardMaterial({color:0x1a1a1a,roughness:.25,metalness:.3}));s.add(kop);
 const pq=[...Array(18)].map(()=>V()),kr=new T.CatmullRomCurve3(pq,false,'centripetal'),h1=V(),h2=V(),OP=V(0,1,0);
 const thuis=(i,k,q)=>{const b=bibs[i];draai(k?HX:-HX,HY,b.rot,q);q.x+=i*AF;q.y+=b.y+OOG;return q};
 let punt=0,span=0;
 const oog=(i,k,q)=>{if(i<0){const n=4*i+2*k;return q.set(n*.85-HX,1.25-n*.035,0)}if(i>=bibs.length)return q.set(i*AF+(k?.9:-.9),1.2+(i-bibs.length)*.3,.1);
  return thuis(i,k,q).lerp(bibs[i].L[k],k?ss(-1.2,-.4,punt-4*i-2):ss(-.62,-.12,punt-4*i))};
 const plekVan=(n,q)=>{const i=Math.floor(n/4),d=n-4*i;if(d===0)return oog(i,0,q);if(d===2)return oog(i,1,q);
  if(d===1){oog(i,0,q).add(oog(i,1,h2)).multiplyScalar(.5);const b=bibs[i],l=b?clamp((b.rot-b.hoek)/HANG,-.25,1):0;q.y-=.02+.3*l;q.z=.03+.2*Math.max(l,0);return q}
  oog(i,1,q).add(oog(i+1,0,h2)).multiplyScalar(.5);const b=bibs[i],l=b?clamp((b.rot-b.hoek)/HANG,0,1):0;q.y-=lerp(.17,.05,i===Math.floor(punt/4)?span:0)+.22*l;q.z=.05;return q};
 const N=PROJECTEN.length,ray=new T.Raycaster();let HANG=.3,eerst=true;
 const o={s,cam,film:0,vig:.0,bloei:0,actief:0,raak(nx,ny){ray.setFromCamera({x:nx,y:ny},cam);
   for(const b of bibs){const q=b.m;const vl=new T.Plane(V(0,0,1),0),h=ray.ray.intersectPlane(vl,V());if(h&&q.visible&&Math.abs(h.x-q.position.x)<BW/2&&h.y<q.position.y&&h.y>q.position.y-BH)return bibs.indexOf(b)}return -1},
  plek(i){const p=V(i*AF,bibs[i].y-BH/2,0);p.project(cam);return p},
  update(p,t,dt){const f=clamp((p-WERK0)/WERKD,-1,N-1),nu=Math.max(0,Math.ceil(f-1e-6)),r=f-nu+1;
   const w=ctx.asp<.95,vis=w?2.72/ctx.asp:Math.max(1.86/.6,2.4/.62/ctx.asp),D=Math.min(vis/(2*Math.tan(.2618)),14);AF=Math.max(3.35,vis*ctx.asp/2+(w?1.45:1.85));HANG=w?.24:.21;const zij=w?0:.42,op0=w?-.62:.0;
   const x=(nu-1+ss(0,.55,r)*.94+r*.06)*AF*(f<0?.35:1);o.actief=clamp(Math.round(x/AF),0,N-1);o.tekst=nu?Math.max(1-ss(.02,.12,r),ss(.32,.46,r)):1;
   const uit=ss(.93,1,p),inn=1-ss(0,.1,p);
   cam.position.set(x-zij+ctx.mx*.5-inn*2.6+uit*1.2,op0+ctx.my*.28,D+inn*2.5);cam.lookAt(x-zij-inn*1.6+uit*1.8,op0,0);cam.rotation.z+=ctx.snel.value*-.02;
   muur.position.x=Math.round(x/RAS)*RAS;
   punt=4*nu-.6+4*(.1*r+.9*ss(.1,.96,r))+uit*3;span=.3*ss(.6,.82,r)+.7*ss(.8,.88,r);
   bibs.forEach((b,i)=>{const d=ctx.zweef===i?1:0;b.til=lerp(b.til,d,1-Math.exp(-dt*7));b.u.uH.value=b.til;const ver=Math.abs(i*AF-x)>AF*1.7;b.m.visible=b.sch.visible=!ver&&i<=nu;
    const op=i<nu?1:i>nu?0:ss(-.05,.22,r),vast=ss(-.05,.35,punt-4*i),los=i<nu?0:i>nu?1:1-span,hoek=b.rot-HANG*vast*los,dy=-(BH+vis*.62)*(1-op)-.13*vast*los;
    if(ver||eerst||i>nu||ctx.rust){b.hoek=hoek;b.dy=dy;b.hoekv=b.dyv=0}else{veer(b,'hoek',hoek,130,8.5,dt);veer(b,'dy',dy,260,28,dt)}
    draai(-HX,HY,b.rot,h1);const px=i*AF+h1.x,py=b.y+h1.y+b.dy;draai(-HX,HY,b.hoek,h1);b.m.position.set(px-h1.x,py-h1.y,0);b.m.rotation.z=b.hoek;
    for(let k=0;k<2;k++){draai(k?HX:-HX,HY,b.hoek,h1).add(b.m.position);const g=lerp(b.hoek*.9,k?-.1:.1,ss(-.1,.5,punt-4*i-2*k));b.L[k].set(h1.x-Math.sin(g)*OOG,h1.y+Math.cos(g)*OOG,0);
     M.makeRotationZ(g).multiply(M2).setPosition(h1);if(!b.m.visible)M.makeScale(0,0,0);pin.setMatrixAt(i*2+k,M)}
    draai(.34,-BH/2-.42,b.hoek,h1);b.sch.position.set(b.m.position.x+h1.x,b.m.position.y+h1.y,-1.2);b.sch.rotation.z=b.hoek});pin.instanceMatrix.needsUpdate=true;eerst=false;
   const n0=Math.floor(punt-LANG)-1;pq.forEach((q,i)=>plekVan(n0+i,q));
   for(let i=0;i<=NV;i++)kr.getPoint((punt-LANG*(1-i/NV)-n0)/(pq.length-1),vq[i]);
   vet.vorm(vq,()=>DIK);kop.position.copy(vq[NV]);kop.quaternion.setFromUnitVectors(OP,h1.subVectors(vq[NV],vq[NV-1]).normalize())}};
 return o}
