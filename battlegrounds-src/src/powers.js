import { world, addEnergy, V3, clamp, lerp, rand, randDir, smooth, damp, HALF } from './shared.js';
import { Orb3D, BLUE, RED, WHITE } from './vfx.js';
import * as THREE from 'three';

export const TUNE = {
  circleTurns: 1.5,      // loops each hand has to draw
  handsApart: 1.0,       // metres; hands further apart than this don't count
  redWait: .4, redCharge: 2.4, // seconds: hold before it glows, then time to burst
  redReach: 10, redPower: 15,
  blueReach: 10, bluePull: 30, blueLife: 5.5,
};

// Watches both hands draw circles. Works for hands orbiting each other or
// going round an imaginary ball together. Straight shakes and swings don't count.
export class CircleDetector {
  constructor() { this.h = [0, 1].map(() => ({ last: null, dir: null, w: new V3(), idle: 0 })); this.progress = 0; }
  update(dt, L, R, allowed) {
    const near = L.distanceTo(R) < TUNE.handsApart;
    [L, R].forEach((p, i) => {
      const h = this.h[i]; h.idle += dt; if (!h.last) { h.last = p.clone(); return; }
      const d = p.clone().sub(h.last), l = d.length();
      if (l > .5) { h.last.copy(p); h.dir = null; return; }          // tracking jump
      if (l >= .025) {
        d.divideScalar(l);
        if (h.dir && near && allowed && h.idle < .3) {
          const dot = clamp(h.dir.dot(d), -1, 1);
          if (dot < -.3) h.w.multiplyScalar(.4);
          else { const c = new V3().crossVectors(h.dir, d); const s = c.length(); if (s > 1e-4) h.w.addScaledVector(c, Math.acos(dot) / s); }
        }
        h.dir = d; h.last.copy(p); h.idle = 0;
      }
      const leak = !allowed || !near ? 8 : h.idle > .25 ? 4 : .5, m = h.w.length(); if (m > 0) h.w.setLength(Math.max(0, m - leak * dt));
    });
    this.progress = clamp(Math.min(this.h[0].w.length(), this.h[1].w.length()) / (TUNE.circleTurns * Math.PI * 2));
    return this.progress;
  }
  clear() { this.h.forEach((h) => h.w.set(0, 0, 0)); this.progress = 0; }
}

export class Powers {
  constructor(scene, fx, dummy, avatar) {
    Object.assign(this, { fx, dummy, avatar });
    this.circle = new CircleDetector(); this.blues = [0, 1].map(() => ({ on: false, vis: new Orb3D(scene, BLUE, 1), p: new V3(), v: new V3() }));
    this.seed = new Orb3D(scene, BLUE, 1); this.reds = [0, 1].map(() => ({ t: 0, spent: false, vis: new Orb3D(scene, RED, -1), p: new V3() }));
    this.hist = [[], []]; this.prevGrip = [false, false]; this.shock = { t: 9 }; this.clock = 0; this.tick = 0;
    this.out = { lift: 0, flutter: 0, aura: new V3() }; this.log = []; this.haptic = () => {};
  }
  say(e) { this.log.push({ e, t: +this.clock.toFixed(2) }); if (this.log.length > 60) this.log.shift(); }

  // hands: [{grip, trigger, local (rig space), pose, charge}], updated in place with pose and charge
  update(dt, hands, origin) {
    this.clock += dt; const { parts, arcs, shocks, sound } = this.fx, A = this.avatar;
    const beat = (this.tick += dt) > 1 / 60; if (beat) this.tick = 0;
    this.out.lift = 0; this.out.flutter = 0; this.out.aura.set(0, 0, 0);
    let gather = 0, gatherAt = null, gatherRate = 1, pull0 = 0, pullAt = null;

    // ---- Lapis Blue: gather -------------------------------------------------------
    const redBusy = this.reds.some((r) => r.t > TUNE.redWait), held = this.blues.some((b) => b.on && b.state !== 'fly');
    const pr = this.circle.update(dt, hands[0].local, hands[1].local, !redBusy && !held && this.blues.some((b) => !b.on));
    const mid = A.palm[0].clone().add(A.palm[1]).multiplyScalar(.5);
    if (pr > .12) {
      const k = smooth(.12, 1, pr); this.seed.set(mid, .012 + k * .055, .35 + k * .8, dt); gather = .15 + k * .75; gatherAt = mid; gatherRate = .85 + k * .5;
      addEnergy(mid, BLUE, k * 1.1, 2.4, k * .5); this.out.lift = k * .5; this.out.flutter = k * .5; this.out.aura.set(.02, .1, .3).multiplyScalar(k);
      if (beat) { parts.inflow(mid, .15, .55, BLUE, 1 + Math.floor(k * 4), 9, .006); for (const p of A.palm) if (Math.random() < k * .25) arcs.add(p, mid, BLUE, .004, .09, .3); }
      this.haptic(0, .1 + k * .4, 20); this.haptic(1, .1 + k * .4, 20);
    } else this.seed.set(mid, 0, 0, dt);
    if (pr >= 1) {
      const b = this.blues.find((x) => !x.on); this.circle.clear();
      if (b) { Object.assign(b, { on: true, state: 'hover', age: 0, hand: -1, r: .067, kick: 0 }); b.p.copy(mid); b.v.set(0, 0, 0); shocks.add('shell', mid, BLUE, .6, .06, .3); shocks.add('flash', mid, BLUE, .5, 1.1, .35); sound.play('blue_form', { p: mid, from: .3 }); this.haptic(0, .9, 120); this.haptic(1, .9, 120); this.say('blue-made'); }
    }

    // ---- hand poses, exactly as asked ------------------------------------------------
    hands.forEach((h, i) => {
      const g = h.grip > .5, t = h.trigger > .5; h.pose = g && t ? 'fist' : g ? 'point' : t ? 'two' : pr > .08 ? 'cup' : 'open'; h.charge = 0;
      const H = this.hist[i]; H.push({ p: A.palm[i].clone().sub(origin), t: this.clock }); while (H.length > 2 && this.clock - H[0].t > .09) H.shift();
      const near = this.blues.find((b) => b.on && b.state === 'hover' && b.age > .15 && b.p.distanceTo(A.palm[i]) < .3);
      if (g && !this.prevGrip[i] && near) { near.state = 'held'; near.hand = i; sound.play('blue_grab', { p: near.p, vol: .8 }); this.haptic(i, .7, 60); this.say('blue-grabbed'); }
      this.prevGrip[i] = g;
    });

    // ---- Lapis Blue: hover, hold, fly -------------------------------------------------
    for (const b of this.blues) {
      if (!b.on) { b.vis.set(b.p, 0, 0, dt); continue; }
      b.age += dt; let pull = 0;
      if (b.state === 'hover') {
        b.v.multiplyScalar(Math.exp(-4 * dt)); b.p.addScaledVector(b.v, dt); b.p.y += Math.sin(this.clock * 2.4) * .0006; b.r = lerp(b.r, .085, damp(5, dt));
        if (b.age > 15) this.implode(b);
      } else if (b.state === 'held') {
        const h = hands[b.hand]; h.pose = 'grab'; b.p.lerp(A.palm[b.hand], damp(30, dt)); b.r = lerp(b.r, .062, damp(8, dt)); this.haptic(b.hand, .12, 20);
        if (h.grip < .35) {
          const H = this.hist[b.hand], a = H[0], z = H[H.length - 1], v = z.p.clone().sub(a.p).divideScalar(Math.max(z.t - a.t, .01));
          b.v.copy(v).multiplyScalar(1.7).clampLength(0, 16); b.hand = -1;
          if (v.length() > .7) { b.state = 'fly'; b.age = 0; sound.play('blue_throw', { p: b.p.clone().addScaledVector(b.v, .06) }); b.ending = false; shocks.add('shell', b.p, BLUE, .08, .7, .35); this.say('blue-thrown'); } else { b.state = 'hover'; b.age = .2; }
        }
      } else {
        const slow = b.age < .45 ? .5 : 2.6; b.v.multiplyScalar(Math.exp(-slow * dt)); b.p.addScaledVector(b.v, dt);
        if (b.p.y < .55) { b.p.y = .55; b.v.y = Math.abs(b.v.y) * .4; }
        pull = smooth(0, .35, b.age); b.r = lerp(b.r, .2, damp(3, dt));
        const L = TUNE.blueLife; if (b.age > L - .33 && !b.ending) { b.ending = true; sound.play('blue_end', { p: b.p }); } if (b.age > L - .5) b.r = lerp(b.r, .32, damp(6, dt));
        const reach = this.dummy.center.distanceTo(b.p); if (reach < 1.1) b.v.multiplyScalar(Math.exp(-9 * dt));
        const got = this.dummy.attract(b.p, TUNE.bluePull * pull, TUNE.blueReach); if (got > 7) { this.dummy.flash(BLUE, .18); if (!b.caught) { b.caught = true; sound.play('dummy_hit', { p: this.dummy.center, vol: .6, rate: .85 }); this.say('dummy-pulled'); } }
        if (beat) {
          parts.inflow(b.p, 1.2, 4.5, BLUE, 5, 15, .017); if (b.p.y < 3) parts.chips(b.p, 2.6, 2, .8, 0, b.p);
          if (Math.random() < .3) arcs.add(b.p, b.p.clone().addScaledVector(randDir(), rand(.4, .9)), BLUE, .014, .12, .35);
          if (got > 7 && Math.random() < .35) arcs.add(this.dummy.p[(Math.random() * 15) | 0], b.p, BLUE, .012, .1, .2);
        }
        if ((b.kick -= dt) < 0) { b.kick = .42; shocks.add('shell', b.p, BLUE, 2.4, .2, .42); if (b.p.y < 2.2) shocks.add('disc', b.p, BLUE, 3.6, .3, .5); }
        if (b.age > L || Math.abs(b.p.x) > HALF + 12 || Math.abs(b.p.z) > HALF + 12) { this.implode(b); continue; }
      }
      if (!b.on) { b.vis.set(b.p, 0, 0, dt); continue; }
      b.vis.set(b.p, b.r, 1, dt); addEnergy(b.p, BLUE, 1.6 + pull * 1.8, 2.5 + pull * 5, .4 + pull * 2.6); if (pull > pull0) { pull0 = pull; pullAt = b.p; } else if (!pull && gather < .3) { gather = .3; gatherAt = b.p; gatherRate = 1.15; }
      if (beat && !pull) parts.inflow(b.p, .2, .5, BLUE, 2, 8, .005);
      const d = b.p.distanceTo(origin); this.out.flutter = Math.max(this.out.flutter, clamp(1 - d / 6) * (.35 + pull * .7));
    }

    // ---- Reversal Red: charge ----------------------------------------------------------
    hands.forEach((h, i) => {
      const r = this.reds[i], on = h.pose === 'two' && pr < .3;
      if (!on) { if (r.snd) { r.snd.stop(); r.snd = null; sound.play('red_fizzle', { p: r.p, vol: .7 }); } r.said = false; if (r.t > TUNE.redWait + .2 && !r.spent) { parts.outflow(r.p, .02, RED, 24, 1.2, .007, .4); this.say('red-cancelled'); } r.t = 0; r.spent = h.pose === 'two' && r.spent; r.vis.set(r.p, 0, 0, dt); return; }
      if (r.spent) { r.vis.set(r.p, 0, 0, dt); return; }
      r.t += dt; r.p.copy(A.tip[i]).addScaledVector(A.fdir[i], .03);
      const k = clamp((r.t - TUNE.redWait) / TUNE.redCharge); if (k <= 0) { r.vis.set(r.p, 0, 0, dt); return; }
      if (!r.said) { r.said = true; r.snd = sound.play('red_charge', { p: r.p, vol: .95, rate: 2.4 / TUNE.redCharge }); this.say('red-glowing'); }
      h.charge = k; if (r.snd) r.snd.move(r.p); const end = k > .85 ? (k - .85) / .15 : 0;
      r.vis.set(r.p, .008 + k * .045 - end * .022, .5 + k * .8 + end * .6, dt); addEnergy(r.p, RED, .5 + k * 2.2, 1.6 + k * 3.5, -k * 2.2);
      this.out.lift = Math.max(this.out.lift, k); this.out.flutter = Math.max(this.out.flutter, k); this.out.aura.x += .4 * k; this.out.aura.y += .03 * k;
      if (beat) { parts.outflow(r.p, .015, RED, 1 + Math.floor(k * 5), 1 + k * 3, .004 + k * .005, .45); if (Math.random() < k * .5) arcs.add(r.p, r.p.clone().addScaledVector(randDir(), .08 + k * .22), RED, .004, .08, .35); if (k > .35 && Math.random() < .5) parts.chips(origin, 1.8, 1, 1.4 * k + .4, .8); }
      r.pulse = (r.pulse || 0) - dt; if (r.pulse < 0) { r.pulse = lerp(.42, .13, k); shocks.add('shell', r.p, RED, .03, .18 + k * .6, .4); }
      this.haptic(i, .15 + k * .7, 20);
      this.dummy.attract(r.p, -k * 5, 2.6);
      for (const b of this.blues) if (b.on && b.state !== 'held') { const d = b.p.clone().sub(r.p), l = d.length(); if (l < 2.5) b.v.addScaledVector(d.divideScalar(l + .01), k * 9 * dt * (1 - l / 2.5)); }
      if (k >= 1) { r.t = 0; r.spent = true; r.said = false; if (r.snd) { r.snd.stop(.03); r.snd = null; } this.explode(r.p.clone().addScaledVector(A.fdir[i], .45), A.fdir[i].clone()); this.haptic(0, 1, 260); this.haptic(1, 1, 260); r.vis.set(r.p, 0, 0, dt); }
    });

    // ---- explosion wavefront running through the grass
    const S = this.shock; S.t += dt; world.uS.value.w = S.t * 15; world.uSA.value = S.t < 1.1 ? (S.power || 0) * (1 - S.t / 1.1) : 0;
    if (S.t < .35) { addEnergy(S.p, S.c, 5 * (1 - S.t / .35) * S.power, 9, 0); this.out.flutter = 1; }
    sound.loop('blue_gather', gather, gatherAt, gatherRate); sound.loop('blue_pull', pull0 * .95, pullAt);
  }

  explode(p, aim) {
    const { parts, arcs, shocks, sound } = this.fx; this.say('red-burst');
    shocks.add('flash', p, RED, 1, 3.2, .3); shocks.add('shell', p, RED, .1, 3.2, .55); shocks.add('shell', p, new THREE.Color(1, .45, .35), .1, 1.7, .28); shocks.add('shell', p, RED, .2, 7, .95); shocks.add('disc', p, RED, .3, 9, .9);
    parts.outflow(p, .1, RED, 170, 13, .022, .75); parts.outflow(p, .05, WHITE, 40, 7, .012, .5);
    for (let i = 0; i < 60; i++) parts.add({ p, v: randDir().lerp(aim, .45).multiplyScalar(rand(8, 22)), c: RED, s: rand(.012, .03), life: rand(.35, .9), drag: 1.8, st: .06 });
    for (let i = 0; i < 40; i++) parts.add({ p: p.clone().addScaledVector(randDir(), rand(.3, 2)), v: randDir().multiplyScalar(.5).add(_up), c: RED, s: rand(.006, .013), life: rand(1.2, 2.8), drag: .6, g: -.35, st: .02 });
    parts.smoke(p, .3, 14, new THREE.Color(.55, .06, .07), 5, .8); parts.chips(p, 2.4, 90, 5.5, 5);
    for (let i = 0; i < 12; i++) arcs.add(p, p.clone().addScaledVector(randDir(), rand(.8, 2.6)), RED, .022, .22, .28);
    sound.play('red_burst', { vol: 1.5 }); this.shock = { t: 0, p: p.clone(), c: RED, power: 1 }; world.uS.value.set(p.x, 0, p.z, 0);
    const J = this.dummy.blast(p, TUNE.redPower, TUNE.redReach, aim); if (J > 0) { this.dummy.flash(RED, 1); sound.play('dummy_hit', { p: this.dummy.center }); this.say('dummy-blasted'); }
    for (const b of this.blues) if (b.on && b.state !== 'held') { const d = b.p.clone().sub(p), l = d.length(); if (l < TUNE.redReach) { b.v.addScaledVector(d.divideScalar(l + .01).lerp(aim, .3), 20 * (1 - l / TUNE.redReach)); arcs.add(p, b.p, WHITE, .02, .25, .15); shocks.add('shell', b.p, BLUE, .1, 1, .4); sound.play('clash', { p: b.p, vol: .9, gap: .2 }); if (b.state === 'hover') { b.state = 'fly'; b.age = 0; } this.say('blue-repelled'); } }
  }
  implode(b) {
    const { parts, shocks, sound } = this.fx; b.on = false; b.caught = false; this.say('blue-ended');
    shocks.add('shell', b.p, BLUE, 1.6, .05, .25); shocks.add('flash', b.p, BLUE, .6, 2, .4); shocks.add('shell', b.p, BLUE, .1, 2.6, .6);
    parts.outflow(b.p, .1, BLUE, 80, 5, .013, .7); if (!b.ending) sound.play('blue_end', { p: b.p, from: .3 }); b.ending = false; b.vis.set(b.p, 0, 0, 0);
    if (this.shock.t > 1.1) { this.shock = { t: 0, p: b.p.clone(), c: BLUE, power: .5 }; world.uS.value.set(b.p.x, 0, b.p.z, 0); }
  }
}
const _up = new V3(0, .5, 0);
