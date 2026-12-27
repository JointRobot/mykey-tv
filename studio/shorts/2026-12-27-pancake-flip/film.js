const {chromium}=require('playwright');
const [a,b]=process.argv.slice(2).map(Number);const FPS=24;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1280,height:720}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/claude/work/cine2/episode.html');await p.waitForTimeout(400);
for(let f=a;f<b;f++){await p.evaluate(t=>renderAt(t),f/FPS);await p.screenshot({path:`frames/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:86})}
await br.close()})();
