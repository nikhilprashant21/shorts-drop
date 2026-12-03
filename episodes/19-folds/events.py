import json, math
T=[]
for f in range(1,43):
    if f<=10: T.append(3.0+1.3*(f-1))
    elif f<=30: T.append(15.5+0.8*(f-11))
    else: T.append(31.7+1.0*(f-31))
LM=[[7,'a notebook',0.0128],[14,'a person',1.7],[17,'a house',10],[23,'Burj Khalifa · 828 m',828],[27,'Everest · 8.8 km',8849],[28,'jets cruise · 11 km',11000],[30,'edge of space · 100 km',100000],[32,'Space Station · ~420 km',420000],[42,'the Moon · 384,400 km',384400000]]
notes=[]
for f,t in enumerate(T,1): notes.append(dict(t=t,m=int(57+12*((f*14//42)//5)+[0,3,5,7,10][(f*14//42)%5]),lane=f%4,k='fold',v=1))
for f,name,h in LM: notes.append(dict(t=T[f-1],m=0,lane=4,k='mark',v=1,f=f))
notes.sort(key=lambda n:n['t'])
json.dump(dict(T=T,LM=LM,MOON=T[41],notes=notes,flashes=[T[f-1] for f,_,_ in LM],DUR=60.0,END=T[41],B=0.5),open('events.json','w'))
