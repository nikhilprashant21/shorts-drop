import json, math
T=[]
for n in range(1,65):
    if n<=10: T.append(3.0+0.9*(n-1))
    elif n<=40: T.append(11.5+0.45*(n-11))
    else: T.append(25.5+0.75*(n-41))
PENT=[0,3,5,7,10]
notes=[dict(t=t,m=int(57+12*((n*14//64)//5)+PENT[(n*14//64)%5]),lane=n%4,k='sq',v=1,n=n) for n,t in enumerate(T,1)]
for n in (21,31,41,64): notes.append(dict(t=T[n-1],m=0,lane=4,k='mile',v=1,n=n))
notes.sort(key=lambda x:x['t'])
json.dump(dict(T=T,S21=T[20],S31=T[30],S41=T[40],notes=notes,flashes=[T[20],T[30],T[40],T[63]],DUR=60.0,END=T[63],B=0.5),open('events.json','w'))
