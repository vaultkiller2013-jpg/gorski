// Working mirrors that show the gorilla, without drawing the room a second time.
// The map file holds each mirror as a flat mesh whose material is called Gorski_mirror. The glass marks its own pixels in the stencil buffer,
// then a flipped copy of the gorilla is drawn only there. It is right for both eyes in VR and needs no extra textures or render passes.
// usage: renderer made with {stencil:true}; const mirrors = new Mirrors(scene, meshes, avatar); each frame, after avatar.pose(): mirrors.update(playerPosition)
import * as T from 'three';
const RANGE = 14;                                          // metres from which the copy is drawn at all
export class Mirrors {
  constructor(scene, meshes, avatar) {
    this.avatar = avatar; this.list = meshes.map(m => this.glass(scene, m));
    // the copy shares the gorilla's shape and pictures but has its own bones, so its head stays on when the player's own is hidden
    const twin = this.twin = avatar.model.clone(true); this.bone = {}; twin.traverse(o => { if (o.isBone) this.bone[o.name] = o; });
    twin.traverse(o => { if (!o.isMesh) return; o.frustumCulled = false; o.renderOrder = 12;
      if (o.isSkinnedMesh) o.bind(new T.Skeleton(o.skeleton.bones.map(b => this.bone[b.name]), o.skeleton.boneInverses), o.bindMatrix);
      o.material = Object.assign(o.material.clone(), { stencilWrite: true, stencilRef: 1, stencilFunc: T.EqualStencilFunc }); });
    this.flip = new T.Group(); this.flip.matrixAutoUpdate = false; this.flip.add(twin); this.flip.visible = false; scene.add(this.flip);
  }
  glass(scene, mesh) {
    mesh.updateWorldMatrix(true, false); const g = mesh.geometry, p = g.attributes.position, n = new T.Vector3(), a = new T.Vector3().fromBufferAttribute(p, 0), at = i => new T.Vector3().fromBufferAttribute(p, g.index.getX(i));
    n.crossVectors(at(1).sub(at(0)), at(2).sub(at(0))).normalize().transformDirection(mesh.matrixWorld); a.applyMatrix4(mesh.matrixWorld);
    const d = -n.dot(a), box = new T.Box3().setFromObject(mesh), keep = T.KeepStencilOp;
    Object.assign(mesh.material = mesh.material.clone(), { stencilWrite: true, stencilRef: 1, stencilZPass: T.ReplaceStencilOp }); mesh.renderOrder = 10;
    // sets the depth behind the glass to far away, so the copy can stand "inside" it, and puts it back afterwards
    const cover = (order, far) => { const m = new T.MeshBasicMaterial({ colorWrite: false, depthFunc: T.AlwaysDepth, stencilWrite: true, stencilRef: 1, stencilFunc: T.EqualStencilFunc, stencilZPass: far ? keep : T.ZeroStencilOp });
      if (far) { m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <fog_vertex>', '#include <fog_vertex>\ngl_Position.z = gl_Position.w * .99999;'); }; m.customProgramCacheKey = () => 'mirror-far'; }
      const o = new T.Mesh(g, m); o.renderOrder = order; o.matrixAutoUpdate = false; o.matrix.copy(mesh.matrixWorld); o.visible = false; scene.add(o); return o; };
    return { n, d, box, covers: [cover(11, true), cover(13, false)],
      m: new T.Matrix4().set(1 - 2 * n.x * n.x, -2 * n.x * n.y, -2 * n.x * n.z, -2 * d * n.x, -2 * n.x * n.y, 1 - 2 * n.y * n.y, -2 * n.y * n.z, -2 * d * n.y, -2 * n.x * n.z, -2 * n.y * n.z, 1 - 2 * n.z * n.z, -2 * d * n.z, 0, 0, 0, 1) };
  }
  // p: where the player is, as a Vector3
  update(p) {
    let best = null, near = RANGE; for (const q of this.list) { const l = q.box.distanceToPoint(p); if (l < near && q.n.dot(p) + q.d > 0) { near = l; best = q; } }
    for (const q of this.list) for (const c of q.covers) c.visible = q === best;
    this.flip.visible = !!best; if (!best) return;
    this.flip.matrix.copy(best.m); this.twin.position.copy(this.avatar.model.position); this.twin.quaternion.copy(this.avatar.model.quaternion); this.twin.scale.copy(this.avatar.model.scale);
    for (const n in this.bone) { const a = this.avatar.bone[n], b = this.bone[n]; b.position.copy(a.position); b.quaternion.copy(a.quaternion); b.scale.copy(a.scale); }
    this.bone.head.scale.setScalar(1);
  }
}
