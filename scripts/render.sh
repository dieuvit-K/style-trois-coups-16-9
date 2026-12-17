#!/bin/bash
# Rendu 60 i/s puis encodage final. PAS de tmix (il dédouble les mots pendant les travellings).
# Usage : render.sh <dossier_projet> <sortie.mp4>   (lancer en arrière-plan : ~30 s de rendu par seconde de vidéo)
set -e
P=$1; OUT=$2; cd "$P"
TMPDIR=/tmp npx -y hyperframes render -o /tmp/tc16_brut.mp4 --quality high --fps 60 --workers 3 --no-low-memory-mode
ffmpeg -v error -y -i /tmp/tc16_brut.mp4 -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k "$OUT"
ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate -show_entries format=duration -of csv=p=0 "$OUT"
echo -n "Images noires : "; ffmpeg -v error -i "$OUT" -vf blackdetect=d=0.1:pix_th=0.04 -an -f null - 2>&1 | grep -o "black_start:[0-9.]*" || echo "aucune"
