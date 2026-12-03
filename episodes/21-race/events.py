import json, numpy as np
g=9.81; L=2.0; Hh=1.0
from scipy.optimize import brentq
th1=brentq(lambda th:(th-np.sin(th))/(1-np.cos(th))-L/Hh,0.1,2*np.pi-0.01); rc=Hh/(1-np.cos(th1))
def track(kind,n=4000):
    if kind=='cyc':
        th=np.linspace(0,th1,n); x=rc*(th-np.sin(th)); y=rc*(1-np.cos(th))
    else:
        x=np.linspace(0,L,n); y=Hh*x/L + (0.0 if kind=='line' else 0.75*np.sin(np.pi*x/L))
    return x,y
TR={}
for k in ['line','cyc','dip']:
    x,y=track(k); ds=np.hypot(np.diff(x),np.diff(y)); v=np.sqrt(2*g*np.maximum((y[:-1]+y[1:])/2,1e-9))
    tt=np.concatenate([[0],np.cumsum(ds/v)]); TR[k]=dict(x=x,y=y,t=tt)
TIMES={k:float(TR[k]['t'][-1]) for k in TR}; print(TIMES)
def pos(k,tau):
    d=TR[k]; tau=min(tau,d['t'][-1]); return float(np.interp(tau,d['t'],d['x'])),float(np.interp(tau,d['t'],d['y']))
R1=3.0; SL=0.12; R2=6.5
NF=1800; race=[]
for f in range(NF):
    t=f/30
    if t<R2: tau=max(0,t-R1)
    else: tau=(t-R2)*SL
    race.append([pos(k,tau) for k in ['line','cyc','dip']])
shape={k:[[round(float(a),4),round(float(b),4)] for a,b in zip(TR[k]['x'][::40],TR[k]['y'][::40])]+[[float(TR[k]['x'][-1]),float(TR[k]['y'][-1])]] for k in TR}
# tautochrone: cycloid bowl r, balls start at s0 values, slow motion 0.1
r=0.5; w=np.sqrt(g/(4*r)); T0=26.0; SL2=0.1; S0=[3.6*r,2.6*r,1.6*r,0.7*r]
meet=[T0+(np.pi/2+np.pi*k)/w/SL2 for k in range(3)]
notes=[]
for k,lane in [('line',0),('cyc',1),('dip',3)]:
    for start,sl in [(R1,1.0),(R2,1/SL)]:
        T=TIMES[k]*sl; 
        for j in range(1,9): notes.append(dict(t=start+T*j/8,m=int(57+[0,3,5,7,10][j%5]+12*(j//5)+ {0:0,1:5,3:-3}[lane]),lane=lane,k='step',v=1 if sl>1 else 0.6))
        notes.append(dict(t=start+T,m={0:57,1:69,3:62}[lane],lane=4,k='finish',v=1))
for k in range(12):   # tautochrone pulses: every quarter period in slow time
    tq=T0+k*(np.pi/2)/w/SL2/2
    if tq<58: notes.append(dict(t=float(tq),m=[57,60,64,67][k%4],lane=2,k='pulse',v=1))
for m_ in meet:
    if m_<58: notes.append(dict(t=float(m_),m=69,lane=4,k='meet',v=1))
notes.sort(key=lambda n:n['t'])
json.dump(dict(race=race,shape=shape,TIMES=TIMES,R1=R1,R2=R2,SL=SL,WIN2=R2+TIMES['cyc']/SL,r=r,w=float(w),T0=T0,SL2=SL2,S0=S0,MEET=[float(m) for m in meet],notes=notes,flashes=[R2+TIMES['cyc']/SL]+[float(m) for m in meet if m<58],DUR=60.0,END=float(meet[0]),B=0.5),open('events.json','w'))
print('meets',meet,'win slow',R2+TIMES['cyc']/SL)
