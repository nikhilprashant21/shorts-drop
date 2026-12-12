import json, numpy as np
N=1000; rng=np.random.default_rng(25)
car=rng.integers(0,3,N); pick=rng.integers(0,3,N); host=[]
for c,p in zip(car,pick):
    opts=[d for d in range(3) if d!=c and d!=p]; host.append(int(rng.choice(opts)))
stay=(car==pick).astype(int); sw=1-stay
T=[3+2.2*i if i<6 else 16+(i-6)*(29/994) for i in range(N)]
notes=[]
for i in range(N):
    if i<6:
        notes.append(dict(t=T[i],m=62,lane=0,k='pick',v=1)); notes.append(dict(t=T[i]+0.7,m=55,lane=1,k='host',v=1))
        notes.append(dict(t=T[i]+1.4,m=76 if sw[i] else 57,lane=4,k='win',v=1))
    elif i%6==0: notes.append(dict(t=T[i],m=74 if sw[i] else 57,lane=2 if sw[i] else 0,k='fast',v=1))
notes.sort(key=lambda n:n['t'])
cs=np.cumsum(stay); cw=np.cumsum(sw)
json.dump(dict(car=car.tolist(),pick=pick.tolist(),host=host,T=T,CS=cs.tolist(),CW=cw.tolist(),notes=notes,flashes=[],DUR=60.0,END=45.0,B=0.5),open('events.json','w'))
print('stay',cs[-1],'switch',cw[-1])
