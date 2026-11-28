# Subtle UI sound effects, made locally (no licensed samples): whoosh, pop, tick, swipe, thud.
# Mixes a list of timed events into one mono WAV the length of the ad.
#   python3 scripts/sfx.py <out.wav> <total_seconds> '<json [{"at": 1.2, "kind": "pop"}, ...]>'
import json, sys, wave
import numpy as np

SR = 48000
rng = np.random.default_rng(7)


def env(n, attack, release):
    a = int(attack * SR)
    e = np.ones(n)
    if a:
        e[:a] = np.linspace(0, 1, a) ** 2
    e *= np.exp(-np.arange(n) / (release * SR))
    return e


def lowpass_sweep(x, f0, f1, f2):
    # One-pole low-pass whose cutoff rises f0→f1 then falls to f2 (a moving-air whoosh).
    n = len(x)
    half = n * 6 // 10
    cut = np.concatenate([np.geomspace(f0, f1, half), np.geomspace(f1, f2, n - half)])
    a = np.exp(-2 * np.pi * cut / SR)
    y = np.zeros(n)
    prev = 0.0
    for i in range(n):
        prev = (1 - a[i]) * x[i] + a[i] * prev
        y[i] = prev
    return y


def norm(x, db):
    return x / (np.abs(x).max() + 1e-9) * 10 ** (db / 20)


def whoosh():
    n = int(0.42 * SR)
    x = lowpass_sweep(rng.standard_normal(n), 250, 5200, 700)
    t = np.linspace(0, 1, n)
    e = np.sin(np.pi * t ** 0.8) ** 2
    return norm(x * e, -19)


def pop():
    n = int(0.09 * SR)
    t = np.arange(n) / SR
    f = 1500 * np.exp(-t * 22) + 520
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.025)
    return norm(x, -21)


def tick():
    n = int(0.03 * SR)
    t = np.arange(n) / SR
    x = np.sin(2 * np.pi * 2300 * t) * env(n, 0.001, 0.007)
    return norm(x, -27)


def swipe():
    n = int(0.2 * SR)
    x = rng.standard_normal(n)
    x = x - lowpass_sweep(x, 2500, 2500, 2500)  # high-pass
    t = np.linspace(0, 1, n)
    return norm(x * np.sin(np.pi * t) ** 3, -24)


def thud():
    n = int(0.32 * SR)
    t = np.arange(n) / SR
    body = np.sin(2 * np.pi * (75 + 40 * np.exp(-t * 30)) * t) * env(n, 0.002, 0.09)
    m = int(0.06 * SR)
    hit = np.zeros(n)
    hit[:m] = lowpass_sweep(rng.standard_normal(m), 1800, 1800, 1800) * env(m, 0.001, 0.015)
    return norm(body + 0.6 * hit / (np.abs(hit).max() + 1e-9), -13)


KINDS = {"whoosh": whoosh, "pop": pop, "tick": tick, "swipe": swipe, "thud": thud}

out, total, events = sys.argv[1], float(sys.argv[2]), json.loads(sys.argv[3])
mix = np.zeros(int(total * SR) + SR)
cache = {}
for ev in events:
    k = ev["kind"]
    if k not in cache:
        cache[k] = KINDS[k]()
    s = cache[k] * ev.get("gain", 1.0)
    i = max(0, int(ev["at"] * SR))
    mix[i : i + len(s)] += s[: len(mix) - i]
mix = mix[: int(total * SR)]
mix = np.clip(mix, -0.98, 0.98)
with wave.open(out, "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
