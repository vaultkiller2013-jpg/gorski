import * as THREE from 'three';
import { V3, Q4, clamp, lerp, rand, randDir, smooth, damp, HALF } from './shared.js';
import { WHITE, FIRE } from './vfx.js';

// Gear 5: bang your chest three times. Everything he touches acts like a cartoon.
export const NK = {
  bangs: 3, every: 1.6, near: .22, away: .26, reach: .46, bangSpeed: .55, // beats on the chest, seconds between them, metres from the chest that count
  giant: 4, up: .10, bajFor: 3.2, bajSize: 34, bolt: 48,
  hurt: { cymbal: 420, mole: 300, whip: 380, rocket: 460, bolt: 400, bajrang: 2000 },
};
const GOLD = new THREE.Color(1, .72, .12), PEARL = new THREE.Color(1, .93, .98), PINK = new THREE.Color(1, .35, .75), DUST = new THREE.Color(.62, .55, .42), PALE = new THREE.Color(.40, .38, .46), SPARK = new THREE.Color(1, .86, .30), INK = new THREE.Color(.45, .10, .6);
const _up = new V3(0, 1, 0), _x = new V3(1, 0, 0), _a = new V3(), _b = new V3(), _c = new V3(), _m = new THREE.Matrix4(), _q = new Q4();
const STARS = 90;

export class Nika {
  constructor(scene, L, Tube, skin) {
    this.L = L; this.P = L.P; this.fx = L.fx; this.scene = scene; this.on = false; this.G = this.goalG = 1; this.n = 0; this.last = -9; this.beatT = 0; this.away = [true, true]; this.upT = [0, 0]; this.openT = [0, 0]; this.fistT = [0, 0]; this.moleWait = 0; this.wide = 9;
    // cartoon stars that fly off whoever is hit
    const s = new THREE.Shape(); for (let k = 0; k < 10; k++) { const r = k % 2 ? .45 : 1, a = k / 10 * Math.PI * 2 + Math.PI / 2; s[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: .28, bevelEnabled: true, bevelSize: .10, bevelThickness: .10, bevelSegments: 1 }).translate(0, 0, -.14); this.stars = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: 0xffffff }), STARS); this.stars.frustumCulled = false; this.stars.count = 0; this.stars.visible = false; for (let k = 0; k < STARS; k++) this.stars.setColorAt(k, GOLD); scene.add(this.stars); this.sl = [];
    // a bolt of lightning you can hold
    const z = new THREE.Shape(); [[0, 1.15], [.20, .28], [.05, .30], [.24, -.30], [.08, -.27], [.02, -1.15], [-.20, -.12], [-.05, -.15], [-.22, .42], [-.08, .40]].forEach((p, k) => z[k ? 'lineTo' : 'moveTo'](...p)); z.closePath();
    const bg = new THREE.ExtrudeGeometry(z, { depth: .06, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 1 }).translate(0, 0, -.03), rim = new THREE.Mesh(bg, new THREE.MeshBasicMaterial({ color: 0xffb400, side: THREE.BackSide })); rim.scale.set(1.35, 1.10, 1.7); this.boltG = new THREE.Group(); this.boltG.add(new THREE.Mesh(bg, new THREE.MeshBasicMaterial({ color: 0xfffbd0 })), rim); this.boltG.visible = false; this.boltG.traverse((m) => { m.frustumCulled = false; }); scene.add(this.boltG);
    // the ground, punching back
    const look = { lit: new THREE.Color(.10, .36, .035), sha: new THREE.Color(.035, .17, .03) }; this.earth = new Tube(scene, L.av.uni, look); this.fistM = new THREE.Mesh(L.gm[0].geometry, this.earth.m.material); this.fistM.frustumCulled = false; this.fistM.visible = false; scene.add(this.fistM);
  }
  get busy() { return !!(this.bolt || this.cym || this.rock || this.baj); }

  burst(p, n = 12, v = 6, s = .10) { for (let k = 0; k < n; k++) { if (this.sl.length >= STARS) this.sl.shift(); this.sl.push({ p: p.clone(), v: randDir().multiplyScalar(rand(.4, 1) * v).add(new V3(0, v * .35, 0)), r: rand(-9, 9), a: rand(6), s: s * rand(.6, 1.5), t: 0, T: rand(.7, 1.3), c: Math.random() < .7 ? GOLD : Math.random() < .5 ? PINK : PEARL }); } }

  // On or off
  set(on) {
    const L = this.L, P = this.P, { shocks, sound, parts } = this.fx; if (on === this.on) return; if (on && L.g4) { L.shape(false, true); }
    L.g2 = false; for (const A of L.arms) { A.g3 = false; A.k = 1; } this.on = on; this.n = 0; if (!on) this.drop(); L.wear(on ? 'gear5' : 'luffy'); const p = P.headP.clone().setY(P.headP.y * .6); P.say(on ? 'gear5' : 'gear5-off'); P.hud.hint(on ? 'Gear 5' : 'Gear 5 off'); P.both(1, on ? 1000 : 300);
    if (!on) { sound.play('deflate', { vol: 1.4, rate: .7 }); L.steam(p, 30, 2.5); return; }
    sound.play('gear5', { vol: 2 }); this.fx.freeze = .22; P.boomRing(p, PEARL, 1.1, 24); shocks.add('flash', p, PEARL, .5, 6, .7); shocks.add('shell', p, PEARL, .3, 8, 1); shocks.add('disc', p, PINK, .3, 12, 1.1); parts.outflow(p, .4, PEARL, 120, 6, .016, 1.1); this.burst(p, 26, 6); L.steam(p, 40, 4);
    [.45, .9, 1.35].forEach((t) => P.later(t, () => { if (!this.on) return; shocks.add('disc', P.headP.clone(), PEARL, .3, 6, .6); for (const D of P.foes) D.squash?.(_up, -.35); P.both(.8, 110); })); P.later(1.2, () => { if (this.on) sound.play('laugh', { p: P.headP, vol: 1.5 }); });
  }
  drop() { // lets go of everything
    this.bolt = this.cym = this.rock = this.baj = this.mole = null; this.boltG.visible = false; this.earth.hide(); this.fistM.visible = false; for (const A of this.L.arms) if (A.s === 'nika') { A.s = 'idle'; A.kind = null; } this.goalG = 1; this.size(1); this.fx.sound.loop('drums_loop', 0, this.P.headP); this.L.kick = null;
  }
  off() { this.drop(); this.on = false; this.n = 0; this.sl.length = 0; this.stars.visible = false; }

  // How big you are: the whole play space grows, so the world shrinks around you
  size(g) { const L = this.L, R = L.rig; if (!R || g === this.G) return; const r = g / this.G, h = this.P.headP; R.position.x = h.x - (h.x - R.position.x) * r; R.position.z = h.z - (h.z - R.position.z) * r; const E = HALF - .5; R.position.x = clamp(R.position.x, -E, E); R.position.z = clamp(R.position.z, -E, E); R.scale.setScalar(g); this.G = g; for (const v of L.bodies()) { v.grow = g; v.fit(v.eyeH || 1.735); } }
  giant() { const big = this.goalG === 1; this.goalG = big ? NK.giant : 1; const P = this.P; P.say(big ? 'giant' : 'giant-off'); P.hud.hint(big ? 'Giant' : 'Normal size'); this.fx.sound.play(big ? 'grow' : 'deflate', { vol: 1.8, rate: big ? 1 : .7 }); P.both(1, 600); this.L.steam(P.headP, 20, 3); if (big) P.later(.7, () => { if (!this.on) return; const p = P.headP.clone().setY(.2); P.boomRing(p, PALE, 1.6, 22); this.fx.parts.rocks(p, 2.4, 20, 6); }); }

  // The chest. Runs in every gear, so it can turn on and off.
  chest(dt, hands, kin) {
    const P = this.P, L = this.L, s = L.av.scale, c = _a.copy(P.headP).addScaledVector(P.flat, .05 * s).addScaledVector(_up, -.42 * s).clone(); this.c = c;
    if (this.n && L.time - this.last > NK.every) this.n = 0;
    this.max ||= [0, 0]; hands.forEach((h, i) => { const q = _b.copy(c).sub(h.p); q.y *= .7; const d = q.length() / s, K = kin[i], to = K.v.dot(q.normalize()); if (d > NK.away) this.away[i] = true; this.max[i] = Math.max(this.max[i], _a.copy(h.p).sub(c).dot(P.flat) / s); if (h.raw !== 'fist' || !this.away[i] || d > NK.near || to < NK.bangSpeed || this.busy || L.arms[i].s !== 'idle') return;
      this.away[i] = false; const far = this.max[i] > NK.reach; this.max[i] = 0; if (far) { this.n = 0; return; } /* pulling back a punch is not a bang */ this.n++; P.punch[i].cool = .5; P.punch[i].ready = false; this.last = L.time; const { shocks, sound } = this.fx, n = this.n; P.say('chest-' + n); sound.play('chest', { p: c, vol: 1.3 + n * .3, rate: .86 + n * .1 }); P.both(.5 + n * .15, 120); shocks.add('ring', c, P.ce ? PEARL : DUST, .1, .8 + n * .6, .35, P.flat); if (P.ce) shocks.add('disc', c, PEARL, .2, 2 + n * 1.5, .5);
      if (n < NK.bangs) return; this.n = 0; if (!P.ce && !this.on) { P.hud.hint('Haki first: X + A'); return; } this.set(!this.on); });
  }

  // Reads the hands in Gear 5. Returns true for a hand that is busy with one of these moves.
  input(dt, hands, kin) {
    const L = this.L, P = this.P, s = L.av.scale, H = P.headP; this.moleWait -= dt; this.took = [false, false];
    hands.forEach((h, i) => { const up = h.p.y > H.y + NK.up * s, A = L.arms[i], fist = h.raw === 'fist', was = this.was?.[i]; this.upT[i] = up && !h.gone ? this.upT[i] + dt : 0; this.openT[i] = up && h.raw === 'open' ? this.openT[i] + dt : fist ? this.openT[i] : 0; this.fistT[i] = up && fist ? this.fistT[i] + dt : 0;
      if (h.gone) return;
      // reach up with an open hand and grab: lightning
      if (!this.busy && A.s === 'idle' && fist && this.openT[i] > .12 && up) { this.openT[i] = 0; this.grab(i, h); }
      // hold a fist up: Bajrang Gun
      else if (!this.busy && A.s === 'idle' && this.openT[i] === 0 && this.fistT[i] > .45) { this.baj = { i, t: 0, c: 0, s: 'grow', F: h.p.clone() }; A.s = 'nika'; A.t = 0; A.kind = 'pistol'; P.say('bajrang-grow'); this.fx.sound.play('grow', { p: h.p, vol: 2, rate: .6 }); }
      if (!up) this.openT[i] = 0; (this.was ||= [])[i] = h.raw; });
    if (this.bolt && !this.bolt.free) { const b = this.bolt, h = hands[b.i], K = kin[b.i]; this.took[b.i] = true; h.pose = 'fist'; h.charge = .4; P.haptic(b.i, .3 + Math.random() * .3, 20); b.t += dt; const f = K.v.dot(P.fwd); if (b.t > .25 && f > 1.7 && f > K.sp * .5) this.hurl(K); else if (h.raw !== 'fist') { b.lost = (b.lost || 0) + dt; if (b.lost > .3) { this.bolt = null; this.boltG.visible = false; P.say('bolt-dropped'); } } else b.lost = 0; }
    // clap with open hands: Dawn Cymbal
    const [a, b] = hands, gap = a.p.distanceTo(b.p) / s; this.wide = gap > .75 && a.raw === 'open' && b.raw === 'open' ? 0 : this.wide + dt; if (!this.busy && this.wide < .6 && gap < .30 && a.raw === 'open' && b.raw === 'open' && L.arms.every((A) => A.s === 'idle')) { this.wide = 9; this.clap(); }
    // slam a fist into the ground: Mole Pistol
    const k = hands.findIndex((h, i) => h.raw === 'fist' && h.p.y - L.rig.position.y < .30 * s && L.arms[i].s === 'idle'); if (k >= 0) { this.took[k] = true; if (!this.down && this.moleWait <= 0) this.dig(k, hands[k]); this.down = true; } else this.down = false;
  }

  target(from, dir) { return this.L.aim(null, { v: dir || this.P.fwd }, from || this.P.headP); }
  // One hit, the cartoon way
  smack(D, p, dir, v, n, word, o = {}) { const P = this.P, { shocks, sound } = this.fx, w = o.w || 2; this.L.impact(p, dir, w, P.ce, true); P.boomRing(p, PALE, o.ring || 1.3, 22); shocks.add('shell', p, PEARL, .3, 3 + w, .5); shocks.add('disc', p, GOLD, .3, 5 + w * 2, .7); this.burst(p, o.stars || 14, 7); sound.play('boing', { p, vol: 1.5, rate: rand(.8, 1.1) }); sound.play('giant_hit', { p, vol: 1.6, rate: 1.1 }); P.both(1, 350); if (!D) return; P.each((X) => { if (X !== D) return; if (!o.stay) X.launch(dir, v); X.squash(o.axis || dir, o.squash ?? .6); P.hit(n, '#ffe27a', word); X.flash(WHITE, 1); }); }

  grab(i, h) { const P = this.P, { arcs, shocks, sound } = this.fx; this.bolt = { i, t: 0, p: h.p.clone() }; P.say('bolt'); sound.play('zap', { p: h.p, vol: 2 }); shocks.add('flash', h.p, SPARK, .4, 3, .35); P.both(1, 300); const top = h.p.clone().add(new V3(rand(-2, 2), 13, rand(-2, 2))); for (let n = 0; n < 5; n++) arcs.add(top, h.p, n ? SPARK : WHITE, .05 / (n + 1) + .01, .3, .5); }
  hurl(K) { const b = this.bolt, P = this.P; P.punch[b.i].cool = .6; P.punch[b.i].ready = false; const T = this.target(b.p, K.v); b.free = true; b.t = 0; b.D = T.D; b.dir = T.dir.clone(); P.say('bolt-thrown'); this.fx.sound.play('flame_shot' in this.fx.sound.buf ? 'flame_shot' : 'whip', { p: b.p, vol: 1.6, rate: .8 }); P.haptic(b.i, 1, 200); }
  clap() { const L = this.L, P = this.P, T = this.target(); const c = T.D ? T.D.center.clone() : P.headP.clone().addScaledVector(P.fwd, 5); c.y = Math.max(c.y, 1); this.cym = { t: 0, D: T.D, c, rt: L.rt.clone(), dir: P.flat.clone() }; L.arms.forEach((A) => { A.s = 'nika'; A.t = 0; A.kind = 'pistol'; }); P.say('cymbal'); this.fx.sound.play('stretch', { p: P.headP, vol: 1.4, rate: .8 }); }
  dig(i, h) { const P = this.P, T = this.target(), p = T.D ? T.D.center.clone() : P.headP.clone().addScaledVector(P.flat, 5); p.y = Math.max(.9, p.y); const sd = this.L.rt.clone().multiplyScalar(i ? 1 : -1), B = p.clone().addScaledVector(sd, 2.3).addScaledVector(P.flat, .5).setY(-.25); this.mole = { t: 0, D: T.D, B, p, sd }; this.moleWait = 1; P.say('mole'); const q = h.p.clone().setY(.1), { shocks, sound, parts } = this.fx; sound.play('chest', { p: q, vol: 1.8, rate: .7 }); sound.play('boing', { p: q, vol: 1.2, rate: .6 }); shocks.add('disc', q, GOLD, .2, 5, .5); P.boomRing(q, PALE, .5, 18); parts.chips(q, 1, 40, 5, 3); P.haptic(i, 1, 200); }
  rocket(T) { const P = this.P, L = this.L; if (this.busy) return; for (const U of P.punch) { U.cool = .9; U.ready = false; } const p = T.D ? T.D.center.clone() : P.headP.clone().addScaledVector(P.flat, 8), a = L.rig.position.clone(), d = p.clone().sub(P.headP).setY(0), l = Math.max(.1, d.length() - 1.0 * L.av.scale); d.normalize(); this.rock = { t: 0, D: T.D, a, d, l, T: clamp(l / 26, .15, .6) }; P.say('rocket'); this.fx.sound.play('kong', { p: P.headP, vol: 1.7, rate: 1.2 }); this.fx.shocks.add('ring', P.headP, PEARL, .3, 4, .5, P.flat); L.steam(P.headP, 24, 4); P.both(1, 400); }
  whip() { const L = this.L, P = this.P; if (L.kick || L.gat || this.busy) return; const T = this.target(), h = L.av.hips; L.kick = { whip: true, t: 0, D: T.D, dir: T.D ? T.D.center.clone().sub(h).setY(0).normalize() : P.flat.clone(), l: T.D ? Math.min(14, T.D.center.distanceTo(h)) : 5, hit: false }; P.say('whip'); this.fx.sound.play('stretch', { p: h, vol: 1.3, rate: 1.4 }); }
  // the leg comes all the way round
  whipping(dt, K) {
    const L = this.L, P = this.P, h = L.av.hips, s = L.av.scale; K.t += dt; const a = .20, b = .26, c = .24, t = K.t, w = t < a ? 0 : clamp((t - a) / b), ang = lerp(-3.4, 0, w * w), e = t < a ? .5 : t < a + b ? lerp(1, K.l, w ** 1.5) : t < a + b + .1 ? K.l : K.l * Math.max(.1, 1 - (t - a - b - .1) / c), dir = K.dir.clone().applyAxisAngle(_up, ang), y = K.D ? lerp(0, K.D.center.y + .15 - h.y, w) : 0, k = lerp(1, 4, smooth(.3, 1, w)) * (t > a + b + .1 ? .6 : 1);
    if (t > a && P.beat && w < 1) { const q = h.clone().addScaledVector(dir, e * .9); q.y += y; P.streaks(q, dir.clone().cross(_up), PEARL, 5, 2, 9, .3); if (!K.snd) { K.snd = 1; this.fx.sound.play('whip', { p: h, vol: 1.8, rate: .55 }); } }
    const p = h.clone().addScaledVector(dir, e); p.y += y - .05 * s; const Q = new Q4().setFromAxisAngle(_up, Math.atan2(-dir.x, -dir.z)).multiply(new Q4().setFromAxisAngle(_x, Math.PI * .46)); L.av.kick = [null, { p, q: Q, k }];
    if (!K.hit && w >= 1) { K.hit = true; const D = K.D; if (D && !D.gone && D.center.distanceTo(h) < 15) { const sd = K.dir.clone().cross(_up).multiplyScalar(-1).addScaledVector(K.dir, .5).setY(.3).normalize(); P.say('whip-hit'); this.smack(D, D.center.clone(), sd, 30, NK.hurt.whip * this.might, 'DAWN WHIP'); } }
    if (t > a + b + .1 + c) { L.kick = null; L.av.kick = null; }
  }
  get might() { return this.G > 2 ? 2 : 1; }

  update(dt, hands) {
    const L = this.L, P = this.P, { arcs, shocks, sound, parts } = this.fx, s = L.av.scale; this.toss(dt); if (!this.on) return;
    if (this.G !== this.goalG) { const d = this.goalG - this.G; this.size(Math.abs(d) < .03 ? this.goalG : this.G + d * damp(6, dt)); }
    sound.loop('drums_loop', .5, P.headP); this.beatT += dt; if (this.beatT > .5) { this.beatT -= .5; for (const D of P.foes) if (!D.gone && D.state === 'stand' && !D.toon) D.squash(_up, .10); }
    if (P.beat && Math.random() < .16) { const a = L.av.yaw + rand(-1.9, 1.9) + Math.PI, p = P.headP.clone().add(new V3(-Math.sin(a), 0, -Math.cos(a)).multiplyScalar(rand(.35, .55) * s)); p.y -= rand(.15, .5) * s; parts.add({ p, v: new V3(rand(-.1, .1), rand(.2, .5), rand(-.1, .1)).multiplyScalar(s), c: PEARL, s: .05 * s, s1: .16 * s, life: rand(.8, 1.4), kind: 1, a: .4, drag: .5, st: 0 }); }
    // lightning
    const b = this.bolt; if (b) { const G = this.boltG; G.visible = true; if (!b.free) { const h = hands[b.i]; b.p.copy(h.p); const f = P.fingers(h.q), up = _a.set(0, 0, -1).applyQuaternion(h.q); G.quaternion.setFromUnitVectors(_up, up.normalize()); G.scale.setScalar((.62 + Math.sin(L.time * 60) * .03) * s); G.position.copy(h.p).addScaledVector(f, .03 * s); if (P.beat && Math.random() < .6) arcs.add(b.p, b.p.clone().addScaledVector(randDir(), rand(.3, .9) * s), SPARK, .012, .1, .4); }
      else { b.t += dt; if (b.D && !b.D.gone) b.dir.lerp(_a.copy(b.D.center).sub(b.p).normalize(), damp(14, dt)).normalize(); const from = b.p.clone(); b.p.addScaledVector(b.dir, NK.bolt * dt); G.position.copy(b.p); G.quaternion.setFromUnitVectors(_up, b.dir); G.scale.setScalar(1.1 * Math.sqrt(s)); arcs.add(from, b.p, SPARK, .05, .18, .4); const near = b.D && !b.D.gone && _b.copy(b.D.center).sub(from).dot(b.dir) < NK.bolt * dt + .3 && b.D.center.distanceTo(b.p) < 2.5; if (near || b.p.y < .1 || b.t > .7) this.strike(near ? b.D : null, b.p.clone()); } }
    // cymbal: two huge palms and somebody in between
    const C = this.cym; if (C) { C.t += dt; if (C.D && !C.D.gone && C.t < .20) C.c.lerp(_a.copy(C.D.center).setY(Math.max(1, C.D.center.y)), .5); const t = C.t, w = t < .20 ? lerp(.6, 3.0, t / .20) : t < .30 ? lerp(3.0, .20, ((t - .20) / .10) ** 2) : .20, D = C.D && !C.D.gone ? C.D : null;
      L.arms.forEach((A, i) => { const sd = i ? 1 : -1, h = hands[i], goal = _a.copy(C.c).addScaledVector(C.rt, sd * w); if (t < .20) A.F.copy(h.p).lerp(goal, smooth(0, .20, t)); else A.F.copy(goal); A.F.y += .35 * smooth(0, .2, t); A.nf = _up.clone(); const palm = C.rt.clone().multiplyScalar(-sd); A.nu = i ? _up.clone().cross(palm) : palm.clone().cross(_up); A.ng = 7; A.kr = 16; A.np = 'palm'; A.dir.copy(C.dir); });
      if (t > .30 && !C.hit) { C.hit = true; P.say('cymbal-hit'); sound.play('cymbal', { p: C.c, vol: 2 }); this.smack(D, C.c, _up, 0, NK.hurt.cymbal * this.might, 'DAWN CYMBAL', { stay: true, squash: 0, w: 1.6 }); if (D) { D.flat(C.rt, 1.0); D.knock(); } shocks.add('ring', C.c, GOLD, .3, 7, .6, C.rt); this.fx.freeze = .14; }
      if (D && C.hit && t < .62) D.carry(C.c, _b.set(0, 0, 0), 4, dt); if (t > .62) { this.cym = null; L.arms.forEach((A) => this.back(A)); if (D) { P.each((X) => { if (X === D) X.launch(C.dir.clone().setY(.35).normalize(), 26); }); const q = C.dir; D.p.forEach((v, n) => { const r = _b.copy(v).sub(D.center), k = _c.crossVectors(_up, r).multiplyScalar(26 / 120); D.o[n].sub(k); }); sound.play('whip', { p: C.c, vol: 1.5, rate: .8 }); } } }
    // mole: a fist made of ground
    const M = this.mole; if (M) { M.t += dt; const t = M.t, e = t < .10 ? 0 : t < .24 ? ((t - .10) / .14) ** 1.6 : t < .42 ? 1 : Math.max(0, 1 - (t - .42) / .3), top = M.D && !M.D.gone && !M.hit ? M.p.copy(M.D.center).setY(Math.max(.9, M.D.center.y)) : M.p, dir = M.sd.clone().negate().setY(.25).normalize();
      if (e > .02) { const q = M.B.clone().lerp(top, e); q.y += Math.sin(e * Math.PI) * 1.0; const f = e < .6 ? _a.set(0, 1, 0).lerp(dir, e).normalize().clone() : dir, k = 6; this.earth.set(M.B, _up, .42, q, f, .26, { wave: t > .24 ? .05 : 0, time: L.time }); const x = f, z = new V3().crossVectors(x, _up).normalize(), y = new V3().crossVectors(z, x); this.fistM.visible = true; this.fistM.position.copy(q); this.fistM.quaternion.setFromRotationMatrix(_m.makeBasis(x, y, z)); this.fistM.scale.setScalar(k); if (!M.pop) { M.pop = true; parts.rocks(M.B, .8, 12, 5); parts.chips(M.B, .8, 40, 6, 3); sound.play('kong', { p: M.B, vol: 1.3, rate: .9 }); } } else { this.earth.hide(); this.fistM.visible = false; }
      if (t > .24 && !M.hit) { M.hit = true; if (M.D && !M.D.gone) { P.say('mole-hit'); this.smack(M.D, M.D.center.clone(), dir.clone().setY(.55).normalize(), 24, NK.hurt.mole * this.might, 'MOLE PISTOL'); } } if (t > .74) { this.mole = null; this.earth.hide(); this.fistM.visible = false; } }
    // rocket: you are the punch
    const K = this.rock; if (K) { K.t += dt; L.av.floor = .12 * s; const w = clamp(K.t / K.T), R = L.rig.position, E = HALF - .5; R.copy(K.a).addScaledVector(K.d, K.l * w); R.x = clamp(R.x, -E, E); R.z = clamp(R.z, -E, E); if (P.beat) P.streaks(P.headP.clone().addScaledVector(K.d, .8), K.d.clone().negate(), PEARL, 6, 6, 14, .5); if (w >= 1) { this.rock = null; const D = K.D; if (D && !D.gone) { P.say('rocket-hit'); this.smack(D, D.center.clone(), K.d.clone().setY(.28).normalize(), 36, NK.hurt.rocket * this.might, 'DAWN ROCKET', { w: 2.4 }); } } }
    if (this.baj) this.bajrang(dt, hands);
  }
  back(A) { A.s = 'ret'; A.t = 0; A.from = A.F.clone(); A.fire = false; A.twist = false; A.kind = 'pistol'; }

  strike(D, p) { const P = this.P, { arcs, shocks, sound } = this.fx; this.bolt = null; this.boltG.visible = false; P.say('bolt-hit'); sound.play('thunder', { p, vol: 2 }); const top = p.clone().add(new V3(rand(-3, 3), 14, rand(-3, 3))); for (let n = 0; n < 6; n++) arcs.add(top, p, n ? SPARK : WHITE, .10 / (n + 1) + .02, .4, .5); for (let n = 0; n < 12; n++) arcs.add(p, p.clone().addScaledVector(randDir(), rand(1, 3)).setY(rand(.05, 2)), SPARK, .02, .3, .5); shocks.add('flash', p, SPARK, .5, 6, .4); shocks.add('disc', p, SPARK, .3, 9, .7); this.smack(D, p, _a.copy(p).sub(P.headP).setY(0).normalize().setY(.6).normalize().clone(), 24, NK.hurt.bolt * this.might, 'LIGHTNING', { w: 1.8 }); if (D) for (let n = 1; n < 12; n++) P.later(n * .08, () => { if (!D.gone) arcs.add(D.p[(Math.random() * D.p.length) | 0], D.p[(Math.random() * D.p.length) | 0], SPARK, .012, .1, .5); }); }

  // Bajrang Gun: the fist fills the sky, then comes down
  bajrang(dt, hands) {
    const B = this.baj, L = this.L, P = this.P, A = L.arms[B.i], h = hands[B.i], K = P.kin[B.i], s = L.av.scale, { arcs, shocks, sound, parts } = this.fx; B.t += dt; A.np = 'fist'; A.kr = 7;
    if (B.s === 'grow') {
      B.c = Math.min(1, B.c + dt / NK.bajFor); A.ng = lerp(2, NK.bajSize, B.c ** 1.3) / Math.sqrt(this.G); const top = _a.copy(h.p).addScaledVector(_up, .10 * s + .085 * s * A.k * 1.5).addScaledVector(P.flat, -.04 * s * A.k); A.F.lerp(top, damp(12, dt)); if (B.t < .05) A.F.copy(h.p); A.nf = _up.clone(); A.nu = P.flat.clone().negate(); A.dir.copy(_up); h.charge = B.c; P.haptic(B.i, .2 + B.c * .7, 20); sound.loop('squeeze_loop', .5 + B.c, A.F, .5 + B.c * .3); L.sq = .5 + B.c; L.sqP = A.F;
      if (P.beat && Math.random() < .25 + B.c * .6) arcs.black(A.F.clone().addScaledVector(randDir(), .055 * A.k * s), randDir().setY(rand(.1, 1)).normalize(), rand(.5, 2.2) * (1 + B.c * 2), .02 + B.c * .04, .22); if (P.beat && Math.random() < .3) L.steam(A.F, 2, 2);
      if (B.c >= 1 && !B.full) { B.full = true; P.say('bajrang-full'); P.hud.hint('Bring it down'); sound.play('max_ready', { p: h.p, vol: 1.2, rate: .6 }); shocks.add('shell', A.F, INK, 1, 9, .9); P.both(1, 500); }
      const down = K.v.dot(P.fwd) > 1.7 || K.v.y < -1.7 || h.p.y < P.headP.y - .08 * s; if (h.raw !== 'fist' || down && B.c < .3) { this.baj = null; this.back(A); P.say('bajrang-off'); return; }
      if (down) { const T = this.target(null, P.fwd), g = T.D ? T.D.center.clone() : P.headP.clone().addScaledVector(P.flat, 8); g.y = .055 * A.k * s * .7; B.s = 'fly'; B.t = 0; B.D = T.D; B.from = A.F.clone(); B.g = g; P.say('bajrang'); sound.play('kong', { p: A.F, vol: 2, rate: .6 }); sound.play('laugh', { p: P.headP, vol: 1.2 }); P.both(1, 700); }
    } else if (B.s === 'fly') { const w = clamp(B.t / .42), d = _a.copy(B.g).sub(B.from), n = d.length(); A.F.copy(B.from).addScaledVector(d, w * w); A.nf = d.clone().divideScalar(n || 1); A.nu = _up.clone(); A.dir.copy(A.nf); A.ng = NK.bajSize * (.5 + .5 * B.c) / Math.sqrt(this.G); if (P.beat) { P.streaks(A.F, A.dir.clone().negate(), PEARL, 8, 4, 16, 1); for (let n = 0; n < 6; n++) parts.flame(A.F.clone().addScaledVector(randDir(), .055 * A.k * s), A.dir.clone().multiplyScalar(-6), rand(.3, .7), .4, FIRE, 1, .1); }
      if (w >= 1) { B.s = 'hit'; B.t = 0; const p = B.g.clone().setY(.4), c = B.c; P.say('bajrang-hit'); this.fx.freeze = .25; sound.play('bajrang', { p, vol: 2.4 }); P.boomRing(p, PALE, 2.4, 26); for (const [k, v, r, l] of [['shell', PEARL, 16, 1.2], ['shell', INK, 11, .9], ['disc', GOLD, 20, 1.3], ['disc', PEARL, 14, .9], ['flash', FIRE, 9, .6]]) shocks.add(k, p, v, .5, r * (.6 + .4 * c), l); parts.rocks(p, 4, 46, 11); parts.smoke(p, 1.6, 26, DUST, 11, 1.8); this.burst(p, 50, 13, .2); for (let n = 0; n < 12; n++) arcs.black(p, randDir().setY(rand(.1, 1)).normalize(), rand(2, 6), .06, .5); for (let n = 0; n < 50; n++) parts.flame(p.clone(), randDir().setY(rand(.1, 1)).multiplyScalar(rand(4, 14)), rand(.3, .7), rand(.4, .8), FIRE, 1, 0);
        P.both(1, 1200); [.15, .32].forEach((t) => P.later(t, () => P.boomRing(p, PALE, 1.4, 20))); P.each((X) => { const l = X.center.distanceTo(p); if (X.gone || l > 9) return; const o = X.center.clone().sub(p).setY(0); if (o.lengthSq() < .04) o.copy(P.flat); X.launch(o.normalize().setY(.9).normalize(), 40); X.squash(_up, .75); P.hit(NK.hurt.bajrang * (.35 + .65 * c), '#ffe27a', 'BAJRANG GUN'); X.flash(WHITE, 1); }); }
    } else if (B.t > .7) { this.baj = null; this.back(A); }
  }

  toss(dt) { const l = this.sl; for (let k = l.length; k--;) { const o = l[k]; o.t += dt; if (o.t > o.T) { l.splice(k, 1); continue; } o.v.multiplyScalar(Math.exp(-1.4 * dt)); o.v.y -= 7 * dt; o.p.addScaledVector(o.v, dt); if (o.p.y < .08) { o.p.y = .08; o.v.y = Math.abs(o.v.y) * .6; } o.a += o.r * dt; } const m = this.stars; m.count = l.length; m.visible = l.length > 0; l.forEach((o, k) => { const e = o.s * Math.min(1, (1 - o.t / o.T) * 3) * Math.min(1, o.t * 14); m.setMatrixAt(k, _m.compose(o.p, _q.setFromAxisAngle(_a.set(.3, 1, .2).normalize(), o.a), _b.setScalar(Math.max(.001, e)))); m.setColorAt(k, o.c); }); if (l.length) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } }
}
