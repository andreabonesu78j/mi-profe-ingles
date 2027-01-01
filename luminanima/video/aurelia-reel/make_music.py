"""Música ambiental original para el reel, generada con código (sin licencias de terceros).
Uso: python3 make_music.py public/ambient.wav 15
Un colchón suave (La menor add9) que respira, campanitas en la revelación de la carta y un "whoosh" de luz.
"""
import sys, wave
import numpy as np

out, dur = sys.argv[1], float(sys.argv[2])
reveals = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else [11.2]
SR = 44100
t = np.arange(int(SR * dur)) / SR
rng = np.random.default_rng(7)

def env(start, attack, release, length):
    e = np.zeros_like(t)
    a = (t >= start) & (t < start + attack)
    e[a] = (t[a] - start) / attack
    s = (t >= start + attack) & (t < start + length)
    e[s] = 1.0
    r = (t >= start + length) & (t < start + length + release)
    e[r] = 1 - (t[r] - start - length) / release
    return e

# Colchón: notas de La menor add9 con ligera desafinación (coro) y respiración lenta
pad = np.zeros_like(t)
for f in [110.0, 164.81, 220.0, 246.94, 329.63]:
    for det in (-0.6, 0.0, 0.7):
        ff = f + det
        pad += np.sin(2 * np.pi * ff * t + rng.uniform(0, 6.28)) * (0.5 if f < 200 else 0.28)
pad *= 0.55 + 0.45 * np.sin(2 * np.pi * t / 6.5) ** 2
pad *= env(0, 2.0, 2.5, dur - 2.5) / 9

# Campanitas (revelación de la carta ~ 9.6 s) en pentatónica
bells = np.zeros_like(t)
notes = []
for k, r in enumerate(reveals):
    notes += [(r, 880.0 * (1.125 ** k)), (r + 0.2, 1318.5), (r + 0.4, 1174.7 * (1.06 ** k)), (r + 0.65, 1760.0)]
notes += [(dur - 2.1, 1046.5), (dur - 1.85, 1568.0)]
for i, (st, f) in enumerate(notes):
    m = t >= st
    tt = t[m] - st
    tone = np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(2 * np.pi * f * 2.76 * tt)
    bells[m] += tone * np.exp(-tt * 2.6) * 0.16

# Whoosh de luz (ruido filtrado) antes de la revelación y al inicio
noise = rng.standard_normal(len(t))
k = 400
smooth = np.convolve(noise, np.ones(k) / k, mode='same') * 6
whoosh = smooth * (env(reveals[0] - 0.9, 0.8, 0.5, 0.9) + 0.6 * env(0.2, 1.2, 1.0, 1.2)) * 0.25

mix = pad + bells + whoosh
# eco sencillo
delay = int(SR * 0.32)
echo = np.zeros_like(mix); echo[delay:] = mix[:-delay] * 0.35
mix = mix + echo
mix *= 0.85 / np.max(np.abs(mix))
fade = np.minimum(1, (dur - t) / 1.2)
mix *= np.clip(fade, 0, 1)
stereo = np.stack([mix, np.roll(mix, 220)], axis=1)
pcm = (stereo * 32767).astype(np.int16)
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ok', out)
