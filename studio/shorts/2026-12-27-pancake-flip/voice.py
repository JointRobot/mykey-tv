import json,subprocess as sp,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/kk/kokoro-v1.0.onnx','/home/claude/kk/voices-v1.0.bin')
L=[(1.0,'kiyarah',"Pancake time!",'af_sky',1.0,1.12),
(3.2,'myrah',"Watch me flip it!",'af_heart',1.0,1.08),
(5.0,'myrah',"One, two, three!",'af_heart',1.05,1.08),
(7.6,'kiyarah',"Oh no! It's stuck!",'af_sky',1.0,1.12),
(9.6,'myrah',"Hmm. How do we get it down?",'af_heart',1.0,1.08),
(11.5,'kiyarah',"Dalmation, jump!",'af_sky',1.05,1.12),
(15.5,'kiyarah',"Look! It's moving!",'af_sky',1.05,1.12),
(19.4,'myrah',"Ha ha! A pancake hat!",'af_heart',1.0,1.08),
(21.4,'kiyarah',"Best hat ever!",'af_sky',1.0,1.12)]
out=[]
for i,(t,w,tx,v,sp_,pf) in enumerate(L):
    s,sr=k.create(tx,voice=v,speed=sp_,lang='en-us'); sf.write('v.wav',s,sr)
    sp.run(['ffmpeg','-y','-loglevel','error','-i','v.wav','-af',f'asetrate={int(sr*pf)},aresample=24000,atempo={1/pf:.4f}','vo%d.wav'%i],check=True)
    d,r=sf.read('vo%d.wav'%i); out.append(dict(t=t,who=w,text=tx,file='vo%d.wav'%i,dur=len(d)/r))
json.dump(out,open('voice.json','w'),indent=1); print([(o['t'],round(o['t']+o['dur'],2)) for o in out])
