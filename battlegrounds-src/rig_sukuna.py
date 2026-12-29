# Builds a skeleton and skin weights for the Sukuna model, which comes with none, using the same bone names as Gojo.
# Usage: python3 -I rig_sukuna.py model.blend out.glb   (needs: pip install bpy numpy scipy)
import bpy, sys, json, numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
src, out = sys.argv[1], sys.argv[2]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False, load_ui=False)
K = 1.735 / 51.7                                             # eye height becomes 1.735 m, like Gojo
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
V = lambda *a: np.array(a, float)
# final space: x = character's right, y up, facing -z
S, E, W = V(.215, 1.475, .078), V(.355, 1.293, .079), V(.492, 1.128, .057)
J = {'Hips': (V(0, 1.0, .03), None), 'Spine': (V(0, 1.09, .02), 'Hips'), 'Spine1': (V(0, 1.27, .03), 'Spine'), 'Neck': (V(0, 1.585, .06), 'Spine1'), 'Head': (V(0, 1.665, .055), 'Neck')}
meshes = {o.name[5:9]: o for o in bpy.data.objects if o.type == 'MESH'}
P = {}
for k, o in meshes.items():
    c = np.array([list(o.matrix_world @ v.co) for v in o.data.vertices]); P[k] = np.stack([-c[:, 0], c[:, 2], c[:, 1]], 1) * K
B = P['0435']; _, rep = np.unique(np.round(B * 4e3), axis=0, return_inverse=True); rep = rep.ravel(); N = rep.max() + 1
F = np.array([[p.vertices[0], p.vertices[i], p.vertices[i + 1]] for p in meshes['0435'].data.polygons for i in range(1, len(p.vertices) - 1)]); e = np.concatenate([rep[F][:, [0, 1]], rep[F][:, [1, 2]]])
u0, S0 = (V(.51, 1.117, .03) - V(.235, 1.466, .03)), V(.235, 1.466, .03); u0 /= np.linalg.norm(u0)
fingers = {}
for sx, side in ((1, 'Right'), (-1, 'Left')):
    m = V(sx, 1, 1); X = B * m; M = np.zeros((N, 3)); M[rep] = X; q = (M - S0) @ u0
    def parts(t):
        mask = (M[:, 0] > .2) & (q > t); ee = e[mask[e[:, 0]] & mask[e[:, 1]]]; _, l = connected_components(coo_matrix((np.ones(len(ee)), (ee[:, 0], ee[:, 1])), (N, N)), False)
        return [np.flatnonzero((l == k) & mask) for k in np.unique(l[mask])]
    cs = sorted([c for c in parts(.592) if len(c) > 30], key=lambda c: M[c][:, 2].mean()); assert len(cs) == 4, [len(c) for c in cs]
    th = min(parts(.56), key=lambda c: M[c][:, 2].mean()); fs = []
    for c in cs:
        tip = M[c][np.argmax(q[c])]; base = M[c][q[c] < q[c].min() + .012].mean(0); d = (tip - base) / np.linalg.norm(tip - base); k1 = base - d * .016; fs.append((k1, k1 + (tip - k1) * .44, tip, set(c.tolist())))
    tip = M[th][np.argmax(q[th])]; fingers[side] = [(V(.522, 1.046, .016), V(.5455, .985, -.002), tip, set(th.tolist()))] + fs
    for n, p, par in (('Clav', V(.05, 1.5, .06), 'Spine1'), ('Arm', S, side + 'Clav'), ('ForeArm', E, side + 'Arm'), ('Hand', W, side + 'ForeArm'), ('LegUpper', V(.105, .93, .03), 'Hips'), ('Leg', V(.143, .52, .046), side + 'LegUpper'), ('Ankle', V(.19, .115, .048), side + 'Leg')): J[side + n] = (p * m, par)
    for k, (a, b, t, _) in enumerate(fingers[side]): J[f'_{side}_Finger{k}1'] = (a * m, side + 'Hand'); J[f'_{side}_Finger{k}2'] = (b * m, f'_{side}_Finger{k}1'); J[f'_{side}_Finger{k}2_end'] = (t * m, f'_{side}_Finger{k}2')
def dseg(p, a, b): t = np.clip((p - a) @ (b - a) / ((b - a) @ (b - a)), 0, 1)[:, None]; return np.linalg.norm(p - a - t * (b - a), axis=1)
def body(p):
    n = len(p); w = {}; y = p[:, 1]; left = np.ones(n)
    for sx, side in ((1, 'Right'), (-1, 'Left')):
        X = p * V(sx, 1, 1); u = (W - S) / np.linalg.norm(W - S); L1 = (E - S) @ u; L2 = (W - S) @ u; t = (X - S) @ u
        far = dseg(X, S, W + u * .25); a = sm(-.06, .05, t) * np.where(t > .1, sm(.13, .10, far), sm(.125, .085, far)) * (X[:, 0] > .1)
        h = sm(L2 - .022, L2 + .022, t); f = sm(L1 - .035, L1 + .035, t); hand = a * h; w[side + 'Arm'] = a * (1 - f); w[side + 'ForeArm'] = a * f * (1 - h); rest = np.ones(n)
        for k, (k1, k2, tip, comp) in enumerate(fingers[side]):
            d = (tip - k1) / np.linalg.norm(tip - k1); s = (X - k1) @ d; inn = np.array([r in comp for r in rep]); lat = np.linalg.norm(X - k1 - np.outer(s, d), axis=1); L = np.linalg.norm(k2 - k1)
            g = sm(-.004, .02, s) * np.where(inn, 1, sm(.017, .010, lat)) if k else sm(-.01, .03, s) * np.where(inn, 1, sm(.034, .020, lat)); g = np.minimum(g, rest) * (hand > .5); rest = rest - g; b = sm(L - .008, L + .008, s)
            w[f'_{side}_Finger{k}1'] = hand * g * (1 - b); w[f'_{side}_Finger{k}2'] = hand * g * b
        w[side + 'Hand'] = hand * rest; left = left - a; c = sm(.05, .17, X[:, 0]) * sm(1.32, 1.45, y) * .85; w[side + 'Clav'] = c * np.clip(1 - a, 0, 1)
    left = np.clip(left - w['RightClav'] - w['LeftClav'], 0, 1); hd = sm(1.625, 1.675, y); nk = sm(1.545, 1.62, y) * sm(.13, .07, abs(p[:, 0])); s1 = sm(1.19, 1.35, y); sp = sm(.99, 1.11, y)
    w['Head'] = left * nk * hd; w['Neck'] = left * nk * (1 - hd); r = left * (1 - nk); w['Spine1'] = r * s1; w['Spine'] = r * (1 - s1) * sp; w['Hips'] = r * (1 - s1) * (1 - sp); return w
def legs(p):
    w = {}; y = p[:, 1]; g = sm(1.0, .84, y); w['Hips'] = 1 - g; r = sm(-.03, .03, p[:, 0]) * sm(.80, .90, y) + (p[:, 0] > 0) * (1 - sm(.80, .90, y))
    for side, k in (('Right', r), ('Left', 1 - r)): kn = sm(.60, .44, y); an = sm(.19, .10, y); w[side + 'LegUpper'] = g * k * (1 - kn); w[side + 'Leg'] = g * k * kn * (1 - an); w[side + 'Ankle'] = g * k * an
    return w
shoe = lambda p: {'RightAnkle': (p[:, 0] > 0) * 1., 'LeftAnkle': (p[:, 0] <= 0) * 1.}
head = lambda p: {'Head': np.ones(len(p))}
plan = {'0435': (body, 'Suk_Top'), '0430': (legs, 'Suk_Bottom'), '0422': (shoe, 'Suk_Shoe'), '0444': (head, 'Suk_Accessory'), '0438': (head, 'Suk_Hair')}
nm = lambda k: 'bone_' + (k[1:] if k[0] == '_' else k)
arm = bpy.data.objects.new('Rig', bpy.data.armatures.new('Rig')); bpy.context.scene.collection.objects.link(arm); bpy.context.view_layer.objects.active = arm
b3 = lambda p: (p[0], -p[2], p[1])                          # back to Blender's z-up before export
bpy.ops.object.mode_set(mode='EDIT'); eb = {}
for k, (p, par) in J.items():
    b = arm.data.edit_bones.new(nm(k)); b.head = b3(p); kid = [q for q, pp in J.values() if pp == k]; d = (kid[0] - p) if len(kid) else V(0, .03, 0); d = d if np.linalg.norm(d) > .01 else V(0, .03, 0); b.tail = b3(p + d); eb[k] = b
    if par: b.parent = eb[par]
bpy.ops.object.mode_set(mode='OBJECT')
for o in list(bpy.data.objects):
    if o.type not in ('MESH', 'ARMATURE'): bpy.data.objects.remove(o)
for k, o in meshes.items():
    fn, name = plan[k]; o.parent = None; o.matrix_world = __import__('mathutils').Matrix.Identity(4)
    for v, p in zip(o.data.vertices, P[k]): v.co = b3(p)
    # the turn is a pure rotation, so stored normals have to turn too: rebuild them smooth
    if o.data.has_custom_normals: bpy.context.view_layer.objects.active = o; bpy.ops.mesh.customdata_custom_splitnormals_clear()
    o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons)); w = fn(P[k]); tot = sum(w.values()); assert tot.min() > .5, (name, tot.min())
    for j, x in w.items():
        if x.max() <= 0: continue
        g = o.vertex_groups.new(name=nm(j))
        for i in np.flatnonzero(x / tot > .004): g.add([int(i)], float(x[i] / tot[i]), 'REPLACE')
    md = o.modifiers.new('a', 'ARMATURE'); md.object = arm; o.parent = arm; m = o.data.materials[0]; img = [n.image for n in m.node_tree.nodes if n.type == 'TEX_IMAGE'][0]; img.file_format = 'PNG'
    n = bpy.data.materials.new(name); n.use_nodes = True; t = n.node_tree.nodes.new('ShaderNodeTexImage'); t.image = img; n.node_tree.links.new(t.outputs[0], n.node_tree.nodes['Principled BSDF'].inputs[0]); o.data.materials[0] = n; o.name = o.data.name = name
    for a in list(o.data.color_attributes): o.data.color_attributes.remove(a)
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_yup=True, export_animations=False, export_skins=True)
print('JOINTS', json.dumps({k: [round(x, 3) for x in p] for k, (p, _) in J.items()}))
