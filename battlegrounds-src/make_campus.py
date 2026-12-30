# Builds the school campus: halls, pagoda, gates, walls, trees and the light that falls on them.
# Usage: python3 make_campus.py assets_dir      (needs: pip install bpy numpy pillow scipy)
import sys, math, json, numpy as np
from multiprocessing import Pool
from PIL import Image, ImageFilter
from scipy.ndimage import gaussian_filter
import bpy
from mathutils.bvhtree import BVHTree
from mathutils import Vector
OUT = sys.argv[1]; rng = np.random.default_rng(7); SUN = np.array([.45, .8, .4]); SUN /= np.linalg.norm(SUN)
ROOF, PLASTER, PLANK, SHOJI, STONE, FACADE, RAFTER, PAVE, PLAIN, DOOR = range(10)
SCALE = [1.2, 3, 2, 1, 4, 1, .8, 3, 1, 1]                      # metres one picture covers (1 = the caller says)

# ---- pictures ------------------------------------------------------------------------------------------
def tile_noise(n, s, seed=0): r = np.random.default_rng(seed); a = gaussian_filter(r.standard_normal((n, n)), s, mode='wrap'); return (a - a.min()) / (a.max() - a.min())
def pictures(N=512):
    y, x = np.mgrid[0:N, 0:N] / N; P = []; c = lambda *v: np.array(v, float)[None, None]
    g3, g12, g1 = (tile_noise(N, s, s) for s in (3, 24, 1))
    # roof: round cover tiles over flat ones, in rows
    k = x * 4; f = k % 1; rib = np.clip(1 - np.abs(f - .5) / .27, 0, 1) ** .5; row = (y * 4 + .0) % 1; per = rng.uniform(.86, 1.08, (4, 4))[(y * 4).astype(int) % 4, (k.astype(int)) % 4]
    v = (.56 + .22 * rib * (1 - .55 * np.clip((f - .5) * 2.4, -.25, 1)) - .20 * (rib < .02) ) * per; v *= 1 - .42 * np.exp(-row * 11); v += .10 * np.exp(-((row - .93) * 18) ** 2) * (rib > .1); v *= .88 + .24 * g12
    P.append(v[..., None] * c(1.0, 1.015, 1.06))
    P.append((.90 + .05 * g12 + .03 * g3)[..., None] * c(1.0, .98, .93))
    # planks
    pl = (x * 8) % 1; id = (x * 8).astype(int); tone = rng.uniform(.75, 1.1, 8)[id]; grain = tile_noise(N, 1.2, 9); grain = gaussian_filter(grain, (14, .5), mode='wrap'); grain = (grain - grain.min()) / np.ptp(grain); v = tone * (.75 + .5 * grain) * (1 - .6 * (np.minimum(pl, 1 - pl) < .05)); P.append(v[..., None] * c(.36, .235, .165))
    # paper window, one pane frame
    fr = np.minimum(np.minimum(x, 1 - x), np.minimum(y, 1 - y)); bars = np.minimum(np.abs((x * 4) % 1 - .5), 1) > .455; bars |= np.abs((y * 5) % 1 - .5) > .45; m = np.where(fr < .055, 1, np.where(bars, .85, 0)); paper = c(1., .985, .93) * (.90 + .1 * g12)[..., None] * (1 - .18 * (y - .3) ** 2)[..., None]; P.append(paper * (1 - m[..., None]) + c(.20, .125, .085) * m[..., None] * (.8 + .4 * g3)[..., None])
    # fitted boulders
    pts = rng.random((46, 2)); d = np.full((2, N, N), 9.); who = np.zeros((N, N), int)
    for i, (a, b) in enumerate(pts):
        dx = np.abs(x - a); dx = np.minimum(dx, 1 - dx); dy = np.abs(y - b); dy = np.minimum(dy, 1 - dy); q = np.hypot(dx, dy * 1.25); new = q < d[0]; d[1] = np.where(new, d[0], np.minimum(d[1], q)); who[new] = i; d[0] = np.minimum(d[0], q)
    e = np.clip((d[1] - d[0]) * 26, 0, 1); sh = rng.uniform(.62, 1.0, 46)[who]; v = (sh * (.75 + .35 * g3) * (.35 + .65 * e ** .6)); P.append(v[..., None] * c(.70, .69, .66))
    # main hall front: one bay, one floor. balcony rail, posts, lit lattice
    lat = ((x * 10) % 1 < .34) | ((y * 12) % 1 < .16); glow = np.exp(-((x - .5) ** 2 * 5 + (y - .48) ** 2 * 7)); v = np.where(lat[..., None], c(.20, .075, .045), c(.95, .50, .22) * (.35 + .75 * glow)[..., None])
    post = np.minimum(x, 1 - x) < .07; beam = (y < .10); rail = (y > .74); rl = ((x * 12) % 1 < .28) | (np.abs(y - .76) < .018) | (np.abs(y - .86) < .012) | (y > .95); v = np.where(rail[..., None], np.where(rl[..., None], c(.40, .15, .085), c(.09, .04, .035)), v); v = np.where((post | beam)[..., None], c(.34, .13, .075) * (.8 + .4 * g3)[..., None], v); v = np.where(((y > .10) & (y < .20))[..., None], v * .55, v); P.append(v)
    # under the eaves
    f = (x * 4) % 1; v = np.where(f < .42, .9 - .3 * np.abs(f - .21) / .21, .38); P.append((v * (.85 + .3 * g3))[..., None] * c(.42, .27, .18))
    # paving
    rows = 6; r = (y * rows).astype(int); off = np.array([.0, .37, .12, .55, .28, .7])[r % 6]; cx = (x * 4 + off) % 4; ci = cx.astype(int); fx = cx % 1; fy = (y * rows) % 1; e = np.minimum(np.minimum(fx, 1 - fx) / 1.5, np.minimum(fy, 1 - fy)); sh = rng.uniform(.8, 1.02, (rows, 4))[r % rows, ci % 4]; v = sh * (.86 + .2 * g3) * (.55 + .45 * np.clip(e * 22, 0, 1)); P.append(v[..., None] * c(.78, .765, .72))
    P.append((.92 + .08 * g3)[..., None] * c(1, 1, 1))
    # doors: two leaves with iron studs
    leaf = (x * 2) % 1; v = np.full((N, N), .85) * (.8 + .4 * grain); fr = np.minimum(np.minimum(leaf, 1 - leaf) * .5, np.minimum(y, 1 - y)); v = np.where(fr < .035, .55, v); cross = np.minimum(np.abs(y - .36), np.abs(y - .68)) < .03; v = np.where(cross, 1.15, v); lattice = (y < .30) & (y > .06) & (fr > .035); v = np.where(lattice & (((x * 22) % 1) < .45), .45, v); rgb = v[..., None] * c(.36, .23, .155); st = (np.hypot(((x * 14) % 1) - .5, ((y * 14) % 1) - .5) < .2) & cross; rgb = np.where(st[..., None], c(.75, .62, .34), rgb); P.append(rgb)
    im = np.concatenate([np.clip(p * np.ones((N, N, 3)), 0, 1) for p in P]); Image.fromarray((im * 255).astype('uint8')).save(f'{OUT}/campus_tex.jpg', quality=88)

# ---- a pile of triangles -----------------------------------------------------------------------------------
class Pile:
    def __init__(s): s.P, s.N, s.U, s.L, s.C, s.F, s.n = [], [], [], [], [], [], 0; s.x = s.z = s.y = 0.; s.yaw = 0; s.solids = []; s.group = 0; s.G = []
    def at(s, x, z, y=0., yaw=0): s.x, s.z, s.y, s.yaw = x, z, y, yaw; return s
    def tf(s, p, vec=False): c, k = [(1, 0), (0, 1), (-1, 0), (0, -1)][s.yaw]; q = np.stack([p[..., 0] * c + p[..., 2] * k, p[..., 1], -p[..., 0] * k + p[..., 2] * c], -1); return q if vec else q + [s.x, s.y, s.z]
    def grid(s, P, U, layer, tint=(1, 1, 1), flip=False, smooth=True):       # P: rows x cols x 3
        P = np.asarray(P, float); U = np.asarray(U, float) / SCALE[layer]; h, w = P.shape[:2]; du = np.gradient(P, axis=1) if w > 2 else np.repeat((P[:, 1:] - P[:, :1]), 2, 1); dv = np.gradient(P, axis=0) if h > 2 else np.repeat((P[1:] - P[:1]), 2, 0); n = np.cross(du, dv); 
        if flip: n = -n
        n /= np.maximum(np.linalg.norm(n, axis=-1, keepdims=True), 1e-9); i = np.arange(h * w).reshape(h, w); a, b, c, d = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, 1:].ravel(), i[1:, :-1].ravel(); f = np.stack([a, b, c, a, c, d], 1).reshape(-1, 3)
        s.add(s.tf(P).reshape(-1, 3), s.tf(n, True).reshape(-1, 3), U.reshape(-1, 2), layer, tint, f[:, ::-1] if flip else f)
    def add(s, P, N, U, layer, tint, f): m = len(P); s.P.append(P); s.N.append(N); s.U.append(U); s.L.append(np.full(m, layer)); s.C.append(np.broadcast_to(np.asarray(tint, float), (m, 3))); s.F.append(f + s.n); s.G.append(np.full(len(f), s.group)); s.n += m
    # flat rectangle: corner, two edge vectors, cut into cells no bigger than `cell` metres
    def rect(s, o, u, v, layer, tint=(1, 1, 1), cell=1.6, uv=None, us=None, vs=None):
        o, u, v = (np.asarray(q, float) for q in (o, u, v)); lu, lv = np.linalg.norm(u), np.linalg.norm(v); a = np.linspace(0, 1, max(1, math.ceil(lu / cell)) + 1) if us is None else np.asarray(us); b = np.linspace(0, 1, max(1, math.ceil(lv / cell)) + 1) if vs is None else np.asarray(vs); A, B = np.meshgrid(a, b); P = o + A[..., None] * u + B[..., None] * v; k = uv or (lu, lv); s.grid(P, np.stack([A * k[0], (1 - B) * k[1]], -1), layer, tint)
    def box(s, x0, y0, z0, x1, y1, z1, layer, tint=(1, 1, 1), faces='nsewt', cell=2.2, uv=None):
        w, h, d = x1 - x0, y1 - y0, z1 - z0
        if 's' in faces: s.rect((x0, y0, z1), (w, 0, 0), (0, h, 0), layer, tint, cell, uv)
        if 'n' in faces: s.rect((x1, y0, z0), (-w, 0, 0), (0, h, 0), layer, tint, cell, uv)
        if 'e' in faces: s.rect((x1, y0, z1), (0, 0, -d), (0, h, 0), layer, tint, cell, uv)
        if 'w' in faces: s.rect((x0, y0, z0), (0, 0, d), (0, h, 0), layer, tint, cell, uv)
        if 't' in faces: s.rect((x0, y1, z1), (w, 0, 0), (0, 0, -d), layer, tint, cell, uv)
        if 'b' in faces: s.rect((x0, y0, z0), (w, 0, 0), (0, 0, d), layer, tint, cell, uv)
    def beam(s, path, w, h, layer=PLAIN, tint=(1, 1, 1), up=(0, 1, 0)):      # square section along a line
        path = np.asarray(path, float); t = np.gradient(path, axis=0) if len(path) > 2 else np.repeat(path[1:] - path[:1], 2, 0); t /= np.linalg.norm(t, axis=1, keepdims=True); sd = np.cross(t, up); sd /= np.maximum(np.linalg.norm(sd, axis=1, keepdims=True), 1e-6); u = np.cross(sd, t); l = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(path, axis=0), axis=1))]); K = [(-w / 2, 0), (-w / 2, h), (w / 2, h), (w / 2, 0)]
        for (a, b), (c, d) in zip(K, K[1:] + K[:1]): A = path + sd * a + u * b; B = path + sd * c + u * d; s.grid(np.stack([A, B], 1), np.stack([np.stack([l * 0, l], -1), np.stack([l * 0 + abs(c - a) + abs(d - b), l], -1)], 1), layer, tint, flip=True)
        for e, sg in ((0, 1), (-1, -1)): q = [path[e] + sd[e] * a + u[e] * b for a, b in K]; s.grid([[q[0], q[1]], [q[3], q[2]]], [[(0, 0), (0, 1)], [(1, 0), (1, 1)]], layer, tint, flip=sg < 0)
    def tube(s, path, radii, layer, tint=(1, 1, 1), n=8):
        path = np.asarray(path, float); a = np.linspace(0, 2 * np.pi, n + 1); r = np.asarray(radii, float)[:, None]; P = path[:, None] + np.stack([np.cos(a) * r, 0 * a * r, -np.sin(a) * r], -1); l = path[:, 1] - path[0, 1]; s.grid(P, np.stack(np.broadcast_arrays(a[None] * r, l[:, None]), -1), layer, tint)
    def solid(s, w, d, h, roof=None, pad=0.):                                 # something you cannot walk through
        W, D = (w, d) if s.yaw % 2 == 0 else (d, w); o = {'x': round(s.x, 2), 'z': round(s.z, 2), 'w': round(W / 2 + pad, 2), 'd': round(D / 2 + pad, 2), 'h': round(s.y + h, 2)}
        if roof: o.update({k: round(float(v), 3) for k, v in roof.items()}); 
        s.solids.append(o)

GREY, DARK, PALE, WOOD, REDW = (.60, .625, .68), (.36, .35, .43), (.80, .82, .86), (.27, .175, .125), (.27, .115, .07)
curve = lambda v: v * (.60 + .40 * v)
# A tiled roof with lifted corners. The ridge runs along x. hip: how far up the hipped part goes (1 = to the top).
def roof(B, w, d, y, rise, over=1.4, hip=1., lift=.45, tint=GREY, wall=None, cap=PALE, ridge=.42):
    W, D = w / 2 + over, d / 2 + over; nv = max(5, math.ceil(math.hypot(D, rise) / 1.1)); vs = np.unique(np.concatenate([np.linspace(0, 1, nv + 1), [hip]])); up = lambda u, v: lift * np.abs(u) ** 5 * (1 - v) ** 2
    lx = lambda v: W - D * np.minimum(v, hip); slope = np.concatenate([[0], np.cumsum(np.hypot(np.diff(vs) * D, np.diff(curve(vs)) * rise))])
    n = max(4, math.ceil(2 * W / 1.3)); us = np.linspace(-1, 1, n + 1); us = np.sign(us) * np.abs(us) ** .8
    for sg in (1, -1):
        U, V = np.meshgrid(us, vs); X = U * lx(V) * sg; Z = D * (1 - V) * sg; Y = y + rise * curve(V) + up(U, V); B.grid(np.stack([X, Y, Z], -1), np.stack([X * sg, np.repeat(-slope[:, None], n + 1, 1)], -1), ROOF, tint)
        if hip > 0:
            vh = vs[vs <= hip + 1e-6]; m = max(4, math.ceil(2 * D / 1.3)); uh = np.linspace(-1, 1, m + 1); uh = np.sign(uh) * np.abs(uh) ** .8; U, V = np.meshgrid(uh, vh); Zh = -U * D * (1 - V) * sg; Xh = (W - D * V) * sg; Y = y + rise * curve(V) + up(U, V); B.grid(np.stack([Xh, Y, Zh], -1), np.stack([-Zh * sg, np.repeat(-slope[:len(vh), None], m + 1, 1)], -1), ROOF, tint)
        # edge of the eaves, then the timber below it
        for L, S, ax in ((W, D, 0),) + (((D, W, 1),) if hip > 0 else ()):
            k = np.linspace(-1, 1, max(6, math.ceil(2 * L / 1.6)) + 1); e = up(k, 0); inner = (w / 2, d / 2) if ax == 0 else (d / 2, w / 2)
            pt = lambda a, b, yy: np.stack([a * sg, yy, np.full_like(a, b * sg)] if ax == 0 else [np.full_like(a, b * sg), yy, -a * sg], -1)
            top, low = pt(k * L, S, y + e), pt(k * L, S, y + e - .20); ins = pt(k * inner[0], inner[1] - .05, 0 * k + y + min(.30, rise * .06)); B.grid(np.stack([low, top]), np.stack([np.stack([k * L, 0 * k + .2], -1), np.stack([k * L, 0 * k], -1)]), PLAIN, np.array(cap) * .62); B.grid(np.stack([ins, low]), np.stack([np.stack([k * L, 0 * k + over], -1), np.stack([k * L, 0 * k], -1)]), RAFTER)
    R = lx(1.); top = y + rise * curve(1.)
    B.beam([(-R - .2, top - .1, 0), (0, top - .1, 0), (R + .2, top - .1, 0)] if R > .3 else [(-.3, top - .1, 0), (.3, top - .1, 0)], ridge * .8, ridge + .1, PLAIN, np.array(cap) * .8)
    for a in (-1, 1):
        if R > .3: B.box(a * (R + .22) - .16, top - .35, -.30, a * (R + .22) + .16, top + ridge + .28, .30, PLAIN, np.array(cap) * .62, 'nsewt')
        for b in (-1, 1):
            if hip > 0: v = np.linspace(.0, hip, 7); B.beam(np.stack([a * (W - D * v), y + rise * curve(v) + up(np.ones(7), v) - .02, b * D * (1 - v)], -1), .26, .24, PLAIN, np.array(cap) * .8)
            if hip < 1: v = np.linspace(hip, 1, 6); B.beam(np.stack([0 * v + a * (R - .05), y + rise * curve(v) - .02, b * D * (1 - v)], -1), .24, .24, PLAIN, np.array(cap) * .8); B.beam(np.stack([0 * v + a * (R + .02), y + rise * curve(v) - .42, b * D * (1 - v)], -1), .10, .40, PLAIN, WOOD)
        if hip < 1:                                                   # the triangle under the ridge
            v = np.linspace(hip, 1, 6); X = 0 * v + a * (R - .5); lo = y + rise * curve(hip) - .3; Zs = D * (1 - v); P = np.stack([np.stack([X, y + rise * curve(v), Zs], -1), np.stack([X, y + rise * curve(v), -Zs], -1)], 1); B.grid(P, P[..., [2, 1]], wall if wall is not None else PLASTER, (.9, .88, .84) if wall is None else (1, 1, 1), flip=a < 0)

            for zz in (-.33, 0, .33): zz *= D * (1 - hip); t = 1 - abs(zz) / D; B.box(a * (R - .47) - .06, lo, zz - .09, a * (R - .47) + .06, y + rise * curve(t) - .1, zz + .09, PLAIN, WOOD, 'ewns')
    if over > .8 and w > 1: i = .22; t = y + rise * curve((over + i) / D) - .05; B.box(-w / 2 + i, y - .5, -d / 2 + i, w / 2 - i, t, d / 2 - i, PLAIN, WOOD, 'nsew', 2.4)   # closes the gap between wall and roof
    return {'W': W, 'D': D, 'r': rise, 'hip': hip, 'ax': B.yaw % 2, 'e': B.y + y}

# One side of a wooden hall, seen from outside, standing on the line z = 0 from -w/2 to w/2
def front(B, w, h, base, put, bays, seed, door=None, white=.25):
    r = np.random.default_rng(seed); n = bays; bw = w / n; rows = np.array([0, .30, .62, .82, 1.]); t = np.array([.92, .82, .75])
    def panel(x0, x1, y0, y1, layer, tint=(1, 1, 1), uv=None, o=0.): a, b, c = put(x0, y0, o), put(x1, y0, o), put(x0, y1, o); B.rect(a, np.subtract(b, a), np.subtract(c, a), layer, tint, 1.7, uv)
    H = h - base; y1, y2, y3 = base + H * .26, base + H * .72, base + H * .80
    for k in range(n):
        x0 = -w / 2 + k * bw; x1 = x0 + bw; kind = 'door' if door is not None and k in door else 'shoji' if r.random() > white else 'plaster'
        if kind == 'door': panel(x0, x1, base, y2, DOOR, uv=(1, 1), o=-.05)
        elif kind == 'shoji': panel(x0, x1, base, y1, PLANK); panel(x0, x1, y1, y2, SHOJI, uv=(max(1, round(bw / 1.0)), max(1, round((y2 - y1) / 1.2))), o=-.06)
        else: panel(x0, x1, base, y1, PLANK); panel(x0, x1, y1, y2, PLASTER)
        panel(x0, x1, y2, h, PLASTER)
    for k in range(n + 1): x = -w / 2 + k * bw; q = .13; a, b = put(x - q, base, .10), put(x + q, base, .10); B.rect(a, np.subtract(b, a), (0, h - base, 0), PLANK, (.8, .8, .8), 2.2); [B.rect(put(x + sg * q, base, -.06 if sg > 0 else .10) if False else put(x + sg * q, base, .10 if sg > 0 else -.06), np.subtract(put(0, 0, -.06 if sg > 0 else .10), put(0, 0, .10 if sg > 0 else -.06)), (0, h - base, 0), PLANK, (.6, .6, .6), 2.4) for sg in (1, -1)]
    for yy, th in ((y1, .16), (y2, .20), (base, .22)): a = np.array(put(-w / 2 - .12, yy, .14)); b = np.array(put(w / 2 + .12, yy, .14)); inn = np.subtract(put(0, 0, -.05), put(0, 0, .14)); B.rect(a, b - a, (0, th, 0), PLAIN, WOOD, 2.4); B.rect(a + [0, th, 0], b - a, inn, PLAIN, WOOD, 3.)
def hall(B, x, z, w, d, yaw, h=3.6, rise=3., over=1.5, hip=.5, base=.55, door=(), seed=1, white=.25, bay=2., steps=True, tint=GREY, lift=.4, pad=.25):
    B.at(x, z, 0, yaw); B.box(-w / 2 - .7, 0, -d / 2 - .7, w / 2 + .7, base, d / 2 + .7, STONE, (.95, .95, .95)); n, m = max(2, round(w / bay)), max(2, round(d / bay)); dd = lambda s: [round(v * (n - 1)) for v in s] if s else None
    front(B, w, h, base, lambda a, y, o: (a, y, d / 2 + o), n, seed, dd(door), white); front(B, w, h, base, lambda a, y, o: (-a, y, -d / 2 - o), n, seed + 1, None, white); front(B, d, h, base, lambda a, y, o: (w / 2 + o, y, -a), m, seed + 2, None, white + .2); front(B, d, h, base, lambda a, y, o: (-w / 2 - o, y, a), m, seed + 3, None, white + .2)
    for v in door: dx = -w / 2 + (round(v * (n - 1)) + .5) * w / n; [B.box(dx - 1.5, 0, d / 2 + .7 + i * .38, dx + 1.5, base * (1 - (i + 1) / 3.6), d / 2 + 1.1 + i * .38, STONE, (1.05, 1.05, 1.05), 'sewt') for i in range(2)]
    R = roof(B, w, d, h, rise, over, hip, lift, tint); B.solid(w, d, h, R, pad)
    # brackets under the eaves
    for sz in (1, -1): [B.box(xx - .10, h - .42, sz * (d / 2 + .05) - .1, xx + .10, h - .12, sz * (d / 2 + .75) + .1, PLAIN, WOOD, 'ewsnb', 9) if sz > 0 else B.box(xx - .10, h - .42, -(d / 2 + .85), xx + .10, h - .12, -(d / 2 - .05), PLAIN, WOOD, 'ewsnb', 9) for xx in np.linspace(-w / 2, w / 2, n + 1)]

def wall(B, x0, z0, x1, z1, h=2.6):                                   # white wall on stones with its own little roof
    L = math.hypot(x1 - x0, z1 - z0); yaw = 0 if abs(z1 - z0) < .1 else 1; B.at((x0 + x1) / 2, (z0 + z1) / 2, 0, yaw); B.box(-L / 2, 0, -.55, L / 2, .8, .55, STONE, (1, 1, 1), 'nst', 2.6); B.box(-L / 2, .8, -.35, L / 2, h, .35, PLASTER, (1, 1, 1), 'ns', 2.6)
    for q in np.arange(-L / 2 + 1.5, L / 2, 3.): B.box(q - .1, .8, -.42, q + .1, h, .42, PLAIN, WOOD, 'nsew', 9)
    for yy in (1.5, 2.05): B.box(-L / 2, yy, -.38, L / 2, yy + .07, .38, PLAIN, (.93, .91, .86), 'nst', 9)
    roof(B, L - .2, .7, h, .75, .55, 0., 0., GREY, ridge=.24); B.solid(L, 1.1, h + .3)
def gate(B, x, z, yaw=0, w=9., h=4.6, doors=True):
    B.at(x, z, 0, yaw); B.box(-w / 2 - .5, 0, -2.4, w / 2 + .5, .3, 2.4, PAVE); 
    for a in (-1, 1):
        for zz in (-1.6, 0, 1.6): B.box(a * w * .30 - .28, .3, zz - .28, a * w * .30 + .28, h, zz + .28, PLANK, (.95, .95, .95), 'nsew', 1.6)
        B.box(min(a * w * .30, a * w / 2), .3, -.3, max(a * w * .30, a * w / 2), h, .3, PLASTER, faces='nsew'); B.box(min(a * w * .30, a * w / 2), .3, -.36, max(a * w * .30, a * w / 2), 1.5, .36, PLANK, faces='nst')
    B.box(-w / 2 - .3, h - .9, -.35, w / 2 + .3, h - .35, .35, PLANK, (.9, .9, .9), 'nsewb'); [B.box(-w * .32, h - .55, zz - .2, w * .32, h - .1, zz + .2, PLANK, (.85, .85, .85), 'nsewb') for zz in (-1.6, 1.6)]
    if doors: B.rect((-w * .28, .3, .06), (w * .56, 0, 0), (0, h - 1.1, 0), DOOR, uv=(1, 1)); B.rect((w * .28, .3, -.06), (-w * .56, 0, 0), (0, h - 1.1, 0), DOOR, uv=(1, 1)); B.solid(w, 1.2, h, None)
    else: [B.at(x + (a * w * .4 if yaw == 0 else 0), z + (0 if yaw == 0 else a * w * .4), 0, yaw).solid(w * .25, 1.2, h) for a in (-1, 1)]; B.at(x, z, 0, yaw)
    roof(B, w, 3.6, h, 2.5, 1.5, 0., .25, GREY)
def lantern(B, x, z):
    B.at(x, z); s = (.98, .98, .95); B.box(-.42, 0, -.42, .42, .18, .42, PLAIN, np.multiply(s, .62)); B.tube([(0, .18, 0), (0, .3, 0), (0, 1.15, 0), (0, 1.25, 0)], [.2, .14, .13, .22], PLAIN, np.multiply(s, .66)); B.box(-.27, 1.25, -.27, .27, 1.36, .27, PLAIN, np.multiply(s, .62), 'nsewt'); B.box(-.19, 1.36, -.19, .19, 1.72, .19, PLAIN, (1.0, .80, .48), 'nsew')
    for a in (-1, 1): [B.box(a * .19 - .05, 1.36, b * .19 - .05, a * .19 + .05, 1.72, b * .19 + .05, PLAIN, np.multiply(s, .6), 'nsew') for b in (-1, 1)]
    k = [(.46, 1.70), (.44, 1.78), (.12, 2.02), (.05, 2.06), (.10, 2.14), (.01, 2.30)]; a = np.arange(5) * math.pi / 2 + math.pi / 4; P = np.array([[(r * 1.25 * math.cos(q), y, -r * 1.25 * math.sin(q)) for q in a] for r, y in k]); B.grid(P, P[..., :2], PLAIN, np.multiply(s, .64)); B.solid(.7, .7, 2.)
def rock(B, x, z, r, h):
    a = np.linspace(0, 2 * np.pi, 10); q = rng.uniform(.8, 1.15, 9); q = np.append(q, q[0]); P = np.array([[(r * k * math.cos(t) * s, y * h, -r * k * math.sin(t) * s) for t, k in zip(a, q)] for y, s in ((-.1, 1.05), (.35, 1.), (.75, .72), (1., .02))]); B.at(x, z); B.grid(P, P[..., [0, 1]] + P[..., [2, 1]], STONE, (.95, .97, .93))

def campus():
    B = Pile(); g = lambda n: setattr(B, 'group', n)
    g(0); hall(B, 0, -29, 21, 12, 0, 4.7, 5.2, 2.1, .48, .9, (.5,), 3, .1, 2.1, lift=.7)
    g(1)                                                                # the main hall: six floors of balconies on a stone base
    X, Z, w, d, F, fh, b0 = 9, -64, 37.8, 27, 6, 3.5, 3.4; B.at(X, Z); P = lambda k, y, z: [(-k, y, z), (k, y, z)]
    for zz, sx, sz in ((d / 2 + 3, w / 2 + 3, 1), (-d / 2 - 3, w / 2 + 3, -1)): B.rect((-sx * sz - .8 * sz, 0, zz + .8 * sz), (2 * sx * sz + 1.6 * sz, 0, 0), (0, b0, -.8 * sz), STONE, cell=2.4)
    for xx, s2 in ((w / 2 + 3, 1), (-w / 2 - 3, -1)): B.rect((xx + .8 * s2, 0, (d / 2 + 3.8) * s2), (0, 0, -(d + 7.6) * s2), (-.8 * s2, b0, 0), STONE, cell=2.4)
    B.rect((-w / 2 - 3.8, b0, d / 2 + 3.8), (w + 7.6, 0, 0), (0, 0, -d - 7.6), PAVE, cell=2.4); B.solid(w + 7.6, d + 7.6, b0)
    top = b0 + F * fh; bw = 1.8
    def tower(x0, z0, x1, z1, y0, y1, fl):
        for f in range(fl):
            a, b = y0 + f * fh, y0 + (f + 1) * fh
            for o, u, L in (((x0, a, z1), (x1 - x0, 0, 0), x1 - x0), ((x1, a, z0), (x0 - x1, 0, 0), x1 - x0), ((x1, a, z1), (0, 0, z0 - z1), z1 - z0), ((x0, a, z0), (0, 0, z1 - z0), z1 - z0)): n = round(L / bw); B.rect(o, u, (0, fh, 0), FACADE, uv=(n, 1), us=np.linspace(0, 1, max(2, n // 2) + 1), vs=(0, .5, .85, 1))
            B.box(x0 - 1.05, a - .14, z0 - 1.05, x1 + 1.05, a + .10, z1 + 1.05, PLAIN, REDW, 'nsewtb' if f else 'nsewt', 2.4)
            for zz in (z0 - 1, z1 + 1): B.beam([(x0 - 1, a + .95, zz), (x1 + 1, a + .95, zz)], .10, .10, PLAIN, np.multiply(REDW, 1.25)); B.beam([(x0 - 1, a + .5, zz), (x1 + 1, a + .5, zz)], .06, .06, PLAIN, REDW)
            for xx in (x0 - 1, x1 + 1): B.beam([(xx, a + .95, z0 - 1), (xx, a + .95, z1 + 1)], .10, .10, PLAIN, np.multiply(REDW, 1.25)); B.beam([(xx, a + .5, z0 - 1), (xx, a + .5, z1 + 1)], .06, .06, PLAIN, REDW)
        H = y0 + fl * fh
        for k in np.linspace(x0 - 1, x1 + 1, round((x1 - x0 + 2) / bw) + 1): [B.box(k - .11, y0, zz - .11, k + .11, H, zz + .11, PLAIN, np.multiply(REDW, 1.1), 'nsew', 3.5) for zz in (z0 - 1, z1 + 1)]
        for k in np.linspace(z0 - 1, z1 + 1, round((z1 - z0 + 2) / bw) + 1)[1:-1]: [B.box(xx - .11, y0, k - .11, xx + .11, H, k + .11, PLAIN, np.multiply(REDW, 1.1), 'nsew', 3.5) for xx in (x0 - 1, x1 + 1)]
    tower(-w / 2, -d / 2, w / 2, d / 2, b0, top, F); tower(-9.9, d / 2 + 1.0, 2.7, d / 2 + 2.9, b0, top - fh, F - 1)
    B.box(-11.6, top - fh, d / 2 + .9, 4.4, top - fh + .35, d / 2 + 4.6, PLAIN, (.86, .82, .72), 'nsewtb'); [B.box(k - .06, top - fh + .35, d / 2 + 4.45, k + .06, top - fh + 1.35, d / 2 + 4.57, PLAIN, (.80, .75, .64), 'nsew', 9) for k in np.linspace(-11.5, 4.3, 17)]; B.beam([(-11.6, top - fh + 1.3, d / 2 + 4.5), (4.4, top - fh + 1.3, d / 2 + 4.5)], .16, .12, PLAIN, (.86, .82, .72))
    PUR = (.40, .33, .43); B.box(-w / 2 + .3, top - .6, -d / 2 + .3, w / 2 - .3, top + 1.4, d / 2 - .3, PLAIN, REDW, 'nsew', 3); B.box(-w / 2 - 1.2, top - .1, -d / 2 - 1.2, w / 2 + 1.2, top + .9, d / 2 + 1.2, PLAIN, (.46, .34, .25), 'nsew', 2.4); R = roof(B, w + 2, d + 2, top + .9, 11.5, 2.6, .55, 1.5, PUR, PLANK, (.52, .45, .52), .8); B.solid(w, d, top, R)
    for xx in (-9, 9):                                                   # small gables on the front slope
        B.at(X + xx, Z + 11.3, top + 2.6, 1); roof(B, 6.4, 5.0, 0, 2.9, .5, 0., 0., PUR, PLANK, (.60, .52, .56), .35)
    g(2)                                                                # west side of the court
    hall(B, -18.6, 10.5, 25, 8, 1, 3.9, 3.6, 1.5, .5, .6, (.25, .75), 11, .15); hall(B, -18.6, -12.5, 15, 8, 1, 3.6, 3.2, 1.4, .5, .6, (.5,), 21, .55); hall(B, -28, -20, 12, 8, 0, 3.8, 3.4, 1.4, .5, .6, (.5,), 25, .3)
    g(3); hall(B, 17.6, 9.5, 27, 7, 3, 3.6, 3.0, 1.4, .5, .6, (.2, .8), 31, .2); hall(B, 17.6, -12, 5.6, 5.6, 0, 3.4, 3.0, 1.5, 1., .6, (.5,), 35, .5, lift=.5)
    g(4); hall(B, 28.5, -29, 24, 8, 0, 3.8, 3.3, 1.4, .45, .6, (.3, .7), 41, .35); B.at(47.5, -27, 0, 1); hall(B, 47.5, -27, 10, 7, 1, 4.4, 3., .8, 0., .8, (.5,), 45, 1.)
    g(5)                                                                # three-storey pagoda
    x, z = -40, -6; B.at(x, z); B.box(-6.4, 0, -6.4, 6.4, 1., 6.4, STONE); [B.box(-1.6, 0, 6.4 + i * .4, 1.6, 1. - (i + 1) * .25, 6.8 + i * .4, STONE, (1.05, 1.05, 1.05), 'sewt') for i in range(3)]; y = 1.
    for i, (w2, h2) in enumerate(((8.2, 3.7), (7.0, 2.7), (5.8, 2.7))):
        for s in range(4): B.at(x, z, y, s); front(B, w2, h2, .0 if i else .0, lambda a, yy, o, w2=w2: (a, yy, w2 / 2 + o), 3 if i else 4, 50 + i * 4 + s, (1, 2) if i == 0 else None, 0.)
        if i: B.at(x, z, y); [B.beam([(-w2 / 2 - .7, .62, k), (w2 / 2 + .7, .62, k)], .1, .1, PLAIN, WOOD) for k in (-w2 / 2 - .7, w2 / 2 + .7)]; [B.beam([(k, .62, -w2 / 2 - .7), (k, .62, w2 / 2 + .7)], .1, .1, PLAIN, WOOD) for k in (-w2 / 2 - .7, w2 / 2 + .7)]
        B.at(x, z, y); R = roof(B, w2, w2, h2, 4.2 if i == 2 else 2.5, 2.4, 1., .65); 
        if i == 0: B.solid(12.8, 12.8, 1.); B.at(x, z); B.solid(w2, w2, y + h2, None, .3)
        y += h2 + (1.35 if i < 2 else 4.2)
    B.at(x, z, y - .3); B.tube([(0, 0, 0), (0, .5, 0), (0, .55, 0), (0, 5.2, 0)], [.6, .5, .1, .05], PLAIN, (.55, .47, .33)); [B.tube([(0, 1. + k * .4, 0), (0, 1.06 + k * .4, 0), (0, 1.12 + k * .4, 0)], [.42 - k * .035, .46 - k * .035, .42 - k * .035], PLAIN, (.62, .53, .36), 10) for k in range(8)]
    g(6)                                                                # outer walls and the front gate
    gate(B, 0, 31, 0, 11., 5.2); wall(B, -62, 31, -5.6, 31); wall(B, 5.6, 31, 62, 31)
    g(7)                                                                # river, bridge and the back gate
    B.at(-37, -50); [B.rect(o, u, (0, 1.9, 0), STONE, (.95, .95, .95), 2.4) for o, u in (((-25, -1.8, -4), (50, 0, 0)), ((25, -1.8, 4), (-50, 0, 0)), ((25, -1.8, -4), (0, 0, 8)))]
    wall(B, -62, -57.5, -29.6, -57.5); wall(B, -20.4, -57.5, -14.5, -57.5); gate(B, -25, -57.5, 0, 9., 4.4); B.at(-25, -50); k = np.linspace(-1, 1, 15); arc = 1.15 * (1 - k ** 2); pth = lambda xx, up: np.stack([0 * k + xx, arc + up, k * 5.6], -1); deck = np.stack([pth(2.1, .06), pth(-2.1, .06)], 1); B.grid(deck[::-1], np.stack([np.stack([0 * k, k * 5.6], -1), np.stack([0 * k + 4.2, k * 5.6], -1)], 1), PLANK, (1.7, 1.6, 1.5), flip=True)
    if B.N[-1][0][1] < 0: B.N[-1] = -B.N[-1]; B.F[-1] = B.F[-1][:, ::-1]
    for a in (-1, 1):
        B.beam(pth(a * 2.15, -.32), .16, .42, PLAIN, WOOD); B.beam(pth(a * 2.1, .95), .13, .12, PLAIN, np.multiply(WOOD, 1.3)); B.beam(pth(a * 2.1, .55), .08, .08, PLAIN, WOOD); [B.box(a * 2.1 - .08, y0, q - .08, a * 2.1 + .08, y0 + 1.15, q + .08, PLAIN, np.multiply(WOOD, 1.2), 'nsewt', 9) for q, y0 in zip(k[::2] * 5.6, arc[::2])]
    hall(B, -21, -40, 13, 7, 0, 3.5, 3.1, 1.4, .5, .6, (.5,), 61, .3)
    g(8); hall(B, -24, -76, 18, 9, 0, 3.8, 3.8, 1.5, .5, .6, (), 71, .3); hall(B, 40, -88, 18, 9, 1, 4., 4., 1.5, .5, .6, (), 75, .4); hall(B, -56, -26, 14, 8, 1, 3.8, 3.6, 1.4, .5, .6, (), 77, .3)
    g(9)                                                                # pond, rocks, lanterns
    px, pz, pw, pd = 32, -2, 10, 24; B.at(px, pz); [B.rect(o, u, (0, 1.35, 0), STONE, (1, 1, 1), 2.4) for o, u in (((-pw / 2, -1.2, -pd / 2), (pw, 0, 0)), ((pw / 2, -1.2, pd / 2), (-pw, 0, 0)), ((pw / 2, -1.2, -pd / 2), (0, 0, pd)), ((-pw / 2, -1.2, pd / 2), (0, 0, -pd)))]
    for x0, z0, x1, z1 in ((-pw / 2 - .5, -pd / 2 - .5, pw / 2 + .5, -pd / 2), (-pw / 2 - .5, pd / 2, pw / 2 + .5, pd / 2 + .5), (-pw / 2 - .5, -pd / 2, -pw / 2, pd / 2), (pw / 2, -pd / 2, pw / 2 + .5, pd / 2)): B.box(x0, 0, z0, x1, .16, z1, PAVE, (1.05, 1.05, 1.05), 'nsewt')
    for q in range(16): s = rng.integers(4); xx = rng.uniform(-1, 1); a, b = [(px + xx * 5, pz - 12.6), (px + xx * 5, pz + 12.6), (px - 5.7, pz + xx * 12), (px + 5.7, pz + xx * 12)][s]; rock(B, a, b, rng.uniform(.35, .9), rng.uniform(.4, 1.1))
    for z in (-15, -5, 7, 19): lantern(B, -11.2, z); lantern(B, 11.6, z)
    for a in (-4.4, 4.4): lantern(B, a, -19.2)
    return B

# ---- where trees stand -----------------------------------------------------------------------------------------
def trees(S):
    T = []; free = lambda x, z, r: all(abs(x - o['x']) > o.get('W' if not o.get('ax') else 'D', o['w']) + r * .75 or abs(z - o['z']) > o.get('D' if not o.get('ax') else 'W', o['d']) + r * .75 for o in S)
    def tree(x, z, h, r, force=False):
        if not force and (not free(x, z, r) or any(math.hypot(x - t[0], z - t[1]) < (r + t[3]) * .62 for t in T)): return
        if -9 < z + 50 < 9 and x < -11 and not force: return
        if 26 < x < 38 and -15.5 < z < 11.5: return
        T.append((round(x, 2), round(z, 2), round(h, 2), round(r, 2)))
    def fill(x0, x1, z0, z1, n, h=(5, 9), r=(2, 3.4)):
        for _ in range(n * 9): 
            if n <= 0: break
            m = len(T); tree(rng.uniform(x0, x1), rng.uniform(z0, z1), rng.uniform(*h), rng.uniform(*r)); n -= len(T) > m
    fill(-34, -24, -36, -26, 6); fill(-60, -30, -46, -14, 26); fill(-60, -49, -20, 28, 20); fill(-47, -25, 5, 28, 13); fill(-12, 12, -45, -38, 5, (4, 6), (1.6, 2.4)); fill(-16, -12.5, -46, -20, 3, (4, 6), (1.5, 2.2)); fill(39, 60, -20, 28, 28); fill(22.5, 38, 13, 28, 10); fill(34, 60, -48, -34, 14); fill(22.8, 26, -20, 10, 5, (3, 5), (1.2, 1.8)); fill(53, 60, -34, -20, 3)
    return T
def puffs(T):
    r = np.random.default_rng(3); P = []
    for x, z, h, R in T:
        P.append((x, h * .80, z, R * .92)); n = 5
        for k in range(n): a = k / n * 6.283 + r.uniform(0, 1.2); q = R * r.uniform(.50, .72); P.append((x + math.cos(a) * q, h * r.uniform(.52, .74), z + math.sin(a) * q, R * r.uniform(.50, .70)))
        P.append((x + r.uniform(-.3, .3) * R, h * 1.0, z + r.uniform(-.3, .3) * R, R * .58))
    return P

# ---- light --------------------------------------------------------------------------------------------------------
def dirs(n): i = np.arange(n) + .5; y = 1 - i / n; r = np.sqrt(1 - y * y); a = i * 2.399963; return np.stack([r * np.cos(a), y, r * np.sin(a)], 1)
BVH = None; SKY = dirs(28); JIT = [SUN + np.array(j) * .022 for j in ((0, 0, 0), (1, 0, 0), (-1, 0, 0), (0, 0, 1), (0, 0, -1))]; JIT = [Vector(j / np.linalg.norm(j)) for j in JIT]
def lit(job):
    P, N, far = job; out = np.zeros((len(P), 2), 'f4'); cast = BVH.ray_cast
    for i, (p, n) in enumerate(zip(P, N)):
        o = Vector(p + n * .05); s = 0.
        if n @ SUN > .02: s = sum(cast(o, j, 200.)[0] is None for j in JIT) / len(JIT)
        a = w = 0.
        for d in SKY:
            k = d @ n
            if k <= .02: continue
            w += k; h = cast(o, Vector(d), far); a += k * (1 if h[0] is None else .55 * (h[3] / far) ** .7)
        out[i] = s, a / w if w else 0
    return out
def main():
    global BVH
    pictures(); B = campus(); S = B.solids; T = trees(S); g = 20
    for k, (x, z, h, r) in enumerate(T): B.group = 10 + (x > 0) + 2 * (z > -10); B.at(x, z); B.tube([(0, -.1, 0), (0, .4, 0), (0, h * .7, 0)], [r * .15, r * .09, r * .05], PLANK, (1.1, 1., .95), 6); S.append({'x': x, 'z': z, 'w': .35, 'd': .35, 'h': 3.})
    P, N, U, L, C, F, G = (np.concatenate(q) for q in (B.P, B.N, B.U, B.L, B.C, B.F, B.G)); pf = puffs(T); print('verts', len(P), 'tris', len(F), 'trees', len(T), 'puffs', len(pf), 'solids', len(S))
    a = (1 + 5 ** .5) / 2; ico = np.array([(-1, a, 0), (1, a, 0), (-1, -a, 0), (1, -a, 0), (0, -1, a), (0, 1, a), (0, -1, -a), (0, 1, -a), (a, 0, -1), (a, 0, 1), (-a, 0, -1), (-a, 0, 1)]) / math.hypot(1, a); fi = np.array([(0, 11, 5), (0, 5, 1), (0, 1, 7), (0, 7, 10), (0, 10, 11), (1, 5, 9), (5, 11, 4), (11, 10, 2), (10, 7, 6), (7, 1, 8), (3, 9, 4), (3, 4, 2), (3, 2, 6), (3, 6, 8), (3, 8, 9), (4, 9, 5), (2, 4, 11), (6, 2, 10), (8, 6, 7), (9, 8, 1)])
    TP = np.concatenate([ico * r * .92 + (x, y, z) for x, y, z, r in pf]); TF = np.concatenate([fi + 12 * k for k in range(len(pf))]) + len(P); g0 = 150.; gp = np.array([(-g0, -.02, -g0), (g0, -.02, -g0), (g0, -.02, g0), (-g0, -.02, g0)]); gf = np.array([(0, 2, 1), (0, 3, 2)]) + len(P) + len(TP)
    BVH = BVHTree.FromPolygons(np.concatenate([P, TP, gp]).tolist(), np.concatenate([F, TF, gf]).tolist(), all_triangles=True)
    uniq, inv = np.unique(np.round(np.concatenate([P, N * 3], 1), 2), axis=0, return_inverse=True); inv = inv.ravel(); print('light points', len(uniq))
    with Pool() as pool:
        q = [(a[:, :3], a[:, 3:] / np.maximum(np.linalg.norm(a[:, 3:], axis=1, keepdims=True), 1e-6), 9.) for a in np.array_split(uniq, 400)]; A = np.concatenate(pool.map(lit, q))[inv]
        M = 768; x0, x1, z0, z1 = -66, 66, -100, 36; X, Z = np.meshgrid(x0 + (np.arange(M) + .5) / M * (x1 - x0), z0 + (np.arange(M) + .5) / M * (z1 - z0)); pts = np.stack([X, 0 * X, Z], -1).reshape(-1, 3); up = np.tile([[0., 1., 0.]], (len(pts), 1)); GL = np.concatenate(pool.map(lit, [(a, b, 8.) for a, b in zip(np.array_split(pts, 600), np.array_split(up, 600))])).reshape(M, M, 2)
        PL = np.concatenate(pool.map(lit, [(np.array([[x, y + r * .9, z]]), np.array([[0., 1., 0.]]), 9.) for x, y, z, r in pf]))
    s, o = np.clip(gaussian_filter(GL[..., 0], .6), 0, 1), np.clip(gaussian_filter(GL[..., 1], .8), 0, 1)
    Image.fromarray((np.stack([s, o, s * 0], -1) * 255).astype('uint8')).resize((1024, 1024), Image.BICUBIC).save(f'{OUT}/campus_light.jpg', quality=90)
    lo, hi = P.min(0), P.max(0); order = np.argsort(G, kind='stable'); F, G = F[order], G[order]; parts = [[int(k), int(np.searchsorted(G, k) * 3), int((G == k).sum() * 3)] for k in np.unique(G)]
    q = np.zeros(len(P), dtype=[('p', '<u2', 4), ('n', 'i1', 4), ('u', '<f4', 2), ('c', 'u1', 4)]); q['p'][:, :3] = np.round((P - lo) / (hi - lo) * 65535); q['p'][:, 3] = L; q['n'][:, :3] = np.round(N * 127); q['u'] = U; q['c'][:, :3] = np.clip(C * 127, 0, 255); q['n'][:, 3] = np.round(A[:, 0] * 127); q['c'][:, 3] = np.round(A[:, 1] * 255)
    head = json.dumps({'n': len(P), 'i': len(F) * 3, 'lo': lo.tolist(), 'hi': hi.tolist(), 'parts': parts, 'solids': S, 'trees': T, 'puffs': [[round(v, 2) for v in p] + [round(float(l[0]), 2), round(float(l[1]), 2)] for p, l in zip(pf, PL)], 'light': [x0, z0, x1, z1]}).encode(); head += b' ' * (-len(head) % 4)
    open(f'{OUT}/campus.bin', 'wb').write(len(head).to_bytes(4, 'little') + head + q.tobytes() + F.astype('<u4').tobytes()); print('ok', lo, hi)
if __name__ == '__main__': main()
