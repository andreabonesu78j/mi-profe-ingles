"""Borra las letras falsas que dejó la IA en la foto y escribe textos de la marca.
Uso: python3 fix_photo_text.py entrada.webp fuente.ttf salida.png [--debug carpeta]
Cada zona: se detectan las letras doradas/oscuras, se rellenan con inpainting (OpenCV)
y se escribe el texto nuevo con la misma inclinación, color y suavidad.
"""
import sys, os
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter

src, font_path, out = sys.argv[1], sys.argv[2], sys.argv[3]
debug = sys.argv[5] if len(sys.argv) > 5 and sys.argv[4] == '--debug' else None
img = cv2.cvtColor(np.array(Image.open(src).convert('RGB')), cv2.COLOR_RGB2BGR)

# zona: caja (x0,y0,x1,y1) donde están las letras, modo de detección, líneas nuevas
# mode 'bright' = letras claras sobre fondo oscuro; 'dark' = letras oscuras sobre fondo claro
ZONES = [
    dict(name='cartel', rects=[(1531, 665, 76, 38, 0), (1530, 705, 90, 38, 0), (1528, 750, 70, 40, 0), (1526, 783, 136, 36, 0)], mode='bright', thr=28,
         angle=0, lines=[('TAROT', 40, 665), ('LUZ DEL', 33, 706), ('ALMA', 40, 750), ('LUMINANIMA', 21, 784)], cx=1527, box=(1458, 640, 1596, 804)),
    dict(name='libro2', fixcolor=(196, 150, 92), box=(40, 963, 175, 1000), mode='bright', thr=22, angle=1.2, lines=[('ASTROLOGÍA', 22, 982)], cx=106),
    dict(name='libro3', fixcolor=(196, 150, 92), box=(26, 1003, 212, 1042), mode='bright', thr=22, angle=1.6, lines=[('EL LIBRO DEL ALMA', 19, 1023)], cx=118),
    dict(name='libro4', fixcolor=(196, 150, 92), box=(55, 1044, 196, 1082), mode='bright', thr=22, angle=1.2, lines=[('LUMINANIMA', 21, 1063)], cx=125),
    dict(name='carta1', rects=[(484, 1791, 146, 19, -8.5)], mode='dark', thr=30, angle=-8.5, lines=[('LA SACERDOTISA', 16, 1790)], cx=483, box=(400, 1765, 566, 1815)),
    dict(name='carta2', rects=[(697, 1832, 100, 20, -7.5)], mode='dark', thr=30, angle=-7.5, lines=[('EL SOL', 21, 1831)], cx=696, box=(636, 1810, 756, 1852)),
    dict(name='carta3', rects=[(910, 1860, 112, 17, -4)], mode='dark', thr=30, angle=-4, lines=[('LOS ENAMORADOS', 14, 1860)], cx=910, box=(846, 1842, 974, 1878)),
    dict(name='cuaderno', fixcolor=(170, 128, 70), box=(1316, 1880, 1478, 1958), mode='bright', thr=26, angle=-11, lines=[('LUMINANIMA', 27, 1919)], cx=1397),
]

pil_out = None
for z in ZONES:
    x0, y0, x1, y1 = z['box']
    roi = img[y0:y1, x0:x1]
    gray = cv2.cvtColor(roi, cv2.COLOR_BGR2GRAY).astype(np.float32)
    bg = cv2.medianBlur(gray.astype(np.uint8), 21).astype(np.float32)
    diff = (gray - bg) if z['mode'] == 'bright' else (bg - gray)
    m = (diff > z['thr']).astype(np.uint8) * 255
    m = cv2.dilate(m, np.ones((5, 5), np.uint8), iterations=2)
    mask = np.zeros(img.shape[:2], np.uint8)
    mask[y0:y1, x0:x1] = m
    for (cx, cy, w, h, a) in z.get('rects', []):
        pts = cv2.boxPoints(((cx, cy), (w, h), -a)).astype(np.int32)
        cv2.fillPoly(mask, [pts], 255)
    # color de las letras originales para reutilizarlo
    pix = roi[m > 0]
    if z['mode'] == 'bright':
        sel = roi[(diff > z['thr'] * 1.4)]
        if len(sel):
            lum = sel.sum(axis=1); top = sel[lum >= np.percentile(lum, 80)]
            color = tuple(int(c) for c in np.median(top, axis=0)[::-1])
        else:
            color = (200, 160, 90)
    else:
        sel = roi[(diff > z['thr'] * 1.4)]
        color = tuple(int(c) for c in np.median(sel, axis=0)[::-1]) if len(sel) else (60, 45, 30)
    z['color'] = z.get('fixcolor', color)
    if z['mode'] == 'dark':
        # cartas: placa color crema con la luz de la foto, sin manchas de inpainting
        for (cx, cy, w, h, a) in z['rects']:
            pts = cv2.boxPoints(((cx, cy), (w, h), -a)).astype(np.int32)
            plate = np.zeros(img.shape[:2], np.uint8); cv2.fillPoly(plate, [pts], 255)
            ring = cv2.dilate(plate, np.ones((9, 9), np.uint8)) - plate
            px = img[ring > 0].astype(np.float32); lum = px.sum(axis=1)
            cream = np.median(px[lum >= np.percentile(lum, 55)], axis=0)
            fill = img.copy(); fill[plate > 0] = cream
            soft = cv2.GaussianBlur(plate, (7, 7), 0).astype(np.float32)[..., None] / 255
            img = (img * (1 - soft) + fill * soft).astype(np.uint8)
    else:
        img = cv2.inpaint(img, mask, 6, cv2.INPAINT_TELEA)
    if debug:
        cv2.imwrite(os.path.join(debug, f"mask_{z['name']}.png"), mask[y0 - 10:y1 + 10, x0 - 10:x1 + 10])

base = Image.fromarray(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
for z in ZONES:
    layer = Image.new('RGBA', base.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for text, size, cy in z['lines']:
        f = ImageFont.truetype(font_path, size)
        w = d.textlength(text, font=f)
        d.text((z['cx'] - w / 2, cy), text, font=f, fill=z['color'] + (235,), anchor='lm')
    x0, y0, x1, y1 = z['box']
    pad = 40
    crop = layer.crop((x0 - pad, y0 - pad, x1 + pad, y1 + pad)).rotate(z['angle'], resample=Image.BICUBIC, center=((x1 - x0) / 2 + pad, (y1 - y0) / 2 + pad))
    crop = crop.filter(ImageFilter.GaussianBlur(0.7))
    layer2 = Image.new('RGBA', base.size, (0, 0, 0, 0))
    layer2.paste(crop, (x0 - pad, y0 - pad))
    base = Image.alpha_composite(base.convert('RGBA'), layer2)

# un poco de grano para que el texto nuevo no se vea "pegado"
arr = np.array(base.convert('RGB')).astype(np.int16)
noise = np.zeros(arr.shape)
rng = np.random.default_rng(3)
for z in ZONES:
    x0, y0, x1, y1 = z['box']
    noise[y0:y1, x0:x1] = rng.normal(0, 2.2, (y1 - y0, x1 - x0, 3))
Image.fromarray(np.clip(arr + noise, 0, 255).astype(np.uint8)).save(out)
print('ok', out, [(z['name'], z['color']) for z in ZONES])
