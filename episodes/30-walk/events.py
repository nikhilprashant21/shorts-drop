import json, math
A1=(3.0,18.0,400); A2=(19.0,45.0,2500)
notes=[]; PENT=[0,3,5,7,10]
for k in range(0,400,3):
    t=A1[0]+(A1[1]-A1[0])*k/400; d=(k//3)%15; notes.append(dict(t=round(t,4),m=57+12*(d//5)+PENT[d%5],lane=k%4,k='step',v=1))
for q in range(1,51):
    n=q*q; t=A2[0]+(A2[1]-A2[0])*(n/2500)**0.5
    notes.append(dict(t=round(t,4),m=57+12*((q//5)%3)+PENT[q%5],lane=4 if q%10==0 else 2,k='ring',v=1,q=q))
notes.sort(key=lambda x:x['t'])
json.dump(dict(A1=A1,A2=A2,A2T=A2[0],notes=notes,flashes=[45.0],DUR=60.0,END=45.0,B=0.5),open('events.json','w'))
