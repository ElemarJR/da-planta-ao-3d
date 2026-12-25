#!/bin/sh
# needs Embree 4.3+ and Open Image Denoise 2.3+ extracted in $RT (default /opt/rt); see tools/README.md
RT=${RT:-/opt/rt}; OI=$(ls -d $RT/oidn-* | head -1)
g++ -O3 -march=native -ffast-math -std=c++17 -I$RT/include -I$OI/include -o build/baker tools/baker/baker.cpp -L$RT/lib -L$OI/lib -lembree4 -lOpenImageDenoise -ltbb -lpthread -Wl,-rpath,$RT/lib:$OI/lib
