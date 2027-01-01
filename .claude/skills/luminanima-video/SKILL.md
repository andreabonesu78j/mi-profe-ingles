---
name: luminanima-video
description: Crea, revisa y publica los vídeos de Luminanima y Lumia Tarot (Shorts/Reels/TikTok verticales, vídeos de lotes, vídeo largo de YouTube) con la voz clonada de Andrea, efectos de sonido (Earshot + Openverse) y las reglas de la marca. Úsala siempre que se pida un vídeo, un Short, un guion con voz, efectos de sonido, rehacer o programar un vídeo de Luminanima, Lumia Tarot o luminanima.com.
---

# Vídeos de Luminanima

Todo vive en `luminanima/social/`. Responde siempre a la usuaria **en español**. Marca: **Luminanima** (web luminanima.com) y la app **Lumia Tarot** (nunca «Madame Luna»).

## Reglas que no se saltan

- **Créditos y dinero:** voz, montaje y efectos se hacen **gratis en local**. Cualquier cosa que gaste créditos (voz IA de vidIQ «Andrea» ~28 créditos/1000 caracteres, vídeo IA, analíticas de TikTok de 5 créditos) → di el precio y **espera un sí**.
- **Aprobación:** enseña el vídeo (SendUserFile, `display: render`) **antes de programarlo**. Un «sí, prográmalo» vale solo para ese vídeo.
- **Contenido:** el tarot es para **reflexionar, no para predecir**. Nada de testimonios inventados. En temas delicados (duelo, salud, ansiedad, dinero) añade «no sustituye ayuda profesional». Las imágenes hechas con IA se etiquetan como tales.
- **Cartas:** ilustraciones de **Pamela Colman Smith (1909), dominio público**. Ponlo en la descripción de cada vídeo. Archivos en `luminanima/luna-cards/` (`cards.json`, `img/reverso.webp`).
- **Datos personales:** nunca pongas el NIF, el teléfono, la dirección ni el correo de la usuaria en vídeos, descripciones ni peticiones a servicios externos.
- **Git:** haz commit y push a la rama de trabajo al terminar. Sin identificadores de modelo en los commits. Los `.mp4` de `out/` están en `.gitignore`: el vídeo final se guarda subiéndolo a la web.

## 1. Guion

- Vertical de 25–45 s. **Gancho en la primera frase** (pregunta o «elige una carta»), una idea por escena y el cierre «enlace en mi perfil».
- Frases cortas, fáciles de decir. Escribe los números y las webs como se pronuncian («luminanima punto com, barra Lumia»).
- Los Shorts de formato fijo se definen en `mudos/shorts-mudos.json`, con tres tipos:
  - `elige`: 3 cartas, el público elige 1, 2 o 3;
  - `lista`: un elemento por signo, elemento o número;
  - `diario`: 3 preguntas para escribir.
  - Cada uno lleva `fecha`, `producto` (imagen en `mudos/img/<producto>.jpg`), `cta`, `yt_title` y `tags`.
- La voz de cada Short está en `mudos/voz-lineas.json` (`{"n": ["frase", ...]}`, una frase por escena). La frase `"0"` es el cierre común.

## 2. Voz de Andrea (gratis, local)

- Motor: **Chatterbox** multilingüe (licencia MIT). Si falta: `pip install chatterbox-tts`.
- Voz de referencia: `mudos/out/ref.wav`, la grabación de Andrea. Nunca la sustituyas.
- Comando: `python3 mudos/voz.py mudos/out/ref.wav mudos/out/voz 5` genera `05-KK.wav`, un archivo por frase. Solo crea los que faltan: para rehacer una frase, borra su wav.
- **Comprueba siempre lo que dice** transcribiendo con faster-whisper (`pip install faster-whisper`):
  - modelo `small`, `language='es'`;
  - lee el wav con soundfile y pásalo a 16 kHz con `scipy.signal.resample_poly`, porque la lectura directa del archivo falla con esta versión de PyAV.
- Si una palabra sale mal (por ejemplo «Pulsa» → «Bulza»), reescribe la frase con otras palabras y vuelve a generar solo esa.
- Voz de IA de vidIQ: solo si la usuaria la pide y tras darle el precio.

## 3. Montaje

| Vídeo | Comando | Salida |
|---|---|---|
| Short de formato fijo | `VOZ=1 SFX=1 node mudos/mudos.js 5` | `mudos/out/mudo-05-voz-sfx.mp4` |
| Vista previa rápida | `VOZ=1 STILLS=2,9,16 node mudos/mudos.js 5` | capturas en jpg |
| Vídeo de testers de Lumia | `node mudos/testers.js` (voz: `voz_testers.py`, `voz-testers.json`) | `mudos/out/testers-lumia.mp4` |
| Vídeos de lote | `LOTE=3 node video/render.js 2` (`voces-lote03.json`, `scenes-lote03.js`) | `video/out/lote03-v2.mp4` |
| Vídeo largo de YouTube | `node mudos/largo.js` (`voz_largo.py`) | `mudos/out/calendario-lunar-2027-voz.mp4` |

- Estilo de marca:
  - fondo morado nocturno (`#2b2140` → `#140f25`) con estrellas;
  - dorado `#e2c47c` / `#d6af5b`, crema `#f4efe2`;
  - fuentes Literata (serif) y Manrope (títulos), en `luminanima/productos/fonts/`;
  - pie «LUMINANIMA.COM».
- 1080×1920 a 30 fps. Cada escena dura lo que su frase más 0,55–0,75 s.
- Comprueba el encuadre con capturas en mosaico (`montage` de ImageMagick) antes de renderizar el vídeo entero.
- Para un formato nuevo, copia la estructura de `mudos/testers.js`: reutiliza `PAGE`, `music()`, `card()`, `head()` y la mezcla de voz.
- Capturas de la app Lumia: `luminanima/lumia-app/store/capturas/*.png`.

## 4. Efectos de sonido (siempre, la usuaria prefiere con efectos)

La guía completa está en `social/sfx/LEEME.md`.

**Kit en `sfx/kit/`:**

| Archivo | Cuándo suena | Origen |
|---|---|---|
| `whoosh.wav` | cambio de escena | Earshot «flick/thin» |
| `carta.wav` | giro de carta | Earshot «paper/card» |
| `sparkle.wav` | aparición de las cartas | Earshot «sparkle/burst» |
| `campana.wav` | llamada final | Earshot «magic/cast» |

**Earshot** (gratis, local):
- Instalación: `pip install "earshot[measure,mcp] @ git+https://github.com/Leonxlnx/earshot"`.
- Crear un sonido: `earshot make "descripción en inglés" -o sfx/kit/x.wav --dur 0.8`.
- **Medir:** `earshot measure vídeo.mp4`.

**Openverse** (gratis, sin clave):
- Comando: `python3 sfx/openverse.py "card flip" carta-real 2`. Descarga solo audios **CC0** y apunta autor y fuente en `sfx/creditos.json`.
- Si la API responde 429, espera y reintenta más tarde.
- Úsalo para sonidos y música ambiental reales, **no para voces**: son grabaciones fijas, casi todas en inglés.

**Colocación:** `sfxEvents()` en `mudos/mudos.js` pone cada sonido en su tiempo:
- whoosh en cada corte;
- carta a mitad del giro (escena + 0,55 s);
- campana en la llamada final.

Los efectos van a volumen 0,35–0,8, por debajo de la voz.

**Mezcla final:** música a 0,45, voz con `loudnorm`, y todo por `loudnorm=I=-14:TP=-2` y `alimiter=limit=0.79`.

**Control obligatorio antes de publicar:** `earshot measure` debe dar:
- **sin «clipped samples»**;
- true peak ≤ −1 dBTP;
- unos −12 a −14 LUFS.

Si satura, revisa el limitador y vuelve a renderizar.

Pendiente: añadir `sfxEvents` a `video/render.js` y a `testers.js`, y sustituir la carta y el whoosh por grabaciones CC0 de Openverse.

## 5. Subir y publicar

1. **Subir el mp4 a la web** (hace falta una URL pública):
   ```
   curl -s -u x:x -X POST https://luminanima.com/wp-json/wp/v2/media \
     -H "Content-Disposition: attachment; filename=luminanima-NOMBRE.mp4" \
     -H "Content-Type: video/mp4" --data-binary @archivo.mp4
   ```
   El proxy pone la contraseña de aplicación. Devuelve `source_url`.

2. **TikTok y Facebook: vidIQ** (gratis para estas redes).
   - Sube el vídeo con `vidiq_video_upload` (parámetro `url`).
   - Crea el borrador con `vidiq_social_post_draft_create`, un destino por red:
     - TikTok: cuenta `_000Ly2WubCfRSEeotDVDIwToURisxiMNfy3`, `PUBLIC_TO_EVERYONE`, comentarios sí, música aceptada. Son los valores que Andrea aprobó; pregúntale si cambia algo.
     - Página de Facebook: `1524999430694609`.
     - Instagram: cuenta `29558476187150305` (@luminanima_oficial). Los Reels van con el mismo vídeo; los carruseles, con las fotos de producto subidas con `vidiq_upload_image`.
   - Publica con `vidiq_social_post_publish`, solo después del sí de Andrea.
   - En TikTok el vídeo puede llegar como **borrador** a la app: avisa a Andrea para que lo publique desde allí.
   - En TikTok los enlaces no son clicables: di «enlace en mi perfil».

3. **YouTube: Zapier**, nunca Composio (el YouTube por defecto de Composio es el canal Modo Leonida).
   - Canal: «Luminanima · Tarot, Rituales y Luna» (`UCvZdYRvVnjbSPONL3kNUKDw`), conexión de Zapier `0202aad3-cfae-8464-9a7c-eb216e29657e`.
   - Acción `upload_video`:
     - `privacy_status`: `"private"`, y `publish_at` con la fecha y hora (UTC) de publicación;
     - `category_id`: `"22"`; `made_for_kids`: `"false"`;
     - idioma `"es"`; `notify_subscribers`: `"true"`.
   - Después, `upload_video_thumbnail` si hay miniatura y `add_video_to_playlist`.
   - Cada subida consume tareas de Zapier: no subas de más.

4. **Colas** (la tarea programada diaria las va publicando):
   - `social/youtube-shorts.json` y `youtube-mudos.json`: fecha, `hecho`, `video_url`, título, descripción, `youtube_id`, `en_playlist`;
   - `social/primeros-comentarios.json`: el primer comentario de Facebook con el enlace al producto, que lo publica la tarea diaria. En TikTok se le da el texto a Andrea para que lo pegue;
   - `social/pines/cola-pinterest.json`.

5. **Textos:**
   - Descripción: gancho + enlace del producto (`luminanima.com/product/...`) + crédito de las cartas + 3–5 hashtags (`#tarot #tarotenespañol ...`).
   - YouTube: título con `#shorts`.

## 6. Páginas de destino

- La web está en **modo mantenimiento (LightStart)**. Una página nueva que deba ver el público hay que añadirla a las excepciones:
  - consulta con `wp_ability_lightstart_get_mode`;
  - añade el slug con `wp_ability_lightstart_set_mode` (parámetro `exclude`). **Esa lista se sustituye entera**: incluye siempre las excepciones que ya había.
- Comprueba que la página responde con 200 en una petición sin sesión y revísala con una captura en tamaño móvil.
- Ejemplo: `luminanima.com/lumia`, la página para apuntarse como tester. Los enlaces de la prueba están en `luminanima/lumia-app/store/testers.md`.
