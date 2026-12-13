import json, math
TL=[3+6*i for i in range(7)]
notes=[]; PENT=[0,3,5,7,10]
for lv,t in enumerate(TL):
    notes.append(dict(t=t,m=57+12*(lv//5)+PENT[lv%5],lane=4,k='lv',v=1,lv=lv))
    for q in range(min(3*4**lv,24)): notes.append(dict(t=round(t+1.5*q/min(3*4**lv,24),4),m=57+12*((lv+q)//5%3)+PENT[(lv+q)%5],lane=q%4,k='seg',v=1))
notes.sort(key=lambda x:x['t'])
json.dump(dict(TL=TL,notes=notes,flashes=TL[1:],DUR=60.0,END=45.0,B=0.5),open('events.json','w'))
