from engine import *
EN=E['END']
bed(lambda t: -1 if t<3 else 0 if t<15 else 1 if t<28 else 2 if t<36 else 3 if t<EN else 2 if t<56 else 0)
add(riser(8*B),EN-8*B); add(CR,EN,g=1.5); add(K,EN,g=1.4); chord([57,64,69,72,76,81],EN,6.0)
for n in E['notes']: bell(n['m'],n['t'],1.4,0.24); add(pluck(n['m']-12,n['lane'],0.3,0.2),n['t'])
finish()
