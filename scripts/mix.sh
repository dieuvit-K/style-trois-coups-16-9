#!/bin/bash
# Mix final : voix (décalée) + nappe/bruitages (sfx.wav du moteur) -> assets/mix.wav à -14 LUFS, puis mesures.
# Usage : mix.sh <voix.wav> <sfx.wav> <durée_s> <sortie.wav> [offset=0.5]
set -e
V=$1; S=$2; D=$3; O=$4; OFF=${5:-0.5}; MS=$(python3 -c "print(int($OFF*1000))")
ffmpeg -v error -y -i "$V" -i "$S" -filter_complex "[0:a]adelay=$MS:all=1,aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-16:TP=-2,apad=whole_dur=$D,asplit=2[v][sc];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,aecho=0.85:0.5:50|100:0.15|0.08,apad=whole_dur=$D[s];[s][sc]sidechaincompress=threshold=0.06:ratio=2.5:attack=20:release=250[sd];[v][sd]amix=inputs=2:normalize=0:duration=longest,atrim=0:$D,loudnorm=I=-14:TP=-1.5:LRA=11[o]" -map "[o]" -ar 48000 "$O"
echo -n "Loudness : "; ffmpeg -hide_banner -i "$O" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
echo "Contrôle : niveau moyen entre deux phrases doit être 10 à 12 dB sous celui d'une phrase (volumedetect sur 0,5 s)."
