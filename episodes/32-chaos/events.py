import json
N=30000
def tn(i): return 3+0.6*i if i<20 else 15+30*((i-20)/(N-20))**0.8
notes=[]; m=[57,64,69]
for i in range(N):
    if i<20 or i%60==0: notes.append(dict(t=round(tn(i),4),m=m[i%3],lane=i%3,k='dot',v=1 if i<20 else 0.5))
json.dump(dict(N=N,notes=notes,flashes=[45.0],DUR=60.0,END=45.0,B=0.5),open('events.json','w'))
