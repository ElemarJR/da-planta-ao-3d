from PIL import Image
import sys
a=Image.new('RGB',(1440,9*162))
for i in range(27):
 im=Image.open(sys.argv[1]+'-'+str(i)+'.jpg')
 a.paste(im.resize((288,162)),(i%5*288,i//5*162))
a.crop((0,0,1440,972)).save('../work/sheet.jpg')
