#!/bin/bash
# Mix final : voix (décalée) + bruitages (sfx.wav) + musique groove (optionnelle) -> -14 LUFS.
# Usage : mix.sh <voix.wav> <sfx.wav> <durée_s> <sortie.wav> [offset=0.5] [musique.wav] [gain_musique_dB=-10]
# Repères mesurés sur la référence : musique ~13-14 dB sous la voix dans les pauses, jamais de silence,
# plage de volume (LRA) ~3 LU. La musique et les bruitages baissent quand la voix parle (sidechain).
set -e
V=$1; S=$2; D=$3; O=$4; OFF=${5:-0.5}; M=$6; MG=${7:--10}; MS=$(python3 -c "print(int($OFF*1000))")
if [ -n "$M" ]; then
  ffmpeg -v error -y -i "$V" -i "$S" -i "$M" -filter_complex "[0:a]adelay=$MS:all=1,aformat=sample_rates=48000:channel_layouts=stereo,highpass=f=90,acompressor=threshold=-20dB:ratio=3:attack=10:release=120,loudnorm=I=-16:TP=-2,apad=whole_dur=$D,asplit=2[v][sc];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,aecho=0.85:0.5:50|100:0.15|0.08,apad=whole_dur=$D[s];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=${MG}dB,apad=whole_dur=$D[m];[s][m]amix=inputs=2:normalize=0[bed];[bed][sc]sidechaincompress=threshold=0.05:ratio=3:attack=15:release=260[bd];[v][bd]amix=inputs=2:normalize=0:duration=longest,atrim=0:$D,loudnorm=I=-14:TP=-1.5:LRA=7[o]" -map "[o]" -ar 48000 "$O"
else
  ffmpeg -v error -y -i "$V" -i "$S" -filter_complex "[0:a]adelay=$MS:all=1,aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-16:TP=-2,apad=whole_dur=$D,asplit=2[v][sc];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,aecho=0.85:0.5:50|100:0.15|0.08,apad=whole_dur=$D[s];[s][sc]sidechaincompress=threshold=0.06:ratio=2.5:attack=20:release=250[sd];[v][sd]amix=inputs=2:normalize=0:duration=longest,atrim=0:$D,loudnorm=I=-14:TP=-1.5:LRA=11[o]" -map "[o]" -ar 48000 "$O"
fi
echo -n "Loudness / LRA : "; ffmpeg -hide_banner -i "$O" -af ebur128 -f null - 2>&1 | grep -E "^\s+(I|LRA):" | tr -s ' ' | tr '\n' ' '; echo
python3 - "$O" <<'P'
import sys, subprocess, struct, math
raw = subprocess.run(["ffmpeg","-v","error","-i",sys.argv[1],"-ac","1","-ar","16000","-f","s16le","-"],capture_output=True).stdout
s = struct.unpack('<%dh' % (len(raw)//2), raw); w = 1600
lv = sorted(20*math.log10(math.sqrt(sum(x*x for x in s[i:i+w])/w)/32768+1e-9) for i in range(0, len(s)-w, w))
c, h = lv[len(lv)//10], lv[9*len(lv)//10]
print(f"Fond (10e centile) {c:.1f} dB, voix (90e) {h:.1f} dB, écart {h-c:.1f} dB (référence TC : ~13,5 ; viser 12 à 15)")
P
