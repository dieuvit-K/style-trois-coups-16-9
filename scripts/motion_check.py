#!/usr/bin/env python3
"""Contrôle du mouvement avant livraison (règle de Dieuvit, 2026-12-17 : « ça c'est un PowerPoint »).
Usage : python3 motion_check.py video.mp4
Mesure la différence entre images (10 par seconde, 160x90). Repères : référence Trois Coups médian 2,4 / figés 6 % ;
V1 validée (Raconteur v3) médian 2,1 / figés 2 % ; vidéo rejetée médian 0,3 / figés 58 %.
REFUS si médian < 1,5, ou instants figés > 6 %, ou un passage figé de plus de 0,6 s (hors fondu final)."""
import subprocess, sys
W, H, F = 160, 90, 10
p = sys.argv[1]
raw = subprocess.run(["ffmpeg","-v","error","-i",p,"-vf",f"fps={F},scale={W}:{H},format=gray","-f","rawvideo","-"],capture_output=True).stdout
n = len(raw)//(W*H); fr = [raw[i*W*H:(i+1)*W*H] for i in range(n)]
d = [sum(abs(a-b) for a,b in zip(fr[i],fr[i-1]))/(W*H) for i in range(1,n)]
end = len(d) - 2*F                                   # on ignore les 2 dernières secondes (fondu de fin)
core = d[:end] if end > F else d
med = sorted(core)[len(core)//2]; still = sum(1 for x in core if x < 0.35)/len(core)*100
runs, s = [], None
for i,x in enumerate(core + [99]):
    if x < 0.35: s = i if s is None else s
    else:
        if s is not None and (i-s)/F > 0.6: runs.append((s/F, i/F))
        s = None
print(f"mouvement médian {med:.2f} | instants figés {still:.1f} % | passages figés > 0,6 s : {len(runs)}")
for a,b in sorted(runs, key=lambda r: r[0]-r[1])[:10]: print(f"   figé {int(a//60)}:{a%60:04.1f} → {int(b//60)}:{b%60:04.1f} ({b-a:.1f} s)")
for k in range(0, len(core)//F, 2):                 # tranche par tranche : on voit quel plan est trop calme
    seg = sorted(core[k*F:(k+2)*F]); m = seg[len(seg)//2]
    if m < 1.2: print(f"   calme {k:3d}-{k+2:3d} s : médian {m:.2f} (ajouter un plan ou un mouvement de caméra)")
ok = med >= 1.5 and still <= 6 and not runs
print("OK : assez animé" if ok else "REFUS : trop figé, à reprendre avant de livrer (« c'est un PowerPoint »)")
sys.exit(0 if ok else 1)
