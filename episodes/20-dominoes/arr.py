from engine import *
EN=E['END']
bed(lambda t: -1 if t<3 else 0 if t<E['D10'] else 1 if t<E['D15'] else 2 if t<E['D19'] else 3 if t<EN else 2 if t<56 else 0)
add(riser(8*B),EN-8*B); add(CR,EN,g=1.6); add(K,EN,g=1.7)
d=1.6; s=(osc('saw',hz(28),d)+osc('saw',hz(28.3),d))*env(int(d*SR),0.002,0.6)*0.2; add(lp(s,0.06),EN)
for n in E['notes']:
    i=n['i']; add(CL,n['t'],g=0.6+0.03*i); add(pluck(n['m'],n['lane'],0.3,0.3),n['t'],(n['lane']-1.5)*0.25)
    if i>=12: add(K,n['t'],g=0.6+0.05*(i-12))
chord([45,52,57,64,69,72],EN,6.0)
finish()
