# Efectos de sonido para los vídeos de Luminanima

Herramientas gratuitas para que los vídeos suenen profesionales (idea tomada del TikTok «Claude no oye»).

| Herramienta | Para qué | Cómo se usa aquí |
|---|---|---|
| **Earshot** (github.com/Leonxlnx/earshot, gratis, local) | Crear efectos con código (catálogo de 922 sonidos, libres de uso) y **escuchar/medir** el resultado: volumen (LUFS), picos, saturación | `pip install "earshot[measure,mcp] @ git+https://github.com/Leonxlnx/earshot"` · crear: `earshot make "a soft quick whoosh" -o kit/whoosh.wav --dur 0.8` · medir: `earshot measure video.mp4` |
| **Openverse** (openverse.org, gratis, sin clave) | Buscar grabaciones reales con licencia **CC0** (uso comercial sin atribución obligatoria) | `python3 openverse.py "card flip" carta-real 2` → descarga a `kit/` y apunta autor y fuente en `creditos.json`. La API sin registro tiene límite de peticiones: si da 429, esperar y reintentar. |
| **Real SFX** (colocar cada sonido en su fotograma) | No encontramos una herramienta pública con ese nombre; lo hace nuestro propio código | `sfxEvents()` en `social/mudos/mudos.js` pone los sonidos en los tiempos exactos de cada escena (cambios de escena, giro de carta, cierre) |

## Kit actual (`kit/`)

- `whoosh.wav` — cambio de escena (Earshot «flick/thin», 0,8 s)
- `carta.wav` — carta que se gira (Earshot «paper/card», 0,36 s)
- `sparkle.wav` — brillo al aparecer las cartas (Earshot «sparkle/burst»)
- `campana.wav` — llamada final (Earshot «magic/cast»)

## Uso

- Shorts: `VOZ=1 SFX=1 node social/mudos/mudos.js 5` → `out/mudo-05-voz-sfx.mp4`
- Antes de publicar, siempre: `earshot measure out/VIDEO.mp4` → sin «clipped samples», true peak ≤ -1 dBTP, unos -14 LUFS (estándar de TikTok, Reels y Shorts).
- La mezcla final pasa por `loudnorm I=-14 TP=-2`; los efectos van por debajo de la voz (volumen 0,35–0,8).

## Mejoras pendientes

- Cambiar `carta.wav` y `whoosh.wav` por grabaciones reales de Openverse cuando la API deje de limitar.
- Añadir los efectos también a `video/render.js` (vídeos de lotes) y a `testers.js`.
- Opcional: `earshot[listen]` (descarga ~1,1 GB de modelos) para `earshot timeline`, que comprueba si cada sonido cae justo en el corte.
