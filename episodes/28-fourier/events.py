import json, numpy as np
M=256; t=np.linspace(0,2*np.pi,M,endpoint=False)
x=16*np.sin(t)**3; y=13*np.cos(t)-5*np.cos(2*t)-2*np.cos(3*t)-np.cos(4*t)
z=(x-1j*y)/17.0
C=np.fft.fft(z)/M; k=np.fft.fftfreq(M,1/M).astype(int)
order=np.argsort(-np.abs(C)); terms=[[int(k[i]),float(C[i].real),float(C[i].imag)] for i in order[:64]]
STG=[1,2,3,5,8,13,21,34,64]; T0=3.0; D=[4.6]*9
ST=[]; s=T0
for d in D: ST.append([s,s+d]); s+=d
notes=[]; PENT=[0,3,5,7,10]
for j,(a,b) in enumerate(ST):
    notes.append(dict(t=a,m=57+12*(j//5)+PENT[j%5],lane=4,k='stage',v=1))
    for q in range(8): notes.append(dict(t=a+(b-a)*q/8,m=57+12*((j+q)//5%3)+PENT[(j+q)%5],lane=q%4,k='loop',v=1))
notes.sort(key=lambda n:n['t'])
json.dump(dict(terms=terms,STG=STG,ST=ST,notes=notes,flashes=[ST[-1][0]],DUR=60.0,END=ST[-1][0],B=0.5),open('events.json','w'))
print(ST[-1])
