from engine import *
EN=E['END']
bed(lambda t: -1 if t<3 else 0 if t<15 else 1 if t<24 else 2 if t<36 else 3 if t<EN else 2 if t<56 else 0)
for t0 in (9.0,15.0): add(CR,t0,g=0.7)
add(riser(6*B),24-6*B); add(CR,24,g=1.2); add(riser(8*B),EN-8*B); add(CR,EN,g=1.5); add(K,EN,g=1.4); chord([57,64,69,72,76,81],EN,6.0)
for n in E['notes']:
    if n['k']=='seed': add(pluck(n['m'],n['lane'],0.2 if n['v']==1 else 0.1,0.24 if n['v']==1 else 0.13),n['t'],(n['m']%7-3)*0.07)
    else: bell(n['m'],n['t'],1.0,0.22)
finish()
