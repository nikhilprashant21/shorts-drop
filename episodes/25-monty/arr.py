from engine import *
EN=E['END']
bed(lambda t: -1 if t<3 else 0 if t<16 else 1 if t<28 else 2 if t<38 else 3 if t<EN else 2 if t<56 else 0)
add(CR,16,g=0.8); add(riser(8*B),EN-8*B); add(CR,EN,g=1.5); add(K,EN,g=1.4); chord([57,64,69,72,76,81],EN,6.0)
for n in E['notes']:
    k=n['k']
    if k=='pick': tick(n['t'],2600,0.07)
    elif k=='host': add(pluck(n['m'],1,0.3,0.25),n['t'])
    elif k=='win': bell(n['m'],n['t'],1.2,0.28)
    else: add(pluck(n['m'],n['lane'],0.14,0.16),n['t'],0.3 if n['m']>70 else -0.3)
finish()
