# usage: python3 sheet.py shots|final  -> sheet.jpg / final_sheet.jpg (one row, 240x427 tiles)
import json, sys, subprocess
from PIL import Image
ts = json.load(open('episode.json')).get('shots', [2, 12, 24, 36, 48, 56]); ims = []
for t in ts:
    if sys.argv[1] == 'final':
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', 'final.mp4', '-frames:v', '1', '/tmp/_f.jpg']); ims.append(Image.open('/tmp/_f.jpg').copy())
    else: ims.append(Image.open(f'shot_{t}.jpg'))
s = Image.new('RGB', (len(ims) * 240, 427))
for i, im in enumerate(ims): s.paste(im.resize((240, 427)), (i * 240, 0))
s.save('final_sheet.jpg' if sys.argv[1] == 'final' else 'sheet.jpg', quality=85)
