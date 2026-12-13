from engine import *
EN=E['END']
bed(lambda t: -1 if t<3 else 0 if t<17 else 1 if t<26 else 2 if t<35 else 3 if t<EN+4.6 else 2 if t<56 else 0)
add(riser(8*B),EN-8*B); add(CR,EN,g=1.5); add(K,EN,g=1.4); chord([57,64,69,72,76,81],EN+4.6,6.0)
for n in E['notes']:
    if n['k']=='stage': bell(n['m'],n['t'],1.2,0.26); add(CR,n['t'],g=0.5)
    else: add(pluck(n['m'],n['lane'],0.2,0.2),n['t'],(n['lane']-1.5)*0.25)
finish()
