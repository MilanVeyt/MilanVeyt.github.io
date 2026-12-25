import * as T from 'three';import {V,ss,lerp,clamp,veter,doek,tex,RUIS} from './hulp.js';
export function maakKamer(ctx){
 const s=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,120);s.background=new T.Color(0x07090a);s.environment=ctx.env;s.environmentIntensity=.35;
 const uK={value:new T.Color('#e2321c')},H=2.5,groep=new T.Group();s.add(groep);let sch=[],i=0,x=0;
 const vs='varying vec2 v;uniform float uB;void main(){v=uv;vec3 p=position;p.z+=p.x*p.x*uB;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}';
 const fs=RUIS+`varying vec2 v;uniform sampler2D uM;uniform float uA,uT,uS,uG;void main(){vec2 q=v;float b=step(.5,ruis(vec2(floor(v.y*46.)*.37,floor(uT*18.))));q.x+=b*uS*.06*ruis(vec2(v.y*31.,uT*5.));
  vec3 c=vec3(texture2D(uM,q+vec2(uS*.012,0.)).r,texture2D(uM,q).g,texture2D(uM,q-vec2(uS*.012,0.)).b);
  #ifdef SPIEGEL
  float r=ruis(vec2(v.x*8.,v.y*22.+uT*.15))*.012;c=vec3(0.);for(int k=-2;k<=2;k++)c+=texture2D(uM,clamp(v+vec2(r+float(k)*.009,float(k)*.012),0.,1.),2.5).rgb*.2;c*=smoothstep(0.,1.,1.-v.y)*.5;
  #endif
  gl_FragColor=vec4(c*uA,1.);}`;
 const baan=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShaderMaterial({transparent:true,uniforms:{uK,uT:ctx.tijd},vertexShader:'varying vec3 v;void main(){vec4 w=modelMatrix*vec4(position,1.);v=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:RUIS+`varying vec3 v;uniform vec3 uK;uniform float uT;void main(){float k=ruis(v.xz*38.)*.5+ruis(v.xz*13.)*.3;float L=lijn(v.x/1.22+.5,.028);float d=length(v.xz-vec2(0.,1.));float li=exp(-d*.2);vec3 c=(uK*.09+.008)*(1.+k*.5)*li*1.6;c+=L*vec3(.75)*li*(.8+k*.3);float nat=smoothstep(-.2,.6,ruis(v.xz*.6+2.));float a=mix(.72,.34,nat);gl_FragColor=vec4(c,a);}`}));baan.rotation.x=-Math.PI/2;baan.renderOrder=2;s.add(baan);
 const stip=tex(doek(128,128,g=>{const k=g.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,'#fff');k.addColorStop(.15,'#ffffffb0');k.addColorStop(.45,'#ffffff20');k.addColorStop(1,'#fff0');g.fillStyle=k;g.fillRect(0,0,128,128)}));
 for(const k of[-1,1])for(let n=0;n<3;n++){const X=k*(6.5+n*3.4),Z=-9-n*6;const p=new T.Mesh(new T.BoxGeometry(.12,9,.12),new T.MeshStandardMaterial({color:0x15191b,roughness:.6}));p.position.set(X,4,Z);s.add(p);const bak=new T.InstancedMesh(new T.BoxGeometry(.34,.24,.1),new T.MeshBasicMaterial({color:new T.Color(3,3.1,2.9)}),12),m=new T.Matrix4();for(let q=0;q<12;q++){m.makeTranslation(X+(q%4-1.5)*.42,8.1+Math.floor(q/4)*.32,Z+.1);bak.setMatrixAt(q,m)}s.add(bak);
  const g=new T.Sprite(new T.SpriteMaterial({map:stip,blending:T.AdditiveBlending,depthWrite:false,color:0xbfd4d2,opacity:.55}));g.scale.setScalar(7);g.position.set(X,8.4,Z+.3);s.add(g);
  const b=new T.Mesh(new T.ConeGeometry(4,11,32,1,true),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{uK},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform vec3 uK;void main(){gl_FragColor=vec4(mix(vec3(.7,.8,.78),uK,.35)*pow(max(v.y,0.),2.6)*.13,1.);}'}));b.position.set(X-k*2.4,3.6,Z+2.6);b.rotation.set(-.42,0,k*-.42);s.add(b)}
 const dl=new T.DirectionalLight(0xffffff,2);dl.position.set(3,6,5);s.add(dl);
 const v=veter([V(-9,.05,1.1),V(-4,.05,.8),V(-2.2,.05,1.3),V(-1.1,.05,.6),V(-.3,.05,1.25),V(.6,.05,1.4),V(.2,.05,.7),V(1.6,.05,.9),V(3.6,.05,1.4),V(9,.05,.7)],.04);v.position.y=-.005;s.add(v);
 let AF=4.6,vid=null;
 const o={s,cam,film:0,vig:.5,bloei:.55,n:0,get i(){return i},
  zet(P,laad){groep.clear();sch=[];i=0;x=0;uK.value.set(P.kleur);if(vid){vid.pause();vid.removeAttribute('src');vid.load();vid=null}
   const L=[];if(P.video){vid=document.createElement('video');Object.assign(vid,{src:`img/${P.video}.mp4`,muted:true,loop:true,playsInline:true});vid.play().catch(()=>{});const t=new T.VideoTexture(vid);t.colorSpace=T.SRGBColorSpace;L.push([t,.8])}P.beeld.forEach(b=>L.push([laad(b),1.6]));
   L.forEach(([t,a],k)=>{const maak=(sp)=>{const m=new T.Mesh(new T.PlaneGeometry(H*a,H,32,1),new T.ShaderMaterial({side:T.DoubleSide,defines:sp?{SPIEGEL:1}:{},uniforms:{uM:{value:t},uA:{value:1},uT:ctx.tijd,uS:{value:0},uG:{value:0},uB:{value:.045}},vertexShader:vs,fragmentShader:fs}));groep.add(m);return m};
    const a1=maak(0),a2=maak(1);sch.push({a1,a2,a})});
   o.n=L.length;let q=0;sch.forEach((z,k)=>{if(k)q+=(sch[k-1].a+z.a)*H/2+.55;z.x=q})},
  ga(k){i=clamp(k,0,o.n-1)},stop(){if(vid)vid.pause()},
  update(_,t,dt){if(!sch.length)return;const w=ctx.asp<.8,dl=sch[i].x,oud=x;x=lerp(x,dl,1-Math.exp(-dt*5.5));const sn=clamp(Math.abs(x-oud)/Math.max(dt,.008)*.12);
   sch.forEach((z,k)=>{const X=z.x-x,ry=-clamp(X*.09,-.6,.6),Z=Math.pow(Math.abs(X),1.5)*.06;z.a1.position.set(X,H/2+.42,Z);z.a1.rotation.y=ry;z.a2.position.set(X,-H/2-.42,Z);z.a2.rotation.y=ry;z.a2.scale.y=-1;const f=k===i?1:.42;for(const m of[z.a1,z.a2]){m.material.uniforms.uA.value=lerp(m.material.uniforms.uA.value,f,1-Math.exp(-dt*6));m.material.uniforms.uS.value=sn;}});
   const br=sch[i].a*H,D=w?Math.max(br/.94/ctx.asp,5)/(2*Math.tan(.3316)):Math.max(6.6,br/.62/ctx.asp/(2*Math.tan(.3316)));cam.position.set(ctx.mx*.5,(w?1.6:1.45)+ctx.my*.25,D);cam.lookAt(0,w?.75:1.12,0);v.groei(1)}};return o}
