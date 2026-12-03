import json,sys
from PIL import Image, ImageEnhance
import numpy as np
D=sys.argv[1]
def grade(im):
    im=ImageEnhance.Color(im).enhance(0.82); r,g,b=im.split()
    r=r.point(lambda v:min(255,int(v*1.04+6))); b=b.point(lambda v:int(v*0.86))
    return ImageEnhance.Contrast(Image.merge('RGB',(r,g,b))).enhance(1.06)
def inner(profile, start, step, limit):
    # walk from start; find first strong dark run, return index just past it
    i=start; found=False
    while 0<=i<limit if step>0 else i>=limit:
        v=profile[i]
        if not found and v>0.55: found=True
        elif found and v<0.25: return i
        i+=step
    return None
cards=json.load(open(D+'/cards.json')); rep=[]
for c in cards:
    im=Image.open(f"{D}/raw/{c['key']}.jpg").convert('RGB'); w,h=im.size
    a=np.asarray(im.convert('L'))<90
    colp=a[int(h*.3):int(h*.7),:].mean(0); rowp=a[:,int(w*.3):int(w*.7)].mean(1)
    L=inner(colp,0,1,int(w*.15)); R=inner(colp,w-1,-1,int(w*.85))
    if c['titled']:
        B=None
        for y in range(int(h*.80),int(h*.93)):
            if rowp[y]>0.55: B=y;break
    else:
        B=inner(rowp,h-1,-1,int(h*.85))
    T=int(h*(.107 if c['key']=='Cups08' else .097 if c['key'] in ('Wands06','Cups08','Cups09','Swords06','Pents09') else .075))
    ok=all(v is not None for v in (L,R,B))
    if not ok: L,R,B=L or int(w*.06),R or int(w*.94),B or int(h*(.868 if c['titled'] else .955)); rep.append(c['key'])
    box=(L+4,T,R-4,B-4)
    art=grade(im.crop(box)); art.thumbnail((720,1400)); art.save(f"{D}/art/{c['key']}.jpg",quality=88)
print('fallback:',rep)
