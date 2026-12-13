import json
N=60
T=[3+2.2*i if i<8 else 20.6+(i-8)*(24.4/52) for i in range(N)]
notes=[]; PENT=[0,3,5,7,10]
for i,t in enumerate(T): d=min(14,i//2); notes.append(dict(t=round(t,4),m=57+12*(d//5)+PENT[d%5],lane=i%4,k='book',v=1 if i<8 else 0.6))
json.dump(dict(N=N,T=T,B4=T[3],notes=notes,flashes=[T[3],45.0],DUR=60.0,END=45.0,B=0.5),open('events.json','w'))
