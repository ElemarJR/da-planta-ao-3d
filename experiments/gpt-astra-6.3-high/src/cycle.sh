set -e
node build.mjs
mkdir -p regression ../work
node benchmark.mjs benchmark-release.json > ../work/benchlog16 &
pid=$!
node gate1.cjs > regression/connectivity.txt
cp gate1.json audit-{kitchen,lifts,overview,spa,west}.jpg regression/
node test.cjs "$(cat ux-access.js)" > regression/access.txt
node ux.cjs regression/final > regression/trace.txt &
ux=$!
node technical-check.mjs > technical-check-release.json
node check-switch.mjs > switch-release.json &
sw=$!
node capture.mjs
for i in 0 1 2; do for j in 0 1 2; do python3 sheet.py gallery/$i-$j; cp ../work/sheet.jpg gallery/sheet-$i-$j.jpg; done; done
node test.cjs "$(cat independent.js)"
node test.cjs "$(cat motion-check.js)"
wait $ux; wait $sw
node demo.mjs &
dem=$!
bash film.sh
wait $dem
bash videos.sh
node test.cjs "$(cat quality.js)" > regression/quality.txt
node check-retention.mjs > retention.json
wait $pid
node report-performance.mjs benchmark-release.json > performance-release.md
