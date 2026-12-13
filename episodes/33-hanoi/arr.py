from engine import *
EN=E['END']
bed(lambda t: -1 if t<3 else 0 if t<13 else 1 if t<26.5 else 2 if t<38 else 3 if t<EN else 2 if t<56 else 0)
for t0 in (E['S1'],E['S2']): add(CR,t0,g=1.0); chord([57,64,69,72],t0,2.0,0.08)
add(riser(8*B),EN-8*B); add(CR,EN,g=1.5); add(K,EN,g=1.4); chord([57,64,69,72,76,81],EN,6.0)
for n in E['notes']: add(pluck(n['m'],n['lane'],0.24 if n['v']==1 else 0.12,0.26 if n['v']==1 else 0.15),n['t'],(n['lane']-1)*0.35)
finish()
