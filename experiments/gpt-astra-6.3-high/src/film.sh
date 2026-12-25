set -e
mkdir -p ../work
node capture.mjs movie
ffmpeg -loglevel error -y -framerate 30 -i ../work/f%d.jpg -pix_fmt yuv420p -c:v h264_videotoolbox -b:v 12M -movflags +faststart tour.mp4
