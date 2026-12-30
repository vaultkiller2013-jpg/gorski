# Turns the Boundman model into a character the game can use: same bones as the others, one texture, normal arms and compressed arms as separate parts.
# Usage: python3 -I rig_gear4.py model.fbx textures_dir assets_dir   (needs: pip install bpy numpy pillow)
import bpy, sys, math, numpy as np
from mathutils import Matrix, Vector
from PIL import Image
src, tex, out = sys.argv[1:4]; K = 1.735 / 2.113 * 100
ALONG, ACROSS, HAND = .66, .85, .62                              # his arms are shortened so your own hands can reach where his do
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=src)
arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); ms = {o.name[6:]: o for o in bpy.data.objects if o.type == 'MESH'}
bpy.data.objects.remove(ms.pop('Cloak'))
M = {'Bip001 Pelvis': 'Hips', 'Bip001 Spine': 'Spine', 'Bip001 Spine2': 'Spine1', 'Bip001 Neck': 'Neck', 'Bip001 Head': 'Head'}
FING = {'L': ('Hand01_L', (14, 15), (11, 12), (2, 3), (5, 6), (8, 9)), 'R': ('Hand01_R', (12, 13), (15, 16), (3, 4), (6, 7), (9, 10))}
for s, S in (('L', 'Left'), ('R', 'Right')):
    M.update({f'Bip001 {s} {a}': S + b for a, b in (('Clavicle', 'Clav'), ('UpperArm', 'Arm'), ('Forearm', 'ForeArm'), ('Hand', 'Hand'), ('Thigh', 'LegUpper'), ('Calf', 'Leg'), ('Foot', 'Ankle'))})
    for k, (a, b) in enumerate(FING[s][1:]): M[f'{FING[s][0]}{a:02d}'] = f'{S}_Finger{k}1'; M[f'{FING[s][0]}{b:02d}'] = f'{S}_Finger{k}2'
nm = lambda k: 'bone_' + M[k]
R = Matrix.Rotation(math.pi, 4, 'Z') @ Matrix.Scale(K, 4)
for o in list(ms.values()) + [arm]: w = o.matrix_world.copy(); o.parent = None; o.data.transform(R @ w); o.matrix_world = Matrix.Identity(4)
for o in list(bpy.data.objects):
    if o.type == 'EMPTY': bpy.data.objects.remove(o)
B = arm.data.bones; at = {b.name: b.head_local.copy() for b in B}; PAR = {b.name: b.parent and b.parent.name for b in B}
def up(n):
    if n.startswith('Hand0') and n not in M:                    # loose muscle bones: by where they sit along the arm
        q = n; 
        while q and not q.startswith('Bip001') and q not in M: q = PAR[q]
        if q in M and ('Hand' in q): return q
        s = n[7]; S, E, W = (at[f'Bip001 {s} {x}'] for x in ('UpperArm', 'Forearm', 'Hand')); u = (W - S).normalized(); t = (at[n] - S).dot(u)
        return f'Bip001 {s} ' + ('Hand' if t > (W - S).length * .97 else 'Forearm' if t > (E - S).dot(u) * .97 else 'UpperArm')
    if n in ('Bone063',) or n.startswith(('Bone06', 'Bone07', 'Bone_Hat')) or n.startswith('Bone_Cloth') and int(n[-2:]) > 3: return 'Bip001 Spine2'
    while n not in M: n = PAR.get(n) or 'Bip001 Pelvis'
    return n
G = {}
for key, o in ms.items():
    names = {g.index: g.name for g in o.vertex_groups}; W = []
    for v in o.data.vertices:
        w = {}
        for g in v.groups:
            k = up(names[g.group])
            if key == '03_Weapon' and (k.endswith(' Hand') or k.startswith('Hand01')): k = f"Bip001 {'L' if v.co.x < 0 else 'R'} Forearm"   # the squeezed fist rides on the forearm
            w[nm(k)] = w.get(nm(k), 0) + g.weight
        t = sum(w.values()) or 1; W.append({k: x / t for k, x in sorted(w.items(), key=lambda q: -q[1])[:4]})
    G[key] = W
# shorter arms
J = {}
for s, S in (('L', 'Left'), ('R', 'Right')):
    a, h = np.array(at[f'Bip001 {s} UpperArm']), np.array(at[f'Bip001 {s} Hand']); u = (h - a) / np.linalg.norm(h - a)
    def move(p, wa, wh, a=a, h=h, u=u):
        f = lambda q: a + u * np.dot(q - a, u) * ALONG + (q - a - u * np.dot(q - a, u)) * ACROSS
        return p * (1 - wa) + wa * ((1 - wh) * f(p) + wh * (f(h) + (p - h) * HAND))
    J[S] = move
for key, o in ms.items():
    if 'Weapon' not in key: continue
    for v, w in zip(o.data.vertices, G[key]):
        S = 'Left' if any('Left' in k for k in w) else 'Right'; h = sum(x for k, x in w.items() if 'Hand' in k or 'Finger' in k); a = h + sum(x for k, x in w.items() if k.endswith('Arm')); v.co = J[S](np.array(v.co), min(1, a), min(1, h / max(a, 1e-6)))
bpy.context.view_layer.objects.active = arm; bpy.ops.object.mode_set(mode='EDIT'); eb = arm.data.edit_bones
for b in eb: b.use_connect = False
keep = {k: None if M[k] == 'Hips' else 'Bip001 Pelvis' if M[k].endswith('LegUpper') else 'Bip001 Spine2' if M[k].endswith('Clav') or M[k] == 'Neck' else None for k in M}
for k in M:
    if keep[k] is None and M[k] != 'Hips': q = PAR[k]; 
    if keep[k] is None and M[k] != 'Hips':
        while q not in M: q = PAR[q] if PAR[q] else 'Bip001 Pelvis'
        keep[k] = q
for k, p in keep.items(): eb[k].parent = eb[p] if p else None
for b in [b for b in eb if b.name not in M]: eb.remove(b)
for k in M:
    S = 'Left' if M[k].startswith('Left') else 'Right'
    if M[k].endswith(('ForeArm', 'Hand')) or 'Finger' in M[k]: h = 1. if 'Finger' in M[k] else 0.; d = eb[k].tail - eb[k].head; p = J[S](np.array(eb[k].head), 1., h); eb[k].head = p; eb[k].tail = Vector(p) + d * .6
bpy.ops.object.mode_set(mode='OBJECT')
for k in M: arm.data.bones[k].name = nm(k)
# one picture for everything: body on the left, four small ones on the right
A = Image.new('RGB', (2048, 1024)); T = {'Body': (0, 0, 1024, '11141_Body_BC'), '01_Weapon': (1024, 0, 512, '11141_Weapon_BC'), '03_Weapon': (1536, 0, 512, '11141_01_Weapon_BC'), 'Face': (1024, 512, 512, '11141_Face_BC'), 'Hair': (1536, 512, 512, '11141_Hair_BC')}
for x, y, s, f in T.values(): A.paste(Image.open(f'{tex}/{f}.png').convert('RGB').resize((s, s)), (x, y))
A.save('/tmp/g4_all.png'); x = np.asarray(A).astype(float) / 255; s = np.clip(x * np.array([.76, .60, .64]), 0, 1); Image.fromarray((s * 255).astype('uint8')).resize((1024, 512), Image.LANCZOS).save(f'{out}/shade_gear4.png')
D = {'G4_Top': ['02_Body', '01_Weapon'], 'G4_Big': ['03_Weapon'], 'G4_LegShoe': ['01_Body'], 'G4_HatAccessory': ['03_Body'], 'G4_FaceAccessory': ['Face'], 'G4_Hair': ['Hair'], 'G4_CloudHair': ['Clould']}
for key, o in ms.items():
    o.vertex_groups.clear(); g = {}
    for i, w in enumerate(G[key]):
        for k, q in w.items():
            if k not in g: g[k] = o.vertex_groups.new(name=k)
            g[k].add([i], q, 'REPLACE')
    x, y, s = next((v[:3] for k, v in T.items() if k in key), (0, 0, 8)); uv = o.data.uv_layers[0].data; c = np.empty(len(uv) * 2, 'f'); uv.foreach_get('uv', c); c = c.reshape(-1, 2); print(key, 'uv', c.min(0), c.max(0)); c = np.clip(c, .001, .999) if c.min() > -.05 and c.max() < 1.05 else c % 1
    c[:, 0] = (x + c[:, 0] * s) / 2048; c[:, 1] = 1 - (y + (1 - c[:, 1]) * s) / 1024; uv.foreach_set('uv', c.ravel())
for name, keys in D.items():
    objs = [ms[k] for k in keys]; bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1: bpy.ops.object.join()
    o = objs[0]; o.name = o.data.name = name; img = bpy.data.images.load('/tmp/g4_all.png', check_existing=True); m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = img; m.node_tree.links.new(t.outputs[0], m.node_tree.nodes['Principled BSDF'].inputs[0]); o.data.materials.clear(); o.data.materials.append(m)
    o.data.polygons.foreach_set('material_index', [0] * len(o.data.polygons)); o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons)); o.modifiers.clear(); md = o.modifiers.new('a', 'ARMATURE'); md.object = arm; o.parent = arm
    for a in list(o.data.color_attributes): o.data.color_attributes.remove(a)
    c = np.array([list(v.co) for v in o.data.vertices]); print(name, len(c), c.min(0).round(2), c.max(0).round(2))
bpy.ops.export_scene.gltf(filepath=f'{out}/gear4.glb', export_format='GLB', export_yup=True, export_animations=False, export_skins=True, export_image_format='WEBP', export_image_quality=88)
