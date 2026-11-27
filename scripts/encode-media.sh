#!/usr/bin/env bash
set -euo pipefail

usage() {
  echo "Usage: $0 <input-video> <slot-name> [--mute] [--captions]" >&2
  exit 2
}

[[ $# -ge 2 ]] || usage
input=$1
slot=$2
shift 2

case "$slot" in
  hero-hydroseed|drill-pass|broadcast|crimper|hydromulch|pedro-established|what-we-do) ;;
  *) echo "Invalid media slot: $slot" >&2; usage ;;
esac

mp4_audio=(-map '0:a:0?' -c:a aac -b:a 128k)
webm_audio=(-map '0:a:0?' -c:a libopus -b:a 96k)
captions=false
for flag in "$@"; do
  case "$flag" in
    --mute) mp4_audio=(-an); webm_audio=(-an) ;;
    --captions) captions=true ;;
    *) usage ;;
  esac
done

command -v ffmpeg >/dev/null || { echo 'ffmpeg is required to encode media.' >&2; exit 1; }
[[ -f "$input" ]] || { echo "Input video not found: $input" >&2; exit 1; }

root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)
output=$root/public/media
mkdir -p -- "$output"
temp=$(mktemp -d "$output/.encode-$slot.XXXXXXXX")
trap 'rm -rf -- "$temp"' EXIT

# Keep the aspect ratio and use even dimensions for 4:2:0 encoding.
scale="scale='max(2,trunc(min(iw,1920)/2)*2)':-2"
ffmpeg=(ffmpeg -hide_banner -loglevel error -nostdin)
"${ffmpeg[@]}" -i "$input" -map 0:v:0 -vf "$scale" "${mp4_audio[@]}" \
  -c:v libx264 -pix_fmt yuv420p -crf 23 -movflags +faststart "$temp/$slot.mp4"
"${ffmpeg[@]}" -i "$input" -map 0:v:0 -vf "$scale" "${webm_audio[@]}" \
  -c:v libvpx-vp9 -pix_fmt yuv420p -crf 32 -b:v 0 "$temp/$slot.webm"
"${ffmpeg[@]}" -ss 1 -i "$temp/$slot.mp4" -frames:v 1 -q:v 4 "$temp/$slot-poster.jpg"
if [[ ! -s "$temp/$slot-poster.jpg" ]]; then
  "${ffmpeg[@]}" -y -i "$temp/$slot.mp4" -frames:v 1 -q:v 4 "$temp/$slot-poster.jpg"
fi

files=("$slot.mp4" "$slot.webm" "$slot-poster.jpg")
for file in "${files[@]}"; do
  mv -f -- "$temp/$file" "$output/$file"
done

if "$captions"; then
  cat > "$temp/$slot.vtt" <<'VTT'
WEBVTT

00:00:00.000 --> 00:00:01.000
[PLACEHOLDER]
VTT
  if ! ln -T -- "$temp/$slot.vtt" "$output/$slot.vtt" 2>/dev/null; then
    if [[ ! -e "$output/$slot.vtt" && ! -L "$output/$slot.vtt" ]]; then
      echo "Could not create $output/$slot.vtt" >&2
      exit 1
    fi
    echo "Kept existing $slot.vtt"
  fi
  files+=("$slot.vtt")
fi

for file in "${files[@]}"; do
  printf '%s  %s bytes\n' "$file" "$(wc -c < "$output/$file")"
done
