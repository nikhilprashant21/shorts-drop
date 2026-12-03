from engine import *
MO=E['MOON']
bed(lambda t: -1 if t<3 else 0 if t<15.5 else 1 if t<25 else 2 if t<31.7 else 3 if t<MO else 2 if t<56 else 0)
add(riser(8*B),MO-8*B); add(CR,MO,g=1.6); add(K,MO,g=1.5)
for n in E['notes']:
    if n['k']=='fold': add(pluck(n['m'],n['lane'],0.25,0.28),n['t'],(n['lane']-1.5)*0.25)
    else: bell(deg(min(14,n['f']//3)),n['t'],1.4,0.28); add(CR,n['t'],g=0.5)
chord([57,64,69,72,76,81],MO,6.0)
finish()
