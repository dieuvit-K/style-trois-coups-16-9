"""Feuille de sons · Le Raconteur « motion design pour vos clients » (86,8 s). Temps = temps vidéo."""
import json, os, random, re, unicodedata
_D = json.load(open(os.path.expanduser("~/Videos/tc-pouvoir-v1-30s/voix/times.json")))
_N = lambda x: re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", x.lower()).encode("ascii","ignore").decode())
def T(i, w, n=1):
    toks = [x for x in _D["sentences"][i].split() if _N(x)]
    for x, t in zip(toks, _D["times"][i]):
        if _N(x) == w:
            n -= 1
            if n == 0: return t
    raise KeyError((i, w))
from sfx.synth import blip, chime, click, envelope, impact, pad, pop, riser, whoosh

TIMELINE = "timeline.json"
OUT = "sfx.wav"
TARGET_LUFS = -14.5
DM9 = [73.42, 110.0, 146.83, 174.61, 261.63, 329.63]
BB7 = [58.27, 116.54, 174.61, 220.0, 293.66]
FM9 = [87.31, 130.81, 174.61, 220.0, 329.63, 392.0]
GM9 = [98.0, 146.83, 174.61, 233.08, 293.66, 349.23]
AM7 = [110.0, 164.81, 196.0, 261.63, 329.63]
N = [587.33, 698.46, 783.99, 880.0, 1046.5, 1174.66, 1396.9]

def score(mix, tl):
    put, R, dur = mix.put, random.uniform, tl["duration"]
    random.seed(7)
    tick = lambda t, g=0.06, f=2600, p=0.0: put(t, click(f + R(-150, 150), 0.03), g, p)
    tap = lambda t, g=0.15, p=0.0: put(t, click(1500 + R(-100, 100), 0.05), g, p)
    snap = lambda t, f0=900, f1=1500, g=0.12, p=0.0: put(t, pop(f0, f1, 0.12), g, p)
    swoosh = lambda t, d=0.5, a=400, b=2600, pk=0.6, g=0.18, p=0.0: put(t, whoosh(d, a, b, peak=pk), g, p)
    XT = [T(1,'camera'), T(1,'dacteur'), T(1,'decor')]
    tTout, tVie = T(2,'tout'), T(2,'vie')
    tIm, tCons, tDis = T(3,'images'), T(3,'construisent'), T(3,'disparaissent')
    tFil, tScene, tMot, tPui = T(4,'filmer'), T(4,'scene'), T(5,'motion'), T(6,'puissance')

    # nappe douce + pulsation légère (creux avant l'éclosion)
    vol = envelope([(0,0),(0.6,1),(9.0,1),(9.2,.35),(tTout,.35),(tTout+0.2,1),(dur-0.6,1),(dur,0)])
    mix.put_stereo(0, *pad(dur, [(0,DM9),(5.4,BB7),(10.1,FM9),(16.2,GM9),(19.3,BB7),(23.9,DM9),(26.0,FM9)], volume=vol), gain=0.10)
    t = 0.3
    while t < dur - 0.6:
        if not (9.1 <= t < tTout): put(t, blip(73.42, dur=0.22, tau=0.06), 0.05)
        t += 0.6

    # 1 · l'écran vide
    swoosh(0.0, 1.2, 300, 2400, 0.6, 0.14, -0.4)
    for s in (0.6, 1.2, 1.8, 2.4, 3.0): put(s, blip(1760, dur=0.06, tau=0.02), 0.02)   # bip discret du REC
    put(T(0,'rien'), click(600, 0.08), 0.18); snap(T(0,'rien')+0.06, 1200, 500, 0.10)    # le REC s'éteint
    snap(T(0,'filme')+0.02, 800, 1300, 0.12); tap(T(0,'filme')+0.04, 0.10)              # « 0 image filmée »
    swoosh(4.75, 0.7, 300, 3200, 0.75, 0.22)                                           # plongée dans l'écran

    # 2 · caméra, acteur, décor barrés
    for k, t0 in enumerate(XT):
        p = -0.5 + k*0.5
        snap(t0-0.45, 700, 1100, 0.07, p)                                              # la carte arrive
        put(t0+0.02, click(900, 0.06), 0.16, p); put(t0+0.15, click(800, 0.06), 0.14, p)  # deux traits de la croix
    swoosh(8.6, 0.6, 1800, 300, 0.5, 0.14)                                             # les cartes tombent

    # 3 · tout prend vie
    for s in (9.4, 9.75): put(s, blip(110, dur=0.3, tau=0.1), 0.10)                     # battement
    put(tTout-0.25, riser(0.3), 0.06); put(tTout, impact(1.0), 0.16); swoosh(tTout, 1.0, 300, 3500, 0.3, 0.16)
    put(tVie+0.05, chime([N[0], N[2], N[4]], dur=1.0, tau=0.3), 0.025)
    for k in range(10): tick(tTout + 0.1 + k*0.09, 0.03, 2200 + k*120, R(-0.7, 0.7))      # formes qui s'envolent
    swoosh(11.45, 0.55, 400, 3200, 0.75, 0.2)

    # 4 · mots qui s'écrivent
    s1, s2 = 'Il était une fois une idée', 'qui devient une histoire.'
    for i, c in enumerate(s1):
        if c != ' ' and i % 2 == 0: tick(11.95 + i/30, 0.014, 4200, -0.3)
    for i, c in enumerate(s2):
        if c != ' ' and i % 2 == 0: tick(12.95 + i/30, 0.014, 4200, 0.3)
    for k in range(6): snap(12.05 + k*0.16, 1400 + k*80, 2000 + k*80, 0.035, -0.6 + 0.24*k)
    for t0 in (13.05, 14.5, 15.92): swoosh(t0, 0.35, 500, 3000, 0.5, 0.15)            # fouettés
    # formes qui se transforment
    for t0 in (13.48, 13.84, 14.2, 14.56): snap(t0, 600, 1200, 0.10); put(t0+0.02, blip(220, dur=0.15, tau=0.05), 0.04)
    # chiffres
    last = -1
    for i in range(int(14.82*100), int(15.9*100)):
        t0 = i/100; p = 1 - 2**(-10*(t0-14.82)/1.08); n = int(p*40)
        if n != last: tick(t0, 0.03, 2800); last = n
    for k in range(7): snap(14.9 + k*0.09, 700 + k*90, 1200 + k*90, 0.05, -0.2 + k*0.08)
    # image qui se construit puis disparaît
    for k in range(8): tick(tIm + 0.05 + k*0.09, 0.04, 1800 + k*150, 0.3)
    put(tCons+0.2, chime([N[1], N[3], N[5]], dur=0.9, tau=0.3), 0.02)
    swoosh(tDis-0.02, 0.5, 2400, 600, 0.3, 0.16); put(tDis, click(700, 0.06), 0.12)
    swoosh(18.1, 0.8, 300, 2400, 0.6, 0.12)                                            # recul

    # 5 · comment raconter sans filmer ?
    swoosh(19.25, 0.8, 400, 2200, 0.6, 0.10)
    snap(19.6, 700, 1200, 0.11)
    put(tFil+0.02, click(900, 0.06), 0.16); put(tFil+0.15, click(800, 0.06), 0.14)
    snap(tScene+0.05, 900, 1500, 0.12); put(tScene+0.1, blip(880, dur=0.25, tau=0.08), 0.03)

    # 6 · le motion design
    swoosh(23.0, 0.5, 2600, 500, 0.8, 0.16)                                            # tout se rassemble
    put(23.85, riser(0.25), 0.05); put(23.92, impact(0.8), 0.12)
    put(tMot+0.1, chime([N[0], N[2], N[4], N[6]], dur=1.2, tau=0.35), 0.028)

    # 7 · retour à l'écran
    swoosh(25.9, 0.8, 300, 2000, 0.6, 0.14)
    for k in range(4): snap(27.75 + k*0.28, 900 + k*120, 1400 + k*120, 0.08, -0.6 if k%2==0 else 0.6)
    put(tPui-0.3, riser(0.3), 0.05); put(tPui, impact(0.9), 0.12); put(tPui+0.1, chime([N[2], N[4], N[6]], dur=1.0, tau=0.3), 0.025)
    swoosh(31.7, 0.5, 2000, 400, 0.3, 0.08)
