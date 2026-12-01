#!/usr/bin/env python3
"""Música de fondo original del canal (lo-fi suave), generada por código: sin derechos de autor de terceros.

    python3 musica.py estudio/public/sfx/musica.mp3 [--semilla 1]

Bucle de 32 s a 80 BPM: piano eléctrico (Cmaj7 - Am7 - Fmaj7 - G6), bajo, bombo y charles suaves.
"""
import random
import subprocess
import sys
import tempfile

import numpy as np
import soundfile as sf

SR = 44100
BPM = 80
BEAT = 60 / BPM


def nota(m: int) -> float:
    return 440.0 * 2 ** ((m - 69) / 12)


def epiano(f: float, dur: float) -> np.ndarray:
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 2.2) * (1 - np.exp(-t * 60))
    w = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 4)
         + 0.12 * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t * 6))
    return w * env


def bombo(dur: float = 0.35) -> np.ndarray:
    t = np.arange(int(dur * SR)) / SR
    f = 110 * np.exp(-t * 18) + 45
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)


def charles(rnd: random.Random, dur: float = 0.06) -> np.ndarray:
    n = int(dur * SR)
    ruido = np.array([rnd.uniform(-1, 1) for _ in range(n)])
    ruido = ruido - np.convolve(ruido, np.ones(8) / 8, mode="same")
    return ruido * np.exp(-np.arange(n) / SR * 60)


def main() -> None:
    salida = sys.argv[1]
    semilla = int(sys.argv[sys.argv.index("--semilla") + 1]) if "--semilla" in sys.argv else 1
    rnd = random.Random(semilla)
    acordes = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 64]]  # Cmaj7 Am7 Fmaj7 G6
    bajos = [36, 33, 29, 31]
    compas = 4 * BEAT
    total = int(len(acordes) * 2 * compas * SR)
    mezcla = np.zeros(total)

    def poner(señal, t, vol):
        i = int(t * SR)
        j = min(total, i + len(señal))
        mezcla[i:j] += señal[: j - i] * vol

    for k, (ac, b) in enumerate(zip(acordes, bajos)):
        for rep in range(2):
            t0 = (k * 2 + rep) * compas
            for golpe in (0, 2.5):                      # acorde en el 1 y a contratiempo
                for j, m in enumerate(ac):
                    poner(epiano(nota(m + 12), 2.4), t0 + golpe * BEAT + j * 0.012, 0.09)
            poner(epiano(nota(b + 12), 3.0), t0, 0.16)  # bajo
            for g in range(4):
                if g in (0, 2):
                    poner(bombo(), t0 + g * BEAT, 0.35)
                for medio in (0, 0.5):
                    poner(charles(rnd), t0 + (g + medio + 0.04 * rnd.random()) * BEAT, 0.05)
    # suavizado (filtro paso bajo sencillo) y normalización
    mezcla = np.convolve(mezcla, np.ones(6) / 6, mode="same")
    mezcla = 0.8 * mezcla / np.max(np.abs(mezcla))
    estereo = np.stack([mezcla, np.roll(mezcla, 200)], axis=1)
    with tempfile.NamedTemporaryFile(suffix=".wav") as w:
        sf.write(w.name, estereo, SR)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", w.name, "-c:a", "libmp3lame", "-q:a", "4", salida], check=True)
    print(f"OK {salida} ({total / SR:.0f} s, bucle)")


if __name__ == "__main__":
    main()
