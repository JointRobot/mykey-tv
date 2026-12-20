const S=1.45;const NS='http://www.w3.org/2000/svg',INK='#1F2A44',GY=560,CGY=630;
const $=s=>document.getElementById(s);
const st=$('stage');
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const sm=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
const backOut=u=>{u=clamp(u,0,1);const c=1.9;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)};
// keyframe tracks: [t,v,mode] mode: 's' smooth (default), 'l' linear, number h = arc of height h (parabola added)
function kf(a,t){
  if(t<=a[0][0])return a[0][1]; const n=a.length;
  if(t>=a[n-1][0])return a[n-1][1];
  let i=0;while(a[i+1][0]<t)i++;
  const [t0,v0]=a[i],[t1,v1,m]=a[i+1],u=(t-t0)/(t1-t0);
  if(m==='l')return v0+(v1-v0)*u;
  if(typeof m==='number')return v0+(v1-v0)*sm(u)-4*m*u*(1-u);
  return v0+(v1-v0)*sm(u);
}
const h=(n)=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const el=(tag,attr,parent,html)=>{const e=document.createElementNS(NS,tag);for(const k in attr)e.setAttribute(k,attr[k]);if(html)e.innerHTML=html;(parent||st).appendChild(e);return e};

/* ---------- static scenery, drawn once per layer ---------- */
const layers={};
function layer(name){layers[name]=el('g',{},st);return layers[name]}
const sky=layer('sky'),cloud=layer('cloud'),far=layer('far'),mid=layer('mid'),ground=layer('ground'),back=layer('back'),act=layer('act'),front=layer('front'),fx=layer('fx'),scr=layer('scr');
el('defs',{},st,`<linearGradient id=sg x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#8FD3FF"/><stop offset=1 stop-color="#E6F7FF"/></linearGradient>`);
// sky is screen-locked (parallax ~0)
el('rect',{x:-200,y:-200,width:1700,height:1100,fill:'url(#sg)'},sky);
el('circle',{cx:1040,cy:130,r:70,fill:'#FFE27A',stroke:INK,'stroke-width':4},sky);
for(let i=0;i<10;i++){const x=i*420,y=70+h(i)*140,s=.8+h(i+9)*.8;
 el('g',{transform:`translate(${x} ${y}) scale(${s})`},cloud,`<path d="M0 40 Q-4 8 30 12 Q44 -14 78 6 Q112 -6 124 28 Q146 34 140 52 H8 Q-8 52 0 40Z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`)}
// far hills
let d='M-300 560';for(let x=-300;x<=4800;x+=300)d+=` Q${x+150} ${300+h(x)*90} ${x+300} 560`;d+=' V800 H-300Z';
el('path',{d,fill:'#BFE6A5',stroke:INK,'stroke-width':3.5},far);
// lake band far
el('rect',{x:-300,y:430,width:5200,height:130,fill:'#7CC8F2',stroke:INK,'stroke-width':3.5},far);
for(let i=0;i<30;i++)el('path',{d:`M${i*170} ${470+h(i)*60} q14 -10 28 0 q14 10 28 0`,fill:'none',stroke:'#fff','stroke-width':3,'stroke-linecap':'round'},far);
// mid hills with round trees
d='M-300 600';for(let x=-300;x<=5200;x+=360)d+=` Q${x+180} ${420+h(x+3)*70} ${x+360} 600`;d+=' V900 H-300Z';
el('path',{d,fill:'#8ED77A',stroke:INK,'stroke-width':4},mid);
for(let i=0;i<22;i++){const x=i*230+h(i)*90,s=.7+h(i+4)*.5;el('g',{transform:`translate(${x} 505) scale(${s})`},mid,`<rect x=-6 y=-10 width=12 height=70 fill="#9A6A3C" stroke="${INK}" stroke-width=3 /><circle cx=0 cy=-40 r=44 fill="#58B85A" stroke="${INK}" stroke-width=4 /><circle cx=-14 cy=-52 r=10 fill="#7FD27E" />`)}
// ground band (world layer parallax 1)
el('rect',{x:-600,y:GY,width:6000,height:400,fill:'#9BE08A'},ground);
el('path',{d:`M-600 ${GY} H5400`,stroke:INK,'stroke-width':5},ground);
for(let i=0;i<70;i++){const x=i*70+h(i)*40;el('path',{d:`M${x} ${GY+30+h(i+7)*160} q6 -22 12 0 q6 -22 12 0`,fill:'none',stroke:'#58B85A','stroke-width':4,'stroke-linecap':'round'},ground)}
const FC=['#FF4F8B','#FFD23F','#fff','#9B7BE0'];
for(let i=0;i<46;i++){const x=i*105+h(i+2)*70,y=GY+40+h(i+5)*150;el('g',{transform:`translate(${x} ${y})`},ground,`<circle r=7 fill="${FC[i%4]}" stroke="${INK}" stroke-width=2.5 /><circle r=2.6 fill="#FFD23F"/>`)}
// fence
for(let i=0;i<30;i++){const x=i*150;el('g',{},back,`<rect x=${x} y=${GY-64} width=14 height=70 rx=3 fill="#F2D08A" stroke="${INK}" stroke-width=3 />`)}
el('path',{d:'M0 '+(GY-44)+' H4500 M0 '+(GY-18)+' H4500',stroke:INK,'stroke-width':9,'stroke-linecap':'round'},back);
el('path',{d:'M0 '+(GY-44)+' H4500 M0 '+(GY-18)+' H4500',stroke:'#F2D08A','stroke-width':5,'stroke-linecap':'round'},back);
// the big tree (snag tree) at x=3400
el('g',{transform:'translate(3400 '+GY+')'},back,`<path d="M-34 0 Q-26 -230 -22 -400 L22 -400 Q28 -230 34 0Z" fill="#B4793F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
<path d="M0 -300 Q60 -330 100 -420 L112 -408 Q70 -310 8 -270Z" fill="#B4793F" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<circle cx=-10 cy=-480 r=120 fill="#4CAF50" stroke="${INK}" stroke-width=5 /><circle cx=-110 cy=-420 r=84 fill="#58B85A" stroke="${INK}" stroke-width=5 /><circle cx=95 cy=-450 r=96 fill="#58B85A" stroke="${INK}" stroke-width=5 /><circle cx=0 cy=-560 r=84 fill="#6CCB6C" stroke="${INK}" stroke-width=5 />
<ellipse cx=-40 cy=-520 rx=22 ry=12 fill="#9BE08A" opacity=.6 /><path d="M-18 -380 q3 -14 10 0" stroke="${INK}" stroke-width="3" fill="none"/>`);
// foreground grass tufts (parallax 1.4)
for(let i=0;i<60;i++){const x=i*95+h(i)*60;el('path',{d:`M${x} 720 q4 -50 14 -64 q4 36 12 64 q6 -44 18 -54 q-2 30 4 54z`,fill:'#58B85A',stroke:INK,'stroke-width':3.5,'stroke-linejoin':'round'},front)}

/* ---------- actors ---------- */
const AC={myrah:{id:'c-myrah',w:120,h:190,H:215*S},kiyarah:{id:'c-kiyarah',w:120,h:190,H:190*S},zefu:{id:'c-zefu',w:110,h:150,H:150*S},dog:{id:'c-dalmation',w:140,h:170,H:150*S}};
const actors={};
for(const k in AC){const g=el('g',{},act);const u=el('use',{href:'#'+AC[k].id,x:-AC[k].w/AC[k].h*AC[k].H/2,y:-AC[k].H,width:AC[k].w/AC[k].h*AC[k].H,height:AC[k].H},g);actors[k]=g}
const shadows={};for(const k in AC){shadows[k]=el('ellipse',{rx:46,ry:10,fill:'rgba(31,42,68,.22)'},back)}
const balloonG=el('g',{},act);
const FX=el('g',{},fx);const DU=el('g',{},back);

/* ---------- timeline ---------- */
const DUR=38.5;
const talk=(who,t)=>{for(const v of VOICE)if(v.who===who&&t>=v.t&&t<=v.t+v.dur)return 1;return 0};
// Myrah leader x
const MX=[[0,700],[11.4,700],[14.5,1650,'l'],[18,2500,'l'],[21.2,3250],[24.4,3330]];
const mx=t=>kf(MX,t);
const runGate=t=>kf([[0,0],[11.4,0],[11.9,1],[20.8,1],[21.5,0]],t);
function pos(who,t){
  const R=runGate;
  if(who==='myrah'){let x=mx(t),y=CGY,rot=0,sx=1,sy=1;
    if(t>=24.4&&t<29.8){const w=sm((t-26.2)/1.5);rot=Math.sin(t*9)*w*3.5*(t<29.8?1:0)}
    if(t>=29.8){const u=(t-29.8);const tx=3250,xa=kf([[29.8,3330],[30.4,3200,'s'],[31.2,3160]],t);x=xa;y=CGY-Math.max(0,60*S*Math.sin(Math.min(u,0.6)/0.6*Math.PI));rot=kf([[29.8,0],[30.4,-80],[31.2,-3]],t);}
    return{x,y,rot,sx,sy,flip:1}}
  if(who==='kiyarah'){let x=mx(t-.3)-115,y=CGY,rot=0,flip=1;
    if(t>=24.4){x=3330;
      if(t<25.5){x=3200;} // waiting beside
      if(t>=25.5&&t<26.4){const u=(t-25.5)/.9;x=3200+130*sm(u);y=CGY-4*Math.sin(Math.PI*u)*0-kf([[25.5,0],[26.4,0]],t);y=CGY-((165*sm(u)+90*Math.sin(Math.PI*u))*S);}
      if(t>=26.4&&t<29.8){x=3330;y=CGY-165*S;rot=Math.sin(t*9+1)*kf([[26.4,0],[29.2,6]],t);}
      if(t>=29.8){x=kf([[29.8,3330],[30.5,3470],[31.4,3510]],t);y=CGY-kf([[29.8,165*S],[30.3,0,90*S],[30.7,0]],t);rot=kf([[29.8,0],[30.4,120],[31.2,0]],t)}
    }
    return{x,y,rot,sx:1,sy:1,flip:1}}
  if(who==='zefu'){let x,y=CGY,rot=0,flip=1;
    if(t<8.6){x=930;y=CGY-(t>3.4&&t<4.8?18*Math.abs(Math.sin((t-3.4)*7)):0)}
    else if(t<11.4){x=930-(t>9?0:0);x=kf([[8.6,930],[9.6,960],[11.4,960]],t);y=CGY-(t>9&&t<9.7?0:0)}
    else{x=mx(t-.35)-165;if(t>=24.4){x=kf([[21.2,3050],[26.4,3050],[27.2,3330]],t);} }
    if(t>=21.2&&t<26.5){x=3060;}
    if(t>=26.5&&t<27.4){const u=(t-26.5)/.9;x=3060+270*sm(u);y=CGY-((295*sm(u)+60*Math.sin(Math.PI*u))*S);}
    if(t>=27.4&&t<29.8){x=3330;y=CGY-295*S;rot=Math.sin(t*9+2)*kf([[27.4,0],[29.2,7]],t)}
    if(t>=29.8){x=kf([[29.8,3330],[30.6,3300],[31.6,3270]],t);y=CGY-kf([[29.8,295*S],[30.5,0,60*S],[30.8,0]],t);rot=kf([[29.8,0],[30.4,-200],[31,0]],t)*(t<31?1:0);}
    return{x,y,rot,sx:1,sy:1,flip:1}}
  if(who==='dog'){let x=kf([[0,300],[13.7,300],[14.0,330],[19.5,3250,'l'],[22,3250],[22.6,3560],[29,3560],[30,3530]],t),y=CGY,rot=0,flip=1;
    if(t>=19.5&&t<22.2){x=kf([[19.5,3250],[20.6,3500],[22.2,3500]],t)}
    if(t>=22.2&&t<28.5){x=3520;const c=(t-22.4)%1.3;if(c<.8){y=CGY-130*S*Math.sin(Math.PI*c/.8)}}
    if(t>=28.5){x=3560+Math.sin(t*14)*0;}
    if(t<13.8)flip=1;
    return{x,y,rot,sx:1,sy:1,flip:t>=22.2?-1:1}}
}
function applyActor(who,t){
  const p=pos(who,t),A=AC[who];
  let running=0,amp=0,fr=0;
  const rg=runGate(t);
  if(who==='myrah'||who==='kiyarah'){running=rg;amp=30;fr=3.4}
  if(who==='zefu'){running=(t>=11.4&&t<21.5)?rg:0;amp=20;fr=2.6}
  if(who==='dog'){running=(t>=13.7&&t<22.2)?1:0;amp=36;fr=4.4}
  const ph=t*fr*Math.PI,bob=running*Math.abs(Math.sin(ph))*amp;
  const land=running*Math.max(0,Math.cos(ph))*0.0;
  const idle=(1-running)*Math.sin(t*2.6+ (who==='zefu'?1:0))*3;
  const tk=talk(who,t),tp=tk?1+0.035*Math.sin(t*22):1;
  const squash=running*(0.07*Math.cos(ph*1)) ; // stretch up at apex, squash at landing
  let sx=p.sx*(1-squash*.7)*tp,sy=p.sy*(1+squash)*tp;
  // gasp pop for zefu at 8.0
  if(who==='zefu'&&t>8.0&&t<8.5){const u=(t-8.0)/.5;sy*=1+.18*Math.sin(Math.PI*u);sx*=1-.1*Math.sin(Math.PI*u)}
  // joy hops
  let hop=0;
  if(who==='zefu'&&t>3.2&&t<5){hop=36*Math.abs(Math.sin((t-3.2)*6.5))}
  if(who==='kiyarah'&&t>1.0&&t<2.8){hop=16*Math.abs(Math.sin((t-1.0)*8))}
  if(t>31.5){const o={myrah:0,kiyarah:.4,zefu:.8,dog:1.2}[who];hop+=40*Math.abs(Math.sin((t-31.5)*5.5+o))*(t>31.5?1:0)*kf([[31.5,0],[32.2,1]],t)*(who==='dog'?0.8:1)}
  const y=p.y-bob-hop+idle*0.5;
  const lean=running*(who==='dog'?-6:-7);
  actors[who].setAttribute('transform',`translate(${p.x.toFixed(1)} ${y.toFixed(1)}) rotate(${(p.rot+lean).toFixed(1)}) scale(${(p.flip*sx).toFixed(3)} ${sy.toFixed(3)})`);
  shadows[who].setAttribute('cx',p.x);shadows[who].setAttribute('cy',CGY+8);
  const hgt=Math.max(0,CGY-y);shadows[who].setAttribute('rx',Math.max(18,44-hgt*0.12));shadows[who].setAttribute('opacity',p.y<CGY-200?0.0:1);
  return{x:p.x,y};
}
/* balloon */
function balloonPos(t,z){
  if(t<8.55){return{x:z.x+42+Math.sin(t*2.1)*7,y:z.y-250*S/1.0*0.92+Math.sin(t*3)*6,rot:Math.sin(t*2.1)*6,held:1}}
  const B=[[8.55,972,CGY-330*S],[9.4,1040,90],[10.4,1190,-160,'s'],[10.9,1400,-60],[11.2,1700,160],[12.5,1850,170],[14.5,2200,170,'l'],[18,3000,150,'l'],[19.6,3410,115],[22,3412,112]];
  const bx=kf(B.map(a=>[a[0],a[1],a[3]]),t),by=kf(B.map(a=>[a[0],a[2],a[3]]),t);
  let y2=by+(t>11.2&&t<19.2?Math.sin(t*2.6)*28:0);
  const snag=t>=19.6;
  if(t>=29.0){const u=t-29.0;return{x:3412+kf([[29,0],[29.8,0],[30.6,70],[31.6,110]],t),y:kf([[29,112],[29.8,112],[30.4,40,'s'],[31.4,230]],t)+Math.sin(t*2.4)*8,rot:Math.sin(t*2.4)*5,snag:0,held:t>=31.4}}
  return{x:bx,y:y2+(snag?Math.sin(t*3.2)*4:0),rot:Math.sin(t*2.6)*8,snag}
}
function drawBalloon(t,zefu,hand){
  const b=balloonPos(t,zefu);let bx=b.x,by=b.y;
  let ax,ay;
  if(b.held){ax=zefu.x+36*S;ay=zefu.y-122*S}
  else if(t<8.7){ax=zefu.x+36*S;ay=zefu.y-122*S}
  else if(t<=19.6){ax=bx-18-Math.min(14,(t-8.7)*8);ay=by+135+Math.sin(t*3)*8}
  else if(t<29){ax=bx;ay=by+105}
  else {ax=bx-6;ay=by+120;if(t>=31.4){ax=zefu.x+36*S;ay=zefu.y-122*S}}
  if(t>=31.4){bx=zefu.x+50+Math.sin(t*2.2)*8;by=zefu.y-290*S+Math.sin(t*3)*6;ax=zefu.x+36*S;ay=zefu.y-122*S}
  const kn=[bx+Math.sin(b.rot*Math.PI/180)*-25,by+28];
  const cx=(kn[0]+ax)/2+(t<19.6&&t>8.7?-30:0)+Math.sin(t*5)*6,cy=(kn[1]+ay)/2+22;
  balloonG.innerHTML=`<path d="M${kn[0]} ${kn[1]} Q${cx} ${cy} ${ax} ${ay}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
  <g transform="translate(${bx} ${by}) rotate(${b.rot})"><ellipse rx=44 ry=56 fill="#FF4F4F" stroke="${INK}" stroke-width=4.5 /><path d="M-8 52 l8 14 l8 -14z" fill="#FF4F4F" stroke="${INK}" stroke-width=4 stroke-linejoin="round"/><ellipse cx=-16 cy=-20 rx=9 ry=17 fill="#fff" opacity=.55 transform="rotate(18 -16 -20)"/></g>`;
  return{x:bx,y:by}
}
/* camera: [t,x,y,zoom,rot] tracks */
const CX=[[0,830],[7.4,900],[7.7,935,'l'],[8.0,945],[9.0,945],[9.4,1050],[10.3,1140],[11.2,1500],[12.5,1650],[14.5,1900,'l'],[18,2750,'l'],[21.2,3500],[22.2,3470],[25.2,3400],[27,3400],[29.6,3380],[31.2,3260],[38.5,3240]];
const CY=[[0,440],[7.6,435],[8.0,470],[9.0,420],[9.5,200],[10.3,-30],[11.2,330],[12.5,425],[19.5,430],[21.2,420],[22.5,290],[24.5,270],[26.5,230],[28.5,170],[30,380],[33,420],[38.5,360]];
const CZ=[[0,1.0],[7.4,1.12],[7.65,1.55,'l'],[8.0,1.75],[8.9,1.6],[9.5,1.1],[10.3,.95],[11.2,1.05],[21.2,1.12],[22.5,.92],[24.5,.9],[26.5,.78],[29.4,.82],[30,.9],[33,1.12],[38.5,.95]];
const CR=[[0,0],[7.5,0],[8.0,-2.5],[9,0],[11.0,0],[11.2,0],[31,0]];
function camera(t){
  let x=kf(CX,t),y=kf(CY,t),z=kf(CZ,t),r=kf(CR,t);
  const bl=kf([[12.0,0],[13.2,1],[21.2,1],[22.4,0]],t);x=x*(1-bl)+(mx(t)+210)*bl;
  // gust shake
  const sh=(t>7.65&&t<8.7)?kf([[7.65,0],[7.9,1],[8.7,0]],t):0;
  x+=Math.sin(t*61)*10*sh;y+=Math.cos(t*53)*7*sh;
  // tower collapse shake
  const s2=(t>29.8&&t<30.6)?1-(t-29.8)/.8:0;x+=Math.sin(t*70)*9*s2;y+=Math.cos(t*59)*9*s2;
  return{x,y,z,r};
}
const LP={sky:0,cloud:.08,far:.22,mid:.5,ground:1,back:1,act:1,front:1.5,fx:1};
function applyCamera(c){
  for(const k in LP){const p=LP[k];
    const e=layers[k];
    if(k==='sky'){e.setAttribute('transform','');continue}
    if(k==='front'){e.setAttribute('transform',`translate(${(640-c.x*1.5).toFixed(1)} 40)`);continue}
    const tx=-c.x*p,ty=-c.y*p;
    const ground0=(k==='front')? 0.0:0;
    e.setAttribute('transform',`translate(640 360) rotate(${c.r}) scale(${(1+(c.z-1)*(p===0?0:Math.min(1,.4+p*.6))).toFixed(4)}) translate(${tx.toFixed(1)} ${(ty+ (p<1&&p>0? (c.y-360)*p*0:0)).toFixed(1)})`)}
}
/* fx: wind streaks, dust, confetti, emotes, hearts */
function drawFx(t,c,pz){
  let s='';
  // wind gust streaks (screen space)
  if(t>7.6&&t<9.0){const a=kf([[7.6,0],[7.9,1],[9.0,0]],t);for(let i=0;i<16;i++){const y=60+h(i)*620,x=((t*2600+h(i+3)*1400)%1700)-200;const L=160+h(i+5)*220;s+=`<path d="M${1280-x} ${y} h${-L}" stroke="#fff" stroke-width="${4+h(i+7)*4}" stroke-linecap="round" opacity="${(a*.85).toFixed(2)}"/>`}}
  scr.innerHTML=s;
  // world-space fx
  const Z=c.z;let w='',du='';
  // dust puffs behind runners (spawn every .16s while running)
  if(t>11.8&&t<21.5){for(const who of ['myrah','kiyarah','zefu','dog']){const per=who==='dog'?.12:.2;const n0=Math.floor((t-.7)/per),n1=Math.floor(t/per);for(let n=n0;n<=n1;n++){const ts=n*per;if(ts<11.8||ts>21.3||t-ts>.7)continue;if(who==='dog'&&ts<13.8)continue;const pp=pos(who,ts);const age=(t-ts)/.7;du+=`<circle cx="${(pp.x-30*(who==='dog'?-1:1)*0-34-age*30).toFixed(1)}" cy="${(GY-6-age*26).toFixed(1)}" r="${(8+age*20).toFixed(1)}" fill="#fff" stroke="${INK}" stroke-width="2.5" opacity="${(1-age).toFixed(2)}"/>`}}}
  // emote "!" above Zefu
  if(t>8.0&&t<9.2){const u=(t-8.0)/.35,sc=backOut(u),ex=pz.x+0,ey=pz.y-185*S;w+=`<g transform="translate(${ex} ${ey}) scale(${sc.toFixed(2)})"><circle r=34 fill="#FFD23F" stroke="${INK}" stroke-width="4.5"/><text y=14 text-anchor="middle" style="font:800 46px 'Baloo 2',sans-serif;fill:${INK}">!</text></g>`}
  // snag sparkle / question for Kiyarah
  if(t>19.8&&t<21.2){const u=(t-19.8)/.3;w+=`<g transform="translate(3412 40) scale(${backOut(u).toFixed(2)})"><text text-anchor="middle" style="font:800 56px 'Baloo 2';fill:${INK}">?</text></g>`}
  // dog bark bubble
  if(t>22.5&&t<22.9){w+=`<text x="3600" y="330" style="font:800 40px 'Baloo 2';fill:${INK}">Woof!</text>`}
  // confetti + hearts finale
  if(t>30.9){for(let i=0;i<46;i++){const t0=30.9+h(i)*1.2,age=t-t0;if(age<0||age>3.2)continue;const x0=3270+(h(i+1)-.5)*500,vx=(h(i+2)-.5)*300,vy=-260-h(i+3)*260;const x=x0+vx*age,y=170+vy*age+420*age*age*.5;const col=['#FF4F8B','#FFD23F','#4DA3FF','#7AD3A5','#9B7BE0'][i%5];w+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="12" height="18" fill="${col}" stroke="${INK}" stroke-width="2" transform="rotate(${(age*400+i*40)%360} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}}
  // stars when tower falls
  if(t>30.2&&t<30.9){const u=(t-30.2)/.7;for(let i=0;i<5;i++){const a=i*1.256+.4,r=30+u*100;w+=`<g transform="translate(${3300+Math.cos(a)*r*1.4} ${GY-60+Math.sin(a)*r*.6}) rotate(${u*200}) scale(${(1.2-u).toFixed(2)})"><use href="#g-star" x=-22 y=-22 width=44 height=44 style="color:#FFD23F" stroke="${INK}" stroke-width="1.4"/></g>`}}
  FX.innerHTML=w;DU.innerHTML=du;
}
function renderAt(t){
  const c=camera(t);applyCamera(c);
  const pz=applyActor('zefu',t);applyActor('myrah',t);applyActor('kiyarah',t);applyActor('dog',t);
  drawBalloon(t,pz);
  drawFx(t,c,pz);
  // draw order: shadows under actors handled by layer 'back'
}
window.renderAt=renderAt;window.DUR=DUR;
renderAt(0);
