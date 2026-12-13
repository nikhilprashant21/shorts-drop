from engine import *
EN=E['END']
bed(lambda t: -1 if t<3 else 0 if t<15 else 1 if t<26 else 2 if t<36 else 3 if t<EN else 2 if t<56 else 0)
add(riser(8*B),EN-8*B); add(CR,EN,g=1.5); add(K,EN,g=1.4); chord([57,64,69,72,76,81],EN,6.0)
for n in E['notes']: add(pluck(n['m'],n['lane'],0.22 if n['v']==1 else 0.1,0.26 if n['v']==1 else 0.13),n['t'],(n['lane']-1.5)*0.25)
finish()
