import numpy as np,soundfile as sf,json,subprocess as sp
SR=32000
rng=np.random.default_rng(7)
N=int(40*SR); mix=np.zeros(N)
def add(t,x,g=1.0):
    i=int(t*SR); j=min(N,i+len(x)); 
    if i<N: mix[i:j]+=x[:j-i]*g
T=lambda d:np.arange(int(d*SR))/SR
def env(n,a=.005,r=.1):
    e=np.ones(n);na=max(1,min(n//2,int(a*SR)));nr=max(1,min(n//2,int(r*SR)))
    e[:na]=np.linspace(0,1,na);e[-nr:]=np.minimum(e[-nr:],np.linspace(1,0,nr));return e
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR);y=np.zeros_like(x);s=0
    for i in range(len(x)):
        s=(1-a)*x[i]+a*s;y[i]=s
    return y
def lpf(x,fc):
    from scipy.signal import butter,lfilter
    b,a=butter(2,fc/(SR/2),'low');return lfilter(b,a,x)
def bpf(x,lo,hi):
    from scipy.signal import butter,lfilter
    b,a=butter(2,[lo/(SR/2),hi/(SR/2)],'band');return lfilter(b,a,x)
def boing(f0=420,d=.45,up=1.0):
    t=T(d);f=f0*(1+0.9*np.exp(-t*7))*(1+0.06*np.sin(2*np.pi*14*t))*(1 if up else 1)
    ph=2*np.pi*np.cumsum(f)/SR;return (np.sin(ph)+.3*np.sin(2*ph))*env(len(t),.003,.25)*np.exp(-t*3.2)*.55
def pop(d=.14):
    t=T(d);n=rng.standard_normal(len(t));return (lpf(n,3500)*np.exp(-t*45)*.9+np.sin(2*np.pi*(260-1000*t)*t)*np.exp(-t*35)*.7)
def whoosh(d=.9,lo=300,hi=3500,peak=.5):
    t=T(d);n=rng.standard_normal(len(t));
    y=np.zeros(len(t));
    for k in range(6):
        f=lo*(hi/lo)**(k/5.);band=bpf(n,max(80,f*.7),min(SR/2-100,f*1.4));w=np.exp(-((t/d-peak)/(.28))**2*(1+k*.25)) ;y+=band*w
    return y*.9/np.max(np.abs(y)+1e-6)*.9
def gasp(d=.35):
    t=T(d);n=rng.standard_normal(len(t));return bpf(n,900,3200)*np.minimum(1,t/.06)*np.exp(-(t/.18)**2)*3
def slide(f0,f1,d=.8,vib=0):
    t=T(d);f=f0*(f1/f0)**(t/d)*(1+vib*np.sin(2*np.pi*7*t));ph=2*np.pi*np.cumsum(f)/SR;return np.sin(ph)*env(len(t),.02,.1)*.5
def bell(f,d=.9):
    t=T(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*8))*np.exp(-t*4.5)*.4
def sparkle(n=6,base=880):
    sc=[0,2,4,7,9,12];y=np.zeros(int(1.4*SR))
    for i in range(n):
        f=base*2**(sc[i%6]/12.);x=bell(f,.8);o=int(i*.07*SR);y[o:o+len(x)]+=x[:len(y)-o]
    return y*.8
def thud(d=.3,f=90):
    t=T(d);return (np.sin(2*np.pi*f*(1-.4*t)*t)*np.exp(-t*14)*1.1+lpf(rng.standard_normal(len(t)),700)*np.exp(-t*40)*.6)
def pat(d=.06,f=1800):
    t=T(d);return bpf(rng.standard_normal(len(t)),f*.6,f*1.5)*np.exp(-t*70)*2.5
def woof(d=.22):
    t=T(d);f=240*(1-.5*t/d);ph=2*np.pi*np.cumsum(f)/SR;y=(np.sign(np.sin(ph))*.4+np.sin(ph)*.4)*(1+.5*np.sin(2*np.pi*70*t));return lpf(y,1800)*env(len(t),.01,.1)*np.exp(-t*8)*.9
def twang(d=.7):
    t=T(d);f=520*(1+.25*np.exp(-t*20));return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*5)*.5*(1+.4*np.sin(2*np.pi*30*t))
def creak(d=.6):
    t=T(d);f=320+60*np.sin(2*np.pi*3*t);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/d)*.22
def tada():
    y=np.zeros(int(1.6*SR))
    for i,f in enumerate([523,659,784,1047]):
        x=bell(f,1.2)*1.2;o=int(i*.09*SR);y[o:o+len(x)]+=x[:len(y)-o]
    return y
def bonk(d=.35):
    t=T(d);return np.sin(2*np.pi*(700-1500*t)*t)*np.exp(-t*12)*.9
# --- cues ---
C=[]
def c(t,fn,g=1.0):C.append((t,fn,g))
# opening birds-ish chirps
for tt in [.6,1.9,2.4]: c(tt,lambda:slide(2400,3200,.09)*.3,.3)
for tt in [3.2,3.68,4.16,4.64]: c(tt,lambda:boing(520,.38),.5)
c(7.55,lambda:whoosh(1.5,250,3000,.4),.9)
c(8.0,lambda:slide(500,1400,.22),.7)
c(8.0,lambda:pop(),.5)
c(8.55,lambda:slide(300,1800,.35)*.7,.6)
c(8.6,lambda:slide(700,1500,1.3,.03)*.5,.35)
c(10.45,lambda:whoosh(.9,400,5000,.5),1.0)
t=11.9
while t<21.3:
    c(t,lambda:pat(),.18);c(t+.015,lambda:pat(.05,1400),.14);t+=.294
t=12.2
while t<21.3:
    c(t,lambda:pat(.05,2400),.12);t+=.385
t=14.0
while t<22.2:
    c(t,lambda:pat(.05,1000),.12);t+=.227
c(13.9,lambda:woof(),.7);c(14.0,lambda:whoosh(.7,300,2500,.5),.6)
c(18.4,lambda:woof(),.5)
c(19.6,lambda:twang(),.8);c(19.62,lambda:slide(1600,900,.3)*.6,.4);c(19.85,lambda:slide(500,1100,.2),.5)
for tt in [22.4,23.7,25.0,26.3,27.6]:
    c(tt,lambda:boing(330,.45),.55);c(tt+.8,lambda:thud(.25,120),.35)
c(22.55,lambda:woof(),.6);c(24.0,lambda:woof(),.5)
c(25.6,lambda:boing(600,.3),.5);c(26.4,lambda:pat(.1,900),.5)
c(26.6,lambda:boing(760,.3),.5);c(27.4,lambda:pat(.1,900),.5)
for tt in [27.6,28.4,29.1]: c(tt,lambda:creak(),1.0)
c(29.35,lambda:slide(300,1500,.3),.6)
c(29.8,lambda:whoosh(.5,200,1500,.4),.8);c(30.15,lambda:thud(.5,70),1.0);c(30.2,lambda:bonk(),.6)
for tt,f in [(30.35,500),(30.55,620),(30.75,720)]: c(tt,lambda f=f:boing(f,.3),.5)
c(30.9,lambda:tada(),.7);c(30.95,lambda:sparkle(),.6)
for i in range(7): c(31.0+i*.18,lambda:pop(.1),.25)
c(36.0,lambda:sparkle(5,1100),.35)
for t_,fn,g in C: add(t_,fn(),g)
# music bed: ukulele-ish plucks, 108 bpm
def pluck(f,d=.6):
    n=int(SR/f);buf=rng.uniform(-1,1,n);out=np.zeros(int(d*SR))
    for i in range(len(out)):
        out[i]=buf[i%n];buf[i%n]=.5*(buf[i%n]+buf[(i+1)%n])*.996
    return out
bpm=108;beat=60/bpm
chords=[[261.6,329.6,392.0],[349.2,440.0,523.3],[392.0,493.9,587.3],[261.6,329.6,392.0]]
music=np.zeros(N)
t=0;bar=0
while t<38.3:
    ch=chords[(bar//2)%4]
    for b in range(4):
        tb=t+b*beat
        if b in(0,2):
            for k,f in enumerate(ch):
                x=pluck(f,.5)*.5;i=int((tb+k*.012)*SR);music[i:i+len(x)]+=x[:N-i][:len(x)]
        x=pluck(ch[0]/2,.45)*.55 if b%2==0 else pluck(ch[2]/2,.4)*.4
        i=int(tb*SR);music[i:i+len(x)]+=x[:N-i][:len(x)]
        sh=bpf(rng.standard_normal(int(.05*SR)),5000,9000)*np.exp(-np.arange(int(.05*SR))/SR*60)*.5
        for off in (0,.5):
            i=int((tb+off*beat)*SR);music[i:i+len(sh)]+=sh[:N-i][:len(sh)]*.35
    t+=4*beat;bar+=1
music=music/np.max(np.abs(music))*.17
# voices (+ giggle finale via separate lines)
voice=np.zeros(N)
V=json.load(open('voice.json'))
for v in V:
    d,r=sf.read(v['file']);d=np.interp(np.arange(int(len(d)*SR/r)),np.arange(len(d))*SR/r,d);i=int(v['t']*SR);voice[i:i+len(d)]+=d[:N-i]
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/work/kk/kokoro-v1.0.onnx','/home/claude/work/kk/voices-v1.0.bin')
def laugh(text,voice_,pf,t0,g):
    s,sr=k.create(text,voice=voice_,speed=1.1,lang='en-us');sf.write('l.wav',s,sr)
    sp.run(['ffmpeg','-y','-loglevel','error','-i','l.wav','-af',f'asetrate={int(sr*pf)},aresample={SR},atempo={1/pf:.4f}','l2.wav'],check=True)
    d,r=sf.read('l2.wav');i=int(t0*SR);voice[i:i+len(d)]+=d[:N-i]*g
laugh("Ha ha ha ha ha!",'af_heart',1.08,31.5,.9);laugh("Hee hee hee hee!",'af_sky',1.15,31.9,.9);laugh("Ha ha! Boon boon!",'af_sky',1.38,32.3,.8)
# ducking: reduce music under voice
env_v=np.abs(voice);k_=np.ones(int(.15*SR))/int(.15*SR);ev=np.convolve(env_v,k_,'same');duck=1-.55*np.clip(ev/ (np.max(ev)*.3),0,1)
music*=duck
sfxm=mix/np.max(np.abs(mix))*.8
out=sfxm*0.85+music+voice*1.0
out=out/np.max(np.abs(out))*.92
sf.write('audio.wav',out[:int(38.5*SR)],SR);print('ok',len(out)/SR)
