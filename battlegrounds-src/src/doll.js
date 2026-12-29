import * as THREE from 'three';
import { V3, Q4, clamp, rand, randDir, smooth } from './shared.js';
import { Dummy, AT as at } from './dummy.js';
import { BLUE, WHITE } from './vfx.js';

// A second Gojo to fight: the same ragdoll as the straw dummy, wearing the Gojo model. Its reversed cursed technique never stops.
const HEAL_RATE = 75, FWD = new V3(0, 0, -1), CUTS = 16; // health a second; the model faces -Z
const _a = new V3(), _b = new V3(), _c = new V3(), _m = new THREE.Matrix4(), _q = new Q4(), _q2 = new Q4(), _q3 = new Q4();
const frame = (x, y, out) => { _a.copy(x); _b.copy(y).normalize(); _a.addScaledVector(_b, -_a.dot(_b)).normalize(); _c.crossVectors(_a, _b); return out.setFromRotationMatrix(_m.makeBasis(_a, _b, _c)); };
const along = (d, hint, out) => { _a.copy(d).normalize(); _c.crossVectors(_a, hint).normalize(); _b.crossVectors(_c, _a); return out.setFromRotationMatrix(_m.makeBasis(_a, _b, _c)); };

function stance(av) { // joints of the model, turned to face +Z, arms hanging
  const R = (n) => { const p = av.rest['bone_' + n].p; return [-p.x, p.y, -p.z]; }, len = (a, b) => av.rest['bone_' + a].p.distanceTo(av.rest['bone_' + b].p), P = {};
  const H = R('Head'); P.head = [0, H[1] + .1, H[2] + .02]; P.neck = R('Neck'); P.pel = R('Hips'); const add = (p, d, l) => { const v = new V3(...d).normalize().multiplyScalar(l); return [p[0] + v.x, p[1] + v.y, p[2] + v.z]; };
  for (const [k, s, x] of [['L', 'Right', -1], ['R', 'Left', 1]]) { P['sh' + k] = R(s + 'Arm'); P['el' + k] = add(P['sh' + k], [x * .3, -.95, -.04], len(s + 'Arm', s + 'ForeArm')); P['ha' + k] = add(P['el' + k], [x * .12, -.95, .28], len(s + 'ForeArm', s + 'Hand')); P['hi' + k] = R(s + 'LegUpper'); P['kn' + k] = R(s + 'Leg'); P['ft' + k] = R(s + 'Ankle'); }
  P.bk = [0, (P.neck[1] + P.pel[1]) / 2, P.neck[2] - .13]; const order = ['head', 'neck', 'pel', 'shL', 'shR', 'elL', 'elR', 'haL', 'haR', 'hiL', 'hiR', 'knL', 'knR', 'ftL', 'ftR', 'bk']; return Object.fromEntries(order.map((k) => [k, P[k]]));
}

export class Doll extends Dummy {
  constructor(scene, home, avatar, fx) { super(scene, home, { points: stance(avatar), name: 'Gojo', side: 2.4, avatar }); this.fx = fx; this.next = 0; this.cuts = Array.from({ length: CUTS }, () => ({ t: 9 })); this.spots(); this.settle(); }
  build(scene, opt) { this.avatar = opt.avatar; }
  settle() { for (let k = 0; k < 90; k++) for (const i of [0, 1]) this.avatar.poseFingers(i, { pose: 'open' }, 1 / 60); }
  // places a slash can land, on the unposed body
  spots() { this.spot = []; const av = this.avatar, p = new V3(), n = new V3(); av.root.traverse((m) => { if (!m.isSkinnedMesh || !m.geometry.attributes.cloth) return; const g = m.geometry, hair = /Hair/.test(m.name + m.parent.name); if (hair) return; const step = Math.max(1, Math.floor(g.attributes.position.count / (av.head.includes(m) ? 40 : /Shoe/.test(m.name + m.parent.name) ? 10 : 300))); for (let k = 0; k < g.attributes.position.count; k += step) { p.fromBufferAttribute(g.attributes.position, k); n.fromBufferAttribute(g.attributes.normal, k); if (p.y > .2) this.spot.push({ p: p.clone(), n: n.clone(), m, k }); } }); }
  attach(gore) { this.gore = gore; this.body = gore.body(this.avatar, { doll: true, auto: () => !this.dead && !this.frozen }); }

  limbs() { const o = []; for (const [k, s, i] of [['L', 'Right', 1], ['R', 'Left', 0]]) { const A = this.body?.arms[i], G = this.body?.legs[i], far = (L) => L?.cut ? L.cut.cut : 9;
      if (far(A) > .1) o.push({ key: 'sh' + k, a: this.p[at['sh' + k]], b: this.p[at['el' + k]], w: 0 }); if (far(A) > .3) o.push({ key: 'el' + k, a: this.p[at['el' + k]], b: this.p[at['ha' + k]], w: 0 }); if (far(G) > .1) o.push({ key: 'hi' + k, a: this.p[at['hi' + k]], b: this.p[at['kn' + k]], w: .15 }); if (far(G) > .3) o.push({ key: 'kn' + k, a: this.p[at['kn' + k]], b: this.p[at['ft' + k]], w: .15 }); }
    if (!this.headless) o.push({ key: 'neck', a: this.p[at.neck], b: this.p[at.head], w: .1 }); return o; }
  missing(key) { return !this.limbs().some((l) => l.key === key); }
  lop(key, t, gore, dir) {
    if (key === 'neck') return this.behead(gore, dir); const k = key.slice(0, 2), i = key[2] === 'L' ? 1 : 0, arm = k === 'sh' || k === 'el', low = k === 'el' || k === 'kn', T = clamp((low ? .259 : 0) + t * .259, .075, .49), A = (arm ? this.body.arms : this.body.legs)[i]; if (A.cut && A.heal < 0 && A.cut.cut <= T) return null;
    if (!arm) this.knock(); return gore.take(A, { n: arm ? (T > .3 ? 'wrist' : 'elbow') : T > .3 ? 'wrist' : 'shoulder', cut: T, bone: arm ? (T < .25 ? 'Arm' : 'ForeArm') : T < .25 ? 'LegUpper' : 'Leg' }, false, dir);
  }
  behead(gore, dir) { if (this.headless) return null; this.headless = true; const o = gore.take(this.body.neck, { n: 'neck', cut: .035, bone: 'Neck' }, false, dir); this.avatar.showHead(false); return o; }
  whole() { this.mend = 0; this.lame = this.headless = false; if (this.body) this.gore.mend(this.body); this.cuts?.forEach((c) => { c.t = 9; }); this.show(!this.gone); }
  show(v) { this.gone = !v; this.avatar.visible(v); if (this.body) { this.body.quiet = !v; if (!v) for (const A of [...this.body.arms, ...this.body.legs, this.body.neck]) { this.gore.drop1(A); A.inner.forEach((m) => { m.visible = false; }); } } if (v && this.headless) this.avatar.showHead(false); }

  cut(p, ax, dir, fx, big) { this.open(p, ax, dir, fx, big); if (!big) this.open(p, ax, dir, fx); }
  // A slash opens the skin near where it landed; it starts closing almost at once.
  open(p, ax, dir, fx, big) {
    let best = null, d = 1e9; const w = new V3(), n = new V3(); for (let k = 0; k < 26; k++) { const s = this.spot[(Math.random() * this.spot.length) | 0]; w.copy(s.p); s.m.applyBoneTransform(s.k, w); w.applyMatrix4(s.m.matrixWorld); n.copy(s.n).add(s.p); s.m.applyBoneTransform(s.k, n); n.applyMatrix4(s.m.matrixWorld).sub(w); const e = w.distanceTo(p) * (big ? 1 : .45) + (n.dot(dir) > .1 ? 1.5 : 0) + rand(.12); if (e < d) { d = e; best = { s, w: w.clone() }; } }
    const c = this.cuts[this.next = (this.next + 1) % CUTS], N = best.s.n, a = randDir(); a.addScaledVector(N, -a.dot(N)).normalize(); c.t = 0; c.life = rand(1.5, 2.6); c.at = best.w; const u = this.avatar.uni; u.uWound.value[this.next].set(best.s.p.x, best.s.p.y, best.s.p.z, (big ? .2 : rand(.08, .17))); u.uWoundD.value[this.next].set(a.x, a.y, a.z, 1);
    if (this.gore) this.gore.spray(best.w, dir.clone().multiplyScalar(-.6).add(_up), big ? 26 : 7, .8, big ? 4 : 2.6, .7, .007);
  }
  update(dt, player) {
    if (!this.dead && !this.gone && !this.frozen) this.hp = Math.min(this.max, this.hp + HEAL_RATE * dt);
    this.lame = !!this.body?.legs.some((A) => A.cut); super.update(dt, player); let hurt = 0;
    this.cuts.forEach((c, i) => { const w = this.avatar.uni.uWoundD.value[i]; if (c.t > 8) { w.w = 0; return; } if (!this.frozen && !this.dead) c.t += dt; const k = 1 - smooth(c.life * .35, c.life, c.t); w.w = k; if (k <= 0) c.t = 9; else if (k < .95) { hurt++; if (Math.random() < dt * 5) this.fx.parts.flame(c.at.clone(), new V3(rand(-.1, .1), .5, rand(-.1, .1)), rand(.018, .03), .28, BLUE, 1, .35); } });
    const u = this.avatar.uni; u.uAura.value.lerp(_a.set(.03, .1, .2).multiplyScalar(this.dead ? 0 : .5 + hurt * .25), Math.min(1, dt * 6)); u.uCam.value.copy(this.gore ? this.gore.common.uCam.value : player); u.uFlutter.value += (clamp((this._sp || 0) * .12) + .1 - u.uFlutter.value) * Math.min(1, dt * 5);
  }
  draw(dt) {
    if (this.gone) return; const av = this.avatar, p = this.p, R = av.rest, P = (k) => p[at[k]], up = new V3().copy(P('neck')).sub(P('pel')), Qc = frame(new V3().copy(P('shL')).sub(P('shR')), up, new Q4()), Qh = frame(new V3().copy(P('hiL')).sub(P('hiR')), up, new Q4()).slerp(Qc, .25), Qm = Qh.clone().slerp(Qc, .5);
    const set = (n, q, pos) => av.setWorld('bone_' + n, _q3.copy(q).multiply(R['bone_' + n].q), pos); set('Hips', Qh, P('pel')); set('Spine', Qm); set('Spine1', Qc); const side = new V3(1, 0, 0).applyQuaternion(Qc), hd = new V3().copy(P('head')).sub(P('neck')), Qk = frame(side, hd, new Q4()); set('Neck', Qc.clone().slerp(Qk, .6), P('neck')); set('Head', Qk);
    const front = FWD.clone().applyQuaternion(Qc), fh = FWD.clone().applyQuaternion(Qh), seg = (n, m, a, b, hint) => { const q = along(new V3().copy(b).sub(a), hint, new Q4()).multiply(along(new V3().copy(R['bone_' + m].p).sub(R['bone_' + n].p), FWD, _q2).invert()); set(n, q, a); return q; };
    for (const [k, s] of [['L', 'Right'], ['R', 'Left']]) { set(s + 'Clav', Qc); seg(s + 'Arm', s + 'ForeArm', P('sh' + k), P('el' + k), front); const q = seg(s + 'ForeArm', s + 'Hand', P('el' + k), P('ha' + k), front); set(s + 'Hand', q, P('ha' + k)); seg(s + 'LegUpper', s + 'Leg', P('hi' + k), P('kn' + k), fh); const l = seg(s + 'Leg', s + 'Ankle', P('kn' + k), P('ft' + k), fh); set(s + 'Ankle', l, P('ft' + k)); }
    av.root.updateMatrixWorld(true); for (const i of [0, 1]) av.tip[i].copy(P(i ? 'haL' : 'haR')).addScaledVector(_a.copy(P(i ? 'haL' : 'haR')).sub(P(i ? 'elL' : 'elR')).normalize(), .18);
  }
}
const _up = new V3(0, .8, 0);
