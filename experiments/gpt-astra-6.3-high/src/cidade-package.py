from pathlib import Path
import hashlib,json,subprocess,re,zipfile
sha=hashlib.sha256(Path('index.html').read_bytes()).hexdigest()
for f in ['views','cidade']:
 d=json.loads(Path(f+'.json').read_text())
 assert d['sha256']==sha and not d['errors'] and not any(s['blocked'] for s in d['shots'])
assert sum(s['frames'] for s in d['shots'])==750
stream=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json','cidade.mp4']))['streams'][0]
assert stream['width']==1920 and stream['height']==1080 and int(stream['nb_frames'])==750
assert float(stream['duration'])==25.
checks=subprocess.run(['ffmpeg','-hide_banner','-i','cidade.mp4','-vf','blackdetect=d=0.1','-an','-f','null','-'],capture_output=True,check=True)
assert b'black_start:' not in checks.stderr
html=Path('vistas.html').read_text()
for name in ['gallery.html','compare.html']:html=re.sub(f'<a href="{name}">[^<]+</a>','',html)
files=['index.html','THREE-LICENSE','START.txt','cidade.mp4',*[str(p) for p in Path('views').glob('*.jpg')]]
assert len(files)==16
with zipfile.ZipFile('Forma-Cidade.zip','w',zipfile.ZIP_DEFLATED) as z:
 for name in files:z.write(name)
 z.writestr('vistas.html',html)
with zipfile.ZipFile('Forma-Cidade.zip') as z:
 assert z.testzip() is None
 assert all(z.read(name)==Path(name).read_bytes() for name in files)
 for href in re.findall('href="([^"]+)"',html):assert href in files
print('Forma-Cidade.zip verified. 12 images, 25 seconds of video, offline model',sha)
