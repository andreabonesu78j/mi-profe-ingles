import sys, math
sys.path.insert(0, sys.argv[2])
import gen
W,H,CX,CY=gen.W,gen.H,gen.CX,gen.CY
def head():
    s=gen.star4(CX,34,7)
    for d in (-1,1):
        s+=f'<line x1="{CX+d*13}" y1="34" x2="{CX+d*62}" y2="34" stroke="#C9A24D" stroke-width=".5"/>'
        s+=f'<circle cx="{CX+d*66}" cy="34" r="1.3" fill="url(#g)"/>'
    s+=(f'<text x="{CX}" y="60" text-anchor="middle" font-family="Cormorant" font-weight="400" font-size="12.5" '
        f'letter-spacing="5.5" fill="url(#g)">LUMIA TAROT</text>')
    s+=f'<line x1="{CX-26}" y1="69" x2="{CX+26}" y2="69" stroke="#C9A24D" stroke-width=".4"/>'
    s+=f'<circle cx="{CX}" cy="69" r="1.6" fill="url(#g)"/>'
    s+=(f'<text x="{CX}" y="82" text-anchor="middle" font-family="Cormorant" font-weight="600" font-size="6.4" '
        f'letter-spacing="2.2" fill="url(#g)" opacity=".9">DE LUMINANIMA.COM</text>')
    s+=f'<circle cx="{CX}" cy="92" r=".9" fill="url(#g)"/>'
    return s
svg=(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="100%" height="100%"><defs>{gen.gold_defs()}</defs>'
 f'<rect width="{W}" height="{H}" rx="14" fill="url(#v)"/><rect width="{W}" height="{H}" rx="14" filter="url(#n)"/>'
 f'{gen.stars(7,60,(22,22,W-22,H-22))}{gen.frame()}{head()}<g transform="rotate(180 {CX} {CY})">{head()}</g>{gen.mandala()}</svg>')
open(sys.argv[1],'w').write(svg)
