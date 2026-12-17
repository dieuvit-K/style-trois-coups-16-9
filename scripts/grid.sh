#!/bin/bash
# Planche 3 colonnes d'images clés : grid.sh <dossier_projet> <planche.jpg> t1 t2 ... (lire la planche ensuite)
P=$1; OUT=$2; shift 2; SK=$(dirname "$0"); D=$(mktemp -d /tmp/tcgrid.XXXX)
timeout 400 node "$SK/snap.js" "$P" "$D" "$@" || exit 1
n=0; in=(); f=""; for t in "$@"; do in+=(-i "$D/$(printf "m_%.2f.png" $t)"); f+="[$n]scale=${TC_GW:-640}:${TC_GH:-360}[v$n];"; n=$((n+1)); done
L=""; for ((k=0;k<n;k++)); do L+="[v$k]"; done
lay=$(python3 -c "print('|'.join(f'{(i%3)*${TC_GW:-640}}_{(i//3)*${TC_GH:-360}}' for i in range($n)))")
if [ $n -eq 1 ]; then cp "$D"/m_*.png "$OUT"; else ffmpeg -v error -y "${in[@]}" -filter_complex "${f}${L}xstack=inputs=$n:layout=$lay" "$OUT"; fi
rm -rf "$D"; echo "$OUT"
