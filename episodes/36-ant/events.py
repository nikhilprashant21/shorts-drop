import json
N=11800
def tn(i): return 3+0.06*i if i<200 else 15+33*((i-200)/(N-200))**0.85
# find highway start ~ step where period-104 pattern begins: simulate
G={}; x=y=0; d=0; pos=[]
for i in range(N):
    c=G.get((x,y),0); d=(d+(1 if c==0 else -1))%4; G[(x,y)]=1-c; x+=[0,1,0,-1][d]; y+=[-1,0,1,0][d]; pos.append((x,y))
hw=10000
notes=[]; m=[57,60,64,67,69,72]
for i in range(N):
    if i<200 or i%25==0: notes.append(dict(t=round(tn(i),4),m=m[i%6] if i<200 else m[(abs(pos[i][0])+abs(pos[i][1]))%6],lane=i%4,k='step',v=1 if i<200 else 0.5))
json.dump(dict(N=N,HW=round(tn(hw),3),notes=notes,flashes=[round(tn(hw),3)],DUR=60.0,END=round(tn(hw),3),B=0.5),open('events.json','w'))
print('hw time',tn(hw), 'final pos',pos[-1])
