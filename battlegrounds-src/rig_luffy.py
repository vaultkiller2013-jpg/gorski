# Slims the Luffy model down for the web: one bone set shared with the other characters, one mesh per kind of surface.
# Usage: python3 -I rig_luffy.py Luffy.fbx textures_dir assets_dir   (needs: pip install bpy numpy pillow)
import bpy, sys, math, os, numpy as np
from mathutils import Matrix
from PIL import Image
src, tex, out = sys.argv[1:4]
K = 1.735 / 1.616                                             # eye height becomes 1.735 m, like the others
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=src)
arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); ms = {o.name[3:-6]: o for o in bpy.data.objects if o.type == 'MESH'}
M = {'root hips': 'Hips', 'spine lower': 'Spine', 'spine upper': 'Spine1', 'head neck lower': 'Neck', 'head neck upper': 'Head'}
for s in ('left', 'right'):
    S = s.capitalize()
    M.update({f'arm {s} shoulder 1': S + 'Clav', f'arm {s} shoulder 2': S + 'Arm', f'arm {s} elbow': S + 'ForeArm', f'arm {s} wrist': S + 'Hand', f'leg {s} thigh': S + 'LegUpper', f'leg {s} knee': S + 'Leg', f'leg {s} ankle': S + 'Ankle'})
    for k in range(5): M[f'arm {s} finger {k + 1}a'] = f'{S}_Finger{k}1'; M[f'arm {s} finger {k + 1}b'] = f'{S}_Finger{k}2'
PAR = {b.name: b.parent and b.parent.name for b in arm.data.bones}
def up(n):
    while n not in M: n = PAR.get(n) or 'root hips'
    return n
nm = lambda k: 'bone_' + M[k]
for o in ms.values():                                          # fold every small bone into the nearest one that stays
    names = {g.index: g.name for g in o.vertex_groups}; W = [{} for _ in o.data.vertices]
    for v in o.data.vertices:
        for g in v.groups: k = nm(up(names[g.group])); W[v.index][k] = W[v.index].get(k, 0) + g.weight
    o.vertex_groups.clear(); G = {}
    for i, w in enumerate(W):
        t = sum(w.values()) or 1
        for k, x in sorted(w.items(), key=lambda q: -q[1])[:4]: G.setdefault(k, None) or G.__setitem__(k, o.vertex_groups.new(name=k)); G[k].add([i], x / t, 'REPLACE')
keep = {k: up(PAR[k]) if PAR[k] and k != 'root hips' else None for k in M}
bpy.context.view_layer.objects.active = arm; bpy.ops.object.mode_set(mode='EDIT'); eb = arm.data.edit_bones
for b in eb: b.use_connect = False
for k, p in keep.items(): eb[k].parent = eb[p] if p else None
for b in [b for b in eb if b.name not in M]: eb.remove(b)
bpy.ops.object.mode_set(mode='OBJECT')
for k in M: arm.data.bones[k].name = nm(k)                      # weight groups already carry the new names
for n in ('HatBack', 'eyeunder'): bpy.data.objects.remove(next(o for k, o in ms.items() if n in k)); ms = {k: o for k, o in ms.items() if n not in k}
R = Matrix.Rotation(math.pi, 4, 'Z') @ Matrix.Scale(K, 4)
for o in list(ms.values()) + [arm]: w = o.matrix_world.copy(); o.parent = None; o.data.transform(R @ w); o.matrix_world = Matrix.Identity(4)
for o in list(bpy.data.objects):
    if o.type == 'EMPTY': bpy.data.objects.remove(o)
get = lambda n: next(o for k, o in ms.items() if k.strip('+-').lower().startswith(n)); skin = get('skin')
# the skin is one piece from head to foot: part it at the neck and the hips
gi = {g.index: g.name for g in skin.vertex_groups}; HEAD = {'bone_Head'}; LEG = {'bone_Hips', *(f'bone_{s}{b}' for s in ('Left', 'Right') for b in ('LegUpper', 'Leg', 'Ankle'))}
part = []
for v in skin.data.vertices: w = {gi[g.group]: g.weight for g in v.groups}; h = sum(x for k, x in w.items() if k in HEAD); l = sum(x for k, x in w.items() if k in LEG); part.append(1 if h > .5 else 2 if l > .5 else 0)
bpy.ops.object.select_all(action='DESELECT'); pieces = {}
def split(o, want, name):
    c = o.copy(); c.data = o.data.copy(); bpy.context.scene.collection.objects.link(c); import bmesh; b = bmesh.new(); b.from_mesh(c.data); b.verts.ensure_lookup_table()
    kind = lambda f: max((part[v.index] for v in f.verts), key=[part[v.index] for v in f.verts].count); bmesh.ops.delete(b, geom=[f for f in b.faces if kind(f) != want], context='FACES'); b.to_mesh(c.data); b.free(); c.name = c.data.name = name; return c
top, head, legs = split(skin, 0, 'top'), split(skin, 1, 'head'), split(skin, 2, 'legs'); bpy.data.objects.remove(skin)
def join(objs, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1: bpy.ops.object.join()
    o = objs[0]; o.name = o.data.name = name; return o
D = {'Luf_Top': [top, get('shirt')], 'Luf_SkinAccessory': [head], 'Luf_EyeAccessory': [get('eyes')], 'Luf_TeethAccessory': [get('teeth')], 'Luf_Hair': [get('hair')], 'Luf_HatHair': [get('hat')], 'Luf_SkinShoe': [legs], 'Luf_Bottom': [get('shorts'), get('shorts2') if False else next(o for k, o in ms.items() if 'shorts2' in k)], 'Luf_SashBottom': [get('sash')]}
D['Luf_Bottom'][0] = next(o for k, o in ms.items() if 'shorts' in k and 'shorts2' not in k)
im = Image.open(f'{tex}/luffy_d.png').convert('RGB'); im.save('/tmp/luf_d.png'); e = Image.open(f'{tex}/eye_d.png').convert('RGBA'); w = Image.open(f'{tex}/eyeunder_d.png').convert('RGBA').resize(e.size); w.alpha_composite(e); w.convert('RGB').save('/tmp/luf_eye.png')
x = np.asarray(im).astype(float) / 255; s = np.clip(x * np.array([.80, .62, .66]) + np.array([.0, .0, .02]), 0, 1); Image.fromarray((s * 255).astype('uint8')).resize((512, 512), Image.LANCZOS).save(f'{out}/shade_luffy.png')
mats = {}
for name, objs in D.items():
    o = join(objs, name); img = bpy.data.images.load('/tmp/luf_eye.png' if 'Eye' in name else '/tmp/luf_d.png', check_existing=True); m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = img; m.node_tree.links.new(t.outputs[0], m.node_tree.nodes['Principled BSDF'].inputs[0]); o.data.materials.clear(); o.data.materials.append(m)
    o.data.polygons.foreach_set('material_index', [0] * len(o.data.polygons)); o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons)); o.modifiers.clear(); md = o.modifiers.new('a', 'ARMATURE'); md.object = arm; o.parent = arm
    for a in list(o.data.color_attributes): o.data.color_attributes.remove(a)
    c = np.array([list(v.co) for v in o.data.vertices]); print(name, len(c), len(o.data.polygons), c.min(0).round(2), c.max(0).round(2), [u.name for u in o.data.uv_layers])
bpy.ops.export_scene.gltf(filepath=f'{out}/luffy.glb', export_format='GLB', export_yup=True, export_animations=False, export_skins=True)
