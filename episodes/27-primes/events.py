import json, math
N=3721
def isp(n):
    if n<2: return False
    for p in range(2,int(n**0.5)+1):
        if n%p==0: return False
    return True
P=[1 if isp(n) else 0 for n in range(1,N+1)]
def tn(n): # time when number n appears
    return 3+0.25*(n-1) if n<=49 else 15+27*((n-49)/(N-49))**0.7
notes=[]; PENT=[0,3,5,7,10]
for n in range(1,N+1):
    if P[n-1] and (n<200 or n%7==1):
        d=n%15; notes.append(dict(t=round(tn(n),4),m=57+12*(d//5)+PENT[d%5],lane=n%4,k='p',v=1 if n<200 else 0.5))
notes.sort(key=lambda x:x['t'])
json.dump(dict(P=P,N=N,notes=notes,flashes=[42.0],DUR=60.0,END=42.0,B=0.5),open('events.json','w'))
