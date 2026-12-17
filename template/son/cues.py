"""Feuille de sons Trois Coups 16:9 (moteur ~/tools/claude-motion/sfx).
Rendu : cd ~/tools/claude-motion && python3 -m sfx <projet>/son/cues.py --timeline <projet>/son/timeline.json --out <projet>/son/sfx.wav
timeline.json : {"duration": <durée de la vidéo>}. Temps = temps vidéo (voix décalée de 0,5 s).
RÈGLES : un bruit court et sec par action visible (tick/tap/snap) ; whoosh SEULEMENT aux transitions ;
carillons rares et bas (gain <= 0.03) ; nappe continue ~10-12 dB sous la voix (mesurer après mix.sh)."""
import random
from sfx.synth import blip, chime, click, envelope, impact, pad, pop, riser, whoosh

TIMELINE = "timeline.json"
OUT = "sfx.wav"
TARGET_LUFS = -19.0
# ré mineur : changer d'accord à chaque grand plan
DM9 = [73.42, 110.0, 146.83, 174.61, 261.63, 329.63]
BB7 = [58.27, 116.54, 174.61, 220.0, 293.66]
FM9 = [87.31, 130.81, 174.61, 220.0, 329.63, 392.0]
GM9 = [98.0, 146.83, 174.61, 233.08, 293.66, 349.23]
N = [587.33, 698.46, 783.99, 880.0, 1046.5, 1174.66, 1396.9]

def score(mix, tl):
    put, R, dur = mix.put, random.uniform, tl["duration"]
    tick = lambda t, g=0.06, f=2600, p=0.0: put(t, click(f + R(-150, 150), 0.03), g, p)        # défilement, compteur, barre
    tap = lambda t, g=0.15, p=0.0: put(t, click(1500 + R(-100, 100), 0.05), g, p)                # clic, coche, interrupteur
    snap = lambda t, f0=900, f1=1500, g=0.12, p=0.0: put(t, pop(f0, f1, 0.12), g, p)            # carte, puce, icône qui apparaît
    swoosh = lambda t, d=0.5, a=400, b=2600, pk=0.6, g=0.18, p=0.0: put(t, whoosh(d, a, b, peak=pk), g, p)  # transitions seulement

    # nappe : baisser un peu sous chaque grande transition, fondre à la fin
    vol = envelope([(0, 0), (0.6, 1), (8.3, 1), (8.5, .6), (9.2, 1), (dur - 0.5, 1), (dur, 0)])
    mix.put_stereo(0, *pad(dur, [(0, DM9), (4.2, BB7), (8.4, FM9), (11.6, DM9)], volume=vol), gain=0.10)
    t = 0.3
    while t < dur - 0.5:                       # pulsation douce
        put(t, blip(73.42, dur=0.22, tau=0.06), 0.05); t += 0.6

    # --- exemple calé sur le modèle template/index.html ---
    swoosh(0.0, 1.2, 300, 2400, 0.6, 0.14, -0.5)
    for k in range(4): snap(2.4 + k * 0.12, 900 + k * 150, 1500 + k * 150, 0.10, -0.6 + k * 0.4); tap(2.42 + k * 0.12, 0.08)
    for k in range(3): snap(7.3 + k * 0.12, 1000 + k * 200, 1600 + k * 200, 0.11); tap(7.32 + k * 0.12, 0.12)
    swoosh(8.2, 0.5, 300, 3000, 0.75, 0.2, 0.6)
    put(8.42, chime([N[0], N[2], N[4]], dur=1.0, tau=0.3), 0.025)
    swoosh(11.4, 0.5, 400, 2800, 0.8, 0.16)
    put(11.6, impact(1.0), 0.12)
    snap(12.0, 700, 1200, 0.12); put(12.9, click(1300, 0.07), 0.24); tap(12.96, 0.12)
