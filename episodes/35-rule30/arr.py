from engine import *
EN=E['END']
bed(lambda t: -1 if t<3 else 0 if t<16 else 1 if t<30 else 2 if t<38 else 3 if t<EN else 2 if t<56 else 0)
add(CR,16,g=1.2); add(riser(8*B),EN-8*B); add(CR,EN,g=1.5); add(K,EN,g=1.4); chord([57,64,69,72,76,81],EN,6.0)
for n in E['notes']: add(pluck(n['m'],n['lane'],0.16,0.2),n['t'],0.3 if n['m']>65 else -0.3)
finish()
