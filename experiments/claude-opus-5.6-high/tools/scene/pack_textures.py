"""PNG masters -> JPEG 4:4:4 (albedo) and packed normal.xy + roughness"""
import cv2,json,os,numpy as np
os.makedirs('build/tex',exist_ok=True); sf=[cv2.IMWRITE_JPEG_SAMPLING_FACTOR,cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444]
for m in json.load(open('assets_src/tex/meta.json')):
    p=f"assets_src/tex/{m['i']:02d}_{m['name']}"; a=cv2.imread(p+'.png',cv2.IMREAD_UNCHANGED); n=cv2.imread(p+'_n.png'); cv2.imwrite(f"build/tex/{m['i']}.jpg",a[...,:3],[cv2.IMWRITE_JPEG_QUALITY,91]+sf); cv2.imwrite(f"build/tex/{m['i']}_n.jpg",np.dstack([a[...,3],n[...,1],n[...,2]]),[cv2.IMWRITE_JPEG_QUALITY,92]+sf)
