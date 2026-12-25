#!/bin/sh
# run from project root: sh tools/whitebox/build_and_run.sh
set -e
mkdir -p build evidence/whitebox
g++ -O3 -march=native -std=c++17 -fopenmp -o build/whitebox tools/whitebox/whitebox.cpp
python3 tools/whitebox/export_whitebox.py build/whitebox_scene.txt
./build/whitebox build/whitebox_scene.txt evidence/whitebox
python3 - <<'P'
import cv2,glob,os
for f in glob.glob('evidence/whitebox/*.ppm'): cv2.imwrite(f[:-3]+'png',cv2.imread(f)); os.remove(f)
P
