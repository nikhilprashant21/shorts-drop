import json, math
N=20; r=1.15; a=0.68
H=[0.01*1.5**i for i in range(N)]          # metres
D=[0.6*h for h in H]                         # gap to next
X=[0.0]
for i in range(1,N): X.append(X[-1]+D[i-1]+0.18*H[i])   # front-bottom pivot of each domino
FALL=[a*r**i for i in range(N)]
S=[3.0]
for i in range(1,N): S.append(S[-1]+0.64*FALL[i-1])
END=S[-1]+FALL[-1]
notes=[]
for i in range(N): notes.append(dict(t=S[i],m=int(57+12*((14-int(i*0.7))//5)+[0,3,5,7,10][(14-int(i*0.7))%5]),lane=i%4,k='hit',v=1,i=i))
json.dump(dict(H=H,X=X,FALL=FALL,S=S,D10=S[9],D15=S[14],D19=S[18],notes=notes,flashes=[S[9],S[14],S[19]],DUR=60.0,END=END,B=0.5),open('events.json','w'))
print('end',END,'last start',S[-1])
