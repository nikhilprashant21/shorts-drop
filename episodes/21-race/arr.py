from engine import *
M=E['MEET']
bed(lambda t: -1 if t<3 else 0 if t<6.5 else 1 if t<E['WIN2'] else 2 if t<25 else 0 if t<28 else 2 if t<M[0] else 3 if t<M[1] else 1 if t<56 else 0)
add(CR,E['WIN2'],g=1.2)
for m in M:
    if m<58: add(CR,m,g=1.4); add(K,m,g=1.4); chord([57,64,69,72,76],m,3.5,0.11)
for n in E['notes']:
    if n['k']=='step': add(pluck(n['m'],n['lane'],0.22,0.24*n['v']+0.04),n['t'],(n['lane']-1.5)*0.3)
    elif n['k']=='finish': bell(n['m'],n['t'],1.2,0.26)
    elif n['k']=='pulse':
        for d in (0,4,7): add(pluck(n['m']+d,2,0.3,0.12),n['t'])
finish()
