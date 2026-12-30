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

# ---------------- fists and palms ----------------
# punch: snap of air, then the gust it throws
d = .85; t = T(d); e = curve(t, (0, .2), (.035, 1), (.22, .6), (d, 0)) ** 1.5
x = shaped(d, lambda s, f: band(f, 950 * 2 ** (1.3 * np.exp(-s * 6)), .8) + .5 * band(f, 3600 * 2 ** (-1.6 * s), .5) + .7 * band(f, 260, .7)) * e * 2.4
x += drive(sweep(ecurve(t, (0, 420), (.06, 120), (d, 70))) * np.exp(-t * 16), 3) * .7 + fit(shaped(.03, lambda s, f: (f > 900) * 1., 256) * .7, len(t))
save('punch_wind', room(x, .9, .28))
d = .35; t = T(d); save('dummy_grab', shaped(d, lambda s, f: band(f, 1900 * 2 ** (-2 * s), 1) * (np.exp(-((s - .04) / .03) ** 2) + .6 * np.exp(-((s - .15) / .05) ** 2))) * 2 + sweep(ecurve(t, (0, 170), (d, 80))) * np.exp(-t * 20) * .7)
# palm: flat slap plus a pressure thump
def palm(d, k): t = T(d); return drive(sweep(ecurve(t, (0, 330), (.05, 105), (d, 62))) * np.exp(-t * 11), 3.5) + fit(shaped(.07, lambda s, f: band(f, 1700, 1.3) * np.exp(-s * 55), 256) * 5, len(t)) + shaped(d, lambda s, f: band(f, 500, 1) * np.exp(-s * 14)) * k
save('palm_hit', room(palm(.5, 1.5), .8, .25))
d = 1.5; t = T(d); x = fit(palm(.6, 2.5), len(t)) * 1.2 + shaped(d, lambda s, f: band(f, 2400 * 2 ** (-2.6 * s), .8) + .8 * band(f, 380 * np.exp(-s), 1)) * curve(t, (0, 1), (.12, .8), (.5, .35), (d, 0)) * 2.2 + drive(sweep(ecurve(t, (0, 260), (.1, 95), (d, 40))) * np.exp(-t * 3.4), 4) * .8
save('palm_launch', room(x, 1.9, .4, 3000))

# ---------------- Maximum Output: Blue ----------------
d = 1.6; t = T(d); save('max_ready', room(sum(a * np.sin(2 * np.pi * f * t + 2 * np.sin(2 * np.pi * 3.5 * t)) * np.exp(-t * q) for f, a, q in [(392, .6, 2.5), (587, .5, 3), (881, .4, 3.5), (1568, .25, 5), (2637, .15, 7)]) * curve(t, (0, 0), (.02, 1), (d, 1)) + drive(sweep(ecurve(t, (0, 90), (.25, 210), (d, 105))) * np.exp(-t * 3.5), 2.5) * .7, 2, .5, 5000))
# the big vortex: three gulping layers over a growl, with a choir-like whistle in the wind
g = .5; d = g * 9 + .5; t = T(d); ph = (t % g) / g
x = shaped(d, lambda s, f: 1.3 * band(f, 210 * 2 ** (1.2 * ((s % g) / g)), .7) + band(f, 620 * 2 ** (1.5 * (((s + .17) % g) / g)), .45) + .4 * band(f, 2700 * 2 ** (.8 * ((2 * s % g) / g)), .35)) * (.55 + .45 * ph ** 1.6) * 2
x += drive(.6 * saw(55 + 0 * t) + .5 * saw(55.5 + 0 * t) + .5 * np.sin(2 * np.pi * 110 * t + 4 * np.sin(2 * np.pi * 2 * t)), 2) * .33 + sum(shaped(d, lambda s, f, c=c: band(f, c * 2 ** (.05 * np.sin(2 * np.pi * s)), .05)) for c in (740, 988, 1480)) * 1.4
save('max_blue', loop(drive(lp(x, 8000) + crackle(d, lambda q: 16 + 0 * q, 700, 4500, .02) * .4, 1.4), .5), True, .88)
d = 1.3; t = T(d); save('max_push', room(drive(sweep(ecurve(t, (0, 520), (.1, 130), (d, 55))) * np.exp(-t * 4), 4) + shaped(d, lambda s, f: band(f, 420 * 2 ** (2.6 * np.exp(-s * 5)), .9) * np.exp(-s * 4.2)) * 3, 1.8, .4, 3000))
# swiped away: the air rips open from one side to the other
d = 1.7; t = T(d); L = []
for side in (0, 1):
    e = curve(t, (0, 0), (.1 + .18 * side, 1), (.95, .8), (d, 0)) ** 1.3
    L.append(room(drive(shaped(d, lambda s, f: band(f, 500 * 2 ** (2.4 * np.sin(np.pi * min(1, s / 1.2))), .7) * 1.4 + .6 * band(f, 150, .8) + .5 * band(f, 4200, .6) * np.exp(-s * 2)) * 2 + saw(ecurve(t, (0, 75), (.6, 260), (d, 60)) * (1 + .006 * side)) * .3, 1.8) * e, 1.8, .35, 3500)[:int(3 * SR)])
save('max_sweep', np.stack(L), peak=.88)
# gone: everything folds into nothing, silence, then the shock arrives
a = .2; suck = shaped(a, lambda s, f: band(f, 220 * 2 ** (4.8 * s / a), .8) * (s / a)) * 2.6; d = 3; t = T(d); L = []
for side in (0, 1):
    y = drive(shaped(d, lambda s, f: band(f, 1000 * np.exp(-s * 2) + 110, 1.6) * np.exp(-s * 2.3)) * 3.4 * (1 + .5 * lp(rng.standard_normal(len(t)), 24) * 14), 1.7) + drive(sweep(ecurve(t, (0, 420), (.14, 120), (d, 40))) * np.exp(-t * 2.2), 4) * .7 + .25 * sum(np.sin(2 * np.pi * f * t) * np.exp(-t * 3) for f in (392, 587, 784))
    L.append(room(np.concatenate([suck, y]), 3.2, .5, 2300, .02 + .013 * side)[:int(5 * SR)])
save('max_end', np.stack(L) * np.exp(-np.maximum(0, T(5) - 2.8) * 1.6), peak=.9)

# ---------------- Maximum Output: Red ----------------
# 2.0 s in the palm: two whines pulling apart, a heartbeat that speeds up, then the held breath
d = 2.0; t = T(d); k = t / d; up = ecurve(t, (0, 130), (1.2, 480), (d, 2100)); beat = np.cumsum(curve(t, (0, 3), (d, 20))) / SR % 1; pulse = .3 + .7 * (1 - beat) ** 2
x = lp(drive(.4 * sweep(up) + .35 * saw(up * 1.012) + .35 * saw(up * .749) + .3 * saw(up * .25), 2.4), 7500) * (.2 + .6 * k) * pulse
x += shaped(d, lambda s, f: band(f, 500 * 2 ** (3 * s / d), .8) * (.2 + (s / d) ** 1.3)) * 1.7 * pulse + drive(sweep(ecurve(t, (0, 95), (d, 190))), 3) * (.2 + .5 * k) * pulse + crackle(d, lambda q: 25 + 240 * (q / d) ** 2, 1000, 7000) * (.35 + .7 * k)
save('maxred_charge', x * curve(t, (0, 0), (.05, 1), (d - .14, 1), (d - .11, .03), (d, .01)))
# twice the burst: double crack, a second wave, and a tail that rolls away
d = 4; t = T(d); L = []; two = lambda q, s: np.exp(-q * s) + .75 * (q > .16) * np.exp(-np.maximum(0, q - .16) * s)
for side in (0, 1):
    y = shaped(d, lambda s, f: band(f, 2000 * np.exp(-s * 2) + 110, 1.8) * (two(s, 3) + .2 * np.exp(-s * .8))) * 4.6 * (1 + .6 * lp(rng.standard_normal(len(t)), 30) * 14)
    y += drive(saw(ecurve(t, (0, 1300), (.4, 110), (d, 45))) * two(t, 6), 3) * .4 + fit(shaped(.06, lambda s, f: (f > 250) * np.exp(-s * 60.), 256) * 4, len(t))
    y = drive(y, 2.2) + drive(sweep(ecurve(t, (0, 800), (.12, 230), (.9, 90), (d, 50))) * two(t, 2), 4) * .6 + drive(sweep(ecurve(t, (0, 230), (.1, 70), (d, 24))) * np.exp(-t * 1.4), 4) * .5 + crackle(d, lambda q: 150 * np.exp(-((q - .6) / .6) ** 2) + 14, 250, 3200, .035) * .6
    L.append(room(y, 3.8, .55, 2000, .022 + .013 * side)[:int(6 * SR)])
save('maxred_burst', np.stack(L) * np.exp(-np.maximum(0, T(6) - 3.4) * 1.5), peak=.92)

# ---------------- Cursed Energy ----------------
d = 1.7; t = T(d); save('ce_on', room(drive(sweep(ecurve(t, (0, 70), (.16, 260), (.3, 105), (d, 58))) * np.exp(-t * 2.4), 4) * .9 + shaped(d, lambda s, f: band(f, 380 * 2 ** (2.8 * np.exp(-((s - .16) / .2) ** 2)), .8) * np.exp(-s * 2.6)) * 2.6 + crackle(d, lambda q: 130 * np.exp(-q * 4)) * .5, 1.6, .35))
d = .9; t = T(d); save('ce_off', room(shaped(d, lambda s, f: band(f, 1500 * 2 ** (-3 * s / d), .7) * (1 - s / d) ** 1.5) * 2 + sweep(ecurve(t, (0, 210), (d, 60))) * (1 - t / d) ** 2 * .6, .9, .3))
d = 4.5; t = T(d); flick = lp(rng.standard_normal(len(t)), 9); flick = .6 + .35 * flick / np.max(np.abs(flick))     # a cold fire
save('ce_loop', loop(shaped(d, lambda s, f: band(f, 300, .9) + .35 * band(f, 1500, .7)) * flick * 1.8 + .22 * np.sin(2 * np.pi * 110 * t) * flick + .16 * np.sin(2 * np.pi * 165.5 * t) * flick + crackle(d, lambda q: 5 + 0 * q) * .25), True, .7)

# ---------------- Hollow Purple ----------------
# 4.8 s, matched to the hands: Red lights (0), Blue answers (1.1), they grind together (2.2), one note at the end
d = 4.8; t = T(d); r_ = np.clip(t / .9, 0, 1); b_ = np.clip((t - 1.1) / .9, 0, 1); m_ = np.clip((t - 2.2) / 2.3, 0, 1)
fr = 392 * 2 ** (-.5 * m_ / 1) ; fb = 98 * 2 ** (1.5 * m_)                         # Red falls and Blue climbs until they are the same pitch
beat = np.cumsum(3 + 16 * m_ ** 1.5) / SR % 1; pulse = 1 - m_ * .65 * beat
x = drive(.5 * saw(fr) + .4 * sweep(fr * 2.01), 1.8) * r_ * .32 * (1 - .3 * m_) + drive(.6 * sweep(fb) + .4 * sweep(fb * 1.5 + 2) + .3 * saw(fb * .5), 1.6) * b_ * .5
x = lp(x, 5200) * pulse + shaped(d, lambda s, f: .5 * min(1, s) * band(f, 2300, .5) + (s > 1.1) * .8 * band(f, 420, .7) + np.clip((s - 2.2) / 2.3, 0, 1) ** 1.4 * 1.6 * band(f, 350 * 2 ** (3 * np.clip((s - 2.2) / 2.3, 0, 1)), .9)) * 1.3 * pulse
for at, f0 in ((0.02, 620), (1.12, 210)):                                            # each one ignites
    n = int(at * SR); q = T(.7); x[n:n + len(q)] += (drive(sweep(ecurve(q, (0, f0 * 1.6), (.08, f0 * .6), (.7, f0 * .35))) * np.exp(-q * 7), 3) * .8 + shaped(.7, lambda s, f: band(f, f0 * 4, 1.1) * np.exp(-s * 13)) * 2)
x += crackle(d, lambda q: 4 + 190 * np.clip((q - 2.2) / 2.3, 0, 1) ** 2) * (.3 + .6 * m_)
x *= .45 + .55 * m_; q = T(1.9); n = int(4.3 * SR); y = np.zeros(int(6.2 * SR)); y[:len(x)] = x * curve(t, (0, 1), (4.62, 1), (4.75, .05), (d, 0))
ring = sum(a * np.sin(2 * np.pi * f * T(1.4)) * np.exp(-T(1.4) * k) for f, a, k in [(277, .7, 2), (415, .6, 2.4), (554, .5, 3), (1108, .3, 4.5), (1661, .2, 6)]) + drive(sweep(ecurve(T(1.4), (0, 300), (.12, 92), (1.4, 50))) * np.exp(-T(1.4) * 3), 4)
n = int(4.8 * SR); y[n:n + len(ring)] += ring[:len(y) - n] * 1.0; save('purple_charge', room(y, 1.4, .25, 4000))
# held: two notes locked together with everything around them trembling
d = 4.5; t = T(d); x = drive(.5 * saw(69.25 + 0 * t) + .5 * saw(69.75 + 0 * t) + .5 * np.sin(2 * np.pi * 138.5 * t) + .4 * np.sin(2 * np.pi * 208 * t + 2 * np.sin(2 * np.pi * 6 * t)), 2.2) * (.75 + .25 * np.sin(2 * np.pi * 8 * t))
save('purple_loop', loop(lp(x, 2600) * .6 + shaped(d, lambda s, f: band(f, 560 * 2 ** (.6 * np.sin(2 * np.pi * 2 * s)), .5) + .5 * band(f, 3100 * 2 ** (.4 * np.sin(2 * np.pi * 3 * s)), .3)) * 1.5 + crackle(d, lambda q: 26 + 0 * q) * .35), True, .85)
d = .22; t = T(d); save('flick', room(fit(shaped(.02, lambda s, f: (f > 1200) * 1., 256) * 3, len(t)) + np.sin(2 * np.pi * 2100 * t) * np.exp(-t * 90) + sweep(ecurve(t, (0, 700), (d, 180))) * np.exp(-t * 40), 1.0, .4, 6000))
# fired: a tearing beam that swallows everything behind it
d = 1.8; t = T(d); L = []
for side in (0, 1):
    e = curve(t, (0, 0), (.03, 1), (.5, .8), (d, 0)) ** 1.2; y = shaped(d, lambda s, f: band(f, 1700 * 2 ** (-2.4 * s / d), .9) * 1.3 + band(f, 260, .9) + .4 * band(f, 5000, .5) * np.exp(-s * 4)) * 2.6 + saw(ecurve(t, (0, 480), (.25, 140), (d, 55)) * (1 + .007 * side)) * .5
    L.append(room(drive(y, 2) * e + drive(sweep(ecurve(t, (0, 500), (.12, 125), (d, 45))) * np.exp(-t * 2.4), 4) * .8, 2, .4, 3500)[:int(3.4 * SR)])
save('purple_shot', np.stack(L), peak=.9)
# nuke: 0.5 s collapsing into silence, a white crack, then waves that keep rolling in
a = .44; suck = shaped(a, lambda s, f: (band(f, 160 * 2 ** (5 * s / a), .8) + .6 * band(f, 5000 * 2 ** (-3 * s / a), .5)) * (s / a) ** 1.4) * 2.8; gap = np.zeros(int(.5 * SR) - len(suck)); d = 6; t = T(d); L = []
waves = lambda s: np.exp(-s * 2.2) + .7 * (s > .35) * np.exp(-np.maximum(0, s - .35) * 1.8) + .45 * (s > .95) * np.exp(-np.maximum(0, s - .95) * 1.3)
wv = np.exp(-t * 2.2) + .7 * (t > .35) * np.exp(-np.maximum(0, t - .35) * 1.8) + .45 * (t > .95) * np.exp(-np.maximum(0, t - .95) * 1.3); wv = lp(wv, 40)
for side in (0, 1):
    y = shaped(d, lambda s, f: band(f, 2400 * np.exp(-s * 1.7) + 120, 1.9) * waves(s)) * 4.8 * (1 + .6 * lp(rng.standard_normal(len(t)), 26) * 14) + fit(shaped(.09, lambda s, f: (f > 200) * np.exp(-s * 45.), 256) * 5, len(t))
    y = drive(y + drive(saw(ecurve(t, (0, 1700), (.5, 120), (d, 42))) * np.exp(-t * 4), 3) * .5, 2.3) + drive(sweep(ecurve(t, (0, 900), (.15, 240), (1.2, 95), (d, 48))) * wv, 4) * .6 + drive(sweep(ecurve(t, (0, 200), (.12, 64), (d, 22))) * np.exp(-t * .9), 4) * .5
    y += .22 * sum(np.sin(2 * np.pi * f * (1 + .002 * side) * t + 1.2 * np.sin(2 * np.pi * 4 * t)) * np.exp(-t * .9) for f in (138.6, 207.7, 277.2, 415.3)) + crackle(d, lambda q: 170 * np.exp(-((q - .9) / .9) ** 2) + 10, 250, 3500, .035) * .6
    L.append(room(np.concatenate([suck, gap, y]), 4.5, .6, 1900, .022 + .015 * side)[:int(8.5 * SR)])
save('purple_nuke', np.stack(L) * np.exp(-np.maximum(0, T(8.5) - 5) * 1.3), peak=.94)
# knockout
d = 1.1; t = T(d); save('ko', room(drive(sweep(ecurve(t, (0, 600), (.08, 150), (d, 62))) * np.exp(-t * 5), 4) + shaped(d, lambda s, f: band(f, 2000 * np.exp(-s * 4), 1.3) * np.exp(-s * 9)) * 3 + .4 * np.sin(2 * np.pi * 880 * t) * np.exp(-t * 12), 1.5, .4))

# ---------------- Black Flash ----------------
# a dead stop, a dry crack, electricity ripping through a very low hit
d = 2.6; t = T(d); L = []
for side in (0, 1):
    y = fit(shaped(.045, lambda s, f: (f > 500) * np.exp(-s * 60.), 256) * 6, len(t)) + drive(sweep(ecurve(t, (0, 260), (.05, 70), (.5, 34), (d, 24))) * np.exp(-t * 2.3), 5) * .9
    z = drive(saw(ecurve(t, (0, 1500), (.16, 310), (.7, 120), (d, 60))) * np.sign(np.sin(2 * np.pi * (57 + 3 * side) * t + 5 * np.sin(2 * np.pi * 7 * t))) * np.exp(-t * 4.5), 3) * .45
    y += z + crackle(d, lambda q: 420 * np.exp(-q * 3.2), 900, 8000, .01) * .9 + shaped(d, lambda s, f: band(f, 1400 * np.exp(-s * 3) + 90, 1.5) * np.exp(-s * 4)) * 2.6
    late = int(.13 * SR); y[late:] += .8 * drive(sweep(ecurve(t, (0, 190), (.1, 58), (d, 30))) * np.exp(-t * 2.6), 4)[:len(t) - late]
    L.append(room(drive(y, 1.8), 2.2, .35, 2600, .018 + .012 * side)[:int(3.6 * SR)])
save('black_flash', np.stack(L), peak=.92)

# ---------------- the saw, and growing back ----------------
d = 3.5; t = T(d); save('saw_loop', loop(lp(drive(.5 * saw(118 + 0 * t) + .35 * sweep(1180 + 14 * np.sin(2 * np.pi * 5 * t)) + .2 * sweep(2360 + 20 * np.sin(2 * np.pi * 7 * t)), 1.6), 5200) * .5 + shaped(d, lambda s, f: band(f, 3100, .5) + .5 * band(f, 700, .7)) * .5, .5), True, .7)
d = 1.1; t = T(d); e = curve(t, (0, .3), (.04, 1), (.45, .8), (.62, .1), (d, 0)); rough = 1 + .6 * np.sign(np.sin(2 * np.pi * 62 * t))
x = drive(saw(ecurve(t, (0, 118), (.1, 74), (.5, 92), (d, 118))) + .7 * sweep(ecurve(t, (0, 1180), (.1, 620), (.5, 900), (d, 1180))), 3) * e * rough * .5 + shaped(d, lambda s, f: band(f, 2200, .9) + .8 * band(f, 480, .8)) * e * rough * 1.6
x += crackle(d, lambda q: 160 * (q < .5), 400, 2600, .018) * .8 + .6 * shaped(d, lambda s, f: band(f, 520 * 2 ** (np.sin(s * 40)), .6) * np.exp(-((s - .6) / .16) ** 2)) * 2
save('saw_cut', room(x, .8, .2))
d = 1.7; t = T(d); save('heal_bone', room(crackle(d, lambda q: 26 + 70 * (q / d), 500, 2400, .02) * 1.2 + lp(drive(saw(ecurve(t, (0, 60), (d, 190)) * (1 + .1 * np.sin(2 * np.pi * 13 * t))), 2), 900) * .22 * (t / d) + shaped(d, lambda s, f: band(f, 300 * 2 ** (2 * s / d), .6)) * .5 * (t / d), 1.0, .3))
sq = np.maximum(0, np.sin(2 * np.pi * np.cumsum(curve(T(1.5), (0, 5), (1.5, 11))) / SR)) ** 2; d = 1.5; t = T(d)
save('heal_flesh', room(shaped(d, lambda s, f: band(f, 600 * 2 ** (1.1 * np.sin(s * 23)), .4) + .5 * band(f, 1800 * 2 ** (.7 * np.sin(s * 31)), .3), 512) * sq * 2 * curve(t, (0, 0), (.1, 1), (1.2, .9), (d, 0)) + .25 * sweep(ecurve(t, (0, 120), (d, 320))) * sq * curve(t, (0, 0), (.3, 1), (d, 0)), .8, .25))
d = 1.3; t = T(d); save('heal_cloth', room(shaped(d, lambda s, f: band(f, 2600 * 2 ** (1.2 * s), .8)) * curve(t, (0, 0), (.5, 1), (.85, .3), (d, 0)) * 1.6 + sum(np.sin(2 * np.pi * f * t) * np.exp(-np.maximum(0, t - .75) * 6) * (t > .75) for f in (523, 784, 1175)) * .35, 1.4, .35))

# ---------------- Infinite Void ----------------
# the sign (1 s): everything is drawn in and the room goes silent; then a vast low bloom with voices in it
d = 6; t = T(d); L = []
for side in (0, 1):
    pre = np.clip(t, 0, 1); a = shaped(d, lambda s, f: (s < .93) * (s ** 1.6) * (band(f, 240 * 2 ** (3.6 * min(s, 1)), .7) + .4 * band(f, 5200, .5)) * 2.2 + (s >= 1) * (band(f, 180 * 2 ** (2.6 * np.exp(-(s - 1) * 2.2)), 1.2) * np.exp(-(s - 1) * 1.1)) * 3)
    q = np.maximum(0, t - 1); on = (t >= 1) * 1.
    low = drive(sweep(ecurve(q, (0, 170), (.2, 52), (5, 27))) * np.exp(-q * .8), 3.5) * on * .8
    ch = sum(np.sin(2 * np.pi * f * (1 + .0025 * (side * 2 - 1)) * t + 1.1 * np.sin(2 * np.pi * (4.2 + k * .3) * t + k)) for k, f in enumerate((146.8, 220, 293.7, 440, 659.3))) * on * np.clip(q / .5, 0, 1) * np.exp(-q * .55) * .14
    L.append(room(a + low + ch, 3.8, .6, 3200, .02 + .013 * side)[:int(7 * SR)])
save('void_cast', np.stack(L), peak=.9)
# inside: weightless air, very slow beating tones, information hissing past at the edge of hearing
d = 8.5; t = T(d); x = sum(a * np.sin(2 * np.pi * f * t + b * np.sin(2 * np.pi * v * t)) for f, a, b, v in [(55, .5, .5, .25), (55.5, .5, .4, .125), (110.25, .28, 1, .25), (164.75, .2, 1.4, .375), (220.5, .13, 2, .5), (330.25, .07, 2.4, .25)])
x += shaped(d, lambda s, f: .55 * band(f, 700 * 2 ** (.6 * np.sin(2 * np.pi * s / 8)), .35) + .22 * band(f, 6400 * 2 ** (.5 * np.sin(2 * np.pi * s / 4)), .2) * (.5 + .5 * np.sin(2 * np.pi * s * 1.5)) ** 4)
save('void_loop', loop(x, .5), True, .8)
# the barrier breaks: a crack that runs, then glass coming down
d = 3; t = T(d); L = []
for side in (0, 1):
    y = fit(shaped(.05, lambda s, f: (f > 700) * np.exp(-s * 60.), 256) * 5, len(t)) + drive(sweep(ecurve(t, (0, 210), (.1, 64), (d, 34))) * np.exp(-t * 2.4), 3) * .6 + crackle(d, lambda q: 60 * (q < .5) + 330 * np.exp(-((q - .75) / .45) ** 2), 1800, 9000, .05) * 1.1
    for k in range(70):
        n = int(rng.uniform(.25, 2.0) ** 1.1 * SR); f0 = np.exp(rng.uniform(np.log(1900), np.log(7800))); m = T(.35); seg = np.sin(2 * np.pi * f0 * m) * np.exp(-m * rng.uniform(14, 40)) * rng.uniform(.03, .16); e = min(len(y), n + len(m)); y[n:e] += seg[:e - n]
    L.append(room(y, 2.4, .4, 7000, .015 + .012 * side)[:int(4.2 * SR)])
save('void_break', np.stack(L), peak=.88)

# ---------------- Sukuna ----------------
# dismantle: a thin blade of air, there and gone
d = .34; t = T(d); save('slash', room(shaped(d, lambda s, f: band(f, 5200 * 2 ** (-7 * s), .5) * np.exp(-((s - .035) / .03) ** 2) * 2.4 + band(f, 1500, .8) * np.exp(-s * 38) * .8, 256) + .22 * np.sin(2 * np.pi * 3900 * t + 3 * np.sin(2 * np.pi * 610 * t)) * np.exp(-t * 26), .45, .22, 7000))
# cleave: heavier, a ringing edge over a low chop
d = 1.1; t = T(d); x = shaped(d, lambda s, f: band(f, 3600 * 2 ** (-4.5 * s), .8) * np.exp(-((s - .07) / .06) ** 2) * 3 + band(f, 500, 1.1) * np.exp(-s * 13) * 1.2, 512)
x += .55 * drive(sweep(ecurve(t, (0, 260), (.12, 70), (d, 42))) * np.exp(-t * 7), 3) + .2 * sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in [(1870, 6), (2790, 8), (4310, 11)])
save('cleave', room(x, 1.1, .3, 5500))
# skin and muscle parting
d = .42; t = T(d); save('flesh_cut', room(shaped(d, lambda s, f: band(f, 2600 * 2 ** (-6 * s), .7) * np.exp(-s * 24) * 2.4 + band(f, 700, .7) * np.exp(-((s - .07) / .05) ** 2) * 1.6, 512) + crackle(d, lambda q: 260 * np.exp(-q * 14), 500, 2600, .02) * .8 + .5 * sweep(ecurve(t, (0, 180), (d, 60))) * np.exp(-t * 18), .4, .2))
# head pulled off: a wet stretch, a crack, a tear
d = 1.05; t = T(d); x = shaped(d, lambda s, f: (band(f, 420 * 2 ** (2.2 * s), .5) + .6 * band(f, 1500, .6)) * np.interp(s, [0, .3, .34, .5, d], [.1, 1, 1.8, .7, 0]), 512) * 1.6 + crackle(d, lambda q: np.interp(q, [0, .28, .33, .45, d], [30, 220, 700, 120, 0]), 350, 2200, .03) * 1.4
k = int(.32 * SR); x[k:k + int(.2 * SR)] += 1.1 * drive(sweep(ecurve(T(.2), (0, 900), (.03, 160), (.2, 70))) * np.exp(-T(.2) * 26), 4); save('rip', room(x, .7, .25))
# fire
def fire(d, lo=1.): return shaped(d, lambda s, f: band(f, 170 * lo, 1.1) + .45 * band(f, 900, 1.) + .18 * band(f, 3800, .8)) * 1.5
d = 1.0; t = T(d); save('fire_lit', room(fire(d) * curve(t, (0, 0), (.1, 1.4), (.35, .8), (d, 0)) + crackle(d, lambda q: 60 * np.exp(-q * 3)) * .8, .8, .25))
d = 1.5; t = T(d); save('fire_smash', room(drive(sweep(ecurve(t, (0, 150), (.15, 52), (d, 34))) * np.exp(-t * 4.5), 4) + fire(d, .8) * curve(t, (0, 1.8), (.25, 1), (d, 0)) + crackle(d, lambda q: 160 * np.exp(-q * 4)) * .8, 1.3, .3))
d = 5.0; t = T(d); w = lp(rng.standard_normal(len(t)), 7); w = .7 + .35 * w / np.max(np.abs(w)); save('fire_loop', loop(fire(d) * w + crackle(d, lambda q: 16 + 0 * q, 900, 5000, .014) * .8 + .16 * np.sin(2 * np.pi * 55 * t) * w), True, .75)
d = 1.8; t = T(d); save('fire_shot', room(shaped(d, lambda s, f: band(f, 2400 * 2 ** (-2.6 * s), 1.) * np.exp(-s * 3.2) * 2) + fire(d) * curve(t, (0, 1.6), (.3, 1.2), (d, 0)) + .8 * drive(sweep(ecurve(t, (0, 420), (.1, 95), (d, 40))) * np.exp(-t * 4), 4), 1.6, .35))
d = 4.2; t = T(d); L = []
for ch in range(2): L.append(room(1.3 * drive(sweep(ecurve(t, (0, 120), (.2, 44), (d, 24))) * np.exp(-t * 1.5), 5) + fire(d, .7) * curve(t, (0, 2.6), (.5, 1.7), (2, .7), (d, 0)) + shaped(d, lambda s, f: (f > 200) * np.exp(-s * 16) * 1.4) + crackle(d, lambda q: 130 * np.exp(-q * 1.2)) * .9, 2.4, .4))
save('fire_boom', np.stack(L), peak=.95)

# ---------------- Malevolent Shrine, rapid healing, the heart, and more weight ----------------
# more blades: a double pass, and a long low one
d = .4; t = T(d); save('slash2', room(shaped(d, lambda s, f: band(f, 6800 * 2 ** (-6 * s), .45) * np.exp(-((s - .03) / .022) ** 2) * 2.4 + band(f, 4200 * 2 ** (-5 * s), .5) * np.exp(-((s - .11) / .03) ** 2) * 2 + band(f, 1100, .7) * np.exp(-s * 26) * .7, 256) + .2 * np.sin(2 * np.pi * 5200 * t + 2 * np.sin(2 * np.pi * 870 * t)) * np.exp(-t * 20), .5, .25, 8000))
d = .55; t = T(d); save('slash3', room(shaped(d, lambda s, f: band(f, 3300 * 2 ** (-4 * s), .6) * np.exp(-((s - .06) / .05) ** 2) * 2.4 + band(f, 420, .9) * np.exp(-s * 16) * 1.2, 256) + .5 * drive(sweep(ecurve(t, (0, 320), (.08, 90), (d, 50))) * np.exp(-t * 13), 3), .6, .25, 6000))
# weight under the big hits: a chest thump and nothing else
d = .8; t = T(d); save('thump', room(1.2 * drive(sweep(ecurve(t, (0, 210), (.05, 74), (.3, 42), (d, 28))) * np.exp(-t * 6.5), 5) + shaped(d, lambda s, f: (f < 900) * np.exp(-s * 55) * 3, 256), .9, .18, 1800))
# rapid reversal: everything snaps back in one second, then a clean bell of energy
d = 1.9; t = T(d); up = np.clip(t / .92, 0, 1); x = shaped(d, lambda s, f: (s < .95) * (band(f, 500 * 2 ** (3.4 * min(s, 1)), .6) + .5 * band(f, 1500 * 2 ** (1.1 * np.sin(s * 60)), .3)) * (.3 + s) * 1.8, 512) + crackle(d, lambda q: (q < .9) * (120 + 260 * q), 500, 2800, .018) * 1.1
x += .4 * sweep(ecurve(t, (0, 110), (.92, 880), (d, 880))) * up ** 2 * (t < .95) + sum(a * np.sin(2 * np.pi * f * t) * np.exp(-np.maximum(0, t - .93) * k) * (t > .93) for f, a, k in [(587, .30, 4), (880, .28, 3.4), (1318, .2, 4.5), (1760, .13, 6), (2637, .08, 8)])
q = np.maximum(0, t - .93); x += .8 * drive(np.sin(2 * np.pi * (52 * q + 6 * (1 - np.exp(-q * 14)))) * np.exp(-q * 6), 3) * (t > .93); save('heal_fast', room(x, 1.6, .32))
# the shrine sign (1.3 s): a temple bell, breath held, then the ground opens
d = 6.5; t = T(d); L = []
for side in (0, 1):
    bell = sum(a * np.sin(2 * np.pi * f * (1 + .0016 * (2 * side - 1)) * t) * np.exp(-t * k) for f, a, k in [(73.4, .6, .5), (147.6, .4, .8), (205, .32, 1.1), (311, .22, 1.6), (438, .14, 2.2), (663, .08, 3)]) * np.minimum(1, t / .004)
    q = np.maximum(0, t - 1.3); on = (t >= 1.3) * 1.
    air = shaped(d, lambda s, f: (s < 1.27) * (s / 1.27) ** 2 * (band(f, 160 * 2 ** (3 * min(s, 1.3)), .7) + .5 * band(f, 3800, .5)) * 2 + (s >= 1.3) * (band(f, 120 * 2 ** (3.2 * np.exp(-(s - 1.3) * 3)), 1.1) * np.exp(-(s - 1.3) * .9)) * 3.2)
    low = drive(sweep(ecurve(q, (0, 150), (.25, 46), (5.2, 23))) * np.exp(-q * .7), 4.5) * on
    growl = lp(drive(sum(np.sin(2 * np.pi * f * t + 2.4 * np.sin(2 * np.pi * (f / 2) * t) + side) for f in (46.2, 49, 69.3)) * (1 + .5 * np.sin(2 * np.pi * 11 * t)), 3), 700) * on * np.exp(-q * .6) * np.clip(q / .3, 0, 1) * .35
    L.append(room(bell * .8 + air + low + growl, 4.2, .5, 2400, .02 + .014 * side)[:int(7.5 * SR)])
save('shrine_cast', np.stack(L), peak=.92)
# it comes up out of the water: stone grinding, water pouring off
d = 4.2; t = T(d); e = curve(t, (0, .2), (.4, 1), (2.2, .8), (2.7, .25), (d, 0)); L = []
for side in (0, 1): L.append(room((lp(drive(saw(34 + 5 * np.sin(2 * np.pi * 1.3 * t)) + rng.standard_normal(len(t)) * .5, 2), 260) * 1.2 + shaped(d, lambda s, f: band(f, 900, 1.3) + .7 * band(f, 4200, .8)) * 1.1 + crackle(d, lambda q: 50 + 0 * q, 120, 900, .05) * .7) * e + .9 * drive(np.sin(2 * np.pi * 41 * t) * np.exp(-np.maximum(0, t - 2.55) * 3) * (t > 2.55), 4), 2.8, .4, 2600, .018 + .013 * side)[:int(5.5 * SR)])
save('shrine_rise', np.stack(L), peak=.9)
# inside: a low red drone, far thunder in the cloud, a slow bell
d = 9.5; t = T(d); x = lp(drive(sum(a * np.sin(2 * np.pi * f * t + b * np.sin(2 * np.pi * v * t)) for f, a, b, v in [(36.7, .7, .6, .25), (55, .5, 1.1, .125), (58.3, .32, .9, .25), (110, .2, 2, .375), (116.5, .14, 2.2, .5)]), 1.8), 900) * .8
x += shaped(d, lambda s, f: 1.1 * band(f, 90, .8) * (.4 + .6 * np.sin(2 * np.pi * s / 4.5) ** 6) + .35 * band(f, 520 * 2 ** (.5 * np.sin(2 * np.pi * s / 9)), .5) + .18 * band(f, 5200, .4) * (.5 + .5 * np.sin(2 * np.pi * s * .66)) ** 3)
save('shrine_loop', loop(x, .5), True, .8)
# the heart: fingers going in and tearing it loose; then its two-part beat
d = 1.35; t = T(d); x = shaped(d, lambda s, f: (band(f, 380 * 2 ** (1.6 * np.sin(s * 19)), .45) + .7 * band(f, 1300 * 2 ** (.9 * np.sin(s * 33)), .4)) * np.interp(s, [0, .05, .3, .42, .5, .9, d], [0, 1.6, .7, 1.9, .8, .25, 0]), 512) * 1.9 + crackle(d, lambda q: np.interp(q, [0, .05, .2, .4, .5, .8, d], [80, 200, 40, 620, 160, 30, 0]), 260, 1900, .035) * 1.4
for at in (.06, .43): k = int(at * SR); n = min(int(.25 * SR), len(x) - k); x[k:k + n] += .9 * drive(sweep(ecurve(T(.25), (0, 340), (.05, 110), (.25, 55))) * np.exp(-T(.25) * 20), 4)[:n]
save('heart_rip', room(x, .6, .22))
d = 1.7; t = T(d); x = np.zeros(len(t))
for at, f, a in [(.02, 62, 1), (.24, 78, .7), (.87, 62, 1), (1.09, 78, .7)]: q = np.maximum(0, t - at); x += a * drive(np.sin(2 * np.pi * (f * q + 1.3 * (1 - np.exp(-q * 45)))) * np.exp(-q * 21) * (t > at), 3) + a * .35 * shaped(d, lambda s, fr: band(fr, 420, .6) * (s > at) * np.exp(-max(0, s - at) * 40) * 3, 256)
save('heart_beat', x * np.minimum(1, (d - t) / .02), True, .85)
# World Cutting Slash: the air is sucked away, one razor line, then everything behind it gives way
d = 3.6; t = T(d); L = []
for side in (0, 1):
    q = np.maximum(0, t - .10); on = (t >= .10) * 1.
    x = shaped(d, lambda s, f: (s < .1) * (s / .1) ** 2 * band(f, 5200, .8) * 1.6 + (s >= .1) * (band(f, 7600 * 2 ** (-5.2 * (s - .1)), .5) * np.exp(-(s - .1) * 9) * 3.4 + band(f, 380, 1.2) * np.exp(-(s - .16) ** 2 / .02) * 1.8 + band(f, 150, 1) * np.exp(-(s - .1) * 1.7) * 1.5), 256)
    x += on * (1.1 * drive(sweep(ecurve(q, (0, 300), (.14, 58), (3.5, 24))) * np.exp(-q * 2.1), 5) + .22 * sum(np.sin(2 * np.pi * f * (1 + .002 * side) * t) * np.exp(-q * k) for f, k in [(2093, 3), (3140, 4), (4710, 5.5), (6270, 8)])) + crackle(d, lambda s: (s > .12) * 190 * np.exp(-s * 2.6), 700, 6000, .03) * .7
    L.append(room(x, 2.8, .42, 5200, .016 + .013 * side)[:int(4.6 * SR)])
save('world_cut', np.stack(L), peak=.95)

# ---------------- Luffy: rubber, steam, steel and a will that flattens crowds ----------------
def thud(d, f0, f1, k, g=4): t = T(d); return drive(sweep(ecurve(t, (0, f0), (.09, f1), (d, f1 * .6))) * np.exp(-t * k), g)
# stretch: rubber creaking tighter and tighter
d = .75; t = T(d); f = ecurve(t, (0, 70), (d, 330)) * (1 + .05 * np.sin(2 * np.pi * 13 * t)); g = .5 + .5 * np.maximum(0, saw(ecurve(t, (0, 24), (d, 75))))
x = drive(saw(f) * g, 2.4) * .5 + .4 * np.sin(2 * np.pi * np.cumsum(f * 2.02) / SR) * g + shaped(d, lambda s, q: band(q, 900 * 2 ** (1.8 * s / d), .4)) * .7
save('stretch', room(x * curve(t, (0, 0), (.05, .8), (d * .85, 1), (d, 0)), .4, .18))
# whip: a quick rubbery "pew" for ordinary punches
d = .3; t = T(d); save('whip', room(shaped(d, lambda s, q: band(q, 700 * 2 ** (2.6 * np.sin(np.pi * min(1, s / .22))), .6) * np.exp(-((s - .08) / .06) ** 2) * 2.4) + .45 * sweep(ecurve(t, (0, 260), (.09, 980), (d, 420))) * np.exp(-t * 16), .4, .2))
# snap: the arm lets go like a giant elastic band
d = .7; t = T(d); tw = sum(np.sin(2 * np.pi * np.cumsum(ecurve(t, (0, q * 2.3), (.05, q), (d, q * .86)) * (1 + .03 * np.sin(2 * np.pi * 27 * t))) / SR) * np.exp(-t * k) * a for q, k, a in [(118, 7, 1), (241, 9, .6), (367, 12, .4), (612, 16, .25)])
save('snap', room(drive(tw, 2.5) + shaped(d, lambda s, q: band(q, 3600 * 2 ** (-3 * s), 1.1) * np.exp(-s * 38) * 3.2 + band(q, 900, .8) * np.exp(-((s - .1) / .07) ** 2) * 1.2), .8, .25))
# hit: a fist arriving from a long way off
d = .9; t = T(d); save('rubber_hit', room(1.2 * thud(d, 230, 58, 7, 6) + shaped(d, lambda s, q: band(q, 1500, 1.3) * np.exp(-s * 48) * 4 + band(q, 300, 1) * np.exp(-s * 14) * 1.5) + .3 * sweep(ecurve(t, (0, 700), (.12, 210), (d, 130))) * np.exp(-t * 11), 1.2, .32))
# giant fist: a building landing on something
d = 3.2; t = T(d); L = []
for ch in range(2): L.append(room(1.4 * thud(d, 150, 38, 1.7, 7) + .7 * thud(d, 420, 90, 6, 5) + shaped(d, lambda s, q: band(q, 1100, 1.6) * np.exp(-s * 22) * 4 + band(q, 160, 1.1) * np.exp(-s * 1.9) * 2.2) + crackle(d, lambda s: 130 * np.exp(-s * 2.2), 300, 2600, .03) * .9, 2.4, .4, 3800, .014 + .01 * ch)[:int(3.8 * SR)])
save('giant_hit', np.stack(L), peak=.95)
# drill: a twisted arm unwinding into someone
d = .8; t = T(d); r = ecurve(t, (0, 16), (.5, 30), (d, 12)); am = .5 + .5 * np.sin(2 * np.pi * np.cumsum(r) / SR); x = shaped(d, lambda s, q: band(q, 620 * 2 ** (1.2 * s), .7) + .5 * band(q, 2600, .7)) * 1.7 * am + drive(saw(r * 5.1) * am, 3) * .45 + .4 * np.sin(2 * np.pi * np.cumsum(r * 9) / SR) * am
save('drill', room(x * curve(t, (0, .2), (.06, 1), (.6, 1), (d, 0)), .6, .22))
# inflate: breath into the thumb, then the fist swelling up
d = 1.25; t = T(d); br = shaped(d, lambda s, q: band(q, 1500 * 2 ** (.9 * s), .8) * (np.clip(s / .1, 0, 1)) * (s < .8) * 1.6); f = ecurve(t, (0, 60), (.75, 210), (.95, 74), (d, 60)); cr = drive(saw(f * (1 + .06 * np.sin(2 * np.pi * 17 * t))), 2) * curve(t, (0, 0), (.25, .25), (.75, .6), (.85, .9), (d, 0))
pop = np.zeros(len(t)); k = int(.8 * SR); q = thud(d, 260, 62, 9, 5); pop[k:] = q[:len(t) - k] * 1.3; save('inflate', room(br + cr * .8 + pop, .7, .22))
# deflate: air squealing out
d = .8; t = T(d); f = ecurve(t, (0, 520), (.5, 230), (d, 110)) * (1 + .09 * np.sin(2 * np.pi * 31 * t)); save('deflate', room((drive(saw(f), 2) * (.5 + .5 * np.sin(2 * np.pi * 47 * t)) * .5 + shaped(d, lambda s, q: band(q, 2600 * 2 ** (-1.4 * s), .8)) * 1.3) * curve(t, (0, 0), (.03, 1), (.5, .6), (d, 0)), .5, .2))
# Gear 2: fist to the ground, blood pumping faster, steam bursting out
d = 2.6; t = T(d); L = []; beats = [.0, .30, .56, .78, .97, 1.13, 1.27]
for ch in range(2):
    x = shaped(d, lambda s, q: (band(q, 5200, 1.) * 1.5 + band(q, 1800, .9)) * (np.exp(-((s - .12) / .10) ** 2) * 1.1 + (s > 1.2) * np.exp(-(s - 1.2) * 2.1) * 2.6)) + .9 * fit(thud(1., 170, 48, 5, 5), len(t))
    for n, b in enumerate(beats): i = int(b * SR); h = thud(.34, 150 + n * 14, 52 + n * 4, 13, 5) * (.6 + n * .09); x[i:i + len(h)] += h[:len(x) - i]
    x += .28 * sweep(ecurve(t, (0, 90), (1.25, 640), (1.4, 210), (d, 120))) * curve(t, (0, 0), (1.2, 1), (1.5, .4), (d, 0)); L.append(room(x, 1.4, .28, 5200, .012 + .011 * ch)[:int(3.2 * SR)])
save('gear2', np.stack(L))
d = 4.5; t = T(d); save('steam_loop', loop(shaped(d, lambda s, q: band(q, 4600, .9) * (.7 + .3 * np.sin(2 * np.pi * s * 1.0)) + .4 * band(q, 900, .8)) + .5 * sum(np.exp(-((t % .5 - o) / .035) ** 2) * a for o, a in [(.06, 1), (.2, .6)]) * np.sin(2 * np.pi * 55 * t)), True, .7)
# Armament Haki: skin turning to iron
d = 1.3; t = T(d); m = sum(np.sin(2 * np.pi * f * t + 2 * np.exp(-t * 9)) * np.exp(-t * k) * a for f, k, a in [(311, 5, .7), (523, 6, .55), (847, 7, .45), (1370, 9, .35), (2217, 12, .25), (3587, 16, .15)]); save('haki_on', room(drive(m, 1.6) * .8 * curve(t, (0, 0), (.004, 1), (d, 1)) + 1.1 * thud(d, 200, 46, 5, 6) + shaped(d, lambda s, q: band(q, 2200 * 2 ** (-2 * s), 1.) * np.exp(-s * 11) * 1.8), 1.5, .35))
# Conqueror's Haki: a pressure drop, then the sky cracks
d = 5.2; t = T(d); L = []
for ch in range(2):
    x = 1.7 * drive(sweep(ecurve(t, (0, 95), (.4, 34), (d, 21))) * curve(t, (0, 0), (.02, 1), (1, .8), (d, 0)), 6) + shaped(d, lambda s, q: band(q, 260, 1.4) * np.exp(-s * 1.1) * 2.4 + band(q, 2800, 1.3) * np.exp(-s * 13) * 3 + band(q, 90, .8) * np.exp(-s * .7) * 1.5) + crackle(d, lambda s: 260 * np.exp(-s * 1.7), 400, 6500, .03) * 1.5
    x += .22 * sum(np.sin(2 * np.pi * f * t + 3 * np.sin(2 * np.pi * 3.1 * t + ch)) for f in (73, 110, 147)) * np.exp(-t * 1.1); L.append(room(x, 3.2, .5, 4200, .015 + .012 * ch)[:int(6 * SR)])
save('conqueror', np.stack(L), peak=.95)
# Observation Haki: everything goes quiet but one clear note
d = 2.6; t = T(d); L = []
for ch in range(2): L.append(room(sum(np.sin(2 * np.pi * f * (1 + .0025 * (ch - .5)) * t) * curve(t, (0, 0), (.05, 1), (.4, .6), (d, 0)) * a for f, a in [(1318, .5), (1976, .35), (2637, .22), (164.8, .5), (82.4, .5)]) + shaped(d, lambda s, q: band(q, 420 * 2 ** (3.2 * np.exp(-s * 5)), .7) * np.exp(-s * 3.5) * 1.8), 2.4, .5, 6000, .014 + .012 * ch)[:int(3.6 * SR)])
save('observe', np.stack(L))
# Gatling: fists too fast to count
d = 3.5; t = T(d); r = 26; ph = (t * r) % 1; kn = np.floor(t * r).astype(int); var = rng.uniform(.65, 1.1, kn.max() + 2)[kn]; pit = rng.uniform(.85, 1.2, kn.max() + 2)[kn]
x = var * (np.sin(2 * np.pi * 105 * pit * ph / r * (1 + 2 * np.exp(-ph * 9))) * np.exp(-ph * 4) * 1.1 + shaped(d, lambda s, q: band(q, 1500, 1.1)) * np.exp(-ph * 7) * 1.7) + shaped(d, lambda s, q: band(q, 700 * 2 ** (.6 * np.sin(2 * np.pi * 4 * s)), .6)) * .6
save('gatling_loop', loop(drive(x, 1.6), .3), True, .8)
d = 4.0; t = T(d); save('hawk_loop', loop(fire(d, 1.5) * 1.1 + crackle(d, lambda q: 30 + 0 * q, 900, 6000, .012) * .8), True, .8)

# ---------------- Gear 4 ----------------
# the bite, the breath, the muscles filling, three drum hits and a roar of steam
d = 4.0; t = T(d); L = []
for ch in range(2):
    f = ecurve(t, (0, 48), (1.1, 190), (1.3, 60), (d, 38)); x = drive(saw(f * (1 + .05 * np.sin(2 * np.pi * 15 * t))), 2.4) * curve(t, (0, 0), (.1, .3), (1.1, .9), (1.35, .15), (d, 0)) * .7
    x += shaped(d, lambda s, q: (s < 1.2) * band(q, 700 * 2 ** (1.8 * s), .9) * (.4 + s) * 1.2 + (s >= 1.15) * (band(q, 4200, 1.2) * np.exp(-(s - 1.15) * 1.3) * 2.6 + band(q, 300, 1.2) * np.exp(-(s - 1.15) * 2.2) * 2))
    for b, g in ((1.15, 1.5), (1.45, 1.0), (1.72, 1.1), (1.98, 1.3)): i = int(b * SR); h = thud(1.4, 170, 40, 3.2, 7) * g; x[i:i + len(h)] += h[:len(x) - i]
    L.append(room(x, 2.2, .35, 4600, .013 + .012 * ch)[:int(4.8 * SR)])
save('gear4', np.stack(L), peak=.95)
# squeeze: a fist being packed into its own arm
d = .8; t = T(d); f = ecurve(t, (0, 210), (d, 62)) * (1 + .07 * np.sin(2 * np.pi * 21 * t)); g = np.maximum(0, saw(ecurve(t, (0, 60), (d, 18)))) ** 2
save('squeeze', room((drive(saw(f) * (.4 + g), 3) * .7 + shaped(d, lambda s, q: band(q, 1500 * 2 ** (-1.6 * s), .6)) * (.3 + g) * 1.1) * curve(t, (0, 0), (.03, 1), (.6, .8), (d, 0)) + .7 * thud(d, 140, 50, 8), .5, .2))
d = 3.; t = T(d); w = .6 + .4 * np.sin(2 * np.pi * 6 * t); save('squeeze_loop', loop(drive(np.sin(2 * np.pi * 66 * t) + .5 * np.sin(2 * np.pi * 99.5 * t) + .3 * saw(33 * np.ones(len(t))), 2) * w * .6 + shaped(d, lambda s, q: band(q, 900, .5) * (.5 + .5 * np.sin(2 * np.pi * 6 * s)) + .3 * band(q, 5200, .7)) * .5), True, .75)
# kong: the cannon goes off
d = 2.; t = T(d); L = []
for ch in range(2): L.append(room(1.5 * thud(d, 260, 44, 3, 7) + shaped(d, lambda s, q: band(q, 2600 * 2 ** (-3 * s), 1.3) * np.exp(-s * 16) * 5 + band(q, 420, 1.1) * np.exp(-s * 5) * 1.8) + .5 * sum(np.sin(2 * np.pi * np.cumsum(ecurve(t, (0, q * 2.6), (.06, q), (d, q * .8))) / SR) * np.exp(-t * k) for q, k in ((98, 5), (203, 7), (331, 10))), 1.8, .35, 4200, .012 + .011 * ch)[:int(2.8 * SR)])
save('kong', np.stack(L), peak=.95)
d = .8; t = T(d); save('bounce', room(drive(sweep(ecurve(t, (0, 92), (.08, 300), (.5, 170), (d, 150)) * (1 + .06 * np.sin(2 * np.pi * 19 * t))) * np.exp(-t * 6), 3) + .8 * thud(d, 190, 60, 11) + shaped(d, lambda s, q: band(q, 2200, 1.) * np.exp(-s * 14) * 2), .7, .22))

# ---------------- Gear 5 ----------------
def bp(x, c, w): return np.fft.irfft(np.fft.rfft(x) * band(np.fft.rfftfreq(len(x), 1 / SR), c, w), len(x))
def drum(d, f, k=7, skin=.5): t = T(d); return np.sin(2 * np.pi * np.cumsum(ecurve(t, (0, f * 2.1), (.05, f * 1.1), (d, f))) / SR) * np.exp(-t * k) + skin * bp(rng.standard_normal(len(t)), f * 7, .8) * np.exp(-t * 38) * 2
def put(x, y, at, g=1.): i = int(at * SR); n = min(len(y), len(x) - i); x[i:i + n] += y[:n] * g
# a swinging hand drum: low, low-high, high, rolled over and over
def groove(d, bpm=120, dens=1):
    x = np.zeros(int(d * SR)); b = 60 / bpm
    for k in range(int(round(d / (b * 2)))):
        o = k * b * 2
        for at, f, g in ((0, 66, 1.), (.66, 98, .55), (1, 66, .85), (1.33, 131, .5), (1.66, 98, .6)): put(x, drum(.6, f, 8), o + at * b, g)
        if dens > 1: put(x, drum(.3, 196, 16, .9), o + .33 * b, .4); put(x, drum(.3, 196, 16, .9), o + 1.83 * b, .35)
    return x
save('drums_loop', groove(4.), True, .6)
def ha(d, f, seed=0):                                             # one "ha", a breathy cartoon voice
    t = T(d); v = saw(f * (1 + .05 * np.exp(-t * 20)) * np.ones(len(t))) * np.minimum(1, t * 60) * np.exp(-t * 9); br = rng.standard_normal(len(t)) * np.exp(-t * 26)
    return sum(bp(v * .9 + br * .5, q, w) * g for q, w, g in ((780, .28, 1.6), (1250, .22, 1.2), (2700, .2, .7), (3500, .2, .4)))
def laugh(n, f0): x = np.zeros(int((n * .17 + .6) * SR)); [put(x, ha(.24, f0 * (1.18 - .035 * k + .05 * (k % 2))), k * .165, 1 - k * .05) for k in range(n)]; return x
save('laugh', room(laugh(9, 255), 1.2, .25))
d = 5.0; L = []
for ch in range(2):
    t = T(d); x = np.zeros(len(t)); put(x, thud(1.6, 160, 36, 3, 7), 0, 1.8); g = groove(4., 133, 2); put(x, g, .1, .9); x += .25 * sum(np.sin(2 * np.pi * f * t * (1 + .002 * ch)) for f in (392, 494, 587, 784, 988)) * curve(t, (0, 0), (.03, 1), (1., .5), (3, 0), (d, 0)); x += shaped(d, lambda s, q: band(q, 5200 * 2 ** (-.8 * s), .7) * np.exp(-s * 2.4) * 1.6); L.append(room(x, 2., .3, 5000, .012 + .011 * ch)[:int(5.6 * SR)])
save('gear5', np.stack(L), peak=.95)
save('chest', room(1.5 * drum(.9, 62, 6) + .8 * thud(.9, 150, 48, 8), .9, .28))
d = .7; t = T(d); save('boing', room(drive(np.sin(2 * np.pi * np.cumsum(ecurve(t, (0, 150), (.05, 420), (.7, 230)) * (1 + .22 * np.sin(2 * np.pi * 13 * t) * np.exp(-t * 3))) / SR) * np.exp(-t * 5.5), 2) + .3 * np.sin(2 * np.pi * np.cumsum(ecurve(t, (0, 700), (.7, 380)) * (1 + .22 * np.sin(2 * np.pi * 13 * t))) / SR) * np.exp(-t * 8), .5, .18))
d = 1.6; t = T(d); x = np.zeros(len(t))
for k, f in enumerate((1568, 1976, 2349, 3136, 2637, 3520)): y = T(.8); put(x, np.sin(2 * np.pi * f * y) * np.exp(-y * 7) + .4 * np.sin(2 * np.pi * f * 2.76 * y) * np.exp(-y * 14), k * .07, .5)
save('star', room(x, 1.2, .35))
d = 3.2; t = T(d); x = sum(np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * np.exp(-t * k) for f, k in zip(rng.uniform(320, 7800, 46), rng.uniform(1.2, 4.5, 46))) * .09 + shaped(d, lambda s, q: band(q, 6200, .5) * np.exp(-s * 2.2) * 2.4) + 1.3 * thud(d, 150, 45, 5, 7)
save('cymbal', room(x, 1.6, .25))
def bolt(d, k): return shaped(d, lambda s, q: band(q, 3400 * 2 ** (-1.6 * s), .5) * np.exp(-s * k) * (rng.random(len(q)) ** 2 * 2 + .2))
save('zap', room(bolt(1.2, 5) * 1.5 + drive(saw(ecurve(T(1.2), (0, 900), (1.2, 70)) * (1 + .3 * np.sign(np.sin(2 * np.pi * 47 * T(1.2))))) * np.exp(-T(1.2) * 6), 3) * .5, 1., .25))
d = 3.6; L = []
for ch in range(2): x = bolt(d, 9) * 2.4 + shaped(d, lambda s, q: band(q, 210 * 2 ** (-.5 * s), .8) * np.exp(-s * 1.4) * (1 + .7 * np.sin(2 * np.pi * (5 + ch) * s + 3 * np.sin(2.3 * s))) * 2.6) + 1.6 * thud(d, 200, 34, 3, 7); L.append(room(x, 2.4, .35, 3800, .013 + .012 * ch)[:int(4.6 * SR)])
save('thunder', np.stack(L), peak=.95)
d = 1.7; t = T(d); f = ecurve(t, (0, 70), (d, 330)); save('grow', room(drive(saw(f * (1 + .06 * np.sin(2 * np.pi * 11 * t))), 2) * curve(t, (0, 0), (.1, .6), (1.4, 1), (d, 0)) * .6 + shaped(d, lambda s, q: band(q, 500 * 2 ** (1.5 * s), .8) * (.3 + s)) * 1.2, .8, .25))
d = 5.5; t = T(d); L = []
for ch in range(2):
    x = 2.2 * thud(d, 230, 24, 1.3, 9) + shaped(d, lambda s, q: band(q, 1900 * 2 ** (-1.7 * s), 1.4) * np.exp(-s * 3) * 4 + band(q, 130, 1.) * np.exp(-s * .9) * 3) + .3 * sum(np.sin(2 * np.pi * q * t) * np.exp(-t * 1.6) for q in (49, 73.5, 98, 147))
    for b in (.5, 1., 1.5, 1.75): put(x, thud(1.5, 150, 34, 3, 6), b, .9 - b * .3)
    L.append(room(x, 3.4, .4, 3400, .014 + .013 * ch)[:int(7 * SR)])
save('bajrang', np.stack(L), peak=.97)

# ---------------- Blackbeard ----------------
# darkness: a deep breath that swallows itself
d = 1.6; t = T(d); save('dark_on', room(drive(saw(ecurve(t, (0, 34), (.5, 92), (d, 30)) * (1 + .1 * np.sin(2 * np.pi * 9 * t))), 2.6) * curve(t, (0, 0), (.35, 1), (d, 0)) * .7 + shaped(d, lambda s, q: band(q, 240 * 2 ** (2 * np.sin(np.pi * min(s, 1.5) / 1.5)), .5) * np.sin(np.pi * s / d) * 2.4) + .8 * thud(d, 90, 32, 3), 1.8, .35, 2600))
d = 1.1; t = T(d); save('dark_grab', room(shaped(d, lambda s, q: band(q, 300 * 2 ** (3.2 * s / .55), .5) * (s < .55) * (s / .55) ** 2 * 4) + drive(saw(ecurve(t, (0, 40), (.55, 210), (d, 40))) * curve(t, (0, .1), (.52, 1), (.6, 0), (d, 0)), 2.5) * .7 + np.where(t > .55, 1, 0) * np.roll(thud(d, 150, 38, 6, 6), int(.55 * SR)) * 1.4, 1.2, .3, 3200))
d = 3.4; L = []
for ch in range(2): t = T(d); L.append(room(1.7 * thud(d, 120, 26, 1.6, 6) + drive(saw(ecurve(t, (0, 60), (.4, 30), (d, 24)) * (1 + .12 * np.sin(2 * np.pi * (5 + ch) * t))), 3) * curve(t, (0, 0), (.1, 1), (2, .7), (d, 0)) * .6 + shaped(d, lambda s, q: band(q, 900 * 2 ** (-2.4 * min(s, 1.5)), .7) * np.exp(-s * .9) * 2.6), 2.6, .4, 2200, .013 + .012 * ch)[:int(4 * SR)])
save('dark_hole', np.stack(L), peak=.95)
d = 3.; L = []
for ch in range(2): t = T(d); L.append(room(1.8 * thud(d, 210, 34, 2.4, 7) + shaped(d, lambda s, q: band(q, 160 * 2 ** (3.4 * min(s, .5)), 1.1) * np.exp(-s * 1.8) * 3 + band(q, 3200, 1.) * np.exp(-s * 11) * 3) + drive(saw(ecurve(t, (0, 30), (.4, 130), (d, 40))) * np.exp(-t * 2), 3) * .6, 2.2, .35, 3800, .013 + .012 * ch)[:int(3.8 * SR)])
save('dark_free', np.stack(L), peak=.95)
# quakes: the air is a pane of glass and it breaks
def glass(d, n, lo, hi, k, spread):
    x = np.zeros(int(d * SR))
    for _ in range(n):
        f = rng.uniform(lo, hi); y = T(min(.5, d)); put(x, (np.sin(2 * np.pi * f * y) + .5 * np.sin(2 * np.pi * f * 1.73 * y)) * np.exp(-y * rng.uniform(k * .5, k * 2)), rng.exponential(spread), rng.uniform(.04, .2))
    return x
d = 1.; save('quake_on', room(glass(d, 26, 1800, 7000, 26, .12) + thud(d, 110, 40, 6) * .9 + shaped(d, lambda s, q: band(q, 5000, .8) * np.exp(-s * 22) * 2.4), 1., .28))
d = 3.; L = []
for ch in range(2): snap = shaped(d, lambda s, q: band(q, 4600, 1.3) * np.exp(-s * 30) * 7 + band(q, 520 * 2 ** (-1.4 * s), 1.1) * np.exp(-s * 3.2) * 2.6); L.append(room(snap + glass(d, 90, 1400, 9000, 20, .22) * 1.1 + 1.9 * thud(d, 230, 32, 2.2, 8), 2.2, .32, 5200, .013 + .012 * ch)[:int(3.8 * SR)])
save('quake_hit', np.stack(L), peak=.95)
d = 4.2; L = []
for ch in range(2):
    t = T(d); trem = .55 + .45 * np.sin(2 * np.pi * (11 + ch) * t + 2 * np.sin(5 * t)); x = 2. * thud(d, 150, 24, 1.2, 8) + bp(rng.standard_normal(len(t)), 90, 1.) * trem * np.exp(-t * .9) * 3.2 + bp(rng.standard_normal(len(t)), 900, 1.1) * np.exp(-t * 2.2) * 1.2
    for _ in range(26): put(x, thud(.4, rng.uniform(160, 420), rng.uniform(60, 130), 14), rng.uniform(.1, 2.8), rng.uniform(.08, .35))
    L.append(room(x, 2.4, .32, 3000, .013 + .012 * ch)[:int(4.8 * SR)])
save('quake_slam', np.stack(L), peak=.95)
d = 5.; L = []
for ch in range(2): L.append(room(shaped(d, lambda s, q: (band(q, 260 * 2 ** (1.6 * min(s / 1.9, 1)), 1.) * min(s / 1.9, 1) ** 1.6 * 1.6 + (s > 1.85) * (band(q, 1500, 1.4) * np.exp(-(s - 1.85) * 1.2) * 2.6 + band(q, 120, 1.) * np.exp(-(s - 1.85) * 1.6) * 2.6)) * (1 + .3 * np.sin(2 * np.pi * (3 + ch) * s))), 1.8, .28, 5000, .013 + .012 * ch)[:int(5.6 * SR)])
save('wave', np.stack(L), peak=.95)
d = 3.; t = T(d); save('dark_loop', loop(drive(np.sin(2 * np.pi * 41 * t) + .6 * np.sin(2 * np.pi * 61.67 * t) + .4 * saw(31 * np.ones(len(t))), 2.) * (.65 + .35 * np.sin(2 * np.pi * 2 * t / 1.)) * .6 + bp(rng.standard_normal(len(t)), 420, .6) * (.6 + .4 * np.sin(2 * np.pi * 3 * t)) * 1.1), True)
d = 3.; t = T(d); save('quake_loop', loop(bp(rng.standard_normal(len(t)), 75, .7) * (.55 + .45 * np.sin(2 * np.pi * 17 * t)) * 2.6 + (np.sin(2 * np.pi * 1245 * t) + np.sin(2 * np.pi * 1251 * t)) * .05 * (.5 + .5 * np.sin(2 * np.pi * 7 * t)) + bp(rng.standard_normal(len(t)), 2600, .4) * (.5 + .5 * np.sin(2 * np.pi * 23 * t)) * .22), True)
d = 1.3; x = np.zeros(int(d * SR))
for k in range(34):                                                  # iron links rattling out
    f = rng.uniform(1500, 3600); y = T(.16); put(x, sum(np.sin(2 * np.pi * f * r * y) * g for r, g in ((1, 1), (1.51, .7), (2.27, .5), (3.1, .3))) * np.exp(-y * rng.uniform(28, 60)), min(1.05, k * .021 + rng.uniform(0, .012) + (k > 26) * .12), rng.uniform(.15, .5) * (1.6 if k > 30 else 1))
save('chain', room(x + .5 * thud(d, 130, 50, 9), .7, .22))
