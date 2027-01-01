import math, random, sys
W,H=238,408; CX,CY=W/2,H/2
def rot(x,y): return W-x, H-y   # 180° rotation
def gold_defs():
    return '''<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#9C7A34"/><stop offset=".35" stop-color="#EBD08A"/><stop offset=".55" stop-color="#C9A24D"/><stop offset=".8" stop-color="#F1DC9E"/><stop offset="1" stop-color="#8E6C2C"/></linearGradient>
<radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#3A2950"/><stop offset=".5" stop-color="#23182F"/><stop offset="1" stop-color="#110B18"/></radialGradient>
<filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .9  0 0 0 0 1  0 0 0 .07 0"/></filter>
<filter id="glow"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'''
def star4(x,y,r,w=.28):
    p=[]
    for i in range(8):
        a=i*math.pi/4-math.pi/2; rr=r if i%2==0 else r*w
        p.append(f"{x+rr*math.cos(a):.2f},{y+rr*math.sin(a):.2f}")
    return f'<polygon points="{" ".join(p)}" fill="url(#g)"/>'
def stars(seed,n,region):
    random.seed(seed); o=[]
    x0,y0,x1,y1=region
    for _ in range(n):
        x=random.uniform(x0,x1); y=random.uniform(y0,CY)
        if math.hypot(x-CX,y-CY)<100 or (y<100 and abs(x-CX)<92): continue
        r=random.choice([.6,.6,.8,1.0,1.3]); op=random.uniform(.35,.85)
        for (a,b) in [(x,y),rot(x,y)]:
            o.append(f'<circle cx="{a:.1f}" cy="{b:.1f}" r="{r}" fill="#EBD08A" opacity="{op:.2f}"/>')
    return "".join(o)
def frame():
    s='<rect x="7" y="7" width="224" height="394" rx="9" fill="none" stroke="url(#g)" stroke-width="1.6"/>'
    s+='<rect x="12" y="12" width="214" height="384" rx="6" fill="none" stroke="url(#g)" stroke-width=".5" opacity=".8"/>'
    s+='<rect x="17" y="17" width="204" height="374" rx="3" fill="none" stroke="url(#g)" stroke-width=".9"/>'
    # corner ornaments (4 corners -> symmetric)
    for sx,sy in [(1,1),(-1,1),(1,-1),(-1,-1)]:
        x=17 if sx==1 else W-17; y=17 if sy==1 else H-17
        s+=f'<path d="M{x} {y+sy*30} A30 30 0 0 {1 if sx*sy>0 else 0} {x+sx*30} {y}" fill="none" stroke="url(#g)" stroke-width=".7"/>'
        s+=f'<path d="M{x} {y+sy*22} A22 22 0 0 {1 if sx*sy>0 else 0} {x+sx*22} {y}" fill="none" stroke="url(#g)" stroke-width=".5" opacity=".7"/>'
        s+=star4(x+sx*9,y+sy*9,5)
    return s
def moon(x,y,r,phase,ang,idx):
    # phase: 0 new, 1 crescent, 2 half, 3 gibbous, 4 full ; lit side toward +x before rotation by ang
    if phase==4: return f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#g)"/>'
    if phase==0: return f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="url(#g)" stroke-width=".8"/>'
    off={1:r*.85,2:r*1.9,3:-r*.6}[phase]
    if phase==2:
        d=f'M{x} {y-r} A{r} {r} 0 0 1 {x} {y+r} Z'
        return f'<g transform="rotate({ang} {x} {y})"><circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="url(#g)" stroke-width=".6"/><path d="{d}" fill="url(#g)"/></g>'
    if phase==1:
        return (f'<mask id="m{idx}"><rect x="{x-r-1}" y="{y-r-1}" width="{2*r+2}" height="{2*r+2}" fill="#fff"/><circle cx="{x-off}" cy="{y}" r="{r}" fill="#000"/></mask>'
                f'<g transform="rotate({ang} {x} {y})"><circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="url(#g)" stroke-width=".6"/><circle cx="{x}" cy="{y}" r="{r}" fill="url(#g)" mask="url(#m{idx})"/></g>')
    # gibbous: full minus small crescent on dark side
    return (f'<mask id="m{idx}"><rect x="{x-r-1}" y="{y-r-1}" width="{2*r+2}" height="{2*r+2}" fill="#fff"/><circle cx="{x-r*1.55}" cy="{y}" r="{r}" fill="#000"/></mask>'
            f'<g transform="rotate({ang} {x} {y})"><circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="url(#g)" stroke-width=".6"/><circle cx="{x}" cy="{y}" r="{r}" fill="url(#g)" mask="url(#m{idx})"/></g>')
def mandala():
    s=''
    R=88
    s+=f'<circle cx="{CX}" cy="{CY}" r="{R+11}" fill="none" stroke="url(#g)" stroke-width=".5" opacity=".7"/>'
    s+=f'<circle cx="{CX}" cy="{CY}" r="{R-11}" fill="none" stroke="url(#g)" stroke-width=".9"/>'
    # moon phases: 12 positions, pattern symmetric under 180
    seq=[4,3,2,1,0,1]  # top..; second half = rotated copies
    for i in range(12):
        a=i*30; ar=math.radians(a-90)
        x=CX+R*math.cos(ar); y=CY+R*math.sin(ar)
        ph=seq[i%6]
        # orient lit side tangentially; second half rotated 180 automatically by angle+180
        s+=moon(round(x,2),round(y,2),6.2,ph,a,i)
    # tick ring
    for i in range(96):
        a=math.radians(i*3.75); r1=R-15; r2=r1-(4 if i%4==0 else 2)
        s+=f'<line x1="{CX+r1*math.cos(a):.2f}" y1="{CY+r1*math.sin(a):.2f}" x2="{CX+r2*math.cos(a):.2f}" y2="{CY+r2*math.sin(a):.2f}" stroke="url(#g)" stroke-width=".5"/>'
    # 8-point star from two squares
    for k in (0,45):
        pts=[]
        for j in range(4):
            a=math.radians(k+j*90+45); pts.append(f"{CX+52*math.cos(a):.2f},{CY+52*math.sin(a):.2f}")
        s+=f'<polygon points="{" ".join(pts)}" fill="none" stroke="url(#g)" stroke-width=".8"/>'
    s+=f'<circle cx="{CX}" cy="{CY}" r="37" fill="#1A1224" stroke="url(#g)" stroke-width="1"/>'
    # sun rays
    for i in range(32):
        a=math.radians(i*11.25); r1=19; r2=34 if i%2==0 else 27
        s+=f'<line x1="{CX+r1*math.cos(a):.2f}" y1="{CY+r1*math.sin(a):.2f}" x2="{CX+r2*math.cos(a):.2f}" y2="{CY+r2*math.sin(a):.2f}" stroke="url(#g)" stroke-width="{.9 if i%2==0 else .5}"/>'
    s+=f'<circle cx="{CX}" cy="{CY}" r="16" fill="url(#g)" filter="url(#glow)"/>'
    s+=f'<circle cx="{CX}" cy="{CY}" r="11" fill="none" stroke="#3A2950" stroke-width=".8"/>'
    s+=star4(CX,CY,9,.25).replace('url(#g)','#2A1F38')
    return s
def axis():
    s=''
    for (y,d) in [(42,1),(H-42,-1)]:
        s+=star4(CX,y,9)
        s+=f'<line x1="{CX}" y1="{y+d*12}" x2="{CX}" y2="{y+d*56}" stroke="#C9A24D" stroke-width=".6"/>'
        for k,yy in enumerate([y+d*22,y+d*34,y+d*46]):
            s+=f'<circle cx="{CX}" cy="{yy}" r="{1.8-k*.4}" fill="url(#g)"/>'
        s+=f'<line x1="{CX-40}" y1="{y}" x2="{CX-14}" y2="{y}" stroke="#C9A24D" stroke-width=".6"/><line x1="{CX+14}" y1="{y}" x2="{CX+40}" y2="{y}" stroke="#C9A24D" stroke-width=".6"/>'
        s+=f'<circle cx="{CX-44}" cy="{y}" r="1.6" fill="url(#g)"/><circle cx="{CX+44}" cy="{y}" r="1.6" fill="url(#g)"/>'
    return s
def back_a():
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><defs>{gold_defs()}</defs>'
      f'<rect width="{W}" height="{H}" rx="14" fill="url(#v)"/><rect width="{W}" height="{H}" rx="14" filter="url(#n)"/>'
      f'{stars(7,60,(22,22,W-22,H-22))}{frame()}{axis()}{mandala()}</svg>')
def back_b():
    # art deco sunburst
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><defs>{gold_defs()}<clipPath id="c"><rect x="17" y="17" width="204" height="374" rx="3"/></clipPath></defs>'
    s+=f'<rect width="{W}" height="{H}" rx="14" fill="#0E1A1F"/><rect width="{W}" height="{H}" rx="14" fill="url(#v)" opacity=".55"/><rect width="{W}" height="{H}" rx="14" filter="url(#n)"/>'
    s+='<g clip-path="url(#c)">'
    for i in range(72):
        a=math.radians(i*5)
        s+=f'<line x1="{CX+60*math.cos(a):.1f}" y1="{CY+60*math.sin(a):.1f}" x2="{CX+300*math.cos(a):.1f}" y2="{CY+300*math.sin(a):.1f}" stroke="url(#g)" stroke-width="{.55 if i%2 else .25}" opacity="{.55 if i%2 else .3}"/>'
    for r in (110,135,160,185,215):
        s+=f'<circle cx="{CX}" cy="{CY}" r="{r}" fill="none" stroke="url(#g)" stroke-width=".35" opacity=".35"/>'
    s+='</g>'+frame()
    # diamond lozenge
    s+=f'<polygon points="{CX},{CY-120} {CX+70},{CY} {CX},{CY+120} {CX-70},{CY}" fill="#120d19" stroke="url(#g)" stroke-width="1.2"/>'
    s+=f'<polygon points="{CX},{CY-110} {CX+62},{CY} {CX},{CY+110} {CX-62},{CY}" fill="none" stroke="url(#g)" stroke-width=".5"/>'
    # two crescents facing each other (180 symmetric)
    s+=f'<mask id="ca"><rect width="{W}" height="{H}" fill="#fff"/><circle cx="{CX}" cy="{CY-56}" r="22" fill="#000"/><circle cx="{CX}" cy="{CY+56}" r="22" fill="#000"/></mask>'
    s+=f'<circle cx="{CX}" cy="{CY-64}" r="22" fill="url(#g)" mask="url(#ca)"/><circle cx="{CX}" cy="{CY+64}" r="22" fill="url(#g)" mask="url(#ca)"/>'
    s+=f'<circle cx="{CX}" cy="{CY}" r="20" fill="none" stroke="url(#g)" stroke-width=".8"/>'+star4(CX,CY,16,.22)
    s+=star4(CX-38,CY,4)+star4(CX+38,CY,4)
    s+=axis().replace(f'y2="{42+56}"','y2="70"').replace(f'y2="{H-42-56}"',f'y2="{H-70}"')
    return s+'</svg>'
if __name__=='__main__':
  open(sys.argv[1]+'/back_a.svg','w').write(back_a())
  open(sys.argv[1]+'/back_b.svg','w').write(back_b())
