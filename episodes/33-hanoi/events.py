import json
def moves(n,a=0,b=2,c=1,out=None):
    if out is None: out=[]
    if n==0: return out
    moves(n-1,a,c,b,out); out.append([n,a,b]); moves(n-1,c,b,a,out); return out
ST=[dict(n=3,t0=3.0,t1=11.4),dict(n=5,t0=13.0,t1=25.0),dict(n=10,t0=26.5,t1=46.0)]
for s in ST: s['mv']=moves(s['n'])
notes=[]; PENT=[0,3,5,7,10]
for si,s in enumerate(ST):
    M=len(s['mv'])
    for i,(d,a,b) in enumerate(s['mv']):
        if si<2 or i%8==0:
            k=14-d; notes.append(dict(t=round(s['t0']+(s['t1']-s['t0'])*(i+1)/M,4),m=57+12*(k//5)+PENT[k%5],lane=b,k='mv',v=1 if si<2 else 0.6))
notes.sort(key=lambda x:x['t'])
json.dump(dict(ST=ST,S1=ST[0]['t1'],S2T=ST[1]['t0'],S2=ST[1]['t1'],S3T=ST[2]['t0'],notes=notes,flashes=[s['t1'] for s in ST],DUR=60.0,END=46.0,B=0.5),open('events.json','w'))
