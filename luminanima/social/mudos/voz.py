# Genera la voz de los guiones con Chatterbox multilingüe (licencia MIT), en local y gratis.
# Uso: python voz.py <ref.wav> <salida_dir> [n ...]
# Lee voz-lineas.json: {"1": ["frase", ...], ...}. Crea NN-KK.wav por frase y NN-KK.json con duraciones.
import json, os, sys, time
import torch, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS

ref, out = sys.argv[1], sys.argv[2]
which = sys.argv[3:]
os.makedirs(out, exist_ok=True)
torch.set_num_threads(os.cpu_count())
torch.manual_seed(7)
lines = json.load(open(os.path.join(os.path.dirname(__file__), 'voz-lineas.json')))
m = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
for n, frases in lines.items():
    if which and n not in which:
        continue
    for k, f in enumerate(frases):
        p = os.path.join(out, f'{int(n):02d}-{k:02d}.wav')
        if os.path.exists(p):
            continue
        t = time.time()
        wav = m.generate(f, language_id='es', audio_prompt_path=ref, exaggeration=0.5, cfg_weight=0.5, temperature=0.7)
        ta.save(p, wav, m.sr)
        print(n, k, f'{wav.shape[-1] / m.sr:.1f}s', f'({time.time() - t:.0f}s)', f[:50], flush=True)
