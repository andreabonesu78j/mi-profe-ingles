# Rehace frases mal pronunciadas: hasta 4 intentos con otra semilla y se queda la que Whisper entiende mejor.
# Uso: python voz_rehacer.py ref.wav voz NN-KK [NN-KK ...]
import json, os, re, sys, difflib, unicodedata
import torch, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
from faster_whisper import WhisperModel

ref, out, ids = sys.argv[1], sys.argv[2], sys.argv[3:]
L = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voz-lineas.json')))
NUM = {'1': 'uno', '2': 'dos', '3': 'tres', '4': 'cuatro', '5': 'cinco', '6': 'seis', '7': 'siete', '8': 'ocho', '9': 'nueve', '10': 'diez', '20': 'veinte'}
norm = lambda s: re.sub(r'[^a-z0-9 ]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode()).replace('h', '').replace('j', 'g')
def score(text, wavp):
    seg, _ = W.transcribe(wavp, language='es')
    t = ' '.join(NUM.get(w, w) for w in norm(' '.join(s.text for s in seg)).split())
    return difflib.SequenceMatcher(None, norm(text).split(), t.split()).ratio(), t
torch.set_num_threads(os.cpu_count())
M = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
W = WhisperModel('small', device='cpu', compute_type='int8')
for i in ids:
    n, k = i.split('-'); text = L[str(int(n))][int(k)]
    p = os.path.join(out, f'{i}.wav'); best = (score(text, p)[0], None)
    for seed in (11, 23, 37, 51):
        if best[0] >= 0.95: break
        torch.manual_seed(seed)
        wav = M.generate(text, language_id='es', audio_prompt_path=ref, exaggeration=0.45, cfg_weight=0.6, temperature=0.6)
        tmp = p + f'.{seed}.wav'; ta.save(tmp, wav, M.sr)
        s, t = score(text, tmp)
        print(i, seed, f'{s:.2f}', t, flush=True)
        if s > best[0]:
            best = (s, tmp)
    if best[1]: os.replace(best[1], p)
    for f in os.listdir(out):
        if f.startswith(i + '.wav.'): os.remove(os.path.join(out, f))
    print('==>', i, f'{best[0]:.2f}', flush=True)
