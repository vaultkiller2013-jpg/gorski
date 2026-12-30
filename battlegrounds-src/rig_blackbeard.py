# Gives the Blackbeard statue bones, straightens arms, hands and sleeves, slims it down and dresses him the way he looks after the timeskip.
# Usage: python3 -I rig_blackbeard.py model.fbx textures_dir assets_dir   (needs: pip install bpy numpy pillow)
import bpy, bmesh, sys, math, glob, heapq, numpy as np
from mathutils import Vector
from PIL import Image
src, tex, out = sys.argv[1:4]; V = lambda *a: np.array(a, float); unit = lambda v: np.asarray(v, float) / np.linalg.norm(v)
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=src)
K = 1.735 / 2.385                                              # eye height becomes 1.735 m, like the others
smooth = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
# ---- one picture for everything: skin and trousers | coat and shirt | plain colours
hsv = lambda im: np.asarray(im.convert('HSV')).astype(float); f1, f2 = (next(f for f in glob.glob(tex + '/*') if k in f) for k in ('32fc', 'e4a8'))
S = 1536; A, B = (Image.open(f).convert('RGB').resize((S, S), Image.LANCZOS) for f in (f1, f2))
from PIL import ImageFilter
im8 = lambda h: np.asarray(Image.fromarray(h[..., 2].astype('uint8')).filter(ImageFilter.GaussianBlur(14))).astype(float); line8 = lambda h: np.clip((im8(h) - h[..., 2] - 2) / 8, 0, 1)[..., None]   # soft light, and the dark lines of the pattern
def recolour(im, pick, fn): h = hsv(im); m = pick(h)[..., None]; q = np.asarray(im).astype(float); return Image.fromarray(np.clip(np.where(m, fn(h), q), 0, 255).astype('uint8'))
A = recolour(A, lambda h: (h[..., 0] > 58) & (h[..., 0] < 104) & (h[..., 1] > 40) & (h[..., 1] < 150) & (h[..., 2] < 150), lambda h: (lambda soft, line: h[..., 2:] / 105 * V(36, 50, 100) * (1 - line) + (soft / 95)[..., None] * V(104, 142, 200) * line)(np.asarray(im8(h)), line8(h)))   # trousers: dark blue with a light blue pattern
B = recolour(B, lambda h: ((h[..., 0] > 236) | (h[..., 0] < 6)) & (h[..., 1] > 130) & (h[..., 2] > 70), lambda h: h[..., 2:] / 205 * V(196, 172, 222))   # shirt: light purple
SW = {'black': (17, 15, 18), 'white': (244, 242, 238), 'red': (196, 34, 40), 'purple': (122, 66, 168), 'gold': (226, 176, 62), 'hat': (24, 21, 26), 'mouth': (120, 20, 28), 'hair': (20, 17, 20), 'yellow': (236, 190, 70), 'cord': (86, 78, 92)}; names = list(SW)
atlas = Image.new('RGB', (2 * S, S + 64)); atlas.paste(A, (0, 0)); atlas.paste(B, (S, 0)); [atlas.paste(Image.new('RGB', (96, 64), SW[n]), (i * 96, S)) for i, n in enumerate(names)]
atlas.save('/tmp/bb_atlas.jpg', quality=88); x = np.asarray(atlas.resize((1024, 534), Image.LANCZOS)).astype(float) / 255; s = np.clip(x * V(.72, .60, .68) + V(0, 0, .02), 0, 1); Image.fromarray((s * 255).astype('uint8')).save(f'{out}/shade_blackbeard.png')
H = S + 64; swatch = lambda n: (((names.index(n) + .5) * 96) / (2 * S), 1 - (S + 32) / H)
# ---- parts, out of the many small meshes
class Part:
    def __init__(s, P, F, uv, W=None): s.P, s.F, s.uv = np.asarray(P, float), F, np.asarray(uv, float); s.W = W or [{} for _ in s.P]; s.cl = np.zeros(len(s.P))   # uv per vertex
    def weigh(s, fn): s.W = [fn(p) for p in s.P]; return s
    def sub(s, keep): ix = np.flatnonzero(keep); m = -np.ones(len(s.P), int); m[ix] = np.arange(len(ix)); q = Part(s.P[ix], [tuple(m[v] for v in f) for f in s.F if all(keep[v] for v in f)], s.uv[ix], [s.W[i] for i in ix]); q.cl = s.cl[ix]; return q
    def mirror(s): q = Part(s.P * V(-1, 1, 1), [f[::-1] for f in s.F], s.uv, [{k.replace('Right', '~').replace('Left', 'Right').replace('~', 'Left'): v for k, v in w.items()} for w in s.W]); q.cl = s.cl.copy(); return q
def take(n, ratio=1., colour=None):
    o = bpy.data.objects[f'_gltfNode_{n}']; mat = o.data.materials[0]; im = [q.image.name for q in mat.node_tree.nodes if q.type == 'TEX_IMAGE'] if mat.node_tree else []; low1 = any('Low1' in i for i in im)
    b = bmesh.new(); b.from_mesh(o.data); b.transform(o.matrix_world); ul = b.loops.layers.uv.active; bmesh.ops.triangulate(b, faces=b.faces); bmesh.ops.remove_doubles(b, verts=b.verts, dist=1e-5); me = bpy.data.meshes.new('t'); b.to_mesh(me); b.free(); t = bpy.data.objects.new('t', me); bpy.context.scene.collection.objects.link(t)
    if ratio < 1: d = t.modifiers.new('d', 'DECIMATE'); d.ratio = ratio; d.use_collapse_triangulate = True
    e = t.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); P = [v.co[:] for v in e.vertices]; uv = e.uv_layers[0].data; key, PP, UU, F = {}, [], [], []
    for p in e.polygons:
        f = []
        for li, vi in zip(p.loop_indices, p.vertices):
            u, v = uv[li].uv; k = (vi, round(u, 4), round(v, 4))
            if k not in key: key[k] = len(PP); PP.append(P[vi]); u, v = u % 1.000001, v % 1.000001; UU.append(swatch(colour) if colour else ((u + (0 if low1 else 1)) / 2, 1 - (1 - v) * S / H))
            f.append(key[k])
        if len(set(f)) == 3: F.append(tuple(f))
    bpy.data.objects.remove(t); return Part(PP, F, UU)
def tube(path, rad, colour, n=8, flat=1.):                    # a strand along a path
    path = np.asarray(path, float); P, F = [], []; ref = V(1, 0, 0)
    for i, c in enumerate(path):
        t = unit(path[min(i + 1, len(path) - 1)] - path[max(i - 1, 0)]); a = unit(ref - t * (ref @ t)); b = np.cross(t, a); P += [c + (a * math.cos(q) + b * math.sin(q) * flat) * rad[i] for q in np.arange(n) * 2 * math.pi / n]
    for i in range(len(path) - 1): F += [q for j in range(n) for q in ((i * n + j, i * n + (j + 1) % n, (i + 1) * n + j), (i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j))]
    k = len(P); P += [path[0], path[-1]]; e = (len(path) - 1) * n; F += [(j, k, (j + 1) % n)[::-1] for j in range(n)][::1] and [((j + 1) % n, j, k) for j in range(n)] + [(e + j, e + (j + 1) % n, k + 1) for j in range(n)]; return Part(P, F, [swatch(colour)] * len(P))
def geodesic(p, seeds):
    _, first, inv = np.unique(np.round(p.P, 5), axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); Q = p.P[first]; A = [set() for _ in Q]
    for f in p.F:
        for a in f: A[inv[a]].update(inv[b] for b in f if inv[b] != inv[a])
    d = np.full(len(Q), 9.); h = []
    for s in np.unique(inv[seeds]): d[s] = 0; h.append((0., s))
    heapq.heapify(h)
    while h:
        x, a = heapq.heappop(h)
        if x > d[a]: continue
        for b in A[a]:
            w = x + np.linalg.norm(Q[a] - Q[b])
            if w < d[b] - 1e-9: d[b] = w; heapq.heappush(h, (w, b))
    return d[inv]
def frame(x, y): x = unit(x); z = unit(np.cross(x, y)); return np.stack([x, np.cross(z, x), z], 1)
# ---- bones, in the statue's own space (faces -y; his right is -x). Arms rest out and down.
dn = math.radians(38); D = V(-math.cos(dn), -.10, -math.sin(dn)); D = unit(D); SH = V(-.47, .10, 1.99); UP, FO = .40, .37; EL = SH + D * UP; WR = EL + D * FO
J = {'Hips': (V(0, .02, 1.12), None), 'Spine': (V(0, .02, 1.36), 'Hips'), 'Spine1': (V(0, .03, 1.68), 'Spine'), 'Neck': (V(.02, .08, 2.12), 'Spine1'), 'Head': (V(.02, .07, 2.22), 'Neck')}
LEG = {'Right': (V(-.27, .0, 1.02), V(-.40, -.06, .64), V(-.415, -.03, .24)), 'Left': (V(.27, .02, 1.02), V(.42, .03, .64), V(.455, .11, .25))}
for s, (a, b, c) in LEG.items(): J[s + 'LegUpper'] = (a, 'Hips'); J[s + 'Leg'] = (b, s + 'LegUpper'); J[s + 'Ankle'] = (c, s + 'Leg')
# ---- the open hand: fingers made straight, wrist in line with the arm, palm down
hand = take('76', .8); h0 = hand.P.copy(); wr, el = V(-.545, -.345, 2.045), V(-.615, -.215, 1.895)
FN = [((-.530, -.335, 2.165), (-.521, -.324, 2.253), (-.478, -.330, 2.301)), ((-.538, -.415, 2.222), (-.531, -.450, 2.326), (-.529, -.458, 2.380)), ((-.510, -.422, 2.205), (-.462, -.457, 2.294), (-.435, -.461, 2.343)), ((-.485, -.435, 2.180), (-.424, -.478, 2.251), (-.385, -.485, 2.291)), ((-.460, -.437, 2.160), (-.392, -.460, 2.190), (-.355, -.442, 2.216))]
FN = [[V(*q) for q in f] for f in FN]; fdir = unit(np.mean([f[0] for f in FN[1:]], 0) - wr); tdir = FN[1][0] - FN[4][0]; Rs = frame(fdir, tdir); Rt = frame(D, V(0, -1, 0)); M = Rt @ Rs.T   # source hand -> rest hand
to = lambda p: (np.asarray(p) - wr) @ M.T + WR; NJ = {}
dist = [geodesic(hand, [int(np.argmin(np.linalg.norm(h0 - f[2], axis=1)))]) for f in FN]; near = np.argmin(dist, 0); L = [(.052, .135), (.070, .158), (.070, .155), (.066, .150), (.050, .125)]
def turn(a, b):                                                # shortest turn from a to b
    a, b = unit(a), unit(b); v = np.cross(a, b); c = a @ b; X = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + X + X @ X / (1 + c)
move = []                                                      # per finger: (joint, turn) for both segments
for k, f in enumerate(FN):
    a, b, t = (to(q) for q in f)
    if k: sp = math.radians((None, 7, 1, -5, -11)[k]); g = unit(Rt @ V(math.cos(sp), math.sin(sp), .03)); la, lb = np.linalg.norm(b - a), np.linalg.norm(t - b); T1, T2 = turn(b - a, g), turn(t - b, g); a2 = a + (0, 0, 0); b2 = a2 + g * la; t2 = b2 + g * lb
    else: T1 = T2 = np.eye(3); a2, b2, t2 = a, b, t
    move.append((a, T1, a2, b, T2, b2)); NJ[f'Right_Finger{k}1'] = (a2, 'RightHand'); NJ[f'Right_Finger{k}2'] = (b2, f'Right_Finger{k}1')
def bend(p, d, k):                                             # d: distance to this finger's tip along the skin
    l2, l1 = L[k]; w2 = 1 - smooth(l2 - .014, l2 + .014, d); w1 = (1 - smooth(l1 - .02, l1 + .02, d)) * (1 - w2); a, T1, a2, b, T2, b2 = move[k]; q = to(p); r = (q - a) @ T1.T + a2; z = (q - b) @ T2.T + b2; return q * (1 - w1 - w2) + r * w1 + z * w2, {'RightHand': 1 - w1 - w2, f'Right_Finger{k}1': w1, f'Right_Finger{k}2': w2}
fore = turn(M @ (wr - el), D)                                  # the forearm lines up behind the hand
def put(p, d, k):
    q, w = bend(p, d, k); t = (p - wr) @ fdir; f = 1 - float(smooth(-.045, .005, t))
    if f > 0: z = (to(p) - WR) @ fore.T; q = q * (1 - f) + (WR + z + D * min(0, z @ D) * .7) * f; w = {**{a: b * (1 - f) for a, b in w.items()}, 'RightForeArm': f}
    return q, {a: float(b) for a, b in w.items() if b > .003}
R = [put(p, dist[k][i], k) for i, (p, k) in enumerate(zip(h0, near))]; hand.P = np.array([r[0] for r in R]); hand.W = [r[1] for r in R]; right = [hand]
for n, ratio in (('41', .16), ('43', .22), ('45', .14), ('47', .22), ('49', .4)):   # rings go with the skin under them
    r = take(n, ratio); i = int(np.argmin(np.linalg.norm(h0 - r.P.mean(0), axis=1))); q = [put(p, dist[near[i]][i], near[i]) for p in r.P]; r.P = np.array([a[0] for a in q]); r.W = [q[0][1]] * len(r.P); right.append(r)
r = take('99', .14); r.P = to(r.P); r.W = [{'RightHand': .5, 'RightForeArm': .5}] * len(r.P); right.append(r)
J.update({'RightClav': (V(-.16, .06, 2.02), 'Spine1'), 'RightArm': (SH, 'RightClav'), 'RightForeArm': (EL, 'RightArm'), 'RightHand': (WR, 'RightForeArm')}); J.update(NJ); J.update({k.replace('Right', 'Left'): (v[0] * V(-1, 1, 1), v[1].replace('Right', 'Left')) for k, v in list(J.items()) if 'Right' in k and 'Leg' not in k and 'Ankle' not in k})
# ---- weights for the body
def trunk(p):
    z = p[2]; a, b, c = float(smooth(1.12, 1.40, z)), float(smooth(1.42, 1.80, z)), float(smooth(2.10, 2.2, z)) * float(1 - smooth(.20, .30, abs(p[0] - .02))) * float(1 - smooth(.18, .28, p[1])); w = {'Hips': 1 - a, 'Spine': a * (1 - b), 'Spine1': a * b * (1 - c), 'Neck': a * b * c}; return {k: v for k, v in w.items() if v > .003}
def legs(p):
    s = 'Left' if p[0] > 0 else 'Right'; z = p[2]; h = float(smooth(.84, 1.06, z + .35 * max(0, .16 - abs(p[0])))); k = float(smooth(.55, .73, z)); a = 1 - float(smooth(.20, .29, z)); w = {'Hips': h, s + 'LegUpper': (1 - h) * k, s + 'Leg': (1 - h) * (1 - k) * (1 - a), s + 'Ankle': (1 - h) * (1 - k) * a}; return {n: v for n, v in w.items() if v > .003}
only = lambda *n: (lambda p: {k: 1 / len(n) for k in n})
# ---- the coat: its empty sleeves slip onto his arms
coat = take('24', .75); P = coat.P; sh = None
for s, sg, root, cuff in (('Right', -1, V(-.521, .302, 1.973), V(-.69, .83, 1.45)), ('Left', 1, V(.575, .292, 2.0), V(1.0, .525, 1.35))):
    near2 = np.linalg.norm(P - cuff, axis=1) < .245; g = geodesic(coat, np.flatnonzero(near2 & (P[:, 0] * sg > .4))); trim = near2 & (g > 5); g[trim] = 0; w = 1 - smooth(.56, .84, g); w[g > 5] = 0
    ax = unit(cuff - root); ln = np.linalg.norm(cuff - root) + .14; Dm = D * V(1 if sg < 0 else -1, 1, 1); Sm = SH * V(1 if sg < 0 else -1, 1, 1); side = V(0, 1, 0) - ax * ax[1]; Fa, Fb = frame(ax, V(0, -1, 0)), frame(Dm, V(0, -1, 0)); T = Fb @ Fa.T
    for i in np.flatnonzero(w > 0):
        q = P[i] - root; t = q @ ax; rad = q - ax * t; u = np.clip(t / ln, -.2, 1.05); x = u * .60; z = Sm + Dm * x + (T @ rad) * (1 - .34 * float(smooth(.1, .95, u))); P0 = P[i].copy(); P[i] = P0 * (1 - w[i]) + z * w[i]
        k = float(smooth(UP - .10, UP + .08, x)); a = float(w[i]) * float(smooth(-.08, .10, x)); tr = trunk(P0); clav = (1 - a) * float(w[i]) * .6; coat.W[i] = {**{n: v * (1 - a - clav) for n, v in tr.items()}, s + 'Clav': clav, s + 'Arm': a * (1 - k), s + 'ForeArm': a * k}
for i, w in enumerate(coat.W):
    if not w: coat.W[i] = trunk(P[i])
arm = np.array([sum(v for k, v in w.items() if 'Arm' in k) for w in coat.W]); coat.cl = np.where(arm > .05, .10 * arm, .95 * (1 - smooth(.35, 1.75, P[:, 2]))); coat.W = [{k: v for k, v in w.items() if v > .003} for w in coat.W]
ep = take('27', .3); ep.weigh(lambda p: {'Spine1': .45, ('Left' if p[0] > 0 else 'Right') + 'Clav': .55})
# ---- the shirt's short sleeves go inside the coat's
shirt = take('21', .6); P = shirt.P
for s, sg, root, cuff in (('Right', -1, V(-.46, .02, 2.0), V(-.60, -.235, 1.925)), ('Left', 1, V(.46, .02, 2.0), V(.60, -.215, 1.895))):
    g = geodesic(shirt, np.flatnonzero((np.linalg.norm(P - cuff, axis=1) < .13) & (P[:, 0] * sg > .5) & (P[:, 1] < -.13))); w = 1 - smooth(.10, .34, g); w[g > 5] = 0; w = np.where(P[:, 0] * sg > .3, w, 0); ax = unit(cuff - root); m = V(1 if sg < 0 else -1, 1, 1); T = frame(D * m, V(0, -1, 0)) @ frame(ax, V(0, 0, 1)).T
    for i in range(len(P)):
        tr = trunk(P[i])
        if w[i] > 0: q = P[i] - root; t = q @ ax; z = SH * m + D * m * t * .8 + T @ (q - ax * t) * .62; P[i] = P[i] * (1 - w[i]) + z * w[i]; shirt.W[i] = {**{n: v * (1 - w[i]) for n, v in tr.items()}, s + 'Arm': float(w[i])}
        elif not shirt.W[i]: shirt.W[i] = tr

shirt.cl = .55 * (1 - smooth(1.0, 1.45, shirt.P[:, 2]))
body = take('1', .7); hd = (body.P[:, 2] > 2.135) & (np.abs(body.P[:, 0] - .02) < .22); face = body.sub((body.P[:, 2] > 2.10) & (np.abs(body.P[:, 0] - .02) < .24)); body = body.sub(~hd | (body.P[:, 2] < 2.18)).weigh(trunk)
def headw(p): k = float(smooth(2.10, 2.2, p[2])); w = trunk(p); w = {n: v * (1 - k) for n, v in w.items()}; w['Head'] = k; return {n: v for n, v in w.items() if v > .003}
face.weigh(headw); H1 = only('Head')
top = [body, shirt, coat, ep, *right, *[r.mirror() for r in right], take('36', .18).weigh(trunk), take('39', .22).weigh(trunk)]
acc = [face, take('3').weigh(H1), take('30', .6, 'black').weigh(H1), take('67', .5).weigh(H1), take('79').weigh(H1), take('82').weigh(H1), take('9', .5).weigh(H1)]
hat = take('70', .8, 'hat').weigh(H1); beard = [take('6', .32, 'hair').weigh(H1)]
hair = [take('88', 1, 'hair').weigh(H1)]
# ---- what the timeskip added: a long beard in thick braids, two feathers and a flower on the hat, gold hoops
for k, x in enumerate((-.075, -.045, -.012, .025, .058, .092)):
    c = (x - .008) / .085; n = 37; ln = .44 - .13 * abs(c); path = []; rad = []
    for i in range(n): t = i / (n - 1); path.append(V(.008 + (x - .008) * (1 + 1.25 * t), -.015 + .055 * c * c - .13 * smooth(0, .34, t) - .17 * smooth(.2, 1, t), 2.17 - ln * t + .012 * math.sin(k * 2.1) * t)); rad.append((.026 - .012 * t) * (.86 + .34 * abs(math.sin(t * math.pi * 9))) * (1 - .75 * max(0, (t - .9) / .1)))
    s = tube(path, rad, 'hair', 8, .85); s.weigh(lambda p: (lambda k: {'Head': 1 - k, 'Neck': k})(.7 * float(smooth(2.12, 1.80, p[2])) if False else .7 * float(1 - smooth(1.80, 2.12, p[2])))); s.cl = .30 * (1 - smooth(1.72, 2.1, s.P[:, 2])); beard.append(s)
    e = path[-4]; b = tube([e + V(0, 0, .012), e - V(0, 0, .012)], [.021, .021], 'gold', 8); b.weigh(only('Head', 'Neck')); b.cl[:] = .30; beard.append(b)
def leaf(a, b, up, wide, c0, c1):                              # a feather with a coloured tip
    a, b, up = V(*a), V(*b), V(*up); P, F, U = [], [], []; n = 12; ax = b - a; sd = unit(np.cross(ax, up))
    for i in range(n): t = i / (n - 1); c = a + ax * t + up * .10 * math.sin(t * 2.6); w = wide * math.sin(math.pi * min(1, t * .93 + .06)) ** .7 * (1 + .12 * (i % 2)); P += [c - sd * w, c + up * .010, c + sd * w]; U += [swatch(c1 if t > .68 else c0)] * 3
    for i in range(n - 1): o = i * 3; F += [(o, o + 1, o + 3), (o + 1, o + 4, o + 3), (o + 1, o + 2, o + 4), (o + 2, o + 5, o + 4)]
    return Part(P, F, U).weigh(H1)
deco = [leaf((.13, .06, 2.47), (.34, .26, 2.72), (-.55, .1, .8), .042, 'white', 'red'), leaf((.12, .09, 2.47), (.24, .40, 2.70), (-.45, -.3, .8), .040, 'white', 'red')]
fl = V(.135, -.005, 2.475); fl = hat.P[np.argmin(((hat.P - fl) ** 2).sum(1))] + V(.004, -.004, 0); print('flower', fl)
for i in range(6): a = i * math.pi / 3; c = fl; u, v = V(.55, .8, 0) / .97, V(0, 0, 1); d = u * math.cos(a) + v * math.sin(a); deco.append(tube([c + d * .008 + V(.012, -.008, 0), c + d * .022 + V(.018, -.012, 0), c + d * .040 + V(.010, -.007, 0)], [.006, .016, .005], 'purple', 6, .5).weigh(H1))
deco.append(tube([fl + V(.007, -.007, 0), fl + V(.027, -.021, 0)], [.011, .008], 'yellow', 8).weigh(H1))
for sx in (-1, 1): c = V(.025 + sx * .128, .07, 2.262); acc.append(tube([c + V(0, math.cos(a) * .026, math.sin(a) * .026) for a in np.linspace(0, 2 * math.pi, 15)], [.0055] * 15, 'gold', 6).weigh(H1))
sash = take('33', .45); far = (sash.P[:, 0] > .3) & (sash.P[:, 2] < 1.06); sash.weigh(lambda p: {'Hips': 1.}); sash.cl = np.where(far, .5 * (1 - smooth(.78, 1.05, sash.P[:, 2])), 0)
low = [take('85', .8).weigh(legs), sash, *[take(n, .45).weigh(only('Hips')) for n in ('91', '94', '97')], take('18').weigh(only('Hips'))]; shoes = [take('12', .4).weigh(only('LeftAnkle')), take('15', .4).weigh(only('RightAnkle'))]
# ---- turn to face the way the game wants, build, save
G = lambda p: np.asarray(p) * V(-K, -K, K); bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete()
ar = bpy.data.objects.new('arm', bpy.data.armatures.new('arm')); bpy.context.scene.collection.objects.link(ar); bpy.context.view_layer.objects.active = ar; bpy.ops.object.mode_set(mode='EDIT')
for n, (p, _) in J.items(): e = ar.data.edit_bones.new('bone_' + n); e.head = Vector(G(p)); e.tail = e.head + Vector((0, 0, .04))
for n, (_, q) in J.items():
    if q: ar.data.edit_bones['bone_' + n].parent = ar.data.edit_bones['bone_' + q]
bpy.ops.object.mode_set(mode='OBJECT'); img = bpy.data.images.load('/tmp/bb_atlas.jpg'); total = 0
for name, parts in {'BB_Top': top, 'BB_Accessory': acc, 'BB_Hair': [*beard, *hair], 'BB_HatHair': [hat, *deco], 'BB_Bottom': low, 'BB_Shoe': shoes}.items():
    P, F, U, W, C, o = [], [], [], [], [], 0
    for p in parts: P += list(G(p.P)); F += [tuple(int(v) + o for v in f) for f in p.F]; U += list(p.uv); W += p.W; C += list(p.cl); o += len(p.P)
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(p) for p in P], [], F); vi = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', vi)
    for ln, dat in (('UVMap', np.array(U)), ('Cloth', np.stack([np.array(C), np.zeros(len(C))], 1))): me.uv_layers.new(name=ln).data.foreach_set('uv', dat[vi].ravel())
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob); gs = {}
    for i, w in enumerate(W):
        t = sum(w.values())
        for k, v in sorted(w.items(), key=lambda q: -q[1])[:4]: gs.setdefault(k, None) or gs.__setitem__(k, ob.vertex_groups.new(name='bone_' + k)); gs[k].add([i], v / t, 'REPLACE')
    b = bmesh.new(); b.from_mesh(me); seen = {}; bmesh.ops.remove_doubles(b, verts=b.verts, dist=1e-5); b.to_mesh(me); b.free()
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = img; m.node_tree.links.new(t.outputs[0], m.node_tree.nodes['Principled BSDF'].inputs[0]); me.materials.append(m)
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.set_sharp_from_angle(angle=math.radians(62)); ob.modifiers.new('a', 'ARMATURE').object = ar; ob.parent = ar; total += len(F); print(name, len(P), len(F))
print('triangles', total); bpy.ops.export_scene.gltf(filepath=f'{out}/blackbeard.glb', export_format='GLB', export_yup=True, export_animations=False, export_skins=True, export_image_format='JPEG', export_jpeg_quality=85)
