// Poses the gorilla model from a body position and two hand positions. Works for the desktop view and for first person in VR.
import * as T from 'three';
const V = (x, y, z) => new T.Vector3(x, y, z), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const frame = (d, p) => { d = d.clone().normalize(); p = p.clone().addScaledVector(d, -p.dot(d)).normalize();
  return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(d, p, V().crossVectors(d, p))); };
export const EYES = [0, .738, .135];                    // where the eyes sit in the model, in metres
// How the fingers sit: 0 is straight, 1 is curled into the palm, below 0 bends back. swing turns all fingers sideways, steer only the
// pointing finger (radians, to the player's right with the palm down), and spread fans them out.
export const RELAXED = { index: .14, middle: .2, ring: .26, thumb: .1, swing: 0, steer: 0, spread: 0 };
export class GorillaAvatar {
  constructor(model) {
    this.model = model; this.bone = {}; this.rest = {}; this.Q = {};
    model.updateMatrixWorld(true);
    model.traverse(o => { if (o.isBone) { this.bone[o.name] = o; this.rest[o.name] = { p: o.getWorldPosition(V()), q: o.getWorldQuaternion(new T.Quaternion()), l: o.position.clone() }; } if (o.isMesh) o.frustumCulled = false; });
    this.arms = ['L', 'R'].map((s, i) => { const x = i ? -1 : 1, r = k => this.rest[k + s].p, S = r('upper_arm'), E = r('lower_arm'), W = r('hand');
      return { s, x, S, l1: S.distanceTo(E), l2: E.distanceTo(W), d1: E.clone().sub(S), d2: W.clone().sub(E), dh: r('fingers').clone().sub(W), n: V(0, 1, 0), f: V(x * .18, 0, 1) }; });
    // fingers: each has two joints. axis bends it into the palm, up swings it sideways
    for (const A of this.arms) { const up = V(A.x * Math.sin(.6109), Math.cos(.6109), 0); A.up = up; A.fingers = {}; A.now = { ...RELAXED };
      for (const n of ['index', 'middle', 'ring', 'thumb']) { const a = this.rest[n + A.s], b = this.rest[n + '_tip' + A.s]; if (!b) continue;
        const d = b.p.clone().sub(a.p).normalize(), to = n === 'thumb' ? V(0, 0, -.8).addScaledVector(up, -.6) : up.clone().negate(); A.fingers[n] = V().crossVectors(d, to).normalize(); } }
    this.rootInv = this.rest.root.q.clone().invert();
  }
  put(n, q) { const b = this.bone[n], pn = b.parent.name; this.Q[n] = q; const pq = this.Q[pn] || this.rest[pn]?.q; b.quaternion.copy(pq.clone().invert().multiply(q)); }
  turn(n, by) { this.put(n, by.clone().multiply(this.rest[n].q)); }
  bend(name, s, turn) { const b = this.bone[name + s], q = this.rest[b.parent.name].q; b.quaternion.copy(q).invert().multiply(turn).multiply(this.rest[name + s].q); }
  // f: finger pose as in RELAXED, eased towards so that nothing snaps
  setFingers(A, f, dt) {
    const k = 1 - Math.exp(-24 * dt), N = A.now; for (const n in N) N[n] += ((f?.[n] ?? RELAXED[n]) - N[n]) * k; const rot = (a, r) => new T.Quaternion().setFromAxisAngle(a, r);
    for (const n in A.fingers) { const c = clamp(N[n], -.4, 1), t = n === 'thumb', fan = { index: 1, middle: 0, ring: -1, thumb: 1 }[n] * A.x * N.spread, side = t ? fan : fan - N.swing - (n === 'index' ? N.steer : 0);
      this.bend(n, A.s, rot(A.up, side).multiply(rot(A.fingers[n], c * (t ? .85 : 1.35)))); this.bend(n + '_tip', A.s, rot(A.fingers[n], c * (t ? .9 : 1.55))); }
  }
  // o: { pos, yaw, lean, roll, down, look:Euler, firstPerson, dt, hands:[{ p:[x,y,z], back:Vector3, fwd:Vector3, rate, palm, fingers }] }
  // back and fwd are world directions: out of the back of the hand, and along the fingers. palm: p is the palm centre, not the wrist.
  pose(o) {
    this.last = o; const far = o.firstPerson || o.far;            // far: a friend in VR, whose arms may be longer than the gorilla's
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
      const d = t.clone().sub(S), full = (A.l1 + A.l2) * .997, st = far ? clamp(d.length() / full, 1, 2.6) : 1;   // real arms differ in length, so let the arm stretch
      const l1 = A.l1 * st, l2 = A.l2 * st, L = clamp(d.length(), .12, full * st); d.normalize();
      bone['lower_arm' + A.s].position.copy(rest['lower_arm' + A.s].l).multiplyScalar(st); bone['hand' + A.s].position.copy(rest['hand' + A.s].l).multiplyScalar(st);
      const pole = V(A.x * .55, .25, -.8); if (far) pole.set(A.x * .7, -.35, -.6); pole.addScaledVector(d, -pole.dot(d)).normalize();
      const ca = clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1), E = S.clone().addScaledVector(d, l1 * ca).addScaledVector(pole, l1 * Math.sqrt(1 - ca * ca)), W = S.clone().addScaledVector(d, L);
      const aim = (n, dir, p, rd, rp) => this.put(n + A.s, frame(dir, p).multiply(frame(rd, rp).invert()).multiply(rest[n + A.s].q));
      aim('upper_arm', E.clone().sub(S), pole, A.d1, back); aim('lower_arm', W.clone().sub(E), pole, A.d2, back);
      this.setFingers(A, h.fingers, o.dt); aim('hand', A.f, A.n, A.dh, V(A.x * Math.sin(.6109), Math.cos(.6109), 0));
    });
  }
}
