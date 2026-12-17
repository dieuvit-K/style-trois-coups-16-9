"""Bruitages de la démo v2 (template/index.html). Un son sec par action, whoosh = transitions, frappe grave = changement de décor.
Rendu : cd ~/tools/claude-motion && python3 -m sfx <projet>/son/cues.py --timeline <projet>/son/timeline.json --out <projet>/son/sfx.wav
La musique se fait à part : scripts/groove.py ; le mix final : scripts/mix.sh (voix + sfx + musique)."""
import random
from sfx.synth import blip, chime, click, impact, key, pop, riser, whoosh
TIMELINE = "timeline.json"; OUT = "sfx.wav"; TARGET_LUFS = -19.0
N = [587.33, 698.46, 783.99, 880.0, 1046.5, 1174.66, 1396.9]

def score(mix, tl):
    put, R = mix.put, random.uniform
    tick = lambda t, g=0.06, f=2600, p=0.0: put(t, click(f + R(-150, 150), 0.03), g, p)
    tap = lambda t, g=0.15, p=0.0: put(t, click(1500 + R(-100, 100), 0.05), g, p)
    snap = lambda t, f0=900, f1=1500, g=0.12, p=0.0: put(t, pop(f0, f1, 0.12), g, p)
    swoosh = lambda t, d=0.45, a=400, b=2600, pk=0.6, g=0.16, p=0.0: put(t, whoosh(d, a, b, peak=pk), g, p)
    hit = lambda t, g=0.16: put(t, impact(0.6), g)                      # sous-frappe 50-80 Hz : changement de décor
    swoosh(0.0, 1.0, 300, 2000, 0.6, 0.10, -0.4)
    for k in range(4): snap(0.5 + k * 0.12, 700 + k * 120, 1100 + k * 120, 0.06, -0.3)
    swoosh(1.85, 0.45, 500, 2600, 0.5, 0.14); snap(2.0, 800, 1400, 0.12)
    for k in range(4): put(2.05 + k * 0.11, blip(N[2 + k], 0.18, 0.05), 0.05, -0.4 + k * 0.3)     # rebonds de la boule
    mix.typing(2.55, 2.55 + 17 * 0.045, 17, gain=(0.10, 0.16))                                      # frappe du texte
    tick(3.45, 0.06, 3200)
    swoosh(4.28, 0.35, 2400, 600, 0.5, 0.14); tap(4.62, 0.1)                                        # retournement
    for k in range(3): snap(4.6 + k * 0.08, 800, 1300, 0.09, -0.4 + k * 0.4)
    for k in range(3): put(5.2 + k * 0.55, whoosh(0.16, 3400, 1200, peak=0.1), 0.07, -0.4 + k * 0.4); tick(5.22 + k * 0.55, 0.08, 1300)
    swoosh(6.98, 0.32, 2400, 600, 0.5, 0.14)
    swoosh(7.3, 0.6, 2600, 400, 0.3, 0.16); hit(7.4, 0.12)
    snap(8.0, 900, 1500, 0.12)
    for k in range(18): tick(8.6 + 1.1 * (1 - (1 - k / 18) ** 3), 0.045, 3600)                       # cliquetis du compteur
    snap(8.8, 700, 1100, 0.1, 0.6)
    swoosh(10.5, 0.5, 2000, 400, 0.4, 0.12)
    put(11.0, riser(0.3, 500, 2500), 0.05); tick(11.25, 0.06)
    put(12.5, riser(0.25, 600, 3000), 0.06); swoosh(12.7, 0.35, 500, 2600, 0.8, 0.14); hit(13.05)   # point -> bleu roi
    for tw in [13.5, 13.9, 14.4]: tick(tw, 0.04, 2000)
    swoosh(14.85, 0.4, 300, 3400, 0.6, 0.22, 0.6)                                                    # fouet
    swoosh(16.0, 0.5, 600, 3000, 0.7, 0.14); hit(16.3, 0.12); put(16.4, chime([N[1], N[3]], 0.8, 0.25), 0.025)
    snap(16.6, 900, 1500, 0.12, 0.4)
    swoosh(17.3, 0.35, 2600, 800, 0.5, 0.10); tap(17.5, 0.1, 0.4)
    for k in range(4): tick(17.7 + k * 0.03, 0.07, 2800)
    swoosh(19.45, 0.4, 2400, 500, 0.4, 0.12); snap(19.55, 700, 1200, 0.12)
    for k in range(4): put(20.2 + k * 0.18, click(1800 + k * 150, 0.05), 0.18, -0.3 + k * 0.2)    # interrupteurs
