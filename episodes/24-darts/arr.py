from engine import *
EN=E['END']
bed(lambda t: -1 if t<3 else 0 if t<11 else 1 if t<20 else 2 if t<E['S2'] else 3 if t<EN else 2 if t<56 else 0)
add(riser(8*B),EN-8*B); add(CR,EN,g=1.5); add(K,EN,g=1.4); chord([57,64,69,72,76,81],EN,6.0)
for n in E['notes']:
    if n['k']=='dart': add(pluck(n['m']+(0 if n['v']==1 else 7),n['lane'],0.2 if n['v']==1 else 0.1,0.26 if n['v']==1 else 0.12),n['t'],0.3 if n['lane'] else -0.3); tick(n['t'],2400,0.04)
    else: bell(n['m'],n['t'],1.4,0.28); add(CR,n['t'],g=0.8)
finish()
