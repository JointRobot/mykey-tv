const { chromium } = require('playwright'); const fs=require('fs');
const defs=fs.readFileSync('defs.html','utf8');
const R={'c-myrah':120/190,'c-kiyarah':120/190,'c-zefu':110/150,'c-appa':140/200,'c-dalmation':140/170};
const C=(id,h,x)=>{const w=Math.round(h*R[id]);return `<svg style="position:absolute;left:${x}px;top:${720-h-10}px" width="${w}" height="${h}"><use href="#${id}"/></svg>`};
const star=(x,y,s,c='#FFD23F')=>`<svg style="position:absolute;left:${x}px;top:${y}px" width="${s}" height="${s}" viewBox="0 0 24 24"><polygon points="12,1 15,9 23,9 17,14 19,22 12,17 5,22 7,14 1,9 9,9" fill="${c}" stroke="#1F2A44" stroke-width="1"/></svg>`;
const balloon=(x,y,c)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:120px;height:150px;border-radius:50% 50% 48% 48%;background:${c};border:6px solid #1F2A44"></div><div style="position:absolute;left:${x+58}px;top:${y+150}px;width:4px;height:150px;background:#1F2A44"></div>`;
const pancake=(x,y,w)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w*.42}px;border-radius:50%;background:#F2B45E;border:8px solid #1F2A44"></div><div style="position:absolute;left:${x+w*.4}px;top:${y+w*.1}px;width:${w*.2}px;height:${w*.12}px;border-radius:6px;background:#FFE58A;border:5px solid #1F2A44"></div>`;
const T=[
 ['pancake','linear-gradient(#FFE9B8,#FFF6DC 58%,#E6C089 58%)','PANCAKE<br>FLIP!',[pancake(940,40,260),C('c-myrah',480,480),C('c-kiyarah',410,790),C('c-dalmation',250,1050)]],
];
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});const p=await b.newPage({viewport:{width:1280,height:720}});
for(const [n,bg,txt,els] of T){
 await p.setContent(`<body style="margin:0;width:1280px;height:720px;position:relative;overflow:hidden;background:${bg};font-family:'Baloo 2',Impact,'Arial Black',sans-serif">${defs}
 <div style="position:absolute;left:50px;top:50px;font-size:150px;line-height:.95;font-weight:900;color:#fff;-webkit-text-stroke:14px #1F2A44;paint-order:stroke fill;letter-spacing:2px">${txt}</div>
 ${els.join('')}
 <div style="position:absolute;left:50px;top:400px;background:#FFC21A;color:#1F2A44;border:6px solid #1F2A44;border-radius:18px;padding:6px 22px;font-size:46px;font-weight:900">MyKey TV</div></body>`);
 await p.screenshot({path:'thumb.jpg',type:'jpeg',quality:88}); }
await b.close();})();
