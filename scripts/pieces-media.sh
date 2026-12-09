#!/usr/bin/env bash
# Media for the Premiere pieces (D-262): Virgil cropped to 4:5 around him (no counter, no logo), upscaled, at 23.976 fps,
# plus his audio alone, cleaned a little and levelled. Source window 6.70 s to 16.75 s of virgil-clip.mp4
# (in Tobias's cut the same words sit 37.04 s later: "trash" at 52.98 s).
#   scripts/pieces-media.sh <out dir for the audio>
set -euo pipefail
SRC=public/one-book/assets/virgil-clip.mp4
OUT=${1:-/tmp}
T0=6.70; DUR=10.05
ffmpeg -v error -y -ss $T0 -t $DUR -i $SRC -an -vf "crop=288:360:150:0,scale=840:1050:flags=lanczos,unsharp=5:5:0.7:5:5:0.0,fps=24000/1001" \
  -c:v libx264 -crf 13 -preset slow -pix_fmt yuv420p public/one-book/pieces/virgil-45.mp4
ffmpeg -v error -y -ss $T0 -t $DUR -i $SRC -vn -af "highpass=f=70,afftdn=nr=9:nf=-45,loudnorm=I=-16:TP=-1.5:LRA=8,aformat=sample_rates=48000:channel_layouts=stereo" \
  -c:a pcm_s16le "$OUT/virgil-audio.wav"
