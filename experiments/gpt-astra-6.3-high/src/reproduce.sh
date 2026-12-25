set -e
mkdir -p gallery ../work
node capture.mjs
for i in 0 1 2; do for j in 0 1 2; do python3 sheet.py gallery/$i-$j; cp ../work/sheet.jpg gallery/sheet-$i-$j.jpg; done; done
node test.cjs "$(cat independent.js)"
bash film.sh
