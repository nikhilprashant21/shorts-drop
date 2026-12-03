from engine import *
EN=E['END']
bed(lambda t: -1 if t<3 else 0 if t<11.5 else 1 if t<E['S31'] else 2 if t<E['S41'] else 3 if t<EN else 2 if t<56 else 0)
add(riser(8*B),EN-8*B); add(CR,EN,g=1.6); add(K,EN,g=1.5); chord([57,64,69,72,76,81],EN,6.0)
for n in E['notes']:
    if n['k']=='sq': add(pluck(n['m'],n['lane'],0.24,0.26),n['t'],(n['lane']-1.5)*0.25)
    else: bell(deg(6+n['n']//10),n['t'],1.4,0.28); add(CR,n['t'],g=0.6)
finish()
