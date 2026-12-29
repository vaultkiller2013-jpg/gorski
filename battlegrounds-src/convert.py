# Converts the original FBX into a real-scale (1.90 m tall) GLB for the web.
# Usage: python3 convert.py path/to/gojo.fbx out.glb   (needs: pip install bpy)
import bpy, sys
src, out = sys.argv[1], sys.argv[2]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=src)
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
arm.scale=[s*1.90/3.694 for s in arm.scale]
bpy.ops.object.select_all(action='SELECT'); bpy.context.view_layer.objects.active=arm
bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
for o in bpy.data.objects:
    if o.type=='MESH':
        for a in list(o.data.color_attributes): o.data.color_attributes.remove(a)
bpy.ops.export_scene.gltf(filepath=out,export_format='GLB',export_yup=True,export_animations=False,export_skins=True)
