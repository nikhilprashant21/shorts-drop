import json
W_=201; ROWS=140
def run(rule):
    row=[0]*W_; row[W_//2]=1; out=[row]
    for _ in range(ROWS-1):
        row=[(rule>>(4*row[(i-1)%W_]+2*row[i]+row[(i+1)%W_]))&1 for i in range(W_)]; out.append(row)
    return out
R90=run(90); R30=run(30)
A=(3.0,15.0); Bb=(16.0,45.0)
notes=[]
for r in range(ROWS):
    t=A[0]+(A[1]-A[0])*r/ROWS; c=R90[r][W_//2-r%8] if r%2==0 else 0
    if r%2==0: notes.append(dict(t=round(t,4),m=69 if R90[r][W_//2+1] else 57,lane=0,k='row',v=1))
    t=Bb[0]+(Bb[1]-Bb[0])*r/ROWS; notes.append(dict(t=round(t,4),m=72 if R30[r][W_//2] else 60,lane=2,k='row',v=1))
notes.sort(key=lambda x:x['t'])
pack=lambda G:[''.join(map(str,row)) for row in G]
json.dump(dict(R90=pack(R90),R30=pack(R30),ROWS=ROWS,W=W_,A=A,Bb=Bb,R2=Bb[0],notes=notes,flashes=[Bb[0]],DUR=60.0,END=45.0,B=0.5),open('events.json','w'))
