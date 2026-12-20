import json,subprocess as sp,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/work/kk/kokoro-v1.0.onnx','/home/claude/work/kk/voices-v1.0.bin')
# (start time, who, text, voice, speed, pitch factor)
L=[(1.0,'kiyarah',"Hold on tight, Zefu!",'af_sky',1.0,1.12),
(3.2,'zefu',"Ba-boon! Ba-boon!",'af_sky',0.95,1.38),
(8.7,'zefu',"Ooooh! Boon! Boon!",'af_sky',0.9,1.38),
(11.9,'myrah',"Come on, Kiyarah! Run!",'af_heart',1.05,1.08),
(21.2,'kiyarah',"It's stuck up high!",'af_sky',1.0,1.12),
(24.0,'myrah',"Everybody together!",'af_heart',1.0,1.08),
(29.0,'zefu',"Got it! Got it!",'af_sky',0.95,1.38),
(33.2,'myrah',"Hold on tight this time!",'af_heart',1.0,1.08),
(35.6,'zefu',"Ba-boon!",'af_sky',0.95,1.38)]
out=[]
for i,(t,w,tx,v,sp_,pf) in enumerate(L):
    s,sr=k.create(tx,voice=v,speed=sp_,lang='en-us')
    sf.write('v.wav',s,sr)
    sp.run(['ffmpeg','-y','-loglevel','error','-i','v.wav','-af',f'asetrate={int(sr*pf)},aresample=24000,atempo={1/pf:.4f}','vo%d.wav'%i],check=True)
    d,r=sf.read('vo%d.wav'%i); out.append(dict(t=t,who=w,text=tx,file='vo%d.wav'%i,dur=len(d)/r))
json.dump(out,open('voice.json','w'),indent=1); print([(o['t'],round(o['dur'],2)) for o in out])
