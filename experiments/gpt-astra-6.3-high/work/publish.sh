set -e
export PATH="../work/env/bin:$PATH"
rsync -a --exclude='report.py' --exclude='fetch.py' --exclude='gallery.py' --exclude='verify-compare.mjs' --exclude='verify-release.py' --exclude='compare.py' --exclude='*.out' ../work/r16/ ./
cp regression/final-panel.jpg gallery/comparison.jpg
for i in architecture visual ux technical; do
 target=$i-release.md
 [ "$i" = technical ] && target=technical.md
 if [ -f "$i-current.md" ]; then cp "$i-current.md" "$target"; fi
done
sed -i '' 's/Day · high angle/Day · high or cutaway/g;s/Day · approach/Day · room view/g;s/Night · low angle/Night · interior/g' gallery.py
python3 gallery.py
python3 evidence.py
python3 matrix.py
zip -q -X Forma-offline.zip index.html THREE-LICENSE START.txt
unzip -t Forma-offline.zip
python3 validate.py
