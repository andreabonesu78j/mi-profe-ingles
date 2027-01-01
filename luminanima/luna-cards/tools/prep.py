import json, sys
from PIL import Image, ImageEnhance
D=sys.argv[1]
majors=["El Loco","El Mago","La Sacerdotisa","La Emperatriz","El Emperador","El Sumo Sacerdote","Los Enamorados","El Carro","La Fuerza","El Ermitaño","La Rueda de la Fortuna","La Justicia","El Colgado","La Muerte","La Templanza","El Diablo","La Torre","La Estrella","La Luna","El Sol","El Juicio","El Mundo"]
roman=["0","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"]
suits=[("Wands","wands","Bastos"),("Cups","cups","Copas"),("Swords","swords","Espadas"),("Pents","pentacles","Oros")]
ranks=["As","Dos","Tres","Cuatro","Cinco","Seis","Siete","Ocho","Nueve","Diez","Sota","Caballo","Reina","Rey"]
import unicodedata,re
def slug(s): return re.sub(r'[^a-z0-9]+','-',unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()).strip('-')
cards=[]
for i,n in enumerate(majors): cards.append(dict(id=i,key=f"m{i:02d}",name_es=n,arcana="major",suit="none",number=i,top=roman[i],titled=True))
for si,(k,suit,es) in enumerate(suits):
    for r in range(1,15):
        cards.append(dict(id=22+si*14+r-1,key=f"{k}{r:02d}",name_es=f"{ranks[r-1]} de {es}",arcana="minor",suit=suit,number=r,
            top=(roman[r] if r<=10 else es.upper()),titled=(r==1 or r>10)))
def grade(im):
    im=ImageEnhance.Color(im).enhance(0.82)
    r,g,b=im.split()
    r=r.point(lambda v:min(255,int(v*1.04+6))); b=b.point(lambda v:int(v*0.86))
    return ImageEnhance.Contrast(Image.merge('RGB',(r,g,b))).enhance(1.06)
for c in cards:
    c['slug']=slug(c['name_es'])
    im=Image.open(f"{D}/raw/{c['key']}.jpg").convert('RGB'); w,h=im.size
    bot=0.868 if c['titled'] else 0.955
    art=grade(im.crop((int(w*.05),int(h*.075),int(w*.95),int(h*bot))))
    art.thumbnail((720,1400)); art.save(f"{D}/art/{c['key']}.jpg",quality=88)
json.dump(cards,open(f"{D}/cards.json","w"),ensure_ascii=False,indent=1)
print(len(cards), len({c['slug'] for c in cards}))
