
(function bootVelocityDriftz(){
  if (!window.THREE) {
    if (!window.__vdThreeWaitStarted) {
      window.__vdThreeWaitStarted = Date.now();
      window.__vdThreeWaitTimer = setInterval(function () {
        if (window.THREE) {
          clearInterval(window.__vdThreeWaitTimer);
          bootVelocityDriftz();
        } else if (Date.now() - window.__vdThreeWaitStarted > 15000) {
          clearInterval(window.__vdThreeWaitTimer);
          var err = document.getElementById('er');
          if (!err) {
            err = document.createElement('pre');
            err.id = 'er';
            err.style.cssText = 'position:fixed;z-index:999;inset:10px;margin:0;padding:16px;background:#260b16;color:#fff;border:1px solid #ff2bd6;border-radius:10px;font:14px/1.5 monospace;white-space:pre-wrap;overflow:auto';
            document.body.appendChild(err);
          }
          err.textContent = 'THREE.js could not be loaded. Connect to the internet and reload, or make sure three.min.js is beside index.html.\n\nThe game cannot start without the Three.js engine.';
        }
      }, 100);
    }
    return;
  }
  try {
const T=THREE,$=s=>document.querySelector(s),K={},rnd=Math.random;
const CARS=[{n:'XN M-Coupe',c:0x1f6bff,L:4.8,W:2,H:1.3,top:290,acc:11,k:'coupe'},{n:'Hyper GT',c:0xff2bd6,L:4.6,W:2.05,H:1.1,top:330,acc:13,k:'coupe',sp:true},{n:'Neon Hatch',c:0x19d3ff,L:3.9,W:1.8,H:1.45,top:210,acc:9,k:'hatch'},{n:'Sky SUV',c:0xe8f4ff,L:4.8,W:2.05,H:1.9,top:230,acc:8,k:'suv'},{n:'Volt Sedan',c:0x4dff8a,L:4.9,W:1.9,H:1.4,top:250,acc:10,k:'sedan'}];
const DR=[['XN ALOK','#ffd24d'],['KIRA','#ff2bd6'],['AXEL','#7cff6b']];
let selC=0,selD=0;
const ld=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))||f}catch(e){return f}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const LOWEND=(()=>{try{return!!((navigator.deviceMemory&&navigator.deviceMemory<=4)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4))}catch(e){return false}})();
let cfg=Object.assign({q:LOWEND?1:2,vol:.7,str:1,fps:60,td:1,cam:0,lay:0,dyn:1,sf:0,mode:1,map:0,mus:.5},ld('xnCfg',{})),view=0,paused=false,dyn=1,fInt=1000/60,nT=7,nR=600,pv=0,pit=0,rol=0,cx=0,dashOn=false,lastR=0,lastP=0,fS=0,fn=0,lowT=0,hiT=0,setFrom='menu',exitArm=0,gt=0,zp=0,hudT=0,cnNext=9,wx=1,AC,master,eng,eng2,engF,engG,tyreG,noiseB,hornO;
const MODES=[{n:'FREE DRIVE',d:'No traffic, no crashes'},{n:'HIGHWAY TRAFFIC',d:'Fast traffic, 5 hits'},{n:'CITY DRIVING',d:'Obey traffic signals'},{n:'TIME TRIAL',d:'3 km vs the clock'},{n:'PARKING',d:'Stop inside 3 bays'}];
const MAPS=[{n:'MODERN CITY',d:'Neon skyline',k:'city',gr:0x070b1c,rd:0x10162e,ed:0x19d3ff,wx:1},
{n:'NIGHT HIGHWAY',d:'Tunnels & bridges',k:'hwy',gr:0x04060d,rd:0x0e1224,ed:0xdfe8ff,wx:1,tun:1,br:1,bc:[0x101a38,0x16123a,0x0c2038]},
{n:'MOUNTAIN ROADS',d:'Pines & tunnels',k:'mtn',gr:0x26382a,rd:0x161a22,ed:0xffffff,wx:3,tun:1},
{n:'VILLAGE ROADS',d:'Houses & trees',k:'vil',gr:0x3b5a2e,rd:0x23262c,ed:0xe8e0c0,wx:0},
{n:'DESERT HIGHWAY',d:'Dunes & bridges',k:'des',gr:0xc2a566,rd:0x2a2a2e,ed:0xffe08a,wx:0,br:1},
{n:'RAINY CITY',d:'Wet neon streets',k:'city',gr:0x0a1018,rd:0x0c1220,ed:0x19d3ff,wx:2}];
const GF=[1,.25,.38,.8];
let MAP=MAPS[cfg.map]||(cfg.map=0,MAPS[0]);
CARS.push({n:'Drift King',c:0xff7a1a,L:4.7,W:1.95,H:1.2,top:300,acc:12,k:'coupe',price:2500},{n:'Road Titan',c:0xffc400,L:5.2,W:2.15,H:2,top:260,acc:9,k:'suv',price:4000},{n:'Phantom X',c:0x1a1a1f,L:4.7,W:2.05,H:1.08,top:360,acc:14,k:'coupe',sp:true,price:7500},{n:"XN's HyperSonic",c:0xe8102a,L:4.75,W:2.12,H:1,top:400,acc:15,k:'coupe',aero:true,flame:true,price:12000});
let SV=Object.assign({wallet:0,cars:[],paint:{},ach:{},mis:null,ttl:[],pkl:[]},ld('xnSave',{}));
SV.st=Object.assign({runs:0,dist:0,ov:0,top:0,gp:0,dr:0,coins:0,hits:0,tt:0,pk:0,buys:0,paints:0,clean:0,cl:0},SV.st);SV.car=Object.assign({u:1,s:[]},SV.car);
const saveAll=()=>sv('xnSave',SV),own=i=>!(CARS[i].price>0)||SV.cars.includes(i),paintCol=i=>SV.paint[i]!=null?SV.paint[i]:CARS[i].c;
let gm=cfg.mode,career=-1,ob=null,garageOn=false,ga=0,rd=0,rt=0,pen=0,ovc=0,gpc=0,drc=0,topv=0,rl=0,inRun=false,lastPay=0,histV=0,gSel0=0,garI=0,obT=0,musG,musT=0,musStep=0;
const av=c=>`<svg viewBox="0 0 48 48"><path d="M8 28a16 16 0 0 1 32 0v8a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#1a2350" stroke="${c}" stroke-width="2"/><rect x="12" y="20" width="24" height="10" rx="5" fill="${c}"/><path d="M24 12v8" stroke="${c}" stroke-width="2"/></svg>`;
function cards(){$('#mds').innerHTML=MODES.map((d,i)=>`<div class="cd ${i==cfg.mode?'sel':''}" data-i="${i}"><b>${d.n}</b><i style="width:100%"></i><small>${d.d}</small></div>`).join('');
$('#mps').innerHTML=MAPS.map((d,i)=>`<div class="cd ${i==cfg.map?'sel':''}" data-i="${i}"><b>${d.n}</b><i style="width:100%"></i><small>${d.d}</small></div>`).join('');
$('#cars').innerHTML=CARS.map((d,i)=>`<div class="cd ${i==selC?'sel':''}" data-i="${i}"><b>${d.n}</b><i style="width:${Math.min(100,d.top/3.6)}%"></i><small>${own(i)?d.top+' km/h':'LOCKED '+d.price}</small></div>`).join('');
$('#drs').innerHTML=DR.map((d,i)=>`<div class="cd ${i==selD?'sel':''}" data-i="${i}">${av(d[1])}<br><b>${d[0]}</b>${i==0?'<br><small>GOD MODE</small>':''}</div>`).join('');
$('#drv').innerHTML=av(DR[selD][1])+DR[selD][0];}
$('#cars').onclick=e=>{const c=e.target.closest('.cd');if(c){const i=+c.dataset.i;if(own(i)){selC=i;cards();setCar()}else openGarage(i)}};
$('#drs').onclick=e=>{const c=e.target.closest('.cd');if(c){selD=+c.dataset.i;cards();setCar()}};
cards();
// ---- scene ----
const R=new T.WebGLRenderer({canvas:$('#gl'),antialias:cfg.q>0&&!LOWEND,powerPreference:'high-performance'});R.setPixelRatio(1);
const S=new T.Scene();S.background=new T.Color(0x050816);S.fog=new T.Fog(0x050816,60,420);
const cam=new T.PerspectiveCamera(65,1,.1,800);
const amb=new T.AmbientLight(0x6f8cff,.6);S.add(amb);const d2=new T.DirectionalLight(0x19d3ff,.5);d2.position.set(20,10,-30);S.add(d2);const dl=new T.DirectionalLight(0xbfe6ff,.8);dl.position.set(-20,40,10);S.add(dl);
function rs(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}onresize=rs;rs();
const gnd=new T.Mesh(new T.PlaneGeometry(1400,1400),new T.MeshStandardMaterial({color:0x070b1c,roughness:1}));gnd.rotation.x=-Math.PI/2;S.add(gnd);
const bm=(w,h,l,c,e)=>new T.Mesh(new T.BoxGeometry(w,h,l),e?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c}));
function mkOld(d,col,glow){const g=new T.Group(),{L,W,H}=d,bh=H*.42,ch=H-bh-.2,cw=d.k=='suv'?W*.92:W*.8,cl=d.k=='coupe'?L*.38:d.k=='hatch'?L*.55:L*.5,cz=d.k=='hatch'?L*.1:L*.08;
const b=bm(W,bh,L,col);b.position.y=.35+bh/2;g.add(b);
const c=bm(cw,ch,cl,0x0a1020);c.position.set(0,.35+bh+ch/2,cz);g.add(c);
const rf=bm(cw*.96,.06,cl*.9,col);rf.position.set(0,.35+bh+ch,cz);g.add(rf);
for(const sx of[-1,1])for(const sz of[-1,1]){const w=new T.Mesh(new T.CylinderGeometry(.38,.38,.28,14).rotateZ(Math.PI/2),new T.MeshLambertMaterial({color:0x111111}));w.position.set(sx*(W/2-.05),.38,sz*L*.31);g.add(w)}
for(const s of[-1,1]){let h=bm(.45,.1,.05,0xffffff,1);h.position.set(s*W*.33,.35+bh*.7,-L/2);g.add(h);h=bm(.5,.1,.05,0xff2020,1);h.position.set(s*W*.33,.35+bh*.7,L/2);g.add(h)}
if(d.k=='coupe')for(const s of[-1,1]){const k=bm(.34,.2,.05,0x05070d);k.position.set(s*.24,.35+bh*.45,-L/2-.01);g.add(k)}
if(glow){const u=bm(W*1.15,.02,L*1.08,0x19d3ff,1);u.material.transparent=true;u.material.opacity=.55;u.position.y=.1;g.add(u)}
return g}
/* ---- realistic cars ---- */
const envS=new T.Scene(),cvx=document.createElement('canvas');cvx.width=4;cvx.height=256;
{const x=cvx.getContext('2d'),g=x.createLinearGradient(0,0,0,256);[[0,'#3a5fb0'],[.45,'#0c1e55'],[.5,'#19d3ff'],[.55,'#050a1c'],[1,'#010208']].forEach(a=>g.addColorStop(a[0],a[1]));x.fillStyle=g;x.fillRect(0,0,4,256)}
envS.add(new T.Mesh(new T.SphereGeometry(50,32,16),new T.MeshBasicMaterial({map:new T.CanvasTexture(cvx),side:T.BackSide})));
[[0xffffff,0,32,0,26,.5,8,4],[0x19d3ff,-30,8,0,.8,.8,50,3],[0xff2bd6,30,8,0,.8,.8,50,3]].forEach(([c,px,py,pz,w,h,l,k])=>{const m=new T.Mesh(new T.BoxGeometry(w,h,l),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k)}));m.position.set(px,py,pz);envS.add(m)});
try{S.environment=new T.PMREMGenerator(R).fromScene(envS,.03).texture}catch(e){}
function cvt(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return new T.CanvasTexture(c)}
const tRad=cvt(64,64,(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});
const tFade=cvt(64,128,(x,w,h)=>{let g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.9)');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-in';g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});
const MG=new T.MeshStandardMaterial({color:0x05080f,metalness:.9,roughness:.08,transparent:true,opacity:.93}),MT=new T.MeshStandardMaterial({color:0x0b0b0e,roughness:.85}),MC=new T.MeshStandardMaterial({color:0xc9d3e0,metalness:1,roughness:.22}),MK=new T.MeshStandardMaterial({color:0x07090f,roughness:.5,metalness:.4});
const mLight=new T.MeshBasicMaterial({color:0xfff2d0}),mDRL=new T.MeshBasicMaterial({color:0x7fe9ff}),mTail=new T.MeshBasicMaterial({color:0xff1f3a}),mArch=new T.MeshBasicMaterial({color:0x020308});
const mShadow=new T.MeshBasicMaterial({map:tRad,color:0x000000,transparent:true,opacity:.7,depthWrite:false}),mGlow=new T.MeshBasicMaterial({map:tRad,color:0x19d3ff,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false}),mPool=new T.MeshBasicMaterial({map:tFade,color:0xfff0c8,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false});
const gT=new T.CylinderGeometry(.36,.36,.26,24).rotateZ(Math.PI/2),gR=new T.CylinderGeometry(.25,.25,.27,18).rotateZ(Math.PI/2),gS=new T.BoxGeometry(.02,.46,.045),gA=new T.CircleGeometry(.47,20);
const PR={coupe:[[-.5,0],[-.5,.5],[-.44,.76],[-.2,.86],[.12,.9],[.32,.8],[.47,.55],[.5,.35],[.5,0]],hatch:[[-.5,0],[-.5,.6],[-.42,.85],[-.1,.9],[.18,.88],[.36,.72],[.5,.45],[.5,0]],sedan:[[-.5,0],[-.5,.62],[-.42,.8],[-.15,.86],[.15,.9],[.34,.78],[.5,.5],[.5,0]],suv:[[-.5,0],[-.5,.78],[-.45,.9],[.2,.92],[.38,.85],[.5,.6],[.5,0]]};
const CB={coupe:[[-.3,0],[-.17,1],[.01,1],[.2,0]],hatch:[[-.34,0],[-.32,1],[.0,1],[.16,0]],sedan:[[-.27,0],[-.16,1],[-.01,1],[.17,0]],suv:[[-.34,0],[-.32,1],[.08,1],[.2,0]]};
function ext(pts,sx,sy,w,bev){const s=new T.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0]*sx,p[1]*sy):s.moveTo(p[0]*sx,p[1]*sy));const dp=w-bev*2,g=new T.ExtrudeGeometry(s,{depth:dp,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:3,curveSegments:6});g.translate(0,0,-dp/2);g.rotateY(Math.PI/2);return g}
const flG=new T.ConeGeometry(1,1,8,1,true).translate(0,.5,0).rotateX(Math.PI/2);
function xnUp(g,d,hq){const {L,W,H}=d,u=g.userData,top=.25+H*.55*.85;if(!hq)return;
const box=(w,h,l,m,x,y,z,p=g)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,l),m);o.position.set(x,y,z);p.add(o);return o};
const gl=MG.clone();gl.opacity=.42;gl.depthWrite=false;gl.envMapIntensity=1.6;g.children.forEach(o=>{if(o.material===MG)o.material=gl});
const seat=new T.MeshStandardMaterial({color:0x7a1420,roughness:.6}),ch=H-top;
for(const s of[-1,1]){box(.38,.1,.4,seat,s*W*.2,top+.03,L*.06);box(.36,ch*.6,.1,seat,s*W*.2,top+ch*.3,L*.06+.22);box(.2,.13,.09,MK,s*W*.2,top+ch*.68,L*.06+.23)}
box(W*.7,.12,.24,MK,0,top+.06,-L*.13);box(.2,.08,.02,mDRL,-W*.2,top+.13,-L*.13+.13);
const sw=new T.Mesh(new T.TorusGeometry(.14,.025,8,24),MT);sw.position.set(-W*.2,top+.14,-L*.13+.2);g.add(sw);u.sw=sw;
u.ind=[-1,1].map(s=>{const m=new T.MeshBasicMaterial({color:0x3a2200});for(const z of[-L/2,L/2])box(.14,.09,.08,m,s*W*.45,.25+H*.55*.62,z);return m});
const body=new T.Group();for(const o of[...g.children])if(!u.w.includes(o)&&![mShadow,mGlow,mPool].includes(o.material))body.add(o);g.add(body);u.body=body;
u.car=u.w.map(wh=>{const c=new T.Group();c.position.copy(wh.position);wh.position.set(0,0,0);g.add(c);c.add(wh);return c});u.s={y:0,v:0}}
function xnAnim(t,dt,pit,rol,st){const u=car.userData;if(!u.body)return;const q=u.s,h=Math.min(dt,.033);
const bump=(Math.sin(t/47)+Math.sin(t/113))*.12*Math.min(1,v/40);q.v+=(-120*q.y-12*q.v+bump)*h;q.y+=q.v*h;
u.body.position.y=q.y;u.body.rotation.x=pit;u.body.rotation.z=rol;
const sq=1-.035-Math.min(.05,Math.abs(q.y)*1.5);u.car.forEach(c=>{c.scale.y=sq;c.position.y=.36*sq});
u.sw.rotation.z=-st*.9;const on=Math.floor(t/350)%2;u.ind[0].color.setHex(K.l&&on?0xffa500:0x3a2200);u.ind[1].color.setHex(K.r&&on?0xffa500:0x3a2200)}
let xS,xG2,xN,xF;function xnSnd(){xS=AC.createOscillator();xS.type='sawtooth';xG2=AC.createGain();xG2.gain.value=0;xS.connect(xG2);xG2.connect(engF);xS.start();
const n=AC.createBufferSource();n.buffer=noiseB;n.loop=true;xF=AC.createBiquadFilter();xF.type='bandpass';xF.Q.value=.8;xN=AC.createGain();xN.gain.value=0;n.connect(xF);xF.connect(xN);xN.connect(master);n.start()}
function mk(d,col,hq,ph){const g=new T.Group(),{L,W,H}=d,bH=H*.55,gc=.25,top=gc+bH*.85,ch=H-top,cw=W*.84,k=d.k,w=[];
const mp=ph?new T.MeshPhysicalMaterial({color:col,metalness:.8,roughness:.32,clearcoat:1,clearcoatRoughness:.06}):new T.MeshStandardMaterial({color:col,metalness:.7,roughness:.35});
const add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
add(ext(PR[k],L,bH,W,.09),mp,0,gc,0);add(ext(CB[k],L,ch,cw,.04),MG,0,top,0);
const c=CB[k],a=c[1],b=c[2];add(new T.BoxGeometry(cw*.96,.035,(b[0]-a[0])*L),mp,0,top+ch+.005,-(a[0]+b[0])/2*L);
for(const s of[-1,1]){if(hq){add(new T.BoxGeometry(.13,.1,.2),mp,s*(W/2+.04),top+.05,-c[3][0]*L+.25);add(new T.BoxGeometry(.05,.08,L*.5),MK,s*(W/2),.3,0)}add(new T.BoxGeometry(.5,.09,.06),mLight,s*W*.32,gc+bH*.62,-L/2+.02);if(hq)add(new T.BoxGeometry(.5,.025,.06),mDRL,s*W*.32,gc+bH*.62+.09,-L/2+.02)}
for(const sx of[-1,1])for(const sz of[-1,1]){const wh=new T.Group();wh.rotation.order='YXZ';wh.position.set(sx*(W/2-.08),.36,sz*L*.31);wh.add(new T.Mesh(gT,MT));if(hq)wh.add(new T.Mesh(gR,MC));if(hq)for(let i=0;i<3;i++){const sp=new T.Mesh(gS,MK);sp.position.x=sx*.14;sp.rotation.x=i*Math.PI/3;wh.add(sp)}g.add(wh);w.push(wh);if(hq){const ar=new T.Mesh(gA,mArch);ar.position.set(sx*(W/2+.012),.36,sz*L*.31);ar.rotation.y=sx*Math.PI/2;g.add(ar)}}
add(new T.BoxGeometry(W*.95,.05,.25),MK,0,.27,-L/2+.05);add(new T.BoxGeometry(W*.8,.1,.1),MK,0,.3,L/2-.05);const tl=hq?mTail.clone():mTail;for(const s of[-1,1])add(new T.BoxGeometry(.4,.1,.05),tl,s*W*.34,gc+bH*.62,L/2-.005);add(new T.BoxGeometry(W*.8,.06,.05),tl,0,gc+bH*.72,L/2-.005);
if(hq){if(k=='coupe'||k=='sedan'){for(const s of[-1,1]){add(new T.BoxGeometry(.32,.2,.05),MK,s*.24,gc+bH*.36,-L/2-.015);add(new T.CylinderGeometry(.06,.06,.12,10).rotateX(Math.PI/2),MC,s*.42,.3,L/2+.03)}}else add(new T.BoxGeometry(W*.55,.18,.05),MK,0,gc+bH*.36,-L/2-.015)}
if(d.sp){for(const s of[-1,1])add(new T.BoxGeometry(.05,.2,.08),mp,s*W*.3,top+.02,L/2-.45);add(new T.BoxGeometry(W*.92,.04,.32),mp,0,top+.13,L/2-.45)}
if(d.aero&&hq){
add(new T.BoxGeometry(W*1.05,.04,.55),MK,0,.23,-L/2-.15);
for(const s of[-1,1]){add(new T.BoxGeometry(.04,.15,.5),mp,s*W*.52,.3,-L/2-.12);add(new T.BoxGeometry(.06,.17,.75),MK,s*(W/2+.02),gc+bH*.55,L*.12);
add(new T.BoxGeometry(.05,.42,.08),mp,s*W*.3,.66,L/2-.5);add(new T.BoxGeometry(.04,.2,.46),mp,s*W*.5,1.04,L/2-.5);
add(new T.CylinderGeometry(.09,.08,.14,12).rotateX(Math.PI/2),MC,s*.28,.34,L/2+.04)}
add(new T.BoxGeometry(W*.38,.02,.55),MK,0,gc+bH*.82+.07,-L*.3);
add(new T.BoxGeometry(W*1.0,.05,.42),mp,0,1.08,L/2-.5);
add(new T.BoxGeometry(W*.7,.03,.4),MK,0,.24,L/2+.05);for(const fx of[-.2,0,.2])add(new T.BoxGeometry(.03,.15,.4),MK,fx*W,.3,L/2+.05);
if(d.flame){const fl=[];for(const s of[-1,1])for(const [cl,op] of[[0xff7a18,.8],[0x9fd8ff,.95]]){const m=new T.Mesh(flG,new T.MeshBasicMaterial({color:cl,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));m.position.set(s*.28,.34,L/2+.12);m.visible=false;g.add(m);fl.push(m)}g.userData.fl=fl}}
const sh=add(new T.PlaneGeometry(W*1.5,L*1.25),mShadow,0,.05,0);sh.rotation.x=-Math.PI/2;
if(hq){const u=add(new T.PlaneGeometry(W*2.4,L*1.5),mGlow,0,.07,0);u.rotation.x=-Math.PI/2;const p=add(new T.PlaneGeometry(W*1.8,18),mPool,0,.06,-L/2-9);p.rotation.x=-Math.PI/2}
g.userData.w=w;g.userData.t=hq?tl:null;g.userData.mp=mp;xnUp(g,d,hq);return g}
const SHG=new Set([gT,gR,gS,gA]),SHM=new Set([MG,MT,MC,MK,mLight,mDRL,mTail,mArch,mShadow,mGlow,mPool]);
function disp(o){o.traverse(n=>{if(n.geometry&&!SHG.has(n.geometry))n.geometry.dispose();if(n.material)(Array.isArray(n.material)?n.material:[n.material]).forEach(m=>{if(!SHM.has(m))m.dispose()})})}
const spin=(m,sp,dt)=>{for(const q of m.userData.w||[])q.rotation.x-=sp*dt/.36};
// ---- world chunks: themed maps, tunnels, bridges, intersections ----
const CH=80,NC=9,chunks=[],LW=14/3;
const mR=new T.MeshStandardMaterial({color:MAP.rd,roughness:.85,metalness:.05}),mE=new T.MeshBasicMaterial({color:MAP.ed}),mD=new T.MeshBasicMaterial({color:0xcfe9ff}),mA=new T.MeshBasicMaterial({color:0xff2bd6,side:T.DoubleSide});
const lR=new T.MeshBasicMaterial({color:0x3a0808}),lY=new T.MeshBasicMaterial({color:0x3a3208}),lG=new T.MeshBasicMaterial({color:0x0a3a14});
const arrG=(()=>{const sh=new T.Shape();sh.moveTo(0,1.2);sh.lineTo(.9,-.8);sh.lineTo(0,-.3);sh.lineTo(-.9,-.8);sh.closePath();return new T.ShapeGeometry(sh)})(),uB=new T.BoxGeometry(1,1,1).translate(0,.5,0),rG=new T.PlaneGeometry(14,CH);
const cG=new T.ConeGeometry(1,1,7).translate(0,.5,0),rfG=new T.ConeGeometry(1,1,4).translate(0,.5,0).rotateY(Math.PI/4),yG=new T.CylinderGeometry(1,1,1,7).translate(0,.5,0),sG=new T.SphereGeometry(1,8,6),xG=new T.PlaneGeometry(160,14).rotateX(-Math.PI/2),wG=new T.PlaneGeometry(260,CH).rotateX(-Math.PI/2);
const dG=(()=>{const p=[],ix=[];let n=0;for(const s of[-1,1])for(let k=0;k<8;k++){const cx=s*LW/2,cz=-CH/2+k*10+5;p.push(cx-.075,.03,cz-2,cx+.075,.03,cz-2,cx+.075,.03,cz+2,cx-.075,.03,cz+2);ix.push(n,n+2,n+1,n,n+3,n+2);n+=4}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);return g})();
let MA=[],MX={};
const lam=c=>{const m=new T.MeshLambertMaterial({color:c});MA.push(m);return m},bas=c=>{const m=new T.MeshBasicMaterial({color:c});MA.push(m);return m};
const xWrap=(t,rx,ry)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t};
function xSet(draw,rx,ry,str){const a=cvt(256,256,draw),src=a.image.getContext('2d').getImageData(0,0,256,256).data,H=(x,y)=>src[(((y+256)%256)*256+(x+256)%256)*4];
const n=cvt(256,256,c=>{const d=c.createImageData(256,256);for(let y=0;y<256;y++)for(let x=0;x<256;x++){d.data.set([128+(H(x-1,y)-H(x+1,y))*str,128+(H(x,y+1)-H(x,y-1))*str,230,255],(y*256+x)*4)}c.putImageData(d,0,0)});
return{map:xWrap(a,rx,ry),normalMap:xWrap(n,rx,ry)}}
const xGrain=(b,a)=>(c,w,h)=>{for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){const v=b+(Math.random()-.5)*a|0;c.fillStyle=`rgb(${v},${v},${v})`;c.fillRect(x,y,4,4)}};
const xBrick=(c,w,h)=>{c.fillStyle='#777';c.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let i=-1;i<8;i++){const v=190+Math.random()*50|0;c.fillStyle=`rgb(${v},${v},${v})`;c.fillRect(i*32+(r%2)*16+1,r*16+1,30,14)}};
const xGlass=lit=>(c,w,h)=>{c.fillStyle=lit?'#000':'#bbb';c.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let i=0;i<6;i++){c.fillStyle=lit?((i*7+r*5)%9<3?'#ffd890':'#000'):'#445';c.fillRect(i*42+8,r*32+7,28,19)}};
let xP;function xPBR(){if(!xP)xP={tow:xSet(xGlass(false),1,2,.6),lit:xWrap(cvt(256,256,xGlass(true)),1,2),brick:xSet(xBrick,2,2,.8),rough:xSet(xGrain(185,110),2,2,.7)};
const up=(m,t,o)=>{const n=new T.MeshStandardMaterial(Object.assign({color:m.color},t,o));MA.push(n);return n};
MX.b=MX.b.map(m=>up(m,xP.tow,{metalness:.45,roughness:.3,emissive:0xffffff,emissiveMap:xP.lit,emissiveIntensity:.7}));
MX.wall=MX.wall.map(m=>up(m,xP.brick,{roughness:.9}));MX.roof=MX.roof.map(m=>up(m,xP.brick,{roughness:.75}));
for(const k of['rock','sand','brock'])MX[k]=MX[k].map(m=>up(m,xP.rough,{roughness:.95}));
MX.conc=up(MX.conc,xP.rough,{roughness:.85});MX.rail=up(MX.rail,{},{metalness:.9,roughness:.35});MX.pole=up(MX.pole,{},{metalness:.8,roughness:.45})}
function buildMats(){MA.forEach(m=>m.dispose());MA=[];MX={};
MX.b=(MAP.bc||[0x14204a,0x1a1440,0x0f2a4a]).map(lam);MX.n=[0x19d3ff,0xff2bd6,0x7cff6b].map(bas);
MX.rail=lam(0x8a93a6);MX.pole=lam(0x3a404c);MX.bulb=bas(0xfff1c0);MX.conc=lam(0x2b303c);MX.lite=bas(0xffe9b0);MX.stp=bas(0xffa63a);MX.water=lam(0x0c2a45);MX.sig=lam(0x2a2e36);
MX.rock=[0x4a5a55,0x39463f,0x5b6660].map(lam);MX.leaf=lam(0x1f4a2a);MX.leaf2=lam(0x2f6a35);
MX.wall=[0xd9c9a8,0xc78d6e,0xb9c7d4].map(lam);MX.roof=[0x8a3b2e,0x5a3a2a].map(lam);
MX.sand=[0xa98448,0x9a7640].map(lam);MX.cact=lam(0x3a6a3a);MX.brock=lam(0x8a6a4a);xPBR()}
const xT=(f,rx,ry)=>{const t=cvt(256,256,f);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t};
const xNz=(base,amp,n)=>(x,w,h)=>{x.fillStyle=`rgb(${base},${base},${base})`;x.fillRect(0,0,w,h);for(let i=0;i<n;i++){const c=base+(Math.random()-.5)*amp|0;x.fillStyle=`rgb(${c},${c},${c})`;x.fillRect(Math.random()*w,Math.random()*h,2,2)}};
const xAs=xT(xNz(200,110,9000),3,18),xPv=xT((x,w,h)=>{xNz(170,50,3000)(x,w,h);x.strokeStyle='#555';x.lineWidth=3;for(let i=0;i<=256;i+=64){x.strokeRect(i,0,64,256);x.strokeRect(0,i,256,64)}},1,27);
const xWv=xT((x,w,h)=>{xNz(128,20,500)(x,w,h);for(let i=0;i<120;i++){x.strokeStyle=i%2?'#aaa':'#555';x.lineWidth=3;x.beginPath();x.arc(Math.random()*w,Math.random()*h,8+Math.random()*20,0,2);x.stroke()}},6,12);
const xSt=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c},o));
const xSide=xSt(0x8b909a,{map:xPv,bumpMap:xPv,bumpScale:.04,roughness:.85}),xBark=xSt(0x4a3322,{roughness:1}),xLeaf=xSt(0xffffff,{roughness:.8,flatShading:true}),xBlade=xSt(0x3f7a35,{roughness:1,side:T.DoubleSide}),xWat=xSt(0x0e4a66,{metalness:.85,roughness:.12,bumpMap:xWv,bumpScale:.35,envMapIntensity:1.8});
const xgS=new T.BoxGeometry(3,.34,CH),xgW=new T.PlaneGeometry(40,CH).rotateX(-Math.PI/2),xgT=new T.CylinderGeometry(.14,.26,2.4,7).translate(0,1.2,0),xgL=new T.IcosahedronGeometry(1,1),xgG=new T.ConeGeometry(.09,.55,3).translate(0,.27,0);
function xnEnv(g){const e=new T.Group(),m=new T.Object3D(),col=new T.Color(),R2=(a,b)=>a+Math.random()*(b-a);
for(const s of[-1,1]){const w=new T.Mesh(xgS,xSide);w.position.set(s*8.8,-.12,0);e.add(w)}
const inst=(geo,mat,n,fn)=>{const im=new T.InstancedMesh(geo,mat,n);for(let i=0;i<n;i++){m.position.set(0,0,0);m.rotation.set(0,0,0);m.scale.set(1,1,1);fn(i,im);m.updateMatrix();im.setMatrixAt(i,m.matrix)}im.frustumCulled=false;e.add(im);return im};
const tp=[...Array(10)].map((_,i)=>({x:(i%2?1:-1)*R2(11,15),z:-CH/2+(i>>1)*16+R2(2,12),h:R2(.8,1.3)}));
const tk=inst(xgT,xBark,10,i=>{const p=tp[i];m.position.set(p.x,-.3,p.z);m.scale.setScalar(p.h)});
const lf=inst(xgL,xLeaf,40,(i,im)=>{const p=tp[i/4|0];m.position.set(p.x+R2(-.8,.8),(2.4+R2(0,1.3))*p.h-.3,p.z+R2(-.8,.8));m.scale.setScalar(R2(.7,1.3)*p.h);m.rotation.set(R2(0,3),R2(0,3),0);im.setColorAt(i,col.setHSL(R2(.24,.36),.5,R2(.16,.3)))});
const gr=inst(xgG,xBlade,500,i=>{m.position.set((i%2?1:-1)*R2(10.4,18),-.3,R2(-CH/2,CH/2));m.rotation.set(R2(-.25,.25),R2(0,6),R2(-.25,.25));m.scale.setScalar(R2(.6,1.5))});
if(MAP.k!='city'){const w=new T.Mesh(xgW,xWat);w.position.set(42,-.22,0);e.add(w)}
g.add(e);g.userData.env={e,gr,lf,tk}}
let xWt=0;
// Start the environment update only after the full game script has initialized.
// This prevents the timer from touching later-declared variables (such as rain)
// while the browser is still executing the large scene setup.
function startEnvironmentTimer(){setInterval(()=>{if(paused)return;xWv.offset.x+=.002;xWv.offset.y+=.004;
for(const g of chunks){const v2=g.userData.env;if(!v2)continue;const d=Math.abs(g.position.z-z);v2.gr.visible=d<150&&cfg.q>0;v2.lf.visible=v2.tk.visible=d<330}
mR.roughness=rain.visible?.18:.85;mR.metalness=rain.visible?.55:.05;
if(run&&(xWt+=.1)>50){xWt=0;setWx((wx+1)%4)}},100)}
function buildChunk(g){while(g.children.length)g.remove(g.children[0]);const u=g.userData,k=MAP.k;
const r=new T.Mesh(rG,mR);r.rotation.x=-Math.PI/2;r.receiveShadow=true;g.add(r);
for(const s of[-1,1]){const e=new T.Mesh(uB,mE);e.position.set(s*7,.005,0);e.scale.set(.3,.05,CH);g.add(e)}
g.add(new T.Mesh(dG,mD));
for(const l of[-1,0,1]){const a=new T.Mesh(arrG,mA);a.rotation.x=-Math.PI/2;a.position.set(l*LW,.04,-CH/4);g.add(a)}
const dec=new T.Group();dec.position.y=-.3;g.add(dec);u.dec=dec;const sl=u.sl=[];
const P=(geo,mat,fn)=>{const m=new T.Mesh(geo,mat);fn(m);sl.push([m,fn]);dec.add(m);return m},F=(geo,mat,fn)=>{const m=new T.Mesh(geo,mat);fn(m);dec.add(m);return m};
for(const s of[-1,1]){
if(k=='city'){for(let j=0;j<6;j++){const b=P(uB,MX.b[j%3],m=>{m.position.set(s*(14+rnd()*45),0,-CH/2+j*CH/6+rnd()*8);m.scale.set(6+rnd()*10,8+rnd()*60,6+rnd()*10)});const n=new T.Mesh(uB,MX.n[(j+u.cn)%3]);n.position.y=.85;n.scale.set(1.03,.015,1.03);b.add(n)}
for(let q=0;q<4;q++)F(uB,MX.n[(q+(s>0?1:0))%3],m=>{m.position.set(s*9,0,-CH/2+q*20+10);m.scale.set(.3,7,.3)})}
else if(k=='hwy'){F(uB,MX.rail,m=>{m.position.set(s*7.8,.45,0);m.scale.set(.15,.55,CH)});
for(let q=0;q<4;q++){const zz=-CH/2+q*20+10;F(uB,MX.pole,m=>{m.position.set(s*9,0,zz);m.scale.set(.22,9,.22)});F(uB,MX.pole,m=>{m.position.set(s*7.6,9,zz);m.scale.set(3,.18,.2)});F(uB,MX.bulb,m=>{m.position.set(s*6.2,8.85,zz);m.scale.set(.9,.12,.5)})}
for(let j=0;j<3;j++)P(uB,MX.b[j%3],m=>{m.position.set(s*(55+rnd()*60),0,-CH/2+j*26+rnd()*10);m.scale.set(8+rnd()*10,8+rnd()*35,8+rnd()*10)})}
else if(k=='mtn'){F(uB,MX.rail,m=>{m.position.set(s*7.8,.45,0);m.scale.set(.15,.55,CH)});
for(let j=0;j<3;j++)P(cG,MX.rock[j%3],m=>{m.position.set(s*(75+rnd()*60),0,-CH/2+j*26+rnd()*10);const w=22+rnd()*22;m.scale.set(w,22+rnd()*45,w)});
for(let j=0;j<6;j++)P(cG,MX.leaf,m=>{m.position.set(s*(10+rnd()*20),0,-CH/2+j*13+rnd()*8);m.scale.set(1.5+rnd(),4+rnd()*4,1.5+rnd())})}
else if(k=='vil'){for(let j=0;j<3;j++){const h=P(uB,MX.wall[j%3],m=>{m.position.set(s*(14+rnd()*14),0,-CH/2+j*26+rnd()*8);m.scale.set(6+rnd()*3,3.5+rnd()*1.5,6+rnd()*3)});const rf=new T.Mesh(rfG,MX.roof[j%2]);rf.position.y=1;rf.scale.set(.78,.5,.78);h.add(rf)}
for(let j=0;j<5;j++)P(cG,MX.leaf2,m=>{m.position.set(s*(9+rnd()*9),0,-CH/2+j*16+rnd()*8);m.scale.set(1.8+rnd(),5+rnd()*3,1.8+rnd())});
for(let q=0;q<2;q++){const zz=-CH/2+q*40+20;F(uB,MX.pole,m=>{m.position.set(s*8.2,0,zz);m.scale.set(.2,6,.2)});F(uB,MX.bulb,m=>{m.position.set(s*7.8,6,zz);m.scale.set(.5,.2,.5)})}}
else{for(let j=0;j<3;j++)P(sG,MX.sand[j%2],m=>{m.position.set(s*(80+rnd()*70),-2,-CH/2+j*26+rnd()*10);m.scale.set(22+rnd()*13,8+rnd()*8,22+rnd()*13)});
for(let j=0;j<4;j++)P(yG,MX.cact,m=>{m.position.set(s*(10+rnd()*30),0,-CH/2+j*20+rnd()*10);m.scale.set(.45,2+rnd()*2.5,.45)});
for(let j=0;j<3;j++)P(sG,MX.brock,m=>{m.position.set(s*(9+rnd()*40),0,-CH/2+j*26+rnd()*10);m.scale.set(1+rnd()*1.2,.7+rnd()*.6,1+rnd())});
P(yG,MX.brock,m=>{m.position.set(s*(110+rnd()*40),0,-CH/2+rnd()*CH);m.scale.set(14+rnd()*8,14+rnd()*10,14+rnd()*8)});
if(s>0)for(let q=0;q<2;q++){const zz=-CH/2+q*40+20;F(uB,MX.pole,m=>{m.position.set(9,0,zz);m.scale.set(.25,8,.25)});F(uB,MX.pole,m=>{m.position.set(9,7.2,zz);m.scale.set(2.2,.15,.15)})}}}
const tun=new T.Group();tun.visible=false;g.add(tun);u.tun=tun;
for(const s of[-1,1]){const w=new T.Mesh(uB,MX.conc);w.position.set(s*8.2,0,0);w.scale.set(.6,7.5,CH);tun.add(w);const st=new T.Mesh(uB,MX.stp);st.position.set(s*7.85,1.2,0);st.scale.set(.1,.3,CH);tun.add(st)}
const rf=new T.Mesh(uB,MX.conc);rf.position.set(0,7.5,0);rf.scale.set(17,.7,CH);tun.add(rf);
for(let q=0;q<8;q++){const l=new T.Mesh(uB,MX.lite);l.position.set(0,7.45,-CH/2+q*10+5);l.scale.set(8,.1,.6);tun.add(l)}
const br=new T.Group();br.visible=false;g.add(br);u.br=br;
const wt=new T.Mesh(wG,MX.water);wt.position.y=-.12;br.add(wt);
for(const s of[-1,1]){const t1=new T.Mesh(uB,MX.rail);t1.position.set(s*7.4,1,0);t1.scale.set(.18,.14,CH);br.add(t1);const t2=new T.Mesh(uB,MX.rail);t2.position.set(s*7.4,.45,0);t2.scale.set(.18,.1,CH);br.add(t2);for(let q=0;q<8;q++){const p=new T.Mesh(uB,MX.rail);p.position.set(s*7.4,0,-CH/2+q*10+5);p.scale.set(.2,1.1,.2);br.add(p)}}
const xs=new T.Group();xs.visible=false;g.add(xs);u.xs=xs;
const cr=new T.Mesh(xG,mR);cr.position.y=.02;xs.add(cr);
for(let q=0;q<11;q++){const z=new T.Mesh(uB,mD);z.position.set(-6.5+q*1.3,.04,5);z.scale.set(.6,.02,3);xs.add(z)}
const sl2=new T.Mesh(uB,mD);sl2.position.set(0,.045,8);sl2.scale.set(14,.02,.4);xs.add(sl2);
for(const s of[-1,1]){const p=new T.Mesh(uB,MX.pole);p.position.set(s*8.2,0,9);p.scale.set(.22,6.3,.22);xs.add(p);const h=new T.Mesh(uB,MX.sig);h.position.set(s*8.2,4,9);h.scale.set(.8,2.3,.5);xs.add(h);[lG,lY,lR].forEach((m,q)=>{const l=new T.Mesh(uB,m);l.position.set(s*8.2,4.25+q*.7,9.3);l.scale.set(.45,.45,.1);xs.add(l)})}}
function reroll(g){const u=g.userData;for(const [m,f] of u.sl){f(m);m.visible=!(u.isX&&Math.abs(m.position.z)<10+m.scale.z*.5&&Math.abs(m.position.x)>8)}}
function cfgChunk(g){const u=g.userData,cn=u.cn,tun=!!MAP.tun&&cn%16==9,br=!!MAP.br&&!tun&&cn%12==5,xs=gm==2&&!tun&&!br&&cn%5==2;
u.isX=xs;u.tun.visible=tun;u.br.visible=br;u.xs.visible=xs;u.dec.visible=!tun&&!br;if(!u.env||u.env.e.parent!==g)xnEnv(g);u.env.e.visible=!tun&&!br&&!xs;if(!tun&&!br)reroll(g)}
function recycle(g){g.position.z-=CH*NC;g.userData.cn=cnNext++;cfgChunk(g)}
function mkChunk(i){const g=new T.Group();g.userData.cn=i;buildChunk(g);cfgChunk(g);g.position.z=CH-i*CH;S.add(g);chunks.push(g)}
function applyMap(i,init,tmp){if(!tmp)cfg.map=i;MAP=MAPS[i];mR.color.setHex(MAP.rd);mE.color.setHex(MAP.ed);buildMats();chunks.forEach(g=>{buildChunk(g);cfgChunk(g)});if(!init){setWx(MAP.wx);if(!tmp)sv('xnCfg',cfg)}}
mR.map=xAs;mR.bumpMap=mR.map;mR.bumpScale=.05;S.add(new T.HemisphereLight(0xbfd8ff,0x2a2416,.45));
const xHQ=cfg.q==2;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
$('#gl').style.filter=cfg.q>0?'contrast(1.06) saturate(1.12)':'';
const xNm=(()=>{const n=256,h=new Float32Array(n*n).map(()=>Math.random()),H=(x,y)=>h[((y+n)%n)*n+(x+n)%n];
const t=cvt(n,n,c=>{const d=c.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4;d.data.set([128+(H(x-1,y)-H(x+1,y))*90,128+(H(x,y+1)-H(x,y-1))*90,235,255],i)}c.putImageData(d,0,0)});
t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,18);return t})();
mR.bumpMap=null;mR.normalMap=xNm;mR.roughnessMap=xAs;xAs.anisotropy=xNm.anisotropy=R.capabilities.getMaxAnisotropy();
if(xHQ){R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);dl.shadow.bias=-.0008;const c=dl.shadow.camera;c.left=c.bottom=-18;c.right=c.top=18;c.far=80;c.updateProjectionMatrix();S.add(dl.target)}
function xnLight(dt){if(xHQ){dl.position.set(x+9,22,z+7);dl.target.position.set(x,0,z)}
const tun=chunks.some(g=>g.userData.tun.visible&&Math.abs(g.position.z-z)<CH/2),want=tun?1.6:[.95,1.35,1.1,1.15][wx]||1.15;R.toneMappingExposure+=(want-R.toneMappingExposure)*Math.min(1,dt*1.5)}
Object.assign(gnd.material,xSet(xGrain(200,110),220,220,.6));gnd.receiveShadow=true;
buildMats();for(let i=0;i<NC;i++)mkChunk(i);
// ---- state ----
let car,v=0,x=0,z=0,yaw=0,run=false,score=0,hits=0,shake=0,ct=0,last=0,lv=0,coins=0,drift=false,hlOn=true,spot,pt,wl=false;const traffic=[];
// road is 14 wide (edge lines at +-7). Car's outer edge may not go past ~7.1 -> invisible wall
const rdLim=d=>7.1-d.W/2;
function setCar(){if(car){S.remove(car);disp(car)}const d=CARS[selC];car=mk(d,paintCol(selC),true,cfg.q==2);car.rotation.order='YXZ';engProf();spot=new T.SpotLight(0xdff2ff,2.5,90,.5,.5,1);spot.position.set(0,.9,-d.L/2);spot.target.position.set(0,0,-45);car.add(spot);car.add(spot.target);
if(selD==0){const a=new T.Mesh(new T.SphereGeometry(Math.max(d.L,3)*.62,16,12),new T.MeshBasicMaterial({color:0xffd24d,transparent:true,opacity:.18}));a.position.y=.9;a.scale.set(.6,.5,1);car.add(a)}
car.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial&&!o.material.transparent)o.castShadow=true});S.add(car);applyHL()}
const pal=[0xff4d4d,0xffd24d,0x8a7bff,0xffffff,0x4dd2ff,0xff8a3d];
function spawn(o){let lane=0,zz=z-200;for(let k=0;k<8;k++){lane=Math.floor(rnd()*3)-1;zz=z-150-rnd()*350;if(!traffic.some(q=>q!==o&&q.L&&Math.abs(q.x-lane*LW)<1.8&&Math.abs(q.z-zz)<(q.L+o.L)/2+14))break}
o.x=o.tx=lane*LW;o.z=zz;o.v0=gm==2?(o.t=='c'?9+rnd()*6:7+rnd()*3):(o.t=='c'?13+rnd()*12:11+rnd()*4);o.v=o.v0;o.lc=rnd()*3;o.m.position.set(o.x,0,o.z);o.m.rotation.y=0}
function bx(g,mt,w,h,l,x,y,zz){const o=new T.Mesh(new T.BoxGeometry(w,h,l),mt);o.position.set(x,y+h/2,zz);g.add(o);return o}
function whl(g,pos,r){const ws=[];for(const [x,zz] of pos){const wh=new T.Group();wh.position.set(x,r,zz);const t=new T.Mesh(gT,MT);t.scale.set(1.6,r/.36,r/.36);wh.add(t);g.add(wh);ws.push(wh)}return ws}
function mkBus(col){const g=new T.Group(),L=10.5,W=2.5,mb=new T.MeshLambertMaterial({color:col});
bx(g,mb,W,1.2,L,0,.45,0);bx(g,MG,W+.02,1,L*.94,0,1.65,0);bx(g,mb,W,.18,L,0,2.65,0);
for(const s of[-1,1]){bx(g,mLight,.45,.2,.06,s*.85,.7,-L/2-.02);bx(g,mTail,.45,.2,.06,s*.85,.7,L/2+.02)}
g.userData.w=whl(g,[[-1.2,-3.2],[1.2,-3.2],[-1.2,3],[1.2,3]],.5);return g}
function mkTruck(col){const g=new T.Group(),L=11,W=2.5,mb=new T.MeshLambertMaterial({color:col}),mc=new T.MeshLambertMaterial({color:0xe8edf5});
bx(g,mb,W-.1,2.4,2.6,0,.5,-L/2+1.3);bx(g,MG,W-.2,.9,.1,0,1.7,-L/2+.02);bx(g,mc,W,3,L-3.2,0,.7,1.6);
for(const s of[-1,1]){bx(g,mLight,.4,.2,.06,s*.8,.9,-L/2-.02);bx(g,mTail,.45,.2,.06,s*.9,.9,L/2+.02)}
g.userData.w=whl(g,[[-1.2,-L/2+1.5],[1.2,-L/2+1.5],[-1.2,L/2-2.6],[1.2,L/2-2.6],[-1.2,L/2-1.3],[1.2,L/2-1.3]],.5);return g}
const TT=['c','c','t','c','b','c','c','c','t','c','b','c'];
for(let i=0;i<12;i++){const t=TT[i],d0=t=='c'?CARS[1+Math.floor(rnd()*4)]:null,o={t,act:false,L:d0?d0.L:t=='b'?10.5:11,W:d0?d0.W:2.5,m:d0?mk(d0,pal[i%6]):t=='b'?mkBus(pal[i%6]):mkTruck(pal[(i+2)%6])};S.add(o.m);spawn(o);traffic.push(o)}
setCar();
// ---- speedometer ----
const G=$('#g'),gx=G.getContext('2d');
function gauge(kmh,top,gear){const W=220,c=110,mx=Math.ceil(top/20)*20,a0=Math.PI*.75,a1=Math.PI*2.25,f=k=>a0+(a1-a0)*Math.min(1,k/mx);
gx.clearRect(0,0,W,W);gx.fillStyle='#050816cc';gx.beginPath();gx.arc(c,c,c-4,0,7);gx.fill();gx.lineWidth=10;gx.lineCap='round';
gx.strokeStyle='#142048';gx.beginPath();gx.arc(c,c,c-18,a0,a1);gx.stroke();
const gr=gx.createLinearGradient(0,W,W,0);gr.addColorStop(0,'#19d3ff');gr.addColorStop(1,'#ff2bd6');
gx.strokeStyle=gr;gx.shadowColor='#19d3ff';gx.shadowBlur=14;gx.beginPath();gx.arc(c,c,c-18,a0,f(kmh)+.001);gx.stroke();gx.shadowBlur=0;
gx.lineWidth=2;gx.fillStyle='#8fd8ff';gx.font='9px Orbitron,sans-serif';gx.textAlign='center';gx.textBaseline='middle';
for(let k=0;k<=mx;k+=20){const a=f(k),m=k%60==0,r1=c-34,r2=c-(m?48:42);gx.strokeStyle=m?'#fff':'#5b7bb0';gx.beginPath();gx.moveTo(c+Math.cos(a)*r1,c+Math.sin(a)*r1);gx.lineTo(c+Math.cos(a)*r2,c+Math.sin(a)*r2);gx.stroke();if(m)gx.fillText(k,c+Math.cos(a)*(c-60),c+Math.sin(a)*(c-60))}
const a=f(kmh);gx.strokeStyle='#ff2bd6';gx.lineWidth=3;gx.beginPath();gx.moveTo(c,c);gx.lineTo(c+Math.cos(a)*(c-38),c+Math.sin(a)*(c-38));gx.stroke();
gx.fillStyle='#fff';gx.beginPath();gx.arc(c,c,5,0,7);gx.fill();
gx.font='800 34px Orbitron,sans-serif';gx.fillStyle='#fff';gx.fillText(Math.round(kmh),c,c+34);gx.font='10px Orbitron,sans-serif';gx.fillStyle='#19d3ff';gx.fillText('km/h  G'+gear,c,c+56)}
// ---- loop ----
function tick(t){requestAnimationFrame(tick);
if(t-lastR<fInt-2)return;const dt=Math.min(.05,(t-last)/1000||0);last=t;lastR=t;
if(paused){if(t-lastP>250){lastP=t;R.render(S,cam)}return}
perf(t);gt+=dt;sigUpd();
const d=CARS[selC],vm=d.top/3.6;
if(run){const cap=vm,s=(K.r?1:0)-(K.l?1:0);
if(K.u)v+=d.acc*Math.max(.15,1-v/vm)*dt;else v-=3*dt;if(K.d)v-=28*dt;if(v>cap)v-=18*dt;v=Math.max(0,v);
const tg=s*Math.min(1,v/8)*(7+v*.05)*(drift?1.5:1)*cfg.str;lv+=(tg-lv)*Math.min(1,dt*(drift?1.6:10));x+=lv*dt;{const xl=rdLim(d);if(Math.abs(x)>xl){const sd=x>0?1:-1;x=sd*xl;if(lv*sd>0){if(!wl&&Math.abs(lv)>2){shake=Math.max(shake,Math.min(.6,Math.abs(lv)*.05));v*=.93}lv=-lv*.3}v-=v*.35*dt;wl=true}else wl=false}const ty=-lv*(drift?.1:.03);yaw+=(Math.max(-.7,Math.min(.7,ty))-yaw)*Math.min(1,dt*6);if(drift&&Math.abs(lv)>4&&v>15){v-=2*dt;score+=v*dt*.6;drc+=dt}score+=v*dt;ct-=dt;rd+=v*dt;rt+=dt;if(v>topv)topv=v}
else{v=garageOn?0:20;x*=.95;yaw*=.9}
z-=v*dt;car.position.set(x,Math.sin(t/60)*.01*v/20,z);car.rotation.y=yaw;spin(car,v,dt);xnLight(dt);
{const ac=(v-pv)/Math.max(dt,.001);pv=v;const k=Math.min(1,dt*5);pit+=(Math.max(-.05,Math.min(.05,ac*.0035))-pit)*k;rol+=(Math.max(-.06,Math.min(.06,-lv*.007*Math.min(1,v/20)))-rol)*k;xnAnim(t,dt,pit,rol,(K.r?1:0)-(K.l?1:0));
const fw=car.userData.w;if(fw&&fw.length>3)fw[0].rotation.y=fw[2].rotation.y=yaw*2.2;
const tl=car.userData.t;if(tl)tl.color.setHex(run&&K.d&&v>.5?0xff3030:0x5a0b14)}
if(run&&gm==2)redCheck();zp=z;flameStep(dt);
for(let ti=0;ti<traffic.length;ti++){const o=traffic[ti];if(ti>=tn()){o.m.visible=false;o.act=false;continue}o.m.visible=true;o.act=true;aiStep(o,dt);o.z-=o.v*dt;o.m.position.set(o.x,0,o.z);spin(o.m,o.v,dt);if(o.z-z>35||z-o.z>520)spawn(o);
const ah=o.z<z;if(run){if(o.ah&&!ah&&v*3.6>100&&Math.abs(o.x-x)<6){coins+=5;ovc++;pop('+5 COIN  OVERTAKE')}if(ct<=0&&Math.abs(o.x-x)<(o.W+d.W)/2-.05&&(Math.abs(o.z-z)<(o.L+d.L)/2-.4||(o.pdz*(o.z-z)<0&&Math.abs(o.z-z-o.pdz)<40))){ct=.7;if(selD!=0||ob){v=Math.min(v,o.v)*.55;shake=.6;hits++;sfxHit();x=Math.max(-rdLim(d),Math.min(rdLim(d),x+(x>=o.x?1:-1)*.7));onHit()}else pop('GOD MODE')}}o.ah=ah;o.pdz=o.z-z}
for(const g of chunks)if(g.position.z-z>CH*1.5)recycle(g);
gnd.position.set(x,-.3,z);shake*=.9;
if(garageOn){ga+=dt*.5;cam.position.set(x+Math.sin(ga)*7.5,2.4,z+Math.cos(ga)*7.5);cam.lookAt(x,.8,z)}else if(view==2){cam.position.set(x,1.15,z-.4);cam.lookAt(x-yaw*10,1.1,z-30)}else{const fr=view==1;cx+=(x*.85-cx)*Math.min(1,dt*9);cam.position.set(cx+(rnd()-.5)*shake,(fr?7:4.2)+v*.01+(rnd()-.5)*shake*.4,z+(fr?16:9.5)+v*.012);cam.lookAt(cx*.3+x*.7,1.2,z-12)}car.visible=view!=2||garageOn;if(dashOn!=(view==2&&run)){dashOn=view==2&&run;$('#dash').style.display=dashOn?'block':'none'}
cam.fov=65+v*.18;cam.updateProjectionMatrix();R.render(S,cam);
if(run){gauge(v*3.6,d.top,v>.5?Math.min(6,1+Math.floor(v/vm*6)):'N');$('#sc').textContent='SCORE '+pts()+(gm==0?'  |  FREE DRIVE':ob?'  |  HITS '+hits:selD==0?'  |  GOD MODE':'  |  HITS '+hits+'/5');$('#cn').textContent='COINS '+coins;hudSig(dt);objStep(dt)}}
requestAnimationFrame(tick);
const pts=()=>Math.floor(score/10)+coins*10;
function pop(t){const p=$('#pp');p.textContent=t;p.style.opacity=1;clearTimeout(pt);pt=setTimeout(()=>p.style.opacity=0,1000)}
function applyHL(){if(spot){spot.intensity=2.5;spot.visible=hlOn&&cfg.q>0}mPool.visible=hlOn;$('#tL').classList.toggle('on',hlOn)}
function over(){run=false;commit();$('#ovh').textContent='GAME OVER';$('#nx').style.display='none';const h=ld('xnHist',[]),best=h.reduce((m,r)=>Math.max(m,r.s),0),s=pts();h.push({s,c:coins,d:DR[selD][0],car:CARS[selC].n+' - '+MAP.n,t:new Date().toLocaleDateString()});h.sort((a,b)=>b.s-a.s);sv('xnHist',h.slice(0,10));$('#ovt').innerHTML='Score <b>'+s+'</b><br>Coins '+coins+'<br>'+(s>best?'NEW BEST SCORE!':'Best '+best)+'<br>Wallet +'+lastPay;show('#hud',false);show('#over',true)}
function hist(){renderHist();show('#menu',false);show('#hist',true)}
$('#tD').onclick=e=>{drift=!drift;e.target.classList.toggle('on',drift)};$('#tL').onclick=()=>{hlOn=!hlOn;applyHL()};
$('#hs').onclick=hist;$('#hb').onclick=()=>{show('#hist',false);show('#menu',true)};
$('#rs').onclick=()=>{show('#over',false);begin()};$('#om').onclick=()=>{show('#over',false);backToMenu()};$('#nx').onclick=()=>{show('#over',false);career++;begin()};

const QN=['LOW','MEDIUM','HIGH'];
function applyQ(){R.setPixelRatio(Math.max(.5,[1,1.25,Math.min(devicePixelRatio,1.5)][cfg.q]*dyn));rs();$('#sq').textContent=QN[cfg.q];if(master)master.gain.value=cfg.vol;sv('xnCfg',cfg)}
function aud(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=cfg.vol;master.connect(AC.destination);
eng=AC.createOscillator();eng2=AC.createOscillator();engG=AC.createGain();engG.gain.value=0;engF=AC.createBiquadFilter();engF.type='lowpass';engF.frequency.value=900;const g2=AC.createGain();g2.gain.value=.5;eng.connect(engF);eng2.connect(g2);g2.connect(engF);engF.connect(engG);engG.connect(master);engProf();eng.start();eng2.start();
const nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=rnd()*2-1;noiseB=nb;
const ts=AC.createBufferSource();ts.buffer=nb;ts.loop=true;const tf=AC.createBiquadFilter();tf.type='bandpass';tf.frequency.value=1800;tf.Q.value=1.2;tyreG=AC.createGain();tyreG.gain.value=0;ts.connect(tf);tf.connect(tyreG);tyreG.connect(master);ts.start();xnSnd();musInit()}catch(e){}}
const EP=[{a:'sawtooth',b:'square',base:48,rng:150,f:900},{a:'sawtooth',b:'sawtooth',base:58,rng:190,f:1400},{a:'triangle',b:'sawtooth',base:70,rng:150,f:800},{a:'sawtooth',b:'square',base:38,rng:110,f:600},{a:'triangle',b:'triangle',base:52,rng:120,f:700},{a:'sawtooth',b:'sawtooth',base:46,rng:170,f:1100},{a:'square',b:'sawtooth',base:34,rng:100,f:550},{a:'sawtooth',b:'triangle',base:64,rng:210,f:1600},{a:'sawtooth',b:'square',base:60,rng:240,f:2000}];
function engProf(){if(!eng)return;const p=EP[selC]||EP[0];eng.type=p.a;eng2.type=p.b}
function sfxHit(){if(!AC||!noiseB)return;const s=AC.createBufferSource();s.buffer=noiseB;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=500;const g=AC.createGain(),n=AC.currentTime;g.gain.setValueAtTime(.6,n);g.gain.exponentialRampToValueAtTime(.001,n+.35);s.connect(f);f.connect(g);g.connect(master);s.start();s.stop(n+.4)}
function engSnd(){if(!eng)return;const p=EP[selC]||EP[0],r=Math.min(1,v/(CARS[selC].top/3.6)),fl=Math.floor(r*6),fr=r*6-fl,rp=v<.5?0:(fl>=6?1:fr),fq=p.base+rp*p.rng*.7+r*p.rng*.3+(K.u?18:0),n=AC.currentTime,on=run&&!paused;
eng.frequency.setTargetAtTime(fq,n,.04);eng2.frequency.setTargetAtTime(fq*2.003,n,.04);engF.frequency.setTargetAtTime(p.f+rp*600,n,.05);engG.gain.setTargetAtTime(on?(.05+(K.u?.06:0)):0,n,.06);
if(xS){xS.frequency.setTargetAtTime(fq*.5,n,.04);xG2.gain.setTargetAtTime(.6,n,.1);xF.frequency.setTargetAtTime(fq*4,n,.05);xN.gain.setTargetAtTime(on?.015+rp*.03+(K.u?.02:0):0,n,.06)}
if(tyreG)tyreG.gain.setTargetAtTime(on?((drift&&Math.abs(lv)>3&&v>12?.1:Math.abs(lv)>6&&v>25?.04:0)+(K.d&&v>20?.06:0)):0,n,.05)}
function horn(on){if(!AC)aud();if(!AC)return;if(on&&!hornO){const g=AC.createGain();g.gain.value=.1;g.connect(master);hornO=[420,525].map(f=>{const o=AC.createOscillator();o.type='square';o.frequency.value=f;o.connect(g);o.start();return o})}else if(!on&&hornO){hornO.forEach(o=>o.stop());hornO=null}}
const WX=[{n:'DAY',sky:0x78b4f0,fog:[80,420],am:1.15,dl:1.1,gr:0x2c3b2c,rain:0},{n:'NIGHT',sky:0x050816,fog:[60,420],am:.6,dl:.8,gr:0x070b1c,rain:0},{n:'RAIN',sky:0x1b2635,fog:[20,230],am:.7,dl:.5,gr:0x0a1018,rain:1},{n:'FOG',sky:0x9aa7b3,fog:[8,110],am:.9,dl:.7,gr:0x2a2f33,rain:0}];
const rg=new T.BufferGeometry(),rA=new Float32Array(1800);for(let i=0;i<1800;i+=3){rA[i]=(rnd()-.5)*40;rA[i+1]=rnd()*14;rA[i+2]=(rnd()-.5)*40-10}rg.setAttribute('position',new T.BufferAttribute(rA,3));
const rain=new T.Points(rg,new T.PointsMaterial({color:0xaac8ff,size:.22,transparent:true,opacity:.7}));rain.visible=false;rain.frustumCulled=false;S.add(rain);
function setWx(i){wx=i;const w=WX[i];S.background.setHex(w.sky);S.fog.color.setHex(w.sky);S.fog.near=w.fog[0];S.fog.far=w.fog[1];amb.intensity=w.am;dl.intensity=w.dl;gnd.material.color.setHex(MAP.gr).multiplyScalar(GF[i]);rain.visible=!!w.rain;$('#tW').textContent=w.n}
setInterval(()=>{engSnd();if(rain.visible&&!paused){for(let i=1;i<nR*3;i+=3){rA[i]-=.9;if(rA[i]<0)rA[i]=14}rg.attributes.position.needsUpdate=true;rain.position.set(x,0,z)}},33);
function setView(i){view=i;cfg.cam=i;$('#tC').textContent=['CAM: CHASE','CAM: FAR','CAM: COCKPIT'][view];sv('xnCfg',cfg)}
$('#tC').onclick=()=>setView((view+1)%3);
$('#tW').onclick=()=>setWx((wx+1)%4);
const hb=$('#tH');hb.onpointerdown=()=>horn(true);hb.onpointerup=hb.onpointerleave=()=>horn(false);
addEventListener('keydown',e=>{if(e.key=='h')horn(true)});addEventListener('keyup',e=>{if(e.key=='h')horn(false)});
$('#st').onclick=()=>{setFrom='menu';applyS();show('#menu',false);show('#set',true)};$('#pS').onclick=()=>{setFrom='pause';applyS();show('#pause',false);show('#set',true)};$('#sb').onclick=()=>{show('#set',false);show(setFrom=='pause'?'#pause':'#menu',true)};
$('#sq').onclick=()=>{cfg.q=(cfg.q+1)%3;qApply()};$('#qV').oninput=e=>{cfg.vol=e.target.value/100;applyQ()};$('#qS').oninput=e=>{cfg.str=e.target.value/100;sv('xnCfg',cfg)};
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,aud));
$('#qV').value=cfg.vol*100;$('#qS').value=cfg.str*100;applyQ();rg.setDrawRange(0,nR=[200,400,600][cfg.q]);setWx(MAP.wx);applyS();setView(cfg.cam||0);if(cfg.c!=null&&own(cfg.c)){selC=cfg.c;selD=cfg.d;cards();setCar()}
// ---- flow & input ----
const show=(e,on)=>$(e).classList.toggle('off',!on);
function toMenu(){show('#sp',false);show('#menu',true)}
$('#sp').onclick=toMenu;setTimeout(toMenu,3500);
$('#go').onclick=()=>{career=-1;begin()};
function begin(){if(!own(selC)){toast('CAR LOCKED - OPEN GARAGE');return}genMis();
gm=career>=0?LV[career].mode:cfg.mode;const tm=career>=0?LV[career].map:cfg.map;if(MAP!==MAPS[tm])applyMap(tm,false,true);
['#menu','#car2','#over'].forEach(e=>show(e,false));show('#hud',true);cfg.c=selC;cfg.d=selD;sv('xnCfg',cfg);
v=0;x=0;lv=0;wl=false;score=0;hits=0;coins=0;paused=false;cx=0;pv=0;rd=0;rt=0;pen=0;ovc=0;gpc=0;drc=0;topv=0;rl=0;inRun=true;
ob=mkOb();chunks.forEach(cfgChunk);zp=z;gt=0;run=true;traffic.forEach(spawn);if(ob&&ob.k=='park')parkNew();else bay.visible=false;$('#ob').style.display=ob?'flex':'none';cards()}
$('#mn').onclick=()=>pauseGame();
document.querySelectorAll('.pad b').forEach(b=>{const k=b.dataset.k,on=e=>{K[k]=1;e.preventDefault()},off=()=>K[k]=0;b.onpointerdown=on;b.onpointerup=b.onpointerleave=b.onpointercancel=off});
const km={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'u',w:'u',ArrowDown:'d',s:'d'};
onkeydown=e=>{if(km[e.key])K[km[e.key]]=1};onkeyup=e=>{if(km[e.key])K[km[e.key]]=0};
// ---- HyperSonic: exhaust flames above 350 km/h ----
function flameStep(dt){const f=car.userData.fl;if(!f)return;const st=car.userData.fs||(car.userData.fs={len:[0,0],tg:[0,0],bu:0,pu:0});
const kmh=garageOn?372:(run&&!paused?v*3.6:0),k=Math.max(0,Math.min(1,(kmh-350)/50));
if(k>0){if(!garageOn&&st.pu&&!K.u&&st.bu<=0){st.bu=.22;sfxPop()}else if(rnd()<(garageOn?.012:.015)*k&&st.bu<=0){st.bu=.18;if(!garageOn)sfxPop()}}
st.pu=K.u?1:0;if(st.bu>0)st.bu-=dt;
for(let i=0;i<2;i++){if(rnd()<.35)st.tg[i]=k*(.45+rnd()*1.15)*(rnd()<.2?.1:1)*(st.bu>0?2.4:1);if(k<=0&&st.bu<=0)st.tg[i]=0;st.len[i]+=(st.tg[i]-st.len[i])*Math.min(1,dt*20);
const L1=st.len[i],on=L1>.06;for(let j=0;j<2;j++){const m=f[i*2+j];m.visible=on;if(on){const w=j?.05:.1;m.scale.set(w*(.8+rnd()*.4),w*(.8+rnd()*.4),L1*(j?.55:1))}}}}
function sfxPop(){if(!AC||!noiseB)return;const s=AC.createBufferSource();s.buffer=noiseB;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=.8;const g=AC.createGain(),n=AC.currentTime;g.gain.setValueAtTime(.3,n);g.gain.exponentialRampToValueAtTime(.001,n+.09);s.connect(f);f.connect(g);g.connect(master);s.start(n+.0);s.stop(n+.1)}
// ---- Phase 3: progression, garage, missions, achievements, new modes ----
const fmt=t=>{const m=Math.floor(t/60),q=t-m*60;return String(m).padStart(2,'0')+':'+(q<10?'0':'')+q.toFixed(1)};
const tn=()=>garageOn?0:(gm==0||gm==4)?0:(career>=0&&inRun?LV[career].tr:gm==3?Math.min(nT,5):nT);
const LV=[{nm:'Warm-up',map:0,mode:1,type:'race',tg:2500,lim:60,tr:3},{nm:'Highway Dash',map:1,mode:1,type:'race',tg:4000,lim:75,tr:5},{nm:'Desert Overtakes',map:4,mode:1,type:'over',n:6,lim:60,tr:8},{nm:'Clean Lane',map:3,mode:1,type:'clean',tg:3500,lim:70,tr:5},{nm:'City Rules',map:0,mode:2,type:'city',n:3,lim:150,tr:4},{nm:'Rain Rush',map:5,mode:1,type:'race',tg:4500,lim:80,tr:6},{nm:'Parking 101',map:3,mode:4,type:'park',n:2,lim:120,tr:0},{nm:'Mountain Pass',map:2,mode:1,type:'race',tg:5000,lim:85,tr:6},{nm:'Overtake Pro',map:1,mode:1,type:'over',n:12,lim:75,tr:9},{nm:'Night Clean',map:1,mode:1,type:'clean',tg:6000,lim:90,tr:8},{nm:'Speed Run',map:4,mode:1,type:'speed',sp:200,lim:25,tr:3},{nm:'Final Challenge',map:5,mode:1,type:'race',tg:8000,lim:110,tr:9}];
const lvDesc=l=>({race:'Drive '+(l.tg/1000)+' km in '+l.lim+'s',over:'Overtake '+l.n+' cars in '+l.lim+'s',clean:'Drive '+(l.tg/1000)+' km with no crash',city:'Pass '+l.n+' green lights, no red',park:'Park in '+l.n+' bays in '+l.lim+'s',speed:'Reach '+l.sp+' km/h in '+l.lim+'s'}[l.type]);
const MIS=[{k:'dist',n:'Drive %t km',t:[5,10,20],cum:1,r:[80,150,300]},{k:'ov',n:'Overtake %t cars',t:[10,20,35],cum:1,r:[100,180,300]},{k:'top',n:'Reach %t km/h',t:[180,230,280],cum:0,r:[80,150,250]},{k:'score',n:'Score %t in one run',t:[400,900,1800],cum:0,r:[100,200,350]},{k:'gp',n:'Pass %t green lights (City)',t:[3,6,10],cum:1,r:[100,200,300]},{k:'dr',n:'Drift for %t seconds',t:[8,16,30],cum:1,r:[80,160,260]}];
function genMis(){const d=new Date().toDateString();if(SV.mis&&SV.mis.d==d)return;let h=0;for(const c of d)h=(Math.imul(h,31)+c.charCodeAt(0))>>>0;const idx=[0,1,2,3,4,5],pk=[];for(let i=0;i<3;i++){h=(Math.imul(h,1664525)+1013904223)>>>0;pk.push(idx.splice(h%idx.length,1)[0])}
SV.mis={d,l:pk.map(k=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return{k,tier:h%3,p:0,c:0}})};saveAll()}
const ACH=[{id:'first',n:'FIRST DRIVE',d:'Finish your first run',r:50,t:q=>q.runs>=1},{id:'speed',n:'SPEED DEMON',d:'Reach 200 km/h',r:100,t:q=>q.top>=200},{id:'dist',n:'ROAD WARRIOR',d:'Drive 100 km in total',r:200,t:q=>q.dist/1000>=100},{id:'ov',n:'OVERTAKER',d:'Overtake 100 cars',r:200,t:q=>q.ov>=100},{id:'coin',n:'COIN COLLECTOR',d:'Earn 2000 coins in total',r:300,t:q=>q.coins>=2000},{id:'clean',n:'CLEAN DRIVER',d:'Score 500+ in a run with no hits',r:150,t:q=>q.clean>=1},{id:'sig',n:'SIGNAL SAVER',d:'Pass 15 green lights',r:150,t:q=>q.gp>=15},{id:'buy',n:'GARAGE OWNER',d:'Buy a new car',r:100,t:q=>q.buys>=1},{id:'paint',n:'PAINT JOB',d:'Paint a car',r:50,t:q=>q.paints>=1},{id:'tt',n:'TIME ATTACK',d:'Finish a Time Trial',r:100,t:q=>q.tt>=1},{id:'pk',n:'PARKING PRO',d:'Complete a Parking Challenge',r:100,t:q=>q.pk>=1},{id:'c3',n:'ROOKIE DRIVER',d:'Complete 3 Career levels',r:200,t:q=>q.cl>=3},{id:'c12',n:'CAREER CHAMPION',d:'Complete all Career levels',r:600,t:q=>q.cl>=LV.length}];
function checkAch(){const nw=[];for(const a of ACH)if(!SV.ach[a.id]&&a.t(SV.st)){SV.ach[a.id]=1;SV.wallet+=a.r;nw.push(a.n+' +'+a.r)}if(nw.length){saveAll();setTimeout(()=>toast('ACHIEVEMENT: '+nw.join(', ')),900)}}
function walUp(){$('#wal').textContent='WALLET '+SV.wallet;$('#gW').textContent='WALLET '+SV.wallet}
function commit(extra){if(!inRun)return;inRun=false;extra=extra||0;const q=SV.st;q.runs++;q.dist+=rd;q.ov+=ovc;q.top=Math.max(q.top,topv*3.6);q.gp+=gpc;q.dr+=drc;q.coins+=coins+extra;q.hits+=hits;if(hits==0&&selD!=0&&pts()>=500)q.clean=1;
lastPay=coins+extra;SV.wallet+=lastPay;genMis();for(const m of SV.mis.l){const d=MIS[m.k],val={dist:rd/1000,ov:ovc,top:topv*3.6,score:pts(),gp:gpc,dr:drc}[d.k];m.p=d.cum?m.p+val:Math.max(m.p,val)}
checkAch();saveAll();walUp()}
function backToMenu(){career=-1;gm=cfg.mode;ob=null;bay.visible=false;chunks.forEach(cfgChunk);if(MAP!==MAPS[cfg.map])applyMap(cfg.map,false,true);show('#hud',false);['#over','#pause','#set','#hist','#mis','#ach','#car2'].forEach(e=>show(e,false));show('#menu',true);walUp();cards();if(AC)AC.resume().catch(()=>{})}
function mkOb(){if(career>=0){const l=LV[career];return{k:l.type,lim:l.lim,tg:l.tg||0,n:l.n||0,sp:l.sp||0,st:0,hold:0}}if(gm==3)return{k:'tt',tg:3000,lim:0,st:0,hold:0};if(gm==4)return{k:'park',n:3,lim:0,st:0,hold:0};return null}
function onHit(){if(ob){if(ob.k=='clean')finish(false,'YOU CRASHED');else{pen+=3;pop('+3s PENALTY')}}else if(hits>5)over()}
const bay=new T.Group();bay.visible=false;S.add(bay);
const bayM=new T.MeshBasicMaterial({color:0x3dff6a,transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false}),bayB=new T.MeshBasicMaterial({color:0x3dff6a,transparent:true,opacity:.3,blending:T.AdditiveBlending,depthWrite:false});
const bayF=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),bayM);bayF.position.y=.06;bay.add(bayF);
const bayL=[0,1,2,3].map(()=>{const m=new T.Mesh(uB,mD);bay.add(m);return m}),bayC=new T.Mesh(yG,bayB);bayC.scale.set(.9,38,.9);bay.add(bayC);
function parkNew(){const d=CARS[selC],st=Math.min(ob.st,2),bw=Math.max(d.W+1.2,[4.6,3.9,3.3][st]),bl=d.L+[5.5,3.8,2.6][st];ob.bw=bw;ob.bl=bl;ob.bx=(Math.floor(rnd()*3)-1)*LW;ob.bz=z-240-rnd()*60;ob.hold=0;
bay.position.set(ob.bx,0,ob.bz);bay.visible=true;bayF.scale.set(bw,1,bl);bayL[0].position.set(-bw/2,.07,0);bayL[0].scale.set(.14,.02,bl);bayL[1].position.set(bw/2,.07,0);bayL[1].scale.set(.14,.02,bl);bayL[2].position.set(0,.07,-bl/2);bayL[2].scale.set(bw,.02,.14);bayL[3].position.set(0,.07,bl/2);bayL[3].scale.set(bw,.02,.14)}
function parkStep(dt){const d=CARS[selC],inX=Math.abs(x-ob.bx)<=(ob.bw-d.W)/2,inZ=Math.abs(z-ob.bz)<=(ob.bl-d.L)/2;bayM.color.setHex(inX&&inZ?0x3dff6a:0xffd24d);
if(inX&&inZ&&v<.8){ob.hold+=dt;if(ob.hold>1){ob.st++;coins+=10;pop('PARKED!  +10 COINS');if(ob.st>=ob.n){finish(true);return}parkNew()}}else ob.hold=0;
if(z<ob.bz-ob.bl/2-6){pen+=5;pop('MISSED BAY  +5s');parkNew()}}
function objStep(dt){if(!ob||!run)return;
if(ob.k=='park')parkStep(dt);else if(ob.k=='tt'||ob.k=='race'||ob.k=='clean'){if(rd>=ob.tg)finish(true)}else if(ob.k=='over'){if(ovc>=ob.n)finish(true)}else if(ob.k=='city'){if(gpc>=ob.n)finish(true);else if(rl>0)finish(false,'YOU RAN A RED LIGHT')}else if(ob.k=='speed'){if(v*3.6>=ob.sp)finish(true)}
if(run&&ob.lim&&rt+pen>ob.lim)finish(false,'TIME UP');
if(!run)return;obT+=dt;if(obT<.1)return;obT=0;const t=rt+pen,b=ob.lim?fmt(t)+' / '+fmt(ob.lim):fmt(t),km=(rd/1000).toFixed(2)+'/'+(ob.tg/1000).toFixed(1)+' KM';
$('#ob').textContent={tt:'TIME '+b+'  |  '+km,race:b+'  |  '+km,clean:b+'  |  NO CRASH  '+km,over:b+'  |  OVERTAKES '+ovc+'/'+ob.n,city:b+'  |  GREEN PASSES '+gpc+'/'+ob.n,speed:b+'  |  '+Math.round(v*3.6)+'/'+ob.sp+' KM/H',park:'BAY '+(ob.st+1)+'/'+ob.n+'  |  '+Math.max(0,Math.round(z-ob.bz))+'m  |  '+b}[ob.k]}
function finish(win,msg){if(!run)return;run=false;const t=rt+pen;let title='RESULT',txt='',pay=0;$('#nx').style.display='none';
if(career>=0){const l=LV[career];if(win){const stars=1+(hits==0?1:0)+(t<=l.lim*.75?1:0),old=SV.car.s[career]||0;pay=(old?0:200)+Math.max(0,stars-old)*100;SV.car.s[career]=Math.max(old,stars);SV.car.u=Math.max(SV.car.u,career+2);SV.st.cl=SV.car.s.filter(q=>q>0).length;title='LEVEL '+(career+1)+' COMPLETE';txt=l.nm+'<br>Time <b>'+fmt(t)+'</b><br>'+'&#9733;'.repeat(stars)+'&#9734;'.repeat(3-stars);if(career+1<LV.length)$('#nx').style.display='block'}else{title='LEVEL FAILED';txt=msg||'FAILED'}}
else if(ob.k=='tt'){title='TIME TRIAL';const prev=SV.ttl.filter(r=>r.m==MAP.n).reduce((m,r)=>Math.min(m,r.t),1e9);SV.ttl.push({t:+t.toFixed(2),car:CARS[selC].n,m:MAP.n,d:DR[selD][0],dt:new Date().toLocaleDateString()});SV.ttl.sort((a,b)=>a.t-b.t);SV.ttl=SV.ttl.slice(0,10);SV.st.tt++;pay=60+(t<prev?150:0);txt='Time <b>'+fmt(t)+'</b><br>Hits '+hits+' (+'+pen+'s)<br>'+(t<prev?'NEW BEST ON '+MAP.n+'!':'Best '+fmt(prev))}
else if(ob.k=='park'){title='PARKING DONE';SV.pkl.push({t:+t.toFixed(2),car:CARS[selC].n,m:MAP.n,d:DR[selD][0],dt:new Date().toLocaleDateString()});SV.pkl.sort((a,b)=>a.t-b.t);SV.pkl=SV.pkl.slice(0,10);SV.st.pk++;pay=40*ob.n;txt='Time <b>'+fmt(t)+'</b><br>Penalty +'+pen+'s'}
commit(pay);$('#ovh').textContent=title;$('#ovt').innerHTML=txt+'<br>Wallet +'+lastPay;show('#hud',false);show('#over',true)}
function renderHist(){const V=['SCORES','TIME TRIAL','PARKING'][histV];$('#hv').textContent='VIEW: '+V;let h,rows;
if(histV==0){h=ld('xnHist',[]);$('#best').textContent=h.length?'BEST SCORE '+h[0].s:'No games played yet';rows=h.map((r,i)=>`<div class="hr ${i?'':'top'}"><span>${i+1}</span><b>${r.s}</b><small>${r.d} | ${r.car} | ${r.c} coins | ${r.t}</small></div>`)}
else{h=histV==1?SV.ttl:SV.pkl;$('#best').textContent=h.length?'BEST TIME '+fmt(h[0].t):'No runs yet';rows=h.map((r,i)=>`<div class="hr ${i?'':'top'}"><span>${i+1}</span><b>${fmt(r.t)}</b><small>${r.d} | ${r.car} | ${r.m} | ${r.dt}</small></div>`)}
$('#hl').innerHTML=rows.join('')}
$('#hv').onclick=()=>{histV=(histV+1)%3;renderHist()};
// garage
const PAINTS=[0xff2b2b,0xff7a1a,0xffd24d,0x4dff8a,0x19d3ff,0x1f6bff,0x8a5cff,0xff2bd6,0xe8f4ff,0x15151a],hx=c=>'#'+c.toString(16).padStart(6,'0');
function openGarage(i){garageOn=true;gSel0=selC;garI=i==null?selC:i;garShow(true);show('#menu',false);show('#gar',true)}
function garSw(){const cur=paintCol(garI),d=CARS[garI];$('#gP').innerHTML='<span class="pw '+(SV.paint[garI]==null?'on':'')+'" data-c="-1" style="background:'+hx(d.c)+'"></span>'+PAINTS.map(c=>'<span class="pw '+(SV.paint[garI]==c?'on':'')+'" data-c="'+c+'" style="background:'+hx(c)+'"></span>').join('')}
function garShow(rebuild){if(rebuild){selC=garI;setCar()}const d=CARS[garI],o=own(garI);$('#gN').textContent=d.n;$('#gS').textContent=d.top+' km/h  |  '+(o?(garI==gSel0?'SELECTED':'OWNED'):'PRICE '+d.price);$('#gB1').style.width=Math.min(100,d.top/3.6)+'%';$('#gB2').style.width=Math.min(100,d.acc/14*100)+'%';$('#gA').textContent=o?(garI==gSel0?'SELECTED':'SELECT'):'BUY '+d.price;garSw();walUp()}
$('#gL').onclick=()=>{garI=(garI+CARS.length-1)%CARS.length;garShow(true)};$('#gR').onclick=()=>{garI=(garI+1)%CARS.length;garShow(true)};
$('#gP').onclick=e=>{const p=e.target.closest('.pw');if(!p)return;if(!own(garI)){toast('BUY THE CAR FIRST');return}const c=+p.dataset.c;if(c<0)delete SV.paint[garI];else{SV.paint[garI]=c;SV.st.paints++}car.userData.mp.color.setHex(paintCol(garI));saveAll();checkAch();garSw()};
$('#gA').onclick=()=>{const d=CARS[garI];if(own(garI)){gSel0=garI;cfg.c=garI;sv('xnCfg',cfg);garShow();toast('SELECTED '+d.n)}else if(SV.wallet>=d.price){SV.wallet-=d.price;SV.cars.push(garI);SV.st.buys++;gSel0=garI;cfg.c=garI;sv('xnCfg',cfg);saveAll();checkAch();garShow();toast('PURCHASED '+d.n)}else toast('NEED '+(d.price-SV.wallet)+' MORE COINS')};
$('#gBk').onclick=()=>{garageOn=false;selC=own(gSel0)?gSel0:0;setCar();show('#gar',false);show('#menu',true);cards();walUp()};
$('#bG').onclick=()=>openGarage();
// missions / achievements / career screens
function renderMis(){genMis();$('#ml').innerHTML=SV.mis.l.map((m,i)=>{const d=MIS[m.k],t=d.t[m.tier],pr=Math.min(t,m.p),r=d.r[m.tier];return `<div class="row"><div style="flex:1"><b>${d.n.replace('%t',t)}</b><div class="bar"><i style="width:${Math.round(pr/t*100)}%"></i></div><small style="color:#8fb2d8">${Math.floor(pr)}/${t}  |  REWARD ${r}</small></div><button class="cl" data-i="${i}" ${m.c||pr<t?'disabled':''}>${m.c?'DONE':'CLAIM'}</button></div>`}).join('')}
$('#ml').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const m=SV.mis.l[+b.dataset.i],d=MIS[m.k];if(m.c||m.p<d.t[m.tier])return;m.c=1;SV.wallet+=d.r[m.tier];saveAll();walUp();toast('+'+d.r[m.tier]+' COINS');renderMis()};
$('#bM').onclick=()=>{renderMis();show('#menu',false);show('#mis',true)};$('#mb').onclick=()=>{show('#mis',false);show('#menu',true)};
$('#bA').onclick=()=>{$('#al').innerHTML=ACH.map(a=>`<div class="row ${SV.ach[a.id]?'ok':'lk'}"><div style="flex:1"><b>${a.n}</b><br><small style="color:#8fb2d8">${a.d}</small></div><small>${SV.ach[a.id]?'UNLOCKED':'+'+a.r}</small></div>`).join('');show('#menu',false);show('#ach',true)};$('#ab').onclick=()=>{show('#ach',false);show('#menu',true)};
$('#bC').onclick=()=>{$('#crl').innerHTML=LV.map((l,i)=>{const lk=i+1>SV.car.u,st=SV.car.s[i]||0;return `<div class="row ${lk?'lk':''}" data-i="${i}" style="cursor:pointer"><span style="width:20px;color:var(--cy)">${i+1}</span><div style="flex:1"><b>${l.nm}</b><br><small style="color:#8fb2d8">${MAPS[l.map].n}  |  ${lvDesc(l)}</small></div><small>${lk?'LOCKED':'&#9733;'.repeat(st)+'&#9734;'.repeat(3-st)}</small></div>`}).join('');show('#menu',false);show('#car2',true)};
$('#crl').onclick=e=>{const r=e.target.closest('.row');if(!r)return;const i=+r.dataset.i;if(i+1>SV.car.u){toast('COMPLETE THE PREVIOUS LEVEL');return}career=i;begin()};
$('#crb').onclick=()=>{show('#car2',false);show('#menu',true)};
// music
function musInit(){if(!AC||musG)return;musG=AC.createGain();musG.gain.value=0;musG.connect(master)}
const MN=[0,3,7,10,12,10,7,3,0,3,7,12,15,12,7,3,-2,1,5,8,10,8,5,1,-4,0,3,7,10,7,3,0];
function musNote(t,i){const f=110*Math.pow(2,MN[i%MN.length]/12),o=AC.createOscillator(),g=AC.createGain(),fl=AC.createBiquadFilter();o.type='square';o.frequency.value=f*2;fl.type='lowpass';fl.frequency.value=1600;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.1,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.18);o.connect(fl);fl.connect(g);g.connect(musG);o.start(t);o.stop(t+.2);
if(i%4==0){const b=AC.createOscillator(),bg=AC.createGain();b.type='sawtooth';b.frequency.value=f/2;bg.gain.setValueAtTime(.0001,t);bg.gain.exponentialRampToValueAtTime(.18,t+.02);bg.gain.exponentialRampToValueAtTime(.0001,t+.7);b.connect(bg);bg.connect(musG);b.start(t);b.stop(t+.75)}}
setInterval(()=>{if(!AC||!musG)return;const on=!(run&&!paused)&&cfg.mus>.01;musG.gain.setTargetAtTime(on?cfg.mus*.6:0,AC.currentTime,.25);if(!on||AC.state!='running')return;const n=AC.currentTime;if(musT<n)musT=n+.05;while(musT<n+.3){musNote(musT,musStep++);musT+=.19}},100);
$('#qM').oninput=e=>{cfg.mus=e.target.value/100;sv('xnCfg',cfg)};$('#qM').value=cfg.mus*100;
genMis();walUp();cards();
// ---- Phase 2: modes, maps, signals, traffic AI ----
const sigState=()=>{const p=gt%16;return p<8?0:p<10?1:2};
function sigUpd(){if(gm!=2)return;const ss=sigState();lR.color.setHex(ss==2?0xff2a2a:0x3a0808);lY.color.setHex(ss==1?0xffd24d:0x3a3208);lG.color.setHex(ss==0?0x3dff6a:0x0a3a14)}
function hudSig(dt){hudT+=dt;if(hudT<.2)return;hudT=0;const e=$('#sg');if(gm!=2){e.style.display='none';return}
let best=1e9;for(const g of chunks)if(g.userData.isX){const dd=z-(g.position.z+8);if(dd>0&&dd<best)best=dd}
const ss=sigState();e.style.display='flex';e.textContent=best<1e8?'SIGNAL '+['GREEN','YELLOW','RED'][ss]+' - '+Math.round(best)+'m':'NO SIGNAL AHEAD';e.style.color=['#3dff6a','#ffd24d','#ff4d4d'][ss]}
function redCheck(){for(const g of chunks){if(!g.userData.isX)continue;const sl=g.position.z+8;if(zp>sl&&z<=sl){const ss=sigState();if(ss==2){score=Math.max(0,score-300);shake=.4;rl++;pop('RED LIGHT!  -30')}else if(ss==0){coins+=2;gpc++;pop('+2 COIN  GREEN PASS')}}}}
function aiStep(o,dt){let al=o.v0,blk=false;const sp=6+o.v*.5;
for(const q of traffic){if(q===o||!q.act||q.z>=o.z||Math.abs(q.x-o.x)>1.7)continue;const gap=o.z-q.z-(o.L+q.L)/2;if(gap<sp){al=Math.min(al,Math.max(0,q.v)*Math.max(0,gap)/sp);if(q.v<o.v0-1.5)blk=true}}
if(gm==2){const ss=sigState();if(ss>0){const fr=o.z-o.L/2;for(const g of chunks){if(!g.userData.isX)continue;const dd=fr-(g.position.z+8);if(dd>-.3&&dd<45){if(ss==1&&dd<7)continue;al=Math.min(al,Math.sqrt(Math.max(0,8*(dd-1))))}}}}
o.lc-=dt;
if(blk&&o.lc<=0){const dirs=rnd()<.5?[-1,1]:[1,-1];for(const dl of dirs){const nl=Math.round(o.tx/LW)+dl;if(nl<-1||nl>1)continue;const nx=nl*LW;let ok=true;for(const q of traffic){if(q===o||!q.act)continue;if(Math.abs(q.x-nx)<1.8&&Math.abs(q.z-o.z)<(o.L+q.L)/2+12){ok=false;break}}if(ok&&Math.abs(x-nx)<2.5&&Math.abs(z-o.z)<14)ok=false;if(ok){o.tx=nx;o.lc=5;break}}}
const mx=Math.abs(o.tx-o.x);if(mx>.01){o.x+=Math.sign(o.tx-o.x)*Math.min(mx,2.8*dt);o.m.rotation.y=-Math.sign(o.tx-o.x)*.1*Math.min(1,mx)}else o.m.rotation.y=0;
const dv=al-o.v;o.v+=dv>0?Math.min(dv,3*dt):Math.max(dv,-10*dt)}
$('#mds').onclick=e=>{const c=e.target.closest('.cd');if(c){cfg.mode=+c.dataset.i;gm=cfg.mode;sv('xnCfg',cfg);cards();chunks.forEach(cfgChunk)}};
$('#mps').onclick=e=>{const c=e.target.closest('.cd');if(c&&+c.dataset.i!=cfg.map){applyMap(+c.dataset.i);cards()}};
// ---- Phase 1: pause, back button, settings, performance ----
function toast(m){const t=$('#toast');t.textContent=m;t.style.opacity=1;clearTimeout(t._h);t._h=setTimeout(()=>t.style.opacity=0,1600)}
function pauseGame(){if(!run||paused)return;paused=true;for(const k in K)K[k]=0;horn(false);show('#pause',true);if(AC&&AC.state=='running')AC.suspend().catch(()=>{})}
function resumeGame(){if(!paused)return;paused=false;show('#pause',false);if(AC)AC.resume().catch(()=>{})}
$('#pR').onclick=resumeGame;
$('#pX').onclick=()=>{show('#pause',false);if(AC)AC.resume().catch(()=>{});commit();begin()};
$('#pM').onclick=()=>{commit();paused=false;run=false;show('#pause',false);backToMenu()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseGame()});
function applyLay(){$('#ctl').classList.toggle('sw',cfg.lay==1)}
function applyS(){fInt=1000/cfg.fps;nT=[4,7,9][cfg.td];$('#sf').textContent=cfg.fps+' FPS';$('#sd').textContent=['LOW','MEDIUM','HIGH'][cfg.td];$('#sCam').textContent=['CHASE','FAR','COCKPIT'][cfg.cam||0];$('#sLay').textContent=cfg.lay?'SWAPPED':'STANDARD';$('#sDyn').textContent=cfg.dyn?'ON':'OFF';$('#sFps').textContent=cfg.sf?'ON':'OFF';$('#fps').style.display=cfg.sf?'block':'none';applyLay();if(!cfg.dyn&&dyn<1){dyn=1;applyQ()}sv('xnCfg',cfg)}
function qApply(){dyn=1;applyQ();rg.setDrawRange(0,nR=[200,400,600][cfg.q]);setCar();applyHL()}
$('#sf').onclick=()=>{cfg.fps=cfg.fps==60?30:60;applyS()};
$('#sd').onclick=()=>{cfg.td=(cfg.td+1)%3;applyS()};
$('#sCam').onclick=()=>{setView((cfg.cam+1)%3);applyS()};
$('#sLay').onclick=()=>{cfg.lay=cfg.lay?0:1;applyS()};
$('#sDyn').onclick=()=>{cfg.dyn=cfg.dyn?0:1;applyS()};
$('#sFps').onclick=()=>{cfg.sf=cfg.sf?0:1;applyS()};
function perf(t){fn++;if(t-fS>=1000){const f=fn*1000/(t-fS);fS=t;fn=0;if(cfg.sf)$('#fps').textContent=Math.round(f)+' FPS';
if(cfg.dyn&&run&&!paused){if(f<cfg.fps*.82){lowT++;hiT=0}else if(f>cfg.fps*.95){hiT++;lowT=0}else{lowT=0;hiT=0}
if(lowT>=3&&dyn>.6){dyn=Math.max(.6,dyn-.12);lowT=0;applyQ()}else if(hiT>=10&&dyn<1){dyn=Math.min(1,dyn+.08);hiT=0;applyQ()}}else{lowT=0;hiT=0}}}
function backPress(){const vis=id=>!$(id).classList.contains('off');
if(vis('#gar')){$('#gBk').onclick();return true}
if(vis('#mis')){$('#mb').onclick();return true}
if(vis('#ach')){$('#ab').onclick();return true}
if(vis('#car2')){$('#crb').onclick();return true}
if(vis('#set')){$('#sb').onclick();return true}
if(vis('#hist')){$('#hb').onclick();return true}
if(vis('#pause')){resumeGame();return true}
if(vis('#over')){$('#om').onclick();return true}
if(run&&vis('#hud')){pauseGame();return true}
if(vis('#sp')){toMenu();return true}
if(vis('#menu')){if(Date.now()-exitArm<2000)return false;exitArm=Date.now();toast('PRESS BACK AGAIN TO EXIT');return true}
return false}
(function(){const A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App,ex=()=>{try{A.exitApp()}catch(e){}};
if(A&&A.addListener){try{A.addListener('backButton',()=>{if(!backPress())ex()});A.addListener('appStateChange',s=>{if(!s.isActive)pauseGame()});return}catch(e){}}
try{history.pushState({xn:1},'');addEventListener('popstate',()=>{if(backPress())history.pushState({xn:1},'');else ex()})}catch(e){}})();
startEnvironmentTimer();

  } catch (e) { console.error(e); var err=document.getElementById('er'); if(!err){err=document.createElement('pre');err.id='er';err.style.cssText='position:fixed;z-index:999;inset:10px;margin:0;padding:16px;background:#260b16;color:#fff;white-space:pre-wrap;overflow:auto';document.body.appendChild(err);} err.textContent='Game startup error: '+(e&&e.stack||e); }
})();
