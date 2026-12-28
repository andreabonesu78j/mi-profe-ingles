# Narración del vídeo largo: una frase por archivo (SS-KK.wav), con control de Whisper y hasta 4 intentos.
import json, os, re, sys, difflib, unicodedata
import torch, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
from faster_whisper import WhisperModel
ref, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
S = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voz-largo.json')))
norm = lambda s: re.sub(r'[^a-z ]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode()).replace('h', '').replace('j', 'g').replace('v', 'b')
torch.set_num_threads(os.cpu_count())
M = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
W = WhisperModel('small', device='cpu', compute_type='int8')
NUMS = 'dos mil veintisiete'
def score(text, p):
    seg, _ = W.transcribe(p, language='es', initial_prompt='Calendario lunar dos mil veintisiete. Luna nueva, luna llena, eclipse, Mercurio retrógrado.')
    t = ' '.join(s.text for s in seg)
    t = re.sub(r'\d+', '', t)
    a = norm(re.sub(r'\b(dos mil veintisiete|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|dieciséis|diecisiete|dieciocho|diecinueve|veinte|veintiuno|veintidós|veintitrés|veinticuatro|veinticinco|veintiséis|veintisiete|veintiocho|veintinueve|treinta|y)\b', '', text)).split()
    b = norm(re.sub(r'\b(y)\b', '', t)).split()
    return difflib.SequenceMatcher(None, a, b).ratio(), t
for i, seg in enumerate(S):
    for k, text in enumerate(seg):
        p = os.path.join(out, f'{i:02d}-{k:02d}.wav')
        if os.path.exists(p): continue
        best = (-1, None)
        for seed in (7, 11, 23, 37):
            torch.manual_seed(seed)
            wav = M.generate(text, language_id='es', audio_prompt_path=ref, exaggeration=0.45, cfg_weight=0.55, temperature=0.65)
            tmp = p + f'.{seed}.wav'; ta.save(tmp, wav, M.sr)
            s, t = score(text, tmp)
            if s > best[0]: best = (s, tmp)
            if s >= 0.9: break
        os.replace(best[1], p)
        for f in os.listdir(out):
            if f.startswith(os.path.basename(p) + '.'): os.remove(os.path.join(out, f))
        print(i, k, f'{best[0]:.2f}', text[:60], flush=True)
