set -e
for m in tour controls; do
 rows=6; if [ "$m" = controls ]; then rows=5; fi
 ffprobe -v error -select_streams v -show_entries stream=duration,width,height,nb_frames -of compact "$m.mp4"
 ffmpeg -loglevel error -y -i "$m.mp4" -vf "fps=0.5,scale=256:144,tile=5x$rows" -frames:v 1 "$m-contact.jpg"
 ffmpeg -hide_banner -i "$m.mp4" -vf blackdetect=d=0.3 -an -f null - 2>&1 | tr '\r' '\n' | grep -E 'black_start|^frame=' | tail -4
done > video-check.txt
