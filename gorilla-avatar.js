// Poses the gorilla model from a body position and two hand positions. Works for the desktop view and for first person in VR.
import * as T from 'three';
const V = (x, y, z) => new T.Vector3(x, y, z), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const frame = (d, p) => { d = d.clone().normalize(); p = p.clone().addScaledVector(d, -p.dot(d)).normalize();
  return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(d, p, V().crossVectors(d, p))); };
export const EYES = [0, .738, .135];                    // where the eyes sit in the model, in metres
export class GorillaAvatar {
  constructor(model) {
    this.model = model; this.bone = {}; this.rest = {}; this.Q = {};
    model.updateMatrixWorld(true);
    model.traverse(o => { if (o.isBone) { this.bone[o.name] = o; this.rest[o.name] = { p: o.getWorldPosition(V()), q: o.getWorldQuaternion(new T.Quaternion()), l: o.position.clone() }; } if (o.isMesh) o.frustumCulled = false; });
    this.arms = ['L', 'R'].map((s, i) => { const x = i ? -1 : 1, r = k => this.rest[k + s].p, S = r('upper_arm'), E = r('lower_arm'), W = r('hand');
      return { s, x, S, l1: S.distanceTo(E), l2: E.distanceTo(W), d1: E.clone().sub(S), d2: W.clone().sub(E), dh: r('fingers').clone().sub(W), n: V(0, 1, 0), f: V(x * .18, 0, 1) }; });
    this.rootInv = this.rest.root.q.clone().invert();
  }
  put(n, q) { const b = this.bone[n], pn = b.parent.name; this.Q[n] = q; const pq = this.Q[pn] || this.rest[pn]?.q; b.quaternion.copy(pq.clone().invert().multiply(q)); }
  turn(n, by) { this.put(n, by.clone().multiply(this.rest[n].q)); }
  // o: { pos, yaw, lean, roll, down, look:Euler, firstPerson, dt, hands:[{ p:[x,y,z], back:Vector3, fwd:Vector3, rate, palm }] }
  // back and fwd are world directions: out of the back of the hand, and along the fingers. palm: p is the palm centre, not the wrist.
  pose(o) {
    const size = o.scale || 1, { bone, rest } = this, pos = V(...o.pos), up = V(0, 1, 0), inv = new T.Quaternion().setFromAxisAngle(up, -o.yaw);
    this.model.position.copy(pos); this.model.rotation.y = o.yaw; this.model.scale.setScalar(size);
    const bq = new T.Quaternion().setFromEuler(new T.Euler(o.lean || 0, 0, o.roll || 0)), down = o.down || 0;
    bone.body.position.copy(rest.body.l).add(V(0, down, 0).applyQuaternion(this.rootInv));
    this.turn('body', bq); this.turn('head', new T.Quaternion().setFromEuler(o.look || new T.Euler()));
    bone.head.scale.setScalar(o.firstPerson ? .001 : 1);
    const body0 = rest.body.p, back = V(0, 0, -1);
    this.arms.forEach((A, i) => {
      const h = o.hands[i], k = 1 - Math.exp(-(h.rate || 18) * o.dt);
      A.n.lerp(h.back.clone().applyQuaternion(inv), k).normalize(); A.f.lerp(h.fwd.clone().applyQuaternion(inv), k).normalize();
      const t = V(...h.p).sub(pos).applyQuaternion(inv).divideScalar(size); if (h.palm) t.addScaledVector(A.f, -.05);
      const S = A.S.clone().sub(body0).applyQuaternion(bq).add(body0); S.y += down;
      const d = t.clone().sub(S), full = (A.l1 + A.l2) * .997, st = o.firstPerson ? clamp(d.length() / full, 1, 2.6) : 1;   // real arms differ in length, so let the arm stretch
      const l1 = A.l1 * st, l2 = A.l2 * st, L = clamp(d.length(), .12, full * st); d.normalize();
      bone['lower_arm' + A.s].position.copy(rest['lower_arm' + A.s].l).multiplyScalar(st); bone['hand' + A.s].position.copy(rest['hand' + A.s].l).multiplyScalar(st);
      const pole = V(A.x * .55, .25, -.8); if (o.firstPerson) pole.set(A.x * .7, -.35, -.6); pole.addScaledVector(d, -pole.dot(d)).normalize();
      const ca = clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1), E = S.clone().addScaledVector(d, l1 * ca).addScaledVector(pole, l1 * Math.sqrt(1 - ca * ca)), W = S.clone().addScaledVector(d, L);
      const aim = (n, dir, p, rd, rp) => this.put(n + A.s, frame(dir, p).multiply(frame(rd, rp).invert()).multiply(rest[n + A.s].q));
      aim('upper_arm', E.clone().sub(S), pole, A.d1, back); aim('lower_arm', W.clone().sub(E), pole, A.d2, back);
      aim('hand', A.f, A.n, A.dh, V(A.x * Math.sin(.6109), Math.cos(.6109), 0));
    });
  }
}
