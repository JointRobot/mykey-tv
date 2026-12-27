// "Pancake Flip!" kitchen short. Deterministic renderAt(t). 1280x720.
const NS='http://www.w3.org/2000/svg',INK='#1F2A44',FY=650;
const st=document.getElementById('stage');
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const sm=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
const backOut=u=>{u=clamp(u,0,1);const c=1.9;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)};
function kf(a,t){ if(t<=a[0][0])return a[0][1]; const n=a.length; if(t>=a[n-1][0])return a[n-1][1];
  let i=0;while(a[i+1][0]<t)i++; const [t0,v0]=a[i],[t1,v1,m]=a[i+1],u=(t-t0)/(t1-t0);
  if(m==='l')return v0+(v1-v0)*u; if(typeof m==='number')return v0+(v1-v0)*sm(u)-4*m*u*(1-u); if(m==='o')return v0+(v1-v0)*(1-(1-u)*(1-u)); if(m==='i')return v0+(v1-v0)*u*u; return v0+(v1-v0)*sm(u);}
const hh=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const el=(tag,attr,parent,html)=>{const e=document.createElementNS(NS,tag);for(const k in attr)e.setAttribute(k,attr[k]);if(html)e.innerHTML=html;(parent||st).appendChild(e);return e};
const cam=el('g',{},st),world=el('g',{},cam),scr=el('g',{},st);
/* ---------- kitchen ---------- */
const bg=el('g',{},world);
let b='';
b+=`<rect x=-300 y=-700 width=1900 height=400 fill="#F6E7D0"/><path d="M-300 -300 H1600" stroke="${INK}" stroke-width=6 />`;
for(let i=0;i<14;i++)b+=`<path d="M${-200+i*150} -700 V-300" stroke="#E6D0AE" stroke-width=6 />`;
b+=`<rect x=-300 y=-300 width=1900 height=900 fill="#FFE9B8"/>`;
// tiled backsplash
for(let r=0;r<5;r++)for(let c=0;c<22;c++){b+=`<rect x=${-300+c*100} y=${290+r*28} width=100 height=28 fill="${(r+c)%2?'#fff':'#E3F1FB'}" stroke="#9CC3E6" stroke-width=2 />`}
// window
b+=`<rect x=60 y=40 width=230 height=210 rx=10 fill="#9ADCF7" stroke="${INK}" stroke-width=7 /><circle cx=230 cy=100 r=26 fill="#FFE27A" stroke="${INK}" stroke-width=3 /><path d="M175 40 V250 M60 145 H290" stroke="${INK}" stroke-width=7 /><path d="M90 220 q14 -22 30 0 q16 -26 34 0" fill="#8ED77A" stroke="${INK}" stroke-width=3 />`;
// upper cabinets
b+=`<rect x=930 y=20 width=360 height=230 rx=10 fill="#C98F5B" stroke="${INK}" stroke-width=6 /><path d="M1110 20 V250" stroke="${INK}" stroke-width=5 /><circle cx=1090 cy=140 r=8 fill="#FFD23F" stroke="${INK}" stroke-width=3 /><circle cx=1130 cy=140 r=8 fill="#FFD23F" stroke="${INK}" stroke-width=3 />`;
// clock
b+=`<circle cx=640 cy=100 r=46 fill="#fff" stroke="${INK}" stroke-width=6 /><path d="M640 100 V68 M640 100 L664 112" stroke="${INK}" stroke-width=6 stroke-linecap="round"/>`;
// ceiling lamp
b+=`<path d="M420 -300 V-210" stroke="${INK}" stroke-width=5 /><path d="M380 -150 L460 -150 L440 -210 L400 -210Z" fill="#FFD23F" stroke="${INK}" stroke-width=5 stroke-linejoin="round"/><ellipse cx=420 cy=-146 rx=40 ry=9 fill="#FFF3A3" stroke="${INK}" stroke-width=4 />`;
// counter + cabinets
b+=`<rect x=-300 y=430 width=1900 height=170 fill="#6FA8DC" stroke="${INK}" stroke-width=6 />`;
for(let i=0;i<10;i++)b+=`<rect x=${-190+i*180} y=452 width=160 height=130 rx=8 fill="#86B9EA" stroke="${INK}" stroke-width=4 /><circle cx=${-60+i*180} cy=470 r=7 fill="#FFD23F" stroke="${INK}" stroke-width=3 />`;
b+=`<rect x=-300 y=410 width=1900 height=28 fill="#E8C9A0" stroke="${INK}" stroke-width=6 />`;
// stove
b+=`<rect x=540 y=330 width=240 height=82 rx=8 fill="#D7DCE5" stroke="${INK}" stroke-width=5 /><ellipse cx=620 cy=332 rx=54 ry=11 fill="#4A5568" stroke="${INK}" stroke-width=4 /><ellipse cx=720 cy=332 rx=44 ry=9 fill="#4A5568" stroke="${INK}" stroke-width=4 />`;
// bowl + plate of pancakes + whisk
b+=`<path d="M880 392 Q880 440 930 440 H1010 Q1060 440 1060 392Z" transform="translate(0 -28)" fill="#F7B6C8" stroke="${INK}" stroke-width=5 /><ellipse cx=970 cy=364 rx=90 ry=12 fill="#FFF3D6" stroke="${INK}" stroke-width=4 />`;
b+=`<path d="M1150 410 L1170 340 M1170 410 L1190 346 M1190 410 L1200 350" stroke="${INK}" stroke-width=4 stroke-linecap="round"/>`;
// floor
b+=`<rect x=-300 y=596 width=1900 height=300 fill="#E6C089"/><path d="M-300 596 H1600" stroke="${INK}" stroke-width=6 />`;
for(let i=0;i<30;i++)b+=`<path d="M${-300+i*110} 596 L${-340+i*130} 900" stroke="#CFA56B" stroke-width=3 />`;
bg.innerHTML=b;
/* ---------- actors ---------- */
const AC={myrah:{id:'c-myrah',w:120,h:190,H:300},kiyarah:{id:'c-kiyarah',w:120,h:190,H:292},dog:{id:'c-dalmation',w:140,h:170,H:190}};
const shadows={},actors={};
for(const k in AC)shadows[k]=el('ellipse',{rx:60,ry:11,fill:'rgba(31,42,68,.25)'},world);
const pan=el('g',{},world);
for(const k in AC){const g=el('g',{},world);const A=AC[k],w=A.w/A.h*A.H;el('use',{href:'#'+A.id,x:-w/2,y:-A.H,width:w,height:A.H},g);actors[k]=g}
const pancakeG=el('g',{},world),fxw=el('g',{},world);
const talk=(who,t)=>{for(const v of VOICE)if(v.who===who&&t>=v.t&&t<=v.t+v.dur)return 1;return 0};
/* ---------- timeline ---------- */
const MAIN=34.5,TOTAL=40;
const MXp=470, KXp=235;
const FLIP=6.2, STICK=7.3, PEEL=15.4, DROP=17.6, LAND=18.15;
const DOGX=[[0,990],[1.6,990],[2.2,985],[10.8,985],[11.1,960],[15.2,960],[16.4,875],[18.5,875],[20.5,900],[22,930]];
function dogHop(t){ // boing hops: attempts to reach the ceiling, then joy
  let y=0; for(const t0 of [11.9,13.4]){ if(t>=t0&&t<t0+.7){const u=(t-t0)/.7; y=Math.max(y,150*Math.sin(Math.PI*u))}}
  if(t>=21.2&&t<33){y=Math.max(y,38*Math.abs(Math.sin((t-21.2)*5.2)))}
  return y;
}
function pos(who,t){
  if(who==='myrah'){let y=0,rot=0; if(t>=FLIP-.35&&t<FLIP+.5){const u=(t-(FLIP-.35))/.85;y=34*Math.sin(Math.PI*u)} if(t>=21.2&&t<33)y=Math.max(y,34*Math.abs(Math.sin((t-21.2)*5.6+.6)));
    if(t>=STICK&&t<STICK+1.2)rot=-2*Math.sin((t-STICK)*14)*kf([[STICK,1],[STICK+1.2,0]],t);
    return{x:MXp,y,rot}}
  if(who==='kiyarah'){let y=0,rot=0; if(t>=21.2&&t<33)y=Math.max(y,42*Math.abs(Math.sin((t-21.2)*5.2+1.4))); if(t>=.9&&t<2.2)y=Math.max(y,22*Math.abs(Math.sin((t-.9)*7)));
    if(t>=STICK&&t<STICK+1.2)rot=2*Math.sin((t-STICK)*14)*kf([[STICK,1],[STICK+1.2,0]],t);
    return{x:KXp,y,rot}}
  if(who==='dog'){return{x:kf(DOGX,t),y:dogHop(t),rot:0}}
}
function applyActor(who,t){
  const p=pos(who,t);let sx=1,sy=1;
  const tk=talk(who==='dog'?'none':who,t); if(tk){sy*=1+.035*Math.sin(t*22);sx*=1-.02*Math.sin(t*22)}
  const idle=Math.sin(t*2.6+(who==='dog'?1.2:who==='kiyarah'?.6:0))*2.2;
  let y=FY-p.y+idle*.4;
  if(who==='dog'){ // squash on landing of pancake and after hops
    if(t>=LAND&&t<LAND+.5){const u=(t-LAND)/.5;const s=Math.sin(Math.PI*Math.min(1,u*1.6))*(1-u);sy*=1-.28*s;sx*=1+.2*s}
    // walking waddle
    const mv=Math.abs(kf(DOGX,t+.05)-kf(DOGX,t-.05)); if(mv>20)y-=Math.abs(Math.sin(t*14))*10;
  }
  const flip=who==='dog'?-1:1;
  actors[who].setAttribute('transform',`translate(${p.x.toFixed(1)} ${y.toFixed(1)}) rotate(${p.rot.toFixed(1)}) scale(${(sx*flip).toFixed(3)} ${sy.toFixed(3)})`);
  shadows[who].setAttribute('cx',p.x);shadows[who].setAttribute('cy',FY+8);shadows[who].setAttribute('rx',Math.max(26,64-p.y*.3));
  return {x:p.x,y};
}
/* ---------- pancake + pan ---------- */
const PX0=MXp+112,PY0=498;
function pancake(t){
  const SX=860,SY=-282;
  let x,y,sy,rot=0,show=1;
  if(t<FLIP){x=PX0;y=PY0-4;sy=.38;}
  else if(t<STICK){const u=(t-FLIP)/(STICK-FLIP);x=PX0+(SX-PX0)*sm(Math.min(1,u*1.1));y=PY0+(SY-PY0)*(1-Math.pow(1-u,2.0));sy=.2+.8*Math.abs(Math.cos(u*Math.PI*5.0));rot=u*30}
  else if(t<PEEL){x=SX;y=SY;sy=.2;}
  else if(t<DROP){x=SX;y=SY;sy=.2;}
  else if(t<LAND){const u=(t-DROP)/(LAND-DROP);x=SX+(kf(DOGX,LAND)-SX)*u;const hy=FY-190-4;y=SY+(hy-SY)*u*u;sy=.2+.2*u;rot=-8*u}
  else {x=kf(DOGX,t);y=FY-190-12-(pos('dog',t).y)+ (t<LAND+.5?Math.sin((t-LAND)*18)*4*kf([[LAND,1],[LAND+.5,0]],t):0);sy=.42;rot=-8+Math.sin(t*9)*2}
  return{x,y,sy,rot,t};
}
function drawPancake(t){
  const q=pancake(t);let s='';
  const stuck=t>=STICK&&t<DROP, rx=74;
  let peel=0; if(t>=PEEL&&t<DROP){peel=kf([[PEEL,0],[PEEL+1.1,.5],[PEEL+1.8,.35],[PEEL+2.2,1]],t)}
  const flat=stuck?'#E8A547':'#F2B45E';
  if(stuck){
    // syrup drips
    const dl=18+kf([[STICK,0],[STICK+1.4,26],[PEEL,40]],t);
    s+=`<g transform="translate(${q.x} ${q.y})">`+
      `<g transform="rotate(${(-peel*26).toFixed(1)} ${-rx*.9} -8)"><ellipse cx=0 cy=0 rx=${rx} ry=${(20+peel*12).toFixed(1)} fill="${flat}" stroke="${INK}" stroke-width=5 /><ellipse cx=0 cy=${(4+peel*3).toFixed(1)} rx=${rx-14} ry=${(10+peel*5).toFixed(1)} fill="#F8C97C" opacity=".8"/></g>`+
      `<path d="M-26 14 v${dl.toFixed(0)} q6 10 12 0 v-${(dl-6).toFixed(0)}Z" fill="#B8651B" stroke="${INK}" stroke-width=3 stroke-linejoin="round"/><path d="M22 14 v${(dl*.7).toFixed(0)} q6 10 12 0 v-${(dl*.7-6).toFixed(0)}Z" fill="#B8651B" stroke="${INK}" stroke-width=3 stroke-linejoin="round"/></g>`;
  } else {
    const ry=44*Math.max(.12,q.sy);
    const onPan=t<FLIP;
    s+=`<g transform="translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${q.rot.toFixed(1)})"><ellipse rx=${rx} ry=${(ry).toFixed(1)} fill="${flat}" stroke="${INK}" stroke-width=5 /><ellipse cx=0 cy=${(-ry*.1).toFixed(1)} rx=${rx-14} ry=${Math.max(2,ry-10).toFixed(1)} fill="#F8C97C"/>${q.sy>.3?`<rect x=-14 y=${(-ry*.5).toFixed(1)} width=28 height=${(ry*.5).toFixed(1)} rx=4 fill="#FFE58A" stroke="${INK}" stroke-width=3 />`:''}</g>`;
  }
  pancakeG.innerHTML=s;
}
function drawPan(t){
  // frying pan held out in front of Myrah; tilts up for the flip
  const my=pos('myrah',t);
  let tilt=kf([[0,0],[FLIP-.4,0],[FLIP-.22,12],[FLIP-.02,-30,'o'],[FLIP+.3,-30],[FLIP+.9,0]],t);
  const px=MXp+52,py=506-my.y;
  pan.innerHTML=`<g transform="translate(${px} ${py}) rotate(${tilt.toFixed(1)})"><rect x=-4 y=-9 width=64 height=18 rx=9 fill="#8A5A2B" stroke="${INK}" stroke-width=4 /><path d="M50 -8 q70 -4 134 0 q6 28 -22 32 h-96 q-30 -4 -16 -32z" fill="#4A5568" stroke="${INK}" stroke-width=5 stroke-linejoin="round"/><ellipse cx=118 cy=-8 rx=64 ry=9 fill="#2E3646" stroke="${INK}" stroke-width=3 /></g>`;
}
/* ---------- camera ---------- */
const CX=[[0,640],[3.2,600],[4.6,560],[5.9,545],[6.2,600],[7.0,800,'o'],[9.4,820],[10.6,700],[11.6,640],[15.0,700],[16.8,880],[18.0,885],[19.6,880],[21.6,700],[23.6,640],[34.5,640]];
const CY=[[0,360],[3.2,380],[4.6,440],[5.9,450],[6.25,380],[7.0,-70,'o'],[9.4,-90],[10.6,230],[11.6,360],[15.0,360],[16.8,430],[18.0,440],[19.6,450],[21.6,360],[34.5,360]];
const CZ=[[0,1.0],[3.2,1.08],[4.6,1.42],[5.9,1.5],[6.4,1.12],[7.0,1.0,'o'],[9.4,1.12],[10.6,1.0],[15.0,1.0],[16.8,1.35],[18.0,1.7],[19.6,1.55],[21.6,1.0],[34.5,1.0]];
function camera(t){
  let x=kf(CX,t),y=kf(CY,t),z=kf(CZ,t);
  const sh=(t>=STICK&&t<STICK+.5)?1-(t-STICK)/.5:0;const s2=(t>=LAND&&t<LAND+.4)?1-(t-LAND)/.4:0;
  x+=Math.sin(t*61)*10*(sh+s2*.8);y+=Math.cos(t*53)*8*(sh+s2*.8);
  // keep the frame inside the painted kitchen
  const hw=640/z; x=clamp(x,-200+hw,1480-hw);
  return{x,y,z};
}
function applyCamera(c){world.setAttribute('transform',`translate(640 360) scale(${c.z.toFixed(4)}) translate(${(-c.x).toFixed(1)} ${(-c.y).toFixed(1)})`)}
/* ---------- fx + end card ---------- */
function drawFx(t,pd){
  let w='';
  const emote=(x,y,ch,t0,t1)=>{if(t>t0&&t<t1){const u=(t-t0)/.3;w+=`<g transform="translate(${x} ${y}) scale(${backOut(u).toFixed(2)})"><circle r=34 fill="#FFD23F" stroke="${INK}" stroke-width="4.5"/><text y=14 text-anchor="middle" style="font:800 46px 'Baloo 2',sans-serif;fill:${INK}">${ch}</text></g>`}};
  emote(KXp+10,300,'!',STICK+.1,STICK+1.3);emote(MXp+10,262,'!',STICK+.2,STICK+1.4);emote(KXp+10,300,'?',10.2,11.2);
  // "splat" star burst at ceiling
  if(t>=STICK&&t<STICK+.5){const u=(t-STICK)/.5;for(let i=0;i<7;i++){const a=i*.9,r=40+u*90;w+=`<circle cx="${(860+Math.cos(a)*r).toFixed(1)}" cy="${(-282+Math.sin(a)*r*.7).toFixed(1)}" r="${(8*(1-u)+2).toFixed(1)}" fill="#FFD23F" stroke="${INK}" stroke-width="2.5"/>`}}
  // plop stars
  if(t>=LAND&&t<LAND+.6){const u=(t-LAND)/.6,dx=kf(DOGX,LAND);for(let i=0;i<5;i++){const a=-Math.PI+i*.8,r=30+u*110;w+=`<g transform="translate(${(dx+Math.cos(a)*r*1.3).toFixed(1)} ${(FY-250+Math.sin(a)*r*.6).toFixed(1)}) rotate(${(u*200).toFixed(0)}) scale(${(1.2-u).toFixed(2)})"><use href="#g-star" x=-22 y=-22 width=44 height=44 style="color:#FFD23F" stroke="${INK}" stroke-width="1.4"/></g>`}}
  // woof
  if(t>20.4&&t<20.9)w+=`<text x="${kf(DOGX,t)+50}" y="${FY-260}" style="font:800 44px 'Baloo 2';fill:${INK}">Woof!</text>`;
  // confetti
  if(t>20.2&&t<MAIN){for(let i=0;i<70;i++){const t0=20.2+hh(i)*3,age=((t-t0)%4+4)%4;if(t<t0)continue;const x=100+hh(i+1)*1000+Math.sin(age*3+i)*30,y=-200+age*330;const col=['#FF4F8B','#FFD23F','#4DA3FF','#7AD3A5','#9B7BE0'][i%5];w+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="12" height="18" fill="${col}" stroke="${INK}" stroke-width="2" transform="rotate(${(age*300+i*40)%360} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}}
  fxw.innerHTML=w;
  // end card (screen space)
  let s='';
  if(t>=MAIN){
    const u=t-MAIN,a=sm(u/.5);
    s+=`<rect width=1280 height=720 fill="#FF8FB5" opacity="${a.toFixed(2)}"/>`;
    if(u>.3){
      s+=`<g opacity="${sm((u-.3)/.4).toFixed(2)}"><rect x=0 y=0 width=1280 height=720 fill="url(#ecg)"/></g>`;
      const k=backOut((u-.5)/.5);
      s+=`<g transform="translate(640 150) scale(${k.toFixed(3)})"><text text-anchor="middle" style="font:900 120px 'Baloo 2',Impact,sans-serif;fill:#fff;stroke:${INK};stroke-width:14px;paint-order:stroke">MyKey TV</text></g>`;
      const k2=backOut((u-1.1)/.5);
      s+=`<g transform="translate(640 250) scale(${k2.toFixed(3)})"><text text-anchor="middle" style="font:800 54px 'Baloo 2',Arial,sans-serif;fill:${INK}">Subscribe so you can</text><text y=64 text-anchor="middle" style="font:800 54px 'Baloo 2',Arial,sans-serif;fill:${INK}">find us every week</text></g>`;
      const k3=backOut((u-1.8)/.5),hop=Math.abs(Math.sin(u*5))*10;
      s+=`<g transform="translate(640 ${(410-hop).toFixed(1)}) scale(${k3.toFixed(3)})"><rect x=-150 y=-34 width=300 height=68 rx=34 fill="#E8324A" stroke="${INK}" stroke-width=6 /><text y=14 text-anchor="middle" style="font:800 40px 'Baloo 2',Arial,sans-serif;fill:#fff">Subscribe</text></g>`;
      const hy=(i)=>Math.abs(Math.sin(u*5.4+i))*22;
      s+=`<use href="#c-kiyarah" x=290 y=${(470-hy(1)).toFixed(1)} width=134 height=212 style="opacity:${sm((u-2.2)/.4)}"/><use href="#c-myrah" x=470 y=${(448-hy(0)).toFixed(1)} width=148 height=234 style="opacity:${sm((u-2.2)/.4)}"/><use href="#c-dalmation" x=680 y=${(478-hy(2)).toFixed(1)} width=156 height=190 style="opacity:${sm((u-2.2)/.4)}"/>`;
    }
  }
  scr.innerHTML=s;
}
el('defs',{},st,`<linearGradient id=ecg x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#FFD0E2"/><stop offset=1 stop-color="#FFE9A8"/></linearGradient>`);
function renderAt(t){
  const c=camera(t);applyCamera(c);
  applyActor('kiyarah',t);applyActor('myrah',t);const d=applyActor('dog',t);
  drawPan(t);drawPancake(t);drawFx(t,d);
}
window.renderAt=renderAt;window.DUR=TOTAL;
renderAt(0);
