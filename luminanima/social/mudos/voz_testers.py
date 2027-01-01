# Voz del vídeo de testers de Lumia Tarot (Chatterbox, local y gratis, con la voz de referencia de Andrea).
import json, os, sys, torch, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
d = os.path.dirname(os.path.abspath(__file__))
out = os.path.join(d, 'out', 'voz-testers'); os.makedirs(out, exist_ok=True)
torch.set_num_threads(os.cpu_count()); torch.manual_seed(7)
m = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
for k, f in enumerate(json.load(open(os.path.join(d, 'voz-testers.json')))['t']):
    p = os.path.join(out, f'{k:02d}.wav')
    if os.path.exists(p): continue
    wav = m.generate(f, language_id='es', audio_prompt_path=os.path.join(d, 'out', 'ref.wav'), exaggeration=0.5, cfg_weight=0.5, temperature=0.7)
    ta.save(p, wav, m.sr); print(k, f'{wav.shape[-1]/m.sr:.1f}s', flush=True)
