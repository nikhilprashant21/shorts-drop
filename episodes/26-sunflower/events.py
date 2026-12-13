import json, math
PHI=(1+5**0.5)/2; GA=360*(1-1/PHI)
SEG=[dict(a=90.0,t0=3.0,t1=8.5,n=160),dict(a=120.0,t0=9.0,t1=14.5,n=160),dict(a=137.0,t0=15.0,t1=23.0,n=400),dict(a=GA,t0=24.0,t1=44.0,n=1000)]
notes=[]
PENT=[0,3,5,7,10]
for si,s in enumerate(SEG):
    for k in range(s['n']):
        u=k/s['n']; t=s['t0']+(s['t1']-s['t0'])*u**0.6
        if k<40 or k%(4 if si<3 else 8)==0:
            d=int(14*math.sqrt(k/s['n'])); notes.append(dict(t=round(t,4),m=57+12*(d//5)+PENT[d%5],lane=si,k='seed',v=1 if k<40 else 0.6))
    notes.append(dict(t=s['t1'],m=69,lane=4,k='done',v=1))
notes.sort(key=lambda n:n['t'])
json.dump(dict(SEG=SEG,GA=GA,G0=24.0,notes=notes,flashes=[24.0,44.0],DUR=60.0,END=44.0,B=0.5),open('events.json','w'))
print(GA)
