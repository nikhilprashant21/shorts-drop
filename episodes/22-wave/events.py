import json, numpy as np
N=15; N0=16; T=48.0; S=3.0
F=[(N0+k)/T for k in range(N)]
notes=[]
for k in range(N):
    m=int(57+12*(k//5)+[0,3,5,7,10][k%5])
    # crossings of center: x = cos(2*pi*f*(t-S)) crosses 0 at phase 1/4, 3/4
    j=0
    while True:
        tc=S+(0.25+0.5*j)/F[k]
        if tc>59: break
        notes.append(dict(t=round(tc,4),m=m,lane=k%5,k='cross',v=1)); j+=1
notes.sort(key=lambda n:n['t'])
json.dump(dict(F=F,S=S,T=T,notes=notes,flashes=[S+T],DUR=60.0,END=S+T,B=0.5),open('events.json','w'))
print(len(notes))
