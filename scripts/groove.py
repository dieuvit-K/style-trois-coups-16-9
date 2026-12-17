#!/usr/bin/env python3
"""Musique de fond « groove tech » façon référence Trois Coups (~92 BPM, ré dorien), 100 % synthèse, sans fichier externe.
Usage : PYTHONPATH=~/tools/claude-motion python3 groove.py --dur 45 --out musique.wav [--bpm 92] [--drop 6.0]
        [--cut 30.5 36.0] [--end-chord] [--lufs -20]
  --drop : instant où la batterie et la basse entrent en plein (avant : nappe + pulsation légère)
  --cut  : passage où tout s'arrête sauf une nappe creuse (effet « on coupe tout »), puis retour avec montée
Le mix final (scripts/mix.sh) la place ~14 dB sous la voix, avec compression déclenchée par la voix."""
import argparse, math, random
from sfx.synth import SR, bandnoise, envelope, pad, riser, impact
from sfx.mix import Mix
ap = argparse.ArgumentParser()
ap.add_argument("--dur", type=float, required=True); ap.add_argument("--out", required=True)
ap.add_argument("--bpm", type=float, default=92); ap.add_argument("--drop", type=float, default=6.0)
ap.add_argument("--cut", type=float, nargs=2); ap.add_argument("--end-chord", action="store_true"); ap.add_argument("--lufs", type=float, default=-20)
a = ap.parse_args(); random.seed(7)
B = 60 / a.bpm; dur = a.dur
def kick():
    n = int(0.32*SR); out = []; ph = 0.0
    for i in range(n):
        t = i/SR; f = 45 + 75*math.exp(-t/0.045); ph += 2*math.pi*f/SR
        out.append(math.sin(ph)*math.exp(-t/0.11) + (0.3*math.exp(-t/0.004) if i < 200 else 0))
    return out
def snap():
    n = int(0.12*SR); nz = bandnoise(n, lambda k: 2400, q=1.1)
    return [nz[i]*math.exp(-i/SR/0.035)*1.4 + 0.25*math.sin(2*math.pi*1850*i/SR)*math.exp(-i/SR/0.02) for i in range(n)]
def hat():
    n = int(0.05*SR); prev = 0.0; out = []
    for i in range(n):
        x = random.uniform(-1,1); out.append((x-prev)*math.exp(-i/SR/0.012)); prev = x
    return out
def pluck(f, d=0.45):
    n = int(d*SR); return [sum((0.6/(h*h))*math.sin(2*math.pi*f*h*i/SR) for h in (1,2,3))*math.exp(-i/SR/0.16)*min(1,i/60) for i in range(n)]
def sub(f, d):
    n = int(d*SR); return [math.sin(2*math.pi*f*i/SR)*min(1, i/(0.03*SR))*min(1,(n-i)/(0.05*SR))*(0.55+0.45*min(1,i/(0.09*SR))) for i in range(n)]
# grille d'accords (4 mesures chacun) : Dm9, Bbmaj7, Fmaj9, C6/9
CH = [([73.42,110.0,146.83,174.61,261.63,329.63], 36.71, [587.33,698.46,880.0,1046.5]),
      ([58.27,116.54,174.61,220.0,293.66], 29.14*2, [466.16,587.33,698.46,880.0]),
      ([87.31,130.81,174.61,220.0,329.63,392.0], 43.65, [523.25,659.25,783.99,880.0]),
      ([65.41,130.81,196.0,220.0,293.66,329.63], 32.70*2, [523.25,587.33,783.99,987.77])]
bar = 4*B; chords = []; tt = 0.0; k = 0
while tt < dur: chords.append((tt, k%4)); tt += 4*bar; k += 1
m = Mix(dur)
inCut = lambda t: a.cut and a.cut[0] <= t < a.cut[1]
# nappe : toujours là (jamais de silence), creusée pendant la coupure
vol = envelope([(0,0),(1.2,1)] + ([(a.cut[0],1),(a.cut[0]+0.05,.55),(a.cut[1],.55),(a.cut[1]+0.3,1)] if a.cut else []) + [(dur-1.2,1),(dur,0)])
m.put_stereo(0, *pad(dur, [(t, CH[c][0]) for t,c in chords], volume=vol, tremolo=0.18), gain=0.045)
K, S, H = kick(), snap(), hat()
beat = 0; t = 0.0
while t < dur - 0.3:
    full = t >= a.drop; intro = 0.35 if not full else 1.0
    if not inCut(t):
        c = [cc for tc,cc in chords if tc <= t][-1]
        if beat % 4 in (0,) or (full and beat % 4 == 2 and beat % 8 == 6): m.put(t, K, 0.55*intro)
        if full and beat % 4 in (1,3): m.put(t, S, 0.22, 0.1)
        if full:
            for h in (0, 0.5): m.put(t + h*B + random.uniform(-.004,.004), H, 0.05 if h else 0.035, random.uniform(-.4,.4))
            m.put(t + 0.08, sub(CH[c][1]*2 if CH[c][1] < 40 else CH[c][1], B*0.8), 0.17)
        # arpège en croches (plus discret avant le drop)
        notes = CH[c][2]
        for h in (0, 0.5):
            if random.random() < (0.55 if full else 0.3):
                f = notes[(beat*2 + int(h*2)) % len(notes)]
                m.put(t + h*B, pluck(f), 0.055 if full else 0.035, -0.5 if (beat*2+int(h*2)) % 2 else 0.5)
    beat += 1; t = beat*B
# montée avant le drop et au retour après la coupure, impact au retour
if a.drop > 1.2: m.put(a.drop - 0.6, riser(0.6, 300, 4000), 0.10)
if a.cut: m.put(a.cut[1] - 0.6, riser(0.6, 250, 5000), 0.14); m.put(a.cut[1], impact(1.0), 0.25)
if a.end_chord:
    tail = CH[0][0]; m.put_stereo(dur - 2.4, *pad(2.4, [(0, [f*2 for f in tail])], volume=envelope([(0,0),(0.1,1),(2.0,.6),(2.4,0)])), gain=0.05)
st = m.master(target_lufs=a.lufs); m.write(a.out)
print(f"{a.out} : {dur} s, {a.bpm} BPM, drop {a.drop} s, coupure {a.cut}, {st['lufs']:.1f} LUFS")
