from engine import *
EN=E['END']
bed(lambda t: -1 if t<3 else 0 if t<19 else 1 if t<28 else 2 if t<36 else 3 if t<EN else 2 if t<56 else 0)
add(CR,19,g=1.0); add(riser(8*B),EN-8*B); add(CR,EN,g=1.5); add(K,EN,g=1.4); chord([57,64,69,72,76,81],EN,6.0)
for n in E['notes']:
    if n['k']=='step': add(pluck(n['m'],n['lane'],0.16,0.18),n['t'],(n['lane']-1.5)*0.3)
    else: bell(n['m'],n['t'],0.9,0.2 if n['lane']!=4 else 0.3)
finish()
