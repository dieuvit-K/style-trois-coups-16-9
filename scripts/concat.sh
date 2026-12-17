#!/bin/bash
# Recolle des parties rendues séparément : concat.sh p1.mp4 p2.mp4 [...] sortie.mp4 (réencode, sans saut de son)
OUT="${@: -1}"; L=$(mktemp); for f in "${@:1:$#-1}"; do echo "file '$(realpath "$f")'" >> $L; done
ffmpeg -v error -y -f concat -safe 0 -i $L -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k "$OUT" && rm -f $L
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
