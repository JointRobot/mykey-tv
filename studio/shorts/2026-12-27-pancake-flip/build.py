import json
defs=open('defs.html').read(); voice=json.load(open('voice.json')); js=open('engine2.js').read()
html=f'''<!doctype html><meta charset=utf-8><style>
html,body{{margin:0;background:#000;overflow:hidden}}#stage{{width:1280px;height:720px;display:block}}
.vig{{position:absolute;left:0;top:0;width:1280px;height:720px;pointer-events:none;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 62%,rgba(20,30,60,.22) 100%)}}
</style>{defs}<div style="position:relative;width:1280px;height:720px"><svg id=stage viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"></svg><div class=vig></div></div>
<script>const VOICE={json.dumps(voice)};{js}</script>'''
open('episode.html','w').write(html)
