---
name: video-ingles
description: Produce un vídeo del canal sin cara de inglés para hispanohablantes, de principio a fin — tema, guion revisado por una persona, voces, montaje (vídeo largo 16:9 y Shorts 9:16), título, miniatura, descripción con capítulos y borrador de subida a YouTube. Usa las skills gratis yt-* y solo recurre a vidIQ (de pago) donde no hay alternativa. Usar cuando pidan "haz un vídeo / una lección / un Short sobre X", "siguiente lección", "produce el episodio N" o "sube el vídeo".
---

# Producción de vídeos — canal "Inglés para la vida real"

Convierte un tema (p. ej. "En el médico — A2") en un vídeo listo para publicar.
Antes de empezar lee `docs/01-investigacion-nicho.md` (nicho y palabras clave) y `.claude/youtube/voice.md`
(a quién hablamos, cómo hablamos y qué no prometemos).
Personajes: `characters/master-style.md` (estilo y reglas), `characters/<id>/identity.md` (Miss Maya, Leo,
Mia: aspecto, vestuario y prompt fijos) y `characters/character-voices.md` (voz de cada uno). Nunca
inventes ni cambies el aspecto o la voz de un personaje; los assets para animar están en `characters/<id>/anim/`.
Inglés del canal: americano (EE. UU.).

## Reglas que no se saltan
1. **Gratis primero.** Cada paso indica la herramienta gratuita. vidIQ cuesta créditos: úsalo solo en los
   pasos marcados 💳, di cuánto cuesta y espera el "sí" del usuario antes de gastar.
2. **Una persona aprueba el guion** antes de generar voces. Es lo que separa el canal del "contenido
   producido en masa" que YouTube desmonetiza.
3. **Nunca publiques sin aprobación explícita.** La privacidad (public/unlisted/private) la elige el usuario.
4. Cada episodio vive en `contenido/<NNN>-<slug>/` (p. ej. `contenido/003-en-el-medico/`). El audio, las
   imágenes y los MP4 no van a git (`.gitignore`); el guion, `escenas.json` y `publicacion.md` sí.
5. Los scripts de las skills `yt-*` están en `.claude/skills/yt-*/`: llámalos con esa ruta.

## Serie y límites
- La temporada está planificada en `docs/03-temporada-01.md`: respeta títulos, orden y personajes.
- **Cada episodio ≤ 2.500 caracteres de ElevenLabs** y 20 frases. Comprueba con
  `python3 .claude/skills/video-ingles/scripts/guion_a_lineas.py contenido/<ep>/guion.md` antes de pedir la
  aprobación; si se pasa, recorta la narración de Miss Maya, nunca las frases.
- Carpetas de episodio: `contenido/s01eNN-<slug>/`.

## Flujo

### 1. Tema — gratis
- Si no hay tema, usa la skill **yt-plan** con `contenido/registro.csv` (lo ya publicado) y la lista de
  situaciones de `docs/01-investigacion-nicho.md` para proponer las 3 siguientes.
- Para ver qué funciona, usa la skill **yt-viral**: `yt-dlp --flat-playlist -J --playlist-end 20
  "https://www.youtube.com/@<handle>/videos"` sobre 3-6 canales de referencia (los handles están en
  `docs/01-investigacion-nicho.md`), conviértelos a `collected.json` (`channel,title,views,url,duration`) y
  ejecuta `python3 .claude/skills/yt-viral/swipe.py collected.json --min 2.0`. Guarda los 5-10 mejores títulos en `contenido/<ep>/competencia.txt`.
- 💳 Opcional, ~5 créditos: `vidiq_keyword_research` (mode `matching_terms`, language `es`) **solo** si hace
  falta comparar volumen de búsqueda entre dos palabras clave. Es el único dato que no podemos sacar gratis.

### 2. Guion — gratis
- Usa la skill **yt-script** para el gancho: escribe 5 opciones en `ganchos.txt` y puntúalas con
  `python3 .claude/skills/yt-script/hookscore.py ganchos.txt` (adaptado al español; las 21 fórmulas siguen
  detectándose solo en inglés, así que "Unclassified" en español no es un fallo). Elige uno ≥ 55.
- Escribe `guion.md` a partir de `plantillas/guion.md`. Vocabulario según el nivel CEFR, inglés americano
  natural.
- Short: un solo bloque de 3-5 frases o un mini-diálogo de 30-60 s, con el gancho en el primer segundo.

### 3. ⛔ Revisión humana
Muestra el guion y pide al usuario que lo revise y corrija. No sigas hasta que lo apruebe; anota quién y
cuándo en la cabecera.

### 4. Voces — Kokoro (gratis, sin conexión; el mismo motor que el canal de GTA 6)
- No uses herramientas de pago (ni ElevenLabs ni vidIQ). Voces en `contenido/voces.json`: Miss Maya `ef_dora`
  (español), Leo `am_michael`, Mia `af_heart`, personal `am_eric` (inglés EE. UU.); `_lenta` = velocidad 0,75.
- `python3 .claude/skills/video-ingles/scripts/guion_a_lineas.py contenido/<ep>/guion.md` →
  `python3 .claude/skills/video-ingles/scripts/voz.py contenido/<ep>/lineas.tsv`. Los audios que ya existen no se
  regeneran: para rehacerlos, borra `audio/`.
- Presentar personajes: en el guion escribe `MAYA (con Leo): Él es Leo…` y en el vídeo salen Miss Maya y Leo con su
  nombre y su papel (`MAYA (con Maya):` para ella sola).
- Pausa de repetición: la pone el montaje (3 s tras cada frase, 4 s en "Tu turno").

### 5. Montaje — Remotion (estudio/), como la competencia
Ver `docs/04-analisis-competencia-video.md`: una ilustración por frase, cámara en movimiento, cortes, cabecera
con la frase, mini-test cada 5 frases y sonidos.
1. **Planos:** escribe `contenido/<ep>/planos.md` (tabla `| Pnn | Momento | Prompt |`, ver el del episodio 01)
   y pide al usuario que genere las ilustraciones en Google Flow con las hojas de `characters/` como
   referencia. Se guardan en `contenido/<ep>/planos/Pnn.png`. Las que falten salen como marcador provisional.
2. **Línea de tiempo:** `python3 .claude/skills/video-ingles/scripts/construir_episodio.py contenido/<ep>`
   → copia audios e imágenes a `estudio/public/<ep>/` y escribe `episodio.json` (escenas, tiempos, tests).
   Los mini-tests reutilizan los audios de las frases: no gastan caracteres.
3. **Vista previa** (opcional): `cd estudio && npx remotion studio`.
4. **Render:** `cd estudio && npx remotion render Leccion out/<ep>.mp4 --props='{"episodio":"<ep>"}'
   --browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome` (la red de este entorno no deja
   a Remotion descargar su navegador). ~2 min por cada 50 s de vídeo.
5. Música de fondo original (sin derechos de terceros): `python3 .claude/skills/video-ingles/scripts/musica.py
   estudio/public/sfx/musica.mp3` (ya generada; `construir_episodio.py` la añade sola a volumen bajo).
6. Vertical (Shorts, Reels, TikTok): misma orden con la composición `LeccionVertical`.
7. Plantilla visual: `estudio/src/Leccion.tsx` (cabecera, insignia NN/20, etiquetas Despacio/Significa/Repite,
   barra de pausa, mini-test con cuenta atrás y campanita, título inicial). Usa las skills **remotion-*** para
   cambiarla. Licencia de Remotion: gratis para equipos de hasta 3 personas.
- Shorts: usa la skill **yt-shorts** para elegir momentos y renderiza un tramo con `--frames=inicio-fin`
  en una composición vertical (por crear).
- Respaldo sin Remotion: `scripts/montar_video.py` (FFmpeg, texto sobre imagen fija).

### 6. Título, miniatura y descripción — gratis salvo la miniatura
- Título y texto de la miniatura con la skill **yt-package**: valida con
  `python3 .claude/skills/yt-package/title.py --title "..." --thumb "..."` (≤ 60 caracteres, que el título y
  la miniatura no digan lo mismo). Patrón: situación + promesa + nivel, p. ej.
  "Inglés para el MÉDICO 🩺 Frases para principiantes (A2)".
- Capítulos: comprueba `capitulos.txt` con la skill **yt-chapters** (≥ 3 capítulos, el primero 0:00, cada
  uno de ≥ 10 s).
- Descripción y etiquetas con la skill **yt-seo**, dirigidas a la búsqueda real (p. ej. "ingles basico",
  "como hablar ingles"). Incluye los capítulos y el aviso "Voces generadas con IA; guion escrito y revisado
  por nuestro equipo". Todo va a `publicacion.md`.
- Miniatura:
  - Gratis: fotograma del vídeo con texto grande, hecho con ffmpeg (`drawtext` sobre una imagen de 1280x720).
  - 💳 vidIQ (22 créditos), recomendado para los primeros vídeos, donde la miniatura pesa más:
    `vidiq_generate_thumbnail` (landscape, con `title`), siguiendo el estilo de las anteriores.

### 7. Publicación — Composio (YouTube), como el canal de GTA 6
- Cuenta de YouTube del canal de inglés en Composio: **alias "Canal de ingles"** (`youtube_pip-vagas`).
  **Nunca** publiques con la cuenta "Modo Leonida" (`youtube_stases-warded`): es el canal de GTA 6. Pasa siempre
  `account` explícito.
- Herramienta: `YOUTUBE_MULTIPART_UPLOAD_VIDEO` (título, descripción de `publicacion.md`, etiquetas, `categoryId`
  27 = Educación, `privacyStatus`). Antes de la primera subida de cada vídeo, enseña título, descripción y
  privacidad al usuario y espera su "sí". Miniatura con `YOUTUBE_UPDATE_THUMBNAIL`; lista de reproducción con
  `YOUTUBE_ADD_VIDEO_TO_PLAYLIST`.
- No publiques vídeos con imágenes provisionales ("imagen provisional") sin que el usuario lo pida expresamente.

### 8. Registro y mejora
- Añade una línea a `contenido/registro.csv`:
  `numero,slug,nivel,palabra_clave,titulo,formato,fecha_publicacion,video_id`.
- A los 7 días: pide al usuario la exportación de retención de YouTube Studio y usa la skill **yt-retention**
  con `subtitulos.srt` para ver en qué segundo se va la gente. Apunta la lección en `docs/aprendizajes.md`.
- Comentarios: skill **yt-comment**. Revisión del canal cada mes: skill **yt-audit**.

## Qué hace cada herramienta
| Necesidad | Gratis | 💳 vidIQ (solo si hace falta) |
|---|---|---|
| Qué publicar | yt-plan, yt-viral | — |
| Volumen de búsqueda | — | keyword_research (5) |
| Gancho y guion | yt-script | — |
| Voces | Piper (voz.py) | voiceover (28 por cada 1000 caracteres) |
| Imágenes | fondo liso con texto | generate_thumbnail con purpose image (22) |
| Montaje y Shorts | montar_video.py + yt-shorts | — |
| Título, SEO y capítulos | yt-package, yt-seo, yt-chapters | — |
| Miniatura | ffmpeg | generate_thumbnail (22) |
| Subida | YouTube Studio a mano | upload y borrador (0, con cuenta) |
| Análisis | yt-retention, yt-audit, yt-comment | — |
