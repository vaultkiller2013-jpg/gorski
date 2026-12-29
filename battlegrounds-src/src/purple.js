import * as THREE from 'three';
import { world, addEnergy, V3, clamp, lerp, rand, randDir, smooth, damp, HALF } from './shared.js';
import { Orb3D, BLUE, RED, WHITE } from './vfx.js';

export const PURPLE = new THREE.Color(.56, .1, 1);
const PALE = new THREE.Color(.85, .7, 1), DUST = new THREE.Color(.5, .42, .5);
export const PT = { settle: .3, redAt: 0, blueAt: 1.1, mergeAt: 2.2, done: 4.8, together: .2, shotSpeed: 27, hold: 25 };

// Hollow Purple: made between joined hands and flicked, or set off by hitting a hanging Blue with Maximum Red.
export class Purple {
  constructor(scene, P, land) {
    this.P = P; this.land = land; this.r = new Orb3D(scene, RED, -1); this.b = new Orb3D(scene, BLUE, 1); this.o = new Orb3D(scene, PURPLE, 1, 2); this.boom = new Orb3D(scene, PURPLE, -1, 2); this.bolt = new Orb3D(scene, RED, -1); this.boom.disks.forEach((d) => { d.visible = false; });
    this.state = null; this.t = 0; this.wait = 0; this.pos = new V3(); this.rp = new V3(); this.bp = new V3(); this.flick = [0, 0]; this.fresh = [false, false]; this.shots = []; this.nukes = []; this.ending = null; this.scorch = 0; this.scar = 0; this.join = 0;
  }
  get busy() { return this.state === 'make' || this.state === 'ready'; }
  cancel(quiet) { const { parts, sound } = this.P.fx; if (!this.busy) return; if (this.snd) { this.snd.stop(.15); this.snd = null; } if (!quiet) sound.play('red_fizzle', { p: this.pos }); parts.outflow(this.pos, .1, PURPLE, 60, 3, .01, .5); this.state = null; this.P.say('purple-cancelled'); }

  // Runs before the other techniques, so joined hands never start a Red or a Blue.
  update(dt, hands, head) {
    const P = this.P, { parts, arcs, shocks, sound } = P.fx, K = P.kin, mid = K[0].palm.clone().add(K[1].palm).multiplyScalar(.5), f = P.flat, right = _r.set(-f.z, 0, f.x), beat = P.beat;
    const trig = hands.every((h) => h.trigger > .5 && h.grip < .5), close = K[0].palm.distanceTo(K[1].palm) < PT.together * (this.state === 'make' ? 1.8 : 1); let loop = 0;
    this.near = trig && close; this.flick = this.flick.map((v) => Math.max(0, v - dt));
    if (!this.state) { this.wait = this.near && P.ce && !P.hold && !P.blues.some((b) => b.on && b.state === 'held') ? this.wait + dt : 0; if (this.near && !P.ce) P.needCE(); if (this.wait > PT.settle) { this.state = 'make'; this.t = 0; this.lost = 0; this.wait = 0; this.said = 0; this.snd = sound.play('purple_charge', { rate: 4.8 / PT.done, vol: 1.1 }); P.say('purple-start'); } }
    this.join = lerp(this.join, this.state === 'make' ? 1 : 0, damp(10, dt));
    if (this.join > .02) hands.forEach((h, i) => { h.p.addScaledVector(_v.copy(mid).addScaledVector(K[i].out, -.036).sub(h.p), this.join * .9); }); // press the palms flat together

    if (this.state === 'make') {
      this.lost = this.near ? 0 : this.lost + dt; if (this.lost > .5) return this.cancel(); this.t += dt; const t = this.t;
      const c = _c.copy(mid).addScaledVector(f, .42); c.y += .12; const kr = smooth(PT.redAt, PT.blueAt * .9, t), kb = smooth(PT.blueAt, PT.mergeAt * .97, t), m = smooth(PT.mergeAt, PT.done - .5, t), g = smooth(PT.done - .75, PT.done, t);
      const spin = m * m * 9, R = lerp(.52, .0, m), ca = Math.cos(spin) * R, sa = Math.sin(spin) * R * .55, jit = m * .012; this.pos.copy(c);
      this.rp.copy(c).addScaledVector(right, ca + rand(-jit, jit)); this.rp.y += sa; this.bp.copy(c).addScaledVector(right, -ca + rand(-jit, jit)); this.bp.y -= sa;
      if (this.said < 1) { this.said = 1; shocks.add('flash', this.rp, RED, .2, 1.1, .4); P.say('purple-red'); } if (this.said < 2 && t > PT.blueAt) { this.said = 2; shocks.add('flash', this.bp, BLUE, .2, 1.1, .4); P.say('purple-blue'); } if (this.said < 3 && t > PT.mergeAt) { this.said = 3; P.say('purple-merging'); }
      const vr = kr * (.1 + m * .03) * (1 - g), vb = kb * (.1 + m * .03) * (1 - g); this.r.set(this.rp, vr, 1 + m * .5, dt); this.b.set(this.bp, vb, 1 + m * .5, dt); this.o.set(c, m > .55 ? smooth(.55, 1, m) * .1 + g * .2 : 0, .6 + m * .8, dt);
      if (m < .98) addEnergy(this.rp, RED, 1.8 * kr * (1 - g), 4, -1.6 * kr); if (kb) addEnergy(this.bp, BLUE, 1.8 * kb * (1 - g), 4, 1.6 * kb); if (m > .3) addEnergy(c, PURPLE, 3.5 * m, 4 + m * 7, -2 * m);
      P.out.lift = Math.max(P.out.lift, .3 + m); P.out.flutter = 1; P.out.aura.set(.14 * kr, .02, .3 * kb).multiplyScalar(.5 + m);
      if (beat) { if (kr) parts.outflow(this.rp, .05, RED, 2, 1.6, .006, .4); if (kb) parts.inflow(this.bp, .15, .6, BLUE, 3, 10, .007); if (m > .05) { for (let i = 0; i < 1 + m * 3; i++) if (Math.random() < .3 + m * .6) arcs.add(this.rp, this.bp, Math.random() < .5 ? RED : BLUE, .006 + m * .008, .1, .3); parts.inflow(c, .4, 2.2, PURPLE, Math.floor(2 + m * 7), 14, .008); parts.chips(head.p, 2.2, Math.floor(m * 3), 1.6, .6); } }
      if ((this.pulse = (this.pulse || 0) - dt) < 0 && m > .05) { this.pulse = lerp(.4, .1, m); shocks.add('shell', c, PURPLE, 1.6 + m, .1, .35); }
      P.both(.1 + kr * .1 + kb * .15 + m * .55, 20);
      if (t >= PT.done) { this.state = 'ready'; this.t = 0; this.snd = null; this.fresh = [false, false]; this.size = .3; shocks.add('flash', c, PURPLE, 1, 5, .55); shocks.add('flash', c, WHITE, .4, 2.2, .3); shocks.add('shell', c, PURPLE, .2, 6, .8); shocks.add('disc', c, PURPLE, .3, 9, .9); parts.outflow(c, .3, PURPLE, 140, 8, .015, .8); P.boomRing(c, PURPLE, .8, 14); P.both(1, 400); P.say('purple-ready'); }
    } else if (this.state === 'ready') {
      this.t += dt; const h = hands[1].gone ? 0 : 1; if (hands[0].gone && hands[1].gone) return this.cancel(); hands.forEach((x, i) => { if (x.trigger < .3) this.fresh[i] = true; }); this.size = lerp(this.size, .62, damp(2.5, dt));
      const aim = this.aim(h), want = _c.copy(K[h].palm).addScaledVector(aim, .5 + this.size * 1.25); want.y = Math.max(want.y, this.size + .1); this.pos.lerp(want, damp(11, dt)); this.r.set(this.rp, 0, 0, dt); this.b.set(this.bp, 0, 0, dt); this.o.set(this.pos, this.size, 1.25, dt); this.halo(this.pos, this.size, dt, 1);
      P.out.lift = 1; P.out.flutter = 1; P.out.aura.set(.2, .04, .42); P.both(.3, 20); loop = .8;
      const i = hands.findIndex((x, n) => this.fresh[n] && x.trigger > .5); if (i >= 0) this.shoot(i); else if (this.t > PT.hold) this.cancel();
    } else { this.r.set(this.rp, 0, 0, dt); this.b.set(this.bp, 0, 0, dt); if (!this.shots.length) this.o.set(this.pos, 0, 0, dt); }

    this.fly(dt); this.blow(dt); if (this.shots.some((s) => s.purple)) loop = 1; sound.loop('purple_loop', loop, this.shots.find((s) => s.purple)?.p || this.pos, this.state === 'ready' ? 1 : 1.3);
    this.scorch = Math.max(0, this.scorch - dt / 25); this.scar = Math.max(0, this.scar - dt / 25); this.land.cut[1].y = clamp(this.scar * 4); this.land.blobs[2].w = clamp(this.scorch * 3) * .78;
  }
  pose(hands) { // after the normal hand poses are chosen
    if (this.state === 'ready') hands.forEach((h, i) => { if (h.raw !== 'fist' && i === (hands[1].gone ? 0 : 1)) h.pose = 'flick'; }); else if (this.state === 'make') hands.forEach((h) => { h.pose = 'pray'; h.charge = clamp(this.t / PT.done) * .6; });
    this.flick.forEach((v, i) => { if (v > 0) hands[i].pose = 'flicked'; });
  }
  aim(i) { return this.P.avatar.fdir[i].clone().lerp(this.P.fwd, .35).normalize(); }
  halo(p, r, dt, k) { const { parts, arcs, shocks } = this.P.fx; addEnergy(p, PURPLE, 3 * k, 6 + r * 8, -2.6);
    if (this.P.beat) { parts.inflow(p, r * 2, r * 5.5, PURPLE, 5, 16, .012); parts.outflow(p, r, PALE, 2, 3, .007, .4); for (const c of [RED, BLUE, PALE]) if (Math.random() < .4) arcs.add(p.clone().addScaledVector(randDir(), r * .9), p.clone().addScaledVector(randDir(), r * rand(1.5, 2.6)), c, .008 + r * .012, .12, .4); if (p.y < 3) { parts.chips(p, 2 + r, 2, 1.6, 1); parts.rocks(p, 2 + r, 1, 2, p); } }
    if ((this.pulse = (this.pulse || 0) - dt) < 0) { this.pulse = .3; shocks.add('shell', p, PURPLE, r, r * 3.4, .5); } }

  shoot(i) {
    const P = this.P, { parts, shocks, sound } = P.fx, aim = this.aim(i); this.flick[i] = .7; this.state = null; P.reds[i].spent = true; // the trigger that fired must be let go before it can start a Red
    this.shots.push({ purple: true, p: this.pos.clone(), dir: aim, r: this.size, t: 0, ring: 0 }); sound.play('flick', { p: P.kin[i].palm, vol: 1.2 }); sound.play('purple_shot', { vol: 1.7 }); P.both(1, 500); P.say('purple-shot');
    shocks.add('flash', this.pos, PURPLE, 1, 4.5, .3); for (let n = 0; n < 4; n++) P.later(n * .05, () => shocks.add('ring', this.pos.clone().addScaledVector(aim, n * .8), PURPLE, .4, 2.4 + n * .5, .5, aim)); P.streaks(this.pos, aim, PURPLE, 90, 14, 40, .3); parts.chips(P.kin[i].palm, 2.5, 80, 5, 6); P.boomRing(this.pos, PURPLE, 1, 20);
  }
  // Maximum Red leaves the palm as a bolt. A Blue that is hanging in the air draws it in.
  redBolt(p, aim) { let to = null, best = .82; for (const b of this.P.blues) if (b.on && (b.state === 'hang' || b.state === 'max')) { const c = b.p.clone().sub(p).normalize().dot(aim); if (c > best) { best = c; to = b; } } this.shots.push({ p: p.clone(), dir: aim.clone(), r: .24, t: 0, ring: 0, to }); }
  fly(dt) {
    const P = this.P, { parts, shocks } = P.fx; let bolt = false;
    this.shots = this.shots.filter((s) => {
      s.t += dt; if (s.to && s.to.on) s.dir.lerp(_v.copy(s.to.p).sub(s.p).normalize(), damp(14, dt)).normalize(); s.p.addScaledVector(s.dir, (s.purple ? PT.shotSpeed * smooth(-.1, .25, s.t) : 26) * dt); const out = Math.max(Math.abs(s.p.x), Math.abs(s.p.z)) > HALF - .5;
      if (s.purple) {
        s.r = lerp(s.r, 1.25, damp(4, dt)); if (s.p.y < s.r * .75) { s.p.y = s.r * .75; s.dir.y = Math.max(0, s.dir.y); s.dir.normalize(); } this.pos.copy(s.p); this.o.set(s.p, s.r, 1.4, dt); this.halo(s.p, s.r, dt, 1.2); P.out.flutter = 1; if (s.p.y < 3.2) { const c = this.land.cut; if (!s.cut) { s.cut = true; this.scar = 0; c[0].set(s.p.x, s.p.z, s.p.x, s.p.z); } this.scar = 1; c[0].z = s.p.x; c[0].w = s.p.z; c[1].x = s.r * 1.15; } // the ground it passes over is erased
        if (P.beat) { P.streaks(s.p, s.dir.clone().negate(), PURPLE, 12, 5, 18, .6); if (s.p.y < 3.5) { parts.chips(s.p, 1.6, 14, 7, 4); parts.smoke(_v.set(s.p.x, .3, s.p.z), .6, 2, DUST, 3, .9); } } if ((s.ring -= dt) < 0) { s.ring = .06; shocks.add('ring', s.p, PURPLE, s.r, s.r * 3, .4, s.dir); }
        P.each((D) => { if (!D.dead && D.center.distanceTo(s.p) < s.r + 1.1) { D.launch(s.dir, 30); P.hit(9999, '#d9a8ff'); s.end ??= s.t + .4; } }); if (out || s.t > (s.end ?? 1.5) || s.t > 1.5) { this.o.set(s.p, 0, 0, dt); this.nuke(s.p, .85); return false; } return true;
      }
      bolt = true; this.bolt.set(s.p, s.r, 1.3, dt); addEnergy(s.p, RED, 3, 6, -2.5); if (P.beat) { P.streaks(s.p, s.dir.clone().negate(), RED, 8, 3, 12, .5); parts.outflow(s.p, .1, RED, 4, 3, .01, .35); if (s.p.y < 2.5) parts.chips(s.p, .8, 4, 4, 2); }
      for (const b of P.blues) if (b.on && (b.state === 'hang' || b.state === 'max') && b.p.distanceTo(s.p) < b.r + .75) { b.on = false; b.vis.set(b.p, 0, 0, dt); this.bolt.set(s.p, 0, 0, dt); P.say('red-meets-blue'); this.nuke(b.p, 1.25, true); return false; }
      if (out || s.t > .95 && !s.to || s.t > 2 || s.p.y < .1) { shocks.add('flash', s.p, RED, .5, 3, .3); shocks.add('shell', s.p, RED, .2, 3, .5); parts.outflow(s.p, .2, RED, 60, 8, .015, .5); return false; } return true;
    }); if (!bolt) this.bolt.set(this.pos, 0, 0, dt);
  }

  // The blast. Half a second of everything folding inward, silence, then purple.
  nuke(p0, m, fused) {
    const P = this.P, { parts, arcs, shocks, sound } = P.fx, p = p0.clone(), lead = .5; p.y = Math.max(p.y, 1.2); P.say('hollow-purple-nuke'); sound.play('purple_nuke', { vol: 2 }); P.both(.4, 450);
    for (let i = 0; i < 4; i++) P.later(i * .1, () => { shocks.add('shell', p, i % 2 ? RED : BLUE, 6 * m, .1, .3); parts.inflow(p, 2, 9, i % 2 ? RED : BLUE, 26, 34, .025); for (let n = 0; n < 4; n++) arcs.add(p, p.clone().addScaledVector(randDir(), 2.5), n % 2 ? RED : BLUE, .04, .16, .35); }); if (fused) shocks.add('flash', p, WHITE, .5, 4, .3);
    P.later(lead, () => {
      const safe = Math.max(2, P.headP.distanceTo(p) - 2); this.nukes.push({ p, t: 0, m, r: Math.min(7.5 * m, safe) }); P.both(1, 1200);
      shocks.add('flash', p, PURPLE, 4, 17 * m, .7); shocks.add('flash', p, WHITE, 2, 8 * m, .35); shocks.add('shell', p, WHITE, .5, 8 * m, .45); shocks.add('shell', p, PURPLE, .5, 17 * m, 1.3); shocks.add('disc', p, PURPLE, 1, 24 * m, 1.5);
      for (let i = 1; i < 4; i++) P.later(i * .17, () => { shocks.add('shell', p, i % 2 ? PALE : PURPLE, 1, (9 + i * 4) * m, 1.1); shocks.add('disc', p, PURPLE, 1, (12 + i * 6) * m, 1.2); });
      parts.outflow(p, .5, PURPLE, 330, 24 * m, .04, 1.1); parts.outflow(p, .5, PALE, 90, 13, .025, 1); parts.chips(p, 6 * m, 170, 13, 9); for (let i = 0; i < 14; i++) arcs.add(p, p.clone().addScaledVector(randDir(), rand(3, 8) * m), [PURPLE, RED, BLUE][i % 3], .06, .35, .28);
      P.boomRing(p, PURPLE, 2.2, 20); const S = this.land.blobs[2]; S.x = p.x; S.y = p.z; S.z = 7 * m; this.scorch = 1;
      P.each((D) => { const d = D.center.clone().sub(p), l = d.length(); if (!D.gone && l < 17 * m) { D.launch(d.setY(Math.abs(d.y) + 2.5).normalize(), 34); if (!D.dead) P.hit(9999, '#d9a8ff'); } });
    });
  }
  blow(dt) { // the dome, its smoke column and the embers that drift down
    const P = this.P, { parts, arcs } = P.fx; this.nukes = this.nukes.filter((n) => {
      n.t += dt; const g = 1 - (1 - clamp(n.t / .9)) ** 3, fade = 1 - smooth(1.0, 1.9, n.t); if (n.t < 1.9) { this.boom.set(n.p, n.r * (.15 + .85 * g) * (.6 + .4 * fade), 1.5 * fade, dt); addEnergy(n.p, PURPLE, 7 * fade, 24 * n.m, -3 * fade); P.out.flutter = 1; } else this.boom.set(n.p, 0, 0, dt);
      if (P.beat && n.t < 1.5) { const up = 1 + n.t * 5.5; parts.smoke(_v.set(n.p.x, up, n.p.z), 1.2, 2, new THREE.Color(.34, .2, .42), 3, 2.2 * n.m); parts.smoke(_v.set(n.p.x, .5, n.p.z), 3 + n.t * 5, 2, DUST, 6, 1.6); if (n.t < 1.2) arcs.add(n.p, n.p.clone().addScaledVector(randDir(), n.r * 1.3), [PURPLE, RED, BLUE][(Math.random() * 3) | 0], .05, .2, .3); }
      if (P.beat && n.t < 4) for (let i = 0; i < 3; i++) parts.add({ p: _v.set(n.p.x + rand(-9, 9) * n.m, rand(.5, 9), n.p.z + rand(-9, 9) * n.m), v: _c.set(rand(-.3, .3), rand(-.5, .3), rand(-.3, .3)), c: Math.random() < .3 ? PALE : PURPLE, s: rand(.01, .026), life: rand(1.4, 3), drag: .2, st: .02 }); return n.t < 4;
    });
  }
}
const _v = new V3(), _c = new V3(), _r = new V3();
