# Slims the Malevolent Shrine model down for the browser.  python3 make_shrine.py unzipped_dir assets_dir   (needs bpy, Pillow)
import bpy, sys, numpy as np
from PIL import Image, ImageChops
Image.MAX_IMAGE_PIXELS = None; D, OUT = sys.argv[-2:]
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=f'{D}/Malevolent_Shrine.fbx')
KEEP = {'Bull_Skulls1': .17, 'Mouths1': .26, 'Shrine2': .75, 'Skulls': .4, 'Horns1': .8, 'Ribs': .6}
TEX = {'Shrine_Material': ('shrine', 'Shrine', 2048), 'Mouths_Material': ('mouth', 'Mouth', 1024), 'Extra_Stuff_Material': ('extra', 'ExtraStuff', 1024), 'Bull_Skull_Material': ('bull', 'Bull_Skull', 512), 'Human_Skull_Material': ('skull', 'Human_Skull', 512)}
S = 45                                             # metres per model unit: about 12 m tall
for o in list(bpy.data.objects):
    if o.type != 'MESH': continue
    bpy.context.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True)
    if o.name in KEEP: m = o.modifiers.new('d', 'DECIMATE'); m.ratio = KEEP[o.name]; bpy.ops.object.modifier_apply(modifier='d')
    o.data.transform(o.matrix_world); o.matrix_world.identity(); o.data.transform(__import__('mathutils').Matrix.Scale(S, 4))
for mat, (name, tex, size) in TEX.items():
    obs = [o for o in bpy.data.objects if o.type == 'MESH' and o.data.materials[0].name == mat]; bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]
    if len(obs) > 1: bpy.ops.object.join()
    obs[0].name = 'Shr_' + name; m = bpy.data.materials.new('Shr_' + name); obs[0].data.materials.clear(); obs[0].data.materials.append(m); print(name, sum(len(p.vertices) - 2 for p in obs[0].data.polygons), 'triangles')
    c = Image.open(f'{D}/{tex}_CM.tga.png').convert('RGB').resize((size, size), Image.LANCZOS); a = Image.open(f'{D}/{tex}_AO.tga.png').convert('RGB').resize((size, size), Image.LANCZOS)
    ImageChops.multiply(c, a).save(f'{OUT}/shr_{name}.jpg', quality=84)
    try: e = np.asarray(Image.open(f'{D}/{tex}_E.tga.png').convert('RGB')); print(name, 'emissive', e.max(), e.mean(axis=(0, 1)))
    except FileNotFoundError: pass
for o in list(bpy.data.objects):
    if o.type != 'MESH': bpy.data.objects.remove(o)
bpy.ops.export_scene.gltf(filepath=f'{OUT}/shrine.glb', export_format='GLB', export_materials='EXPORT', export_image_format='NONE', export_apply=True, export_tangents=False)
