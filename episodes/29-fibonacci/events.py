import json
F=[1,1]
while len(F)<16: F.append(F[-1]+F[-2])
T=[3+2.5*i for i in range(16)]
notes=[]; PENT=[0,3,5,7,10]
for i,t in enumerate(T): d=min(14,i); notes.append(dict(t=t,m=57+12*(d//5)+PENT[d%5],lane=i%4,k='sq',v=1))
json.dump(dict(F=F,T=T,notes=notes,flashes=[T[-1]],DUR=60.0,END=T[-1]+2,B=0.5),open('events.json','w'))
print(T[-1])
