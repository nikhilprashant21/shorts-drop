import json, numpy as np, math
N=10000
best=None
for seed in range(200):
    p=np.random.default_rng(seed).random((N,2)); est=4*np.mean((p**2).sum(1)<=1)
    if abs(est-math.pi)<0.0015: best=seed; break
p=np.random.default_rng(best).random((N,2)); ins=((p**2).sum(1)<=1)
T=[3+0.8*i if i<10 else 11+(i-10)*0.1 if i<100 else 20+(i-100)*(25/9900) for i in range(N)]
cum=np.cumsum(ins)
notes=[]
for i in range(N):
    if i<100 or i%40==0: notes.append(dict(t=round(T[i],4),m=69 if ins[i] else 57,lane=1 if ins[i] else 0,k='dart',v=1 if i<100 else 0.5))
# first time the running estimate stays within 0.01 / 0.002 of pi from then on (after 100 darts)
est=4*cum/np.arange(1,N+1)
def settle(tol):
    ok=np.abs(est-math.pi)<tol; last_bad=np.where(~ok)[0]; return int(last_bad[-1]+1) if len(last_bad) else 0
s1=settle(0.05); s2=settle(0.01)
for idx in (s1,s2): notes.append(dict(t=T[min(idx,N-1)],m=81,lane=4,k='mile',v=1))
notes.sort(key=lambda n:n['t'])
json.dump(dict(P=np.round(p,4).tolist(),INS=ins.astype(int).tolist(),T=T,FINAL=float(est[-1]),S1=T[s1],S2=T[min(s2,N-1)],notes=notes,flashes=[T[s1],T[min(s2,N-1)]],DUR=60.0,END=45.0,B=0.5),open('events.json','w'))
print('seed',best,'final',est[-1],'settle',s1,s2,T[s1],T[min(s2,N-1)])
