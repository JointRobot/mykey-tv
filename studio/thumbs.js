const { chromium } = require('playwright'); const fs=require('fs');
const defs=fs.readFileSync('defs.html','utf8');
const R={'c-myrah':120/190,'c-kiyarah':120/190,'c-zefu':110/150,'c-appa':140/200,'c-dalmation':140/170};
const C=(id,h,x)=>{const w=Math.round(h*R[id]);return `<svg style="position:absolute;left:${x}px;top:${720-h-10}px" width="${w}" height="${h}"><use href="#${id}"/></svg>`};
const star=(x,y,s,c='#FFD23F')=>`<svg style="position:absolute;left:${x}px;top:${y}px" width="${s}" height="${s}" viewBox="0 0 24 24"><polygon points="12,1 15,9 23,9 17,14 19,22 12,17 5,22 7,14 1,9 9,9" fill="${c}" stroke="#1F2A44" stroke-width="1"/></svg>`;
const balloon=(x,y,c)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:120px;height:150px;border-radius:50% 50% 48% 48%;background:${c};border:6px solid #1F2A44"></div><div style="position:absolute;left:${x+58}px;top:${y+150}px;width:4px;height:150px;background:#1F2A44"></div>`;
const T=[
 ['balloon','linear-gradient(#9ADCF7,#DFF4FC 62%,#8FD58A 62%)','RUNAWAY<br>BALLOON!',[balloon(1090,30,'#FF4F7B'),C('c-myrah',430,470),C('c-kiyarah',380,700),C('c-zefu',300,890),C('c-dalmation',240,1050)]],
 ['star','linear-gradient(#1F2A44,#3B3F8F)','SLEEPY<br>STAR',[star(900,50,230),star(1100,260,120),star(740,60,70,'#fff'),star(1060,40,60,'#fff'),C('c-appa',470,700),C('c-kiyarah',330,1040)]],
 ['goa','linear-gradient(#FFD9A0,#FFF1CF 45%,#6FD0E8 45%,#38B6D6 66%,#F6D9A8 66%)','GOA<br>TRIP!',[C('c-myrah',450,560),C('c-kiyarah',380,810),C('c-zefu',300,1010)]],
 ['rain','linear-gradient(#6C8CB8,#A9C4E0)','BRAVE<br>RAINDROP',[`<div style="position:absolute;left:930px;top:40px;width:230px;height:300px;background:#4FC3F7;border:8px solid #1F2A44;border-radius:50% 50% 50% 50%/65% 65% 35% 35%"></div>`,C('c-appa',380,700),C('c-kiyarah',340,1000)]],
 ['mango','linear-gradient(#1F2A44,#2D3A6B)','MANGO<br>MOON?',[`<div style="position:absolute;left:900px;top:30px;width:230px;height:230px;border-radius:50%;background:#FFE88A;border:8px solid #fff"></div>`,`<div style="position:absolute;left:980px;top:300px;width:150px;height:180px;border-radius:50%;background:#FFB627;border:8px solid #1F2A44"></div>`,star(720,60,80,'#fff'),C('c-myrah',400,560),C('c-kiyarah',340,1100)]],
 ['surprise','linear-gradient(#FFE3EF,#FFC0D8)','BALLOON<br>SURPRISE!',[balloon(900,20,'#FFC93C'),balloon(1030,80,'#4FC3F7'),balloon(1150,10,'#FF4F7B'),C('c-appa',370,640),C('c-myrah',340,960)]],
];
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});const p=await b.newPage({viewport:{width:1280,height:720}});
for(const [n,bg,txt,els] of T){
 await p.setContent(`<body style="margin:0;width:1280px;height:720px;position:relative;overflow:hidden;background:${bg};font-family:'Baloo 2',Impact,'Arial Black',sans-serif">${defs}
 <div style="position:absolute;left:50px;top:50px;font-size:150px;line-height:.95;font-weight:900;color:#fff;-webkit-text-stroke:14px #1F2A44;paint-order:stroke fill;letter-spacing:2px">${txt}</div>
 ${els.join('')}
 <div style="position:absolute;left:50px;top:400px;background:#FFC21A;color:#1F2A44;border:6px solid #1F2A44;border-radius:18px;padding:6px 22px;font-size:46px;font-weight:900">MyKey TV</div></body>`);
 await p.screenshot({path:n+'.jpg',type:'jpeg',quality:88}); }
await b.close();})();
