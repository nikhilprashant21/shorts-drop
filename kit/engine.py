# Equation Beats music engine. arr.py does: from engine import *  then bed(level), extra hits, finish().
import json, numpy as np, wave, sys
E = json.load(open('events.json'))
SR = 48000; B = 0.5; DUR = E['DUR'] + 1.0
N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(3)
def hz(m): return 110 * 2 ** ((m - 45) / 12)
def add(sig, t, pan=0.0, g=1.0):
    i = int(t * SR);
    if i >= N or i < 0: return
    sig = sig[:N - i] * g
    L[i:i + len(sig)] += sig * np.sqrt(0.5 * (1 - pan)); R[i:i + len(sig)] += sig * np.sqrt(0.5 * (1 + pan))
def env(n, a=0.003, d=0.2):
    t = np.arange(n) / SR; return np.minimum(t / a, 1) * np.exp(-t / d)
def osc(kind, f, dur, duty=0.25):
    t = np.arange(int(dur * SR)) / SR; ph = (f * t) % 1
    if kind == 'tri': return 2 * np.abs(2 * ph - 1) - 1
    if kind == 'pulse': return np.where(ph < duty, 1.0, -1.0) * 0.6
    if kind == 'saw': return (2 * ph - 1) * 0.6
    if kind == 'sine': return np.sin(2 * np.pi * f * t)
    if kind == 'fm': return np.sin(2 * np.pi * f * t + 2.2 * np.exp(-t / 0.15) * np.sin(2 * np.pi * f * 3.5 * t))
def lp(x, a):  # one-pole lowpass
    y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s += a * (x[i] - s); y[i] = s
    return y
TIMBRE = ['tri', 'pulse', 'saw', 'fm', 'pulse']
PAN = [-0.6, -0.3, 0.0, 0.3, 0.6]
def pluck(m, lane, dur=0.22, g=0.3):
    k = TIMBRE[lane] if lane >= 0 else 'sine'
    s = osc(k, hz(m), dur, 0.125 if lane == 4 else 0.25) * env(int(dur * SR), 0.002, dur * 0.45)
    s += 0.35 * osc(k, hz(m) * 2, dur) * env(int(dur * SR), 0.002, dur * 0.2)
    return s * g
# drums
def kick():
    n = int(0.35 * SR); t = np.arange(n) / SR; f = 45 + 110 * np.exp(-t / 0.04)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.16) * 0.9
def snare():
    n = int(0.22 * SR); t = np.arange(n) / SR
    return (rng.standard_normal(n) * 0.5 * np.exp(-t / 0.06) + 0.4 * np.sin(2 * np.pi * 190 * t) * np.exp(-t / 0.05)) * 0.55
def hat(o=False):
    n = int((0.18 if o else 0.05) * SR); x = rng.standard_normal(n); x = x - lp(x, 0.35)
    return x * np.exp(-np.arange(n) / SR / (0.06 if o else 0.015)) * 0.18
def clack():
    n = int(0.09 * SR); t = np.arange(n) / SR; x = rng.standard_normal(n); x = x - lp(x, 0.2)
    return (x * 0.6 + 0.5 * np.sin(2 * np.pi * 1800 * t)) * np.exp(-t / 0.018) * 0.5
def crash():
    n = int(1.6 * SR); x = rng.standard_normal(n); x = x - lp(x, 0.25)
    return x * np.exp(-np.arange(n) / SR / 0.5) * 0.22
def riser(dur):
    n = int(dur * SR); t = np.arange(n) / SR; x = rng.standard_normal(n); x = x - lp(x, 0.1)
    return x * (t / dur) ** 2 * 0.25 + 0.15 * np.sin(2 * np.pi * np.cumsum(200 + 1400 * (t / dur) ** 2) / SR) * (t / dur)
K, SN, HC, HO, CL, CR = kick(), snare(), hat(), hat(True), clack(), crash()
CH = [45, 41, 48, 43]
def bed(level, t_end=58.0):
    """Drum + bass + pad bed. level(t) -> -1 (silent) .. 3 (full). Pads play when level<=1 or t>=E['END']."""
    nb = int(E['DUR'] / B)
    for bi in range(nb):
        t = bi * B; b = bi; root = CH[(b // 4) % 4]
        if t >= t_end: break
        lvl = level(t)
        if b % 4 == 0 and (lvl <= 1 or t >= E['END']):
            for iv in (0, 3 if root == 45 else 4, 7):
                m = root + 12 + iv; s = osc('saw', hz(m), 4 * B) + osc('saw', hz(m) * 1.004, 4 * B)
                s = lp(s, 0.03) * np.minimum(np.arange(len(s)) / SR / 0.4, 1) * np.exp(-np.arange(len(s)) / SR / 3) * 0.07; add(s, t, pan=0.1 * iv - 0.3)
        if lvl < 0: continue
        add(K, t, g=[0.5, 0.7, 0.9, 1.0][lvl])
        if lvl >= 2 and b % 2 == 1: add(SN, t)
        for h in range(2 if lvl < 2 else 4): add(HO if (h == 2 and lvl >= 2) else HC, t + h * B / (2 if lvl < 2 else 4), pan=0.2, g=0.6 if lvl == 0 else 0.9)
        if lvl >= 1:
            for e in range(2):
                m = root - 12 + (12 if e == 1 else 0); s = osc('tri', hz(m), B / 2 * 0.9) * env(int(B / 2 * 0.9 * SR), 0.004, 0.25) * 0.36; add(s, t + e * B / 2)
def bell(m, t, d=1.2, g=0.26, pan=0.0):
    s = (osc('fm', hz(m), d) * 0.6 + osc('sine', hz(m) * 2.01, d) * 0.25) * env(int(d * SR), 0.002, d * 0.38) * g; add(s, t, pan)
def chord(ms, t, d=5.0, g=0.10):
    for m in ms:
        s = (osc('fm', hz(m), d) * 0.6 + osc('sine', hz(m) * 2, d) * 0.15) * env(int(d * SR), 0.004, d * 0.3) * g; add(s, t)
def tick(t, f=3000, g=0.05, pan=0.0):
    tt = np.arange(int(0.03 * SR)) / SR; add(np.sin(2 * np.pi * f * tt) * np.exp(-tt / 0.006) * g, t, pan)
PENT5 = [0, 3, 5, 7, 10]
def deg(d): d = max(0, min(14, int(d))); return 57 + 12 * (d // 5) + PENT5[d % 5]
def finish():
    mix = np.stack([L, R], 1)
    mix = np.tanh(mix * 1.4) ; mix *= 0.80 / np.max(np.abs(mix))
    fade = int(0.4 * SR); mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
    with wave.open('music.wav', 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
    print('music.wav', round(DUR, 2), 's')
