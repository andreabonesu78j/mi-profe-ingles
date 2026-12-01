#!/usr/bin/env bash
# Instala las herramientas gratis del canal y descarga las voces de Piper (una sola vez por máquina).
# Uso: bash .claude/skills/video-ingles/scripts/preparar.sh
set -euo pipefail
RAIZ="$(cd "$(dirname "$0")/../../../.." && pwd)"
VOCES="$RAIZ/.cache/piper"
pip install -q piper-tts yt-dlp
mkdir -p "$VOCES"
cd "$VOCES"
for v in es_MX-claude-high en_US-amy-medium en_US-ryan-high; do
  [ -f "$v.onnx" ] || python3 -m piper.download_voices "$v"
done
echo "Listo: voces en $VOCES"
# Estudio de montaje (Remotion)
if [ -f "$RAIZ/estudio/package.json" ] && [ ! -d "$RAIZ/estudio/node_modules" ]; then
  (cd "$RAIZ/estudio" && npm ci --no-audit --no-fund)
fi
# Voces gratis con Kokoro (las mismas que usa el canal de GTA 6)
pip install -q kokoro-onnx soundfile
mkdir -p "$RAIZ/.cache/kokoro"
for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  [ -f "$RAIZ/.cache/kokoro/$f" ] || curl -sSL -o "$RAIZ/.cache/kokoro/$f" \
    "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f"
done
