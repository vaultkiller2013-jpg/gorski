# Makes every sound effect in the game from scratch (original audio, no samples).
# Usage: python3 make_sfx.py out_dir   (needs numpy, scipy and ffmpeg)
import sys, os, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve, butter, sosfilt
SR = 44100; rng = np.random.default_rng(7); OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
T = lambda d: np.arange(int(d * SR)) / SR
def sweep(f): return np.sin(2 * np.pi * np.cumsum(f) / SR)
def saw(f): p = np.cumsum(f) / SR; return 2 * (p % 1) - 1
def curve(t, *pts): x, y = zip(*pts); return np.interp(t, x, y)
def ecurve(t, *pts): x, y = zip(*pts); return np.exp(np.interp(t, x, np.log(y)))
def drive(x, g): return np.tanh(x * g) / np.tanh(g)
def hp(x, f): return sosfilt(butter(2, f, 'hp', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'lp', fs=SR, output='sos'), x)
def norm(x, p=.9): return x / np.max(np.abs(x)) * p
def fit(x, n): return x[:n] if len(x) >= n else np.pad(x, (0, n - len(x)))
def shaped(d, gain, N=1024):
    """Noise whose spectrum moves over time: gain(t, f) sets loudness per moment and frequency."""
    n = int(d * SR); H = N // 4; w = np.hanning(N); out = np.zeros(n + 2 * N); f = np.fft.rfftfreq(N, 1 / SR)
    for i in range(0, n + N, H):
        s = gain(max(0, (i - N / 2) / SR), f) * np.exp(2j * np.pi * rng.random(len(f)))
        out[i:i + N] += np.fft.irfft(s) * w
    return out[N // 2:N // 2 + n] * np.sqrt(N) * .6
def band(f, c, w): return np.exp(-(np.log2(np.maximum(f, 1) / c) / w) ** 2)      # w in octaves
def room(x, sec, wet, dark=3500, pre=.012):
    t = T(sec); ir = lp(rng.standard_normal(len(t)), dark) * np.exp(-6.9 * t / sec); ir /= np.sqrt(np.sum(ir ** 2))
    y = fftconvolve(x, ir); y = np.pad(y, (int(pre * SR), 0)); return np.pad(x, (0, len(y) - len(x))) + wet * y
def crackle(d, rate, lo=1500, hi=7000, ln=.012):
    n = int(d * SR); y = np.zeros(n + SR // 4); t = T(ln)
    for a in np.flatnonzero(rng.random(n) < (rate(T(d)) / SR)):
        f0 = np.exp(rng.uniform(np.log(lo), np.log(hi))); g = (rng.standard_normal(len(t)) * .6 + np.sin(2 * np.pi * f0 * t * (1 - 8 * t))) * np.exp(-t / (ln * rng.uniform(.1, .35)))
        y[a:a + len(t)] += g * rng.uniform(.2, 1) ** 2
    return y[:n]
def fade(x, a=.004, b=.03):
    x = x.copy(); i, o = int(a * SR), int(b * SR); x[:i] *= np.linspace(0, 1, i); x[-o:] *= np.linspace(1, 0, o) ** 2; return x
def loop(x, xf=.5):
    n = int(xf * SR); h, t = x[:n], x[-n:]; k = np.linspace(0, np.pi / 2, n); return np.concatenate([t * np.cos(k) + h * np.sin(k), x[n:-n]])
def save(name, x, looped=False, peak=.9):
    x = norm(x, peak) if looped else fade(norm(x, peak), .002, min(.15, .1 * x.shape[-1] / SR)) if x.ndim == 1 else np.stack([fade(c, .002, .3) for c in norm(x, peak)])
    p = f'{OUT}/{name}.wav'; wavfile.write(p, SR, (x.T * 32767).astype(np.int16))
    if not looped:   # one-shots as mp3; loops stay wav so they have no gap
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p, '-b:a', '128k', p[:-3] + 'mp3'], check=True); os.remove(p)

# ---------------- Lapis Blue: cold, hollow, everything rushes inward ----------------
# gathering: a wind that keeps circling, over a low beating drone
d = 4.5; t = T(d); sp = 2 * np.pi * 2                          # two loops a second, like the hands
x = shaped(d, lambda s, f: band(f, 420 * 2 ** (.8 * np.sin(sp * s)), .45) * (.6 + .4 * np.sin(sp * s + 1)) + .25 * band(f, 3200 * 2 ** (.5 * np.sin(sp * s + 2)), .3)) * 1.3
x += .15 * np.sin(2 * np.pi * 58 * t) + .14 * np.sin(2 * np.pi * 61.5 * t) + .12 * np.sin(2 * np.pi * 116 * t) + .12 * np.sin(2 * np.pi * 174 * t + 2.5 * np.sin(2 * np.pi * 4 * t))
save('blue_gather', loop(x), True, .8)

# forms: air sucked in, a beat of nothing, then a deep "voom" with a glassy ring
a = 0.42; t = T(a); suck = shaped(a, lambda s, f: band(f, 250 * 2 ** (4.2 * s / a), .7) * (s / a) ** 2.2) * 2.2
d = 1.5; t = T(d); hit = drive(sweep(ecurve(t, (0, 190), (.09, 62), (d, 38))) * np.exp(-t * 3.2), 3) * 1.1
hit = hit * .8 + .45 * drive(sweep(ecurve(t, (0, 520), (.1, 190), (d, 120))) * np.exp(-t * 5), 3)
hit += .30 * sum(np.sin(2 * np.pi * f * t + 1.5 * np.sin(2 * np.pi * 5.5 * t)) * np.exp(-t * k) for f, k in [(523, 4), (788, 5), (1244, 7), (1977, 10)]) + shaped(d, lambda s, f: band(f, 900, 1.4) * np.exp(-s * 16)) * 2
save('blue_form', room(np.concatenate([suck, np.zeros(int(.018 * SR)), hit]), 1.6, .35))

# grabbed: short electric bite
d = .32; t = T(d); save('blue_grab', room(drive(sweep(ecurve(t, (0, 900), (.06, 170), (d, 95))) * np.exp(-t * 15), 4) * .8 + crackle(d, lambda q: 220 * np.exp(-q * 9)) * .7, .5, .25))

# thrown: heavy whoosh that drops in pitch as it leaves
d = .95; t = T(d); e = curve(t, (0, 0), (.07, 1), (.3, .55), (d, 0)) ** 1.4
x = shaped(d, lambda s, f: band(f, 2100 * 2 ** (-2.9 * s / d), .6) + .5 * band(f, 5200 * 2 ** (-2 * s / d), .35)) * e * 2.4 + drive(saw(ecurve(t, (0, 210), (d, 48))), 1.5) * e * .22
save('blue_throw', room(lp(x, 7500), 1.0, .3))

# pulling: a roaring vortex that gulps in time with the rings (every 0.42 s)
g = .42; d = g * 10 + .5; t = T(d); ph = (t % g) / g; pump = .45 + .55 * ph ** 2.2
x = shaped(d, lambda s, f: (band(f, 130, .8) * 1.5 + band(f, 340 * 2 ** (1.7 * ((s % g) / g)), .5) + .35 * band(f, 2300 * 2 ** (.9 * ((s % g) / g)), .4))) * pump * 1.7
sub = drive(.6 * np.sin(2 * np.pi * 42 * t) + .5 * np.sin(2 * np.pi * 44.4 * t) + .35 * np.sin(2 * np.pi * 85 * t + 3 * ph), 2) * (.55 + .45 * ph)
save('blue_pull', loop(drive(x * 1.35 + sub * .38 + crackle(d, lambda q: 7 + 0 * q, 900, 4000) * .3, 1.3), .5), True, .85)

# ends: collapses to a point, then a hollow boom
a = .3; suck = shaped(a, lambda s, f: band(f, 180 * 2 ** (4.6 * s / a), .8) * (s / a) ** 1.6) * 2.4
d = 1.4; t = T(d); boom = drive(sweep(ecurve(t, (0, 150), (.12, 48), (d, 27))) * np.exp(-t * 2.8), 3.2) * .8 + .5 * drive(sweep(ecurve(t, (0, 480), (.12, 160), (d, 90))) * np.exp(-t * 4), 3) + shaped(d, lambda s, f: band(f, 520 * np.exp(-s * 2.5), 1.3) * np.exp(-s * 5)) * 1.8
save('blue_end', room(np.concatenate([suck, np.zeros(int(.03 * SR)), boom]), 2.0, .4, 2200))

# ---------------- Reversal Red: hot, tight, pressure building outward ----------------
# charge, exactly 2.4 s: rising whine, faster and faster pulses, crackle, then a held breath
d = 2.4; t = T(d); k = t / d; wh = ecurve(t, (0, 165), (1.5, 620), (d, 1760))
rate = curve(t, (0, 2.4), (d, 15)); beat = np.cumsum(rate) / SR % 1; pulse = .35 + .65 * (1 - beat) ** 1.8
x = drive(.45 * sweep(wh) + .32 * saw(wh * 1.007) + .28 * saw(wh * .5) + .18 * sweep(wh * 2.99), 1.8) * (.12 + .5 * k ** 1.3)
x = lp(x, 6500) * pulse + shaped(d, lambda s, f: band(f, 700 * 2 ** (2.3 * s / d), .7) * (.12 + (s / d) ** 1.6)) * 1.3 * pulse
x += drive(np.sin(2 * np.pi * np.cumsum(ecurve(t, (0, 46), (d, 88))) / SR), 2.2) * (.15 + .5 * k) * (.6 + .4 * pulse) + crackle(d, lambda q: 6 + 130 * (q / d) ** 2) * (.25 + .7 * k)
x *= curve(t, (0, 0), (.08, 1), (d - .11, 1), (d - .085, .04), (d, .02))
save('red_charge', x)

# burst: crack, sub drop, tearing roar, debris, long rolling tail. Stereo so it surrounds you
d = 3.2; t = T(d); ch = []
crack = shaped(.05, lambda s, f: (f > 300) * np.exp(-s * 70.), 256) * 4
subs = drive(sweep(ecurve(t, (0, 230), (.07, 78), (.6, 34), (d, 22))) * np.exp(-t * 1.9), 4.5)
for side in (0, 1):
    roar = shaped(d, lambda s, f: (band(f, 1500 * np.exp(-s * 2.4) + 95, 1.7)) * (np.exp(-s * 3.1) + .16 * np.exp(-s * 1.1))) * 3.6
    roar *= 1 + .55 * lp(rng.standard_normal(len(t)), 28) * 14
    tear = drive(saw(ecurve(t, (0, 900), (.35, 90), (d, 40))) * np.exp(-t * 7), 3) * .3
    deb = crackle(d, lambda q: 95 * np.exp(-((q - .45) / .5) ** 2) + 12 * (q > .3) * np.exp(-q), 300, 3200, .03) * .5
    y = drive(fit(crack, len(t)) * .9 + roar * 1.3 + tear, 1.7) + subs * .62 + .5 * drive(sweep(ecurve(t, (0, 640), (.1, 210), (.7, 95), (d, 60))) * np.exp(-t * 2.6), 4) + deb
    ch.append(room(y, 3.0, .5, 1900, .02 + .011 * side)[:int(4.6 * SR)])
save('red_burst', np.stack(ch) * np.exp(-np.maximum(0, T(4.6) - 2.5) * 1.6), peak=.88)

# let go too early: the charge fizzles
d = .5; t = T(d); save('red_fizzle', room(sweep(ecurve(t, (0, 700), (d, 90))) * np.exp(-t * 8) * .5 + crackle(d, lambda q: 160 * np.exp(-q * 6)) + shaped(d, lambda s, f: band(f, 2600 * np.exp(-s * 4), .8) * np.exp(-s * 9)), .7, .3))
# Red hits Blue: two forces scraping off each other
d = 1.1; t = T(d); x = sum(np.sin(2 * np.pi * f * t * (1 + .04 * np.exp(-t * 9)) + i) * np.exp(-t * q) for i, (f, q) in enumerate([(311, 4), (467, 5), (739, 6), (1187, 8), (1871, 9), (2963, 13)]))
save('clash', room(drive(x * .5 + shaped(d, lambda s, f: band(f, 3000, 1.2) * np.exp(-s * 20)) * 2.4, 2), 1.8, .45, 5000))
# dummy: smacked by a force, and hitting the ground
d = .4; t = T(d); save('dummy_hit', drive(sweep(ecurve(t, (0, 260), (.05, 85), (d, 50))) * np.exp(-t * 14), 3) + shaped(d, lambda s, f: band(f, 1100, 1.3) * np.exp(-s * 32)) * 2.5 + crackle(d, lambda q: 260 * np.exp(-q * 14), 900, 5000, .006) * .5)
d = .45; t = T(d); save('dummy_land', drive(sweep(ecurve(t, (0, 130), (.05, 62), (d, 42))) * np.exp(-t * 13), 2.5) + shaped(d, lambda s, f: (band(f, 480, 1.2) + .4 * band(f, 4200, .8)) * np.exp(-s * 17)) * 1.8)
