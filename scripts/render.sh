#!/bin/bash
# Rendu 60 i/s puis encodage final. PAS de tmix (il dédouble les mots pendant les travellings).
# Usage : render.sh <dossier_projet> <sortie.mp4> [début_s fin_s]
#   Vidéo de plus de ~90 s : rendre par parties (une tâche de fond = 2 h maximum, ~100 images/min sur le VPS),
#   ex. render.sh p p1.mp4 0 65 ; render.sh p p2.mp4 65 130 ; ... puis concat.sh p1.mp4 p2.mp4 ... final.mp4
#   Ne pas détacher avec setsid/nohup : HyperFrames s'annule quand son parent se termine.
set -e
P=$1; OUT=$2; S=$3; E=$4; cd "$P"
HS=$HOME/.cache/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-linux-arm64/chrome-headless-shell
[ -x "$HS" ] && export HYPERFRAMES_BROWSER_PATH="$HS"     # chemin de capture optimisé
RANGE=""; [ -n "$S" ] && RANGE="--start $S --end $E"
TMPDIR=/tmp npx -y hyperframes render -o /tmp/tc16_brut_$$.mp4 --quality high --fps 60 --workers 3 --no-low-memory-mode $RANGE
ffmpeg -v error -y -i /tmp/tc16_brut_$$.mp4 -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k "$OUT" && rm -f /tmp/tc16_brut_$$.mp4
ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate -show_entries format=duration -of csv=p=0 "$OUT"
echo -n "Images noires : "; ffmpeg -v error -i "$OUT" -vf blackdetect=d=0.1:pix_th=0.04 -an -f null - 2>&1 | grep -o "black_start:[0-9.]*" || echo "aucune"
