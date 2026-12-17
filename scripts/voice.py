#!/usr/bin/env python3
"""Voix Gemini + horaires des mots pour le style Trois Coups 16:9.
Usage (avec ~/.venvs/whisper/bin/python) :
  voice.py --script voix/script.txt --out voix [--voice Achernar] [--style "Lis doucement, d'une voix calme, posée et chaleureuse"]
           [--pause 0.45] [--offset 0.5] [--audio brut.wav]
Sorties : voix/voix.wav (consigne coupée, pauses entre phrases), voix/times.json (une liste d'heures par phrase,
déjà décalées de --offset = départ de la voix dans la vidéo), voix/mots.json (Whisper brut).
Une seule requête TTS pour tout le texte (quota gratuit : ~10 par jour). --audio réutilise un brut existant."""
import argparse, difflib, json, os, re, subprocess, sys, unicodedata
TTS = os.path.expanduser(os.environ.get("TC_TTS", os.path.join(os.path.dirname(os.path.abspath(__file__)), "tts.py")))  # script Gemini TTS : python tts.py <texte> <sortie.wav> <voix>
ap = argparse.ArgumentParser()
ap.add_argument("--script", required=True); ap.add_argument("--out", required=True)
ap.add_argument("--voice", default="Achernar"); ap.add_argument("--style", default="Lis doucement, d'une voix calme, posée et chaleureuse")
ap.add_argument("--pause", type=float, default=0.45); ap.add_argument("--offset", type=float, default=0.5)
ap.add_argument("--audio"); a = ap.parse_args()
os.makedirs(a.out, exist_ok=True)
raw = a.audio or os.path.join(a.out, "voix-brute.wav")
if not a.audio:
    env = dict(os.environ, TTS_STYLE=a.style)
    if "GEMINI_API_KEY" not in env:
        envf = os.path.expanduser(os.environ.get("TC_ENV_FILE", "~/.hermes/.env"))
        for line in (open(envf) if os.path.exists(envf) else []):
            if line.startswith("GEMINI_API_KEY="): env["GEMINI_API_KEY"] = line.split("=",1)[1].strip().strip('"')
    r = subprocess.run(["python3", "-I", TTS, a.script, raw, a.voice], env=env)
    if r.returncode: sys.exit("TTS en échec (429 = quota du jour épuisé, attendre demain)")
from faster_whisper import WhisperModel
M = WhisperModel("small", device="cpu", compute_type="int8")
def words(path):
    segs, _ = M.transcribe(path, language="fr", word_timestamps=True)
    out = []
    for s in segs:
        for w in s.words:
            t = w.word.strip()
            if out and (t.startswith("'") or t.startswith("-")): out[-1]["w"] += t; out[-1]["e"] = float(w.end)
            else: out.append({"w": t, "s": float(w.start), "e": float(w.end)})
    return out
norm = lambda x: re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", x.lower()).encode("ascii","ignore").decode())
text = open(a.script, encoding="utf-8").read()
sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+|\n+", text) if s.strip()]
def toks(s): return [t for t in s.replace("~"," ").split() if norm(t)]
W = words(raw)
# couper la consigne lue à voix haute : premier mot qui commence le script
first = [norm(t) for t in toks(sentences[0])[:3]]
start = 0.0
for i in range(len(W)-2):
    if [norm(W[i+k]["w"]) for k in range(len(first))] == first: start = max(0, W[i]["s"] - 0.12); break
W = [w for w in W if w["s"] >= start]
# fin de chaque phrase = mot qui termine par . ? ! ; coupe au milieu du silence
cuts = [round((w["e"] + W[i+1]["s"])/2, 3) for i, w in enumerate(W[:-1]) if re.search(r"[.!?]$", w["w"])]
bounds = [start] + cuts + [W[-1]["e"] + 0.35]
f = []; seq = ""
for k in range(len(bounds)-1):
    f.append(f"[0:a]atrim={bounds[k]}:{bounds[k+1]},asetpts=PTS-STARTPTS[s{k}]"); seq += f"[s{k}]"
    if k < len(bounds)-2: f.append(f"anullsrc=r=24000:cl=mono,atrim=0:{a.pause}[z{k}]"); seq += f"[z{k}]"
n = seq.count("[")
f.append(f"{seq}concat=n={n}:v=0:a=1,afade=t=in:d=0.03[o]")
voix = os.path.join(a.out, "voix.wav")
subprocess.run(["ffmpeg","-v","error","-y","-i",raw,"-filter_complex",";".join(f),"-map","[o]","-ar","48000",voix], check=True)
W = words(voix); json.dump(W, open(os.path.join(a.out,"mots.json"),"w"), ensure_ascii=False, indent=0)
# alignement script ↔ Whisper (tolère les homophones : cent/sans, avoue/à vous)
S = [(si, t) for si, s in enumerate(sentences) for t in toks(s)]
sm = difflib.SequenceMatcher(None, [norm(t) for _, t in S], [norm(w["w"]) for w in W], autojunk=False)
T = [None]*len(S)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "equal":
        for k in range(i2-i1): T[i1+k] = float(W[j1+k]["s"])
    elif tag == "replace" and j2 > j1:
        for k in range(i2-i1): T[i1+k] = float(W[min(j1 + round(k*(j2-j1)/(i2-i1)), j2-1)]["s"])
# trous : interpolation
for i in range(len(T)):
    if T[i] is None:
        p = next((T[j] for j in range(i-1,-1,-1) if T[j] is not None), 0.0)
        q = next((T[j] for j in range(i+1,len(T)) if T[j] is not None), p + 0.6)
        T[i] = (p + q)/2
out = [[] for _ in sentences]
for (si, tok), t in zip(S, T): out[si].append(round(float(t) + a.offset, 2))
json.dump({"offset": a.offset, "sentences": sentences, "times": out}, open(os.path.join(a.out,"times.json"),"w"), ensure_ascii=False, indent=1)
dur = float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",voix],capture_output=True,text=True).stdout)
print(f"voix {dur:.2f} s (fin de la voix dans la vidéo : {dur + a.offset:.2f} s ; finir la vidéo 1 à 2 s après)")
for s, t in zip(sentences, out): print(f"  {t}  {s}")
print("Transcription :", " ".join(w["w"] for w in W))
