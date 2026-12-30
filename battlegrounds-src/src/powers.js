import * as THREE from 'three';
import { world, addEnergy, V3, Q4, clamp, lerp, rand, randDir, smooth, damp } from './shared.js';
import { blocked, keep } from './place.js';
import { Orb3D, BLUE, RED, WHITE } from './vfx.js';
import { Purple } from './purple.js';

export const TUNE = {
  circleTurns: 1.5,             // loops each hand has to draw to make Blue
  handsApart: 1.0,              // metres; hands further apart than this don't count
  redWait: .4, redCharge: 2.4,  // seconds: hold before it glows, then time to burst
  redReach: 15, redPower: 25,
  bluePull: 52, blueReach: 14, blueLife: 5.5,
  maxBlueCharge: 2.2,           // extra seconds of circling before Blue can be pushed out
  maxBlueFeed: 5,               // seconds of circling after the push before you can swipe
  maxBluePull: 105, maxBlueReach: 22, maxBlueSpeed: 24,
  maxRedWindow: 2.5,            // seconds after Red to open your palm
  maxRedCharge: 2, maxRedTimes: 2,
  sukuna: 1.6,                  // how much harder Sukuna's punches and palms land
  hangTime: 40,                 // seconds a Blue that got the kill stays in the air
  blackFlash: 1 / 3,            // chance when a Cursed Energy fist connects
  hurt: { fist: 20, ceFist: 90, black: 2.5, wind: 70, palm: [40, 50, 130], bluePerSec: 45, maxBluePerSec: 95, maxBlueEnd: 700, red: 300 },
  punchSpeed: 2, punchPower: 13, palmSpeed: 1.1, palmHits: 3, palmLaunch: 27,
};
const HAKI = new THREE.Color(.42, .16, .75), WIND = new THREE.Color(.72, .86, 1), HOT = new THREE.Color(1, .45, .35), DUST = new THREE.Color(.62, .55, .42);

// Watches both hands draw circles. Works for hands orbiting each other or
// going round an imaginary ball together. Straight shakes and swings don't count.
export class CircleDetector {
  constructor() { this.h = [0, 1].map(() => ({ last: null, dir: null, w: new V3(), idle: 0 })); this.progress = 0; }
  update(dt, L, R, allowed) {
    const near = L.distanceTo(R) < TUNE.handsApart, full = TUNE.circleTurns * Math.PI * 2;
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
      const leak = !allowed || !near ? 8 : h.idle > .25 ? 4 : .5, m = h.w.length(); if (m > 0) h.w.setLength(clamp(m - leak * dt, 0, full * 1.15));
    });
    this.progress = clamp(Math.min(this.h[0].w.length(), this.h[1].w.length()) / full);
    return this.progress;
  }
  clear() { this.h.forEach((h) => h.w.set(0, 0, 0)); this.progress = 0; }
}

// Everything a character starts clean with when you swap.
export class Powers {
  become(who, avatar) {
    if (this.ce) this.setCE(false); this.ceK = 0; if (this.hold) { this.dummy.release(); this.hold = null; } this.domain?.stop(); this.shrine?.stop(); this.heart?.clear(); if (this.purple.busy) this.purple.cancel(true); this.sukuna.clear(); this.luffy?.clear(); this.teach?.clear(); for (const b of this.blues) if (b.on) this.implode(b); this.circle.clear();
    this.reds.forEach((r) => { if (r.snd) r.snd.stop(); r.snd = null; r.said = false; r.t = r.win = 0; r.max = false; r.vis.set(r.p, 0, 0, 0); }); this.who = who; this.avatar = avatar; this.tone = who === 'gojo' ? BLUE : who === 'luffy' || who === 'teach' ? HAKI : RED; this.mul = who === 'gojo' ? 1 : TUNE.sukuna; this.say('play-' + who);
  }
  constructor(scene, fx, foes, avatar, land, hud) {
    Object.assign(this, { fx, foes, dummy: foes[0], avatar, hud }); this.who = 'gojo'; this.tone = BLUE; this.mul = 1; this.ce = false; this.ceT = 0; this.ceK = 0; this.pressed = false; this.headP = new V3(); this.dot = 0; this.dotT = 0; this.purple = new Purple(scene, this, land);
    this.circle = new CircleDetector(); this.blues = [0, 1].map(() => ({ on: false, vis: new Orb3D(scene, BLUE, 1), p: new V3(), v: new V3() }));
    this.seed = new Orb3D(scene, BLUE, 1); this.reds = [0, 1].map(() => ({ t: 0, mt: 0, win: 0, spent: false, vis: new Orb3D(scene, RED, -1), p: new V3() }));
    this.kin = [0, 1].map(() => ({ trail: [], v: new V3(), sp: 0, palm: new V3(), out: new V3() })); this.prevGrip = [false, false];
    this.shock = { t: 9 }; this.clock = 0; this.tick = 0; this.timers = []; this.gusts = []; this.punch = [0, 1].map(() => ({ ready: true, cool: 0 }));
    this.hold = null; this.ext = 0; this.fwd = new V3(0, 0, -1); this.flat = new V3(0, 0, -1);
    this.out = { lift: 0, flutter: 0, aura: new V3() }; this.log = []; this.haptic = () => {};
  }
  // Runs something for every opponent as if it were the only one.
  each(fn) { const k = this.dummy; for (const D of this.foes) { this.dummy = D; fn(D); } this.dummy = k; }
  // Hits go to whoever is in reach, or else in front.
  target() {
    if (this.hold || this.punch.some((P) => P.pow || P.swing > 0)) return; let best = null, s = 1e9;
    for (const D of this.foes) { const v = _v.copy(D.center).sub(this.headP).setY(0), l = v.length() || .01, n = Math.min(...this.kin.map((k) => D.near(k.palm).d)); let q = n < .5 ? n - 9 : l * (1.7 - v.dot(this.flat) / l); if (D.dead || D.gone) q += 40; if (D === this.dummy) q -= .12; if (q < s) { s = q; best = D; } } this.dummy = best;
  }
  say(e) { this.log.push({ e, t: +this.clock.toFixed(2) }); if (this.log.length > 60) this.log.shift(); }
  later(s, fn) { this.timers.push({ t: this.clock + s, fn }); }
  // Cursed Energy: X and A together. Every technique and the wind on punches needs it.
  setCE(on) {
    const { parts, arcs, shocks, sound } = this.fx, p = this.headP.clone().setY(this.headP.y * .55); if (on === this.ce) return; this.ce = on; this.ceT = 0; this.say(on ? 'ce-on' : 'ce-off'); if (this.who === 'luffy' || this.who === 'teach') { this.luffy.coat(on); if (this.who === 'teach') this.hud.hint(on ? 'Armament Haki' : 'Armament Haki off'); return; } sound.play(on ? 'ce_on' : 'ce_off', { vol: on ? 1.4 : .9 }); this.both(on ? 1 : .4, on ? 350 : 120);
    if (on) { const BLUE = this.tone; shocks.add('disc', p, BLUE, .3, 6, .8); shocks.add('disc', p, WHITE, .2, 3, .5); shocks.add('shell', p, BLUE, .3, 4, .7); parts.chips(p, 1.6, 60, 5, 3); parts.smoke(new V3(p.x, .2, p.z), .5, 8, DUST, 4, .7); this.boomRing(p, BLUE, .8, 13);
      for (let i = 0; i < 70; i++) { const a = rand(6.28), r = rand(.3, .8); parts.add({ p: new V3(p.x + Math.cos(a) * r, rand(.1, 1.2), p.z + Math.sin(a) * r), v: new V3(Math.cos(a) * .5, rand(2, 7), Math.sin(a) * .5), c: Math.random() < .2 ? WHITE : BLUE, s: rand(.01, .028), life: rand(.4, 1), drag: 1.4, st: .06 }); } for (let i = 0; i < 6; i++) arcs.add(p, p.clone().addScaledVector(randDir(), rand(.7, 1.5)), BLUE, .012, .25, .35); }
    else { const BLUE = this.tone; if (this.purple.busy) this.purple.cancel(); for (const b of this.blues) if (b.on && (b.state === 'hover' || b.state === 'held')) this.implode(b); this.circle.clear(); parts.outflow(p, .4, BLUE, 40, 1.5, .01, .8); }
  }
  needCE() { this.hud.hint('Press X + A for Cursed Energy'); }
  aura(dt) { // flames that climb the body while it is on
    if (this.who === 'luffy' || this.who === 'teach') { this.ceT += dt; this.fx.sound.loop('ce_loop', 0, this.headP); if (this.ce) this.out.aura.set(...this.avatar.look.energy); return; }
    const { parts, arcs } = this.fx, B = this.avatar.bones; this.ceT += dt; this.ceK = lerp(this.ceK, this.ce ? 1 : 0, damp(5, dt)); this.fx.sound.loop('ce_loop', this.ce ? .32 : 0, this.headP); if (!this.ce) return;
    const BLUE = this.tone; this.out.aura.set(...this.avatar.look.energy).multiplyScalar(.75); this.out.flutter = .35; this.out.lift = .28;
    const zone = this.zone > 0; this.zone = Math.max(0, (this.zone || 0) - dt);
    if (this.beat) {
      for (let i = 0; i < 6; i++) { const b = B[AURA[(Math.random() * AURA.length) | 0]].getWorldPosition(new V3()); if (b.distanceTo(this.headP) < .34) continue; const d = randDir().setY(0).multiplyScalar(rand(.05, .12)); parts.flame(b.add(d), new V3(d.x * 1.5, rand(.6, 1.3), d.z * 1.5), rand(.06, .12), .36, BLUE, .85, .72); } // thin enough to see through
      this.kin.forEach((k, i) => { if (this.lost[i]) return; const fist = this.enchant[i], h = this.hq[i]; // the fists burn hottest: that is the enchanted punch
        for (let n = 0; n < (fist ? 3 : 1); n++) { const q = randDir().multiplyScalar(.045).add(k.palm); if (fist) q.addScaledVector(this.fingers(h), .03); parts.flame(q, randDir().multiplyScalar(.18).addScaledVector(k.v, -.22).add(_v.set(0, fist ? .75 : .5, 0)), fist ? rand(.05, .085) : rand(.022, .036), fist ? .26 : .22, BLUE, 1, fist ? .55 : .66); }
        if (Math.random() < (fist ? .12 : .03)) arcs.add(k.palm, k.palm.clone().addScaledVector(randDir(), rand(.1, .2)), BLUE, .004, .1, .35);
        if (zone && Math.random() < .22) { arcs.add(k.palm, k.palm.clone().addScaledVector(randDir(), rand(.12, .3)), WHITE, .008, .13, .35, true); parts.sparks(k.palm, 1, .5, 1.6, .008, .3); } });
    }
    this.kin.forEach((k, i) => { if (this.enchant[i]) addEnergy(k.palm, BLUE, .8, .9, 0); });
  }
  fingers(q) { return _f.set(0, -1, 0).applyQuaternion(q); }
  // Damage, numbers and the knockout.
  hit(n, color = '#fff', word) {
    const D = this.dummy; if (D.dead) return; this.hud.damage(n, D.center, color); if (word) this.hud.damage(word, D.center, color); if (!D.hurt(n)) return; this.say('dummy-killed'); const { parts, shocks, sound } = this.fx; sound.play('ko', { p: D.center, vol: 1.4 }); shocks.add('flash', D.center, WHITE, .5, 2.6, .35); shocks.add('shell', D.center, HOT, .2, 2.6, .5); parts.outflow(D.center, .2, HOT, 70, 6, .014, .7); this.both(.8, 200);
  }
  bleed(rate, dt, color) { const D = this.dummy; D.dot = (D.dot || 0) + rate * dt; D.dotT = (D.dotT || 0) + dt; if (D.dotT > .4 && D.dot >= 1) { this.hit(D.dot, color); D.dot = 0; D.dotT = 0; } }

  both(v, ms) { this.haptic(0, v, ms); this.haptic(1, v, ms); }

  // Palm position and speed, measured inside the play space so walking and turning don't count.
  track(hands, rig) {
    const rq = rig.getWorldQuaternion(new Q4());
    hands.forEach((h, i) => {
      const k = this.kin[i], s = this.avatar.scale; k.out.set(i ? -1 : 1, 0, 0).applyQuaternion(h.q);
      k.palm.set((i ? -1 : 1) * .075, -.02, 0).multiplyScalar(s).applyQuaternion(h.q).add(h.p);
      const T = k.trail, p = (this.low || rig).worldToLocal(k.palm.clone()); T.push({ p, t: this.clock }); while (T.length > 2 && this.clock - T[0].t > .3) T.shift();
      let a = T[0]; for (const q of T) if (this.clock - q.t >= .065) a = q; const span = this.clock - a.t;
      if (span > .01) k.v.copy(p).sub(a.p).divideScalar(span).applyQuaternion(rq); else k.v.set(0, 0, 0); k.sp = k.v.length();
    });
    this.rq = rq;
  }
  // A quick, straight drag of one hand. Circling hands never move this straight.
  swipe() {
    for (const [i, k] of this.kin.entries()) { if (this.lost?.[i]) continue; const T = k.trail; if (T.length < 3) continue; let path = 0; for (let n = 1; n < T.length; n++) path += T[n].p.distanceTo(T[n - 1].p);
      const d = T[T.length - 1].p.clone().sub(T[0].p), l = d.length(); if (l > .4 && l / path > .93 && k.sp > 1.3) return { i, dir: d.divideScalar(l).applyQuaternion(this.rq) }; }
    return null;
  }

  // hands: [{grip, trigger, local, p, q}], updated in place with pose and charge
  update(dt, hands, head, rig) {
    this.clock += dt; this.dtNow = dt; const { sound } = this.fx, origin = head.p;
    this.beat = (this.tick += dt) > 1 / 60; if (this.beat) this.tick = 0;
    for (let i = this.timers.length; i--;) if (this.timers[i].t <= this.clock) this.timers.splice(i, 1)[0].fn();
    this.out.lift = 0; this.out.flutter = 0; this.out.aura.set(0, 0, 0);
    this.fwd.set(0, 0, -1).applyQuaternion(head.q); if (Math.abs(this.fwd.y) < .95) this.flat.set(this.fwd.x, 0, this.fwd.z).normalize();
    this.snd = { gather: 0, gp: null, gr: 1, pull: 0, pp: null, max: 0, mp: null, mr: 1 };
    this.track(hands, rig); this.lost = hands.map((h) => h.gone); this.enchant = hands.map((h) => this.ce && h.grip > .5 && h.trigger > .5); this.hq = hands.map((h) => h.q); this.headP.copy(head.p);
    this.target(); const xa = hands[0].face > .5 && hands[1].face > .5; if (xa && !this.pressed) { if (this.who === 'teach') this.teach.swap(); else this.setCE(!this.ce); } this.pressed = xa; this.aura(dt); const G = this.who === 'gojo', Y = this.who === 'luffy', T = this.who === 'teach', S = !G && !Y && !T; if (G) this.domain?.input(dt, hands); this.purple.update(dt, G ? hands : IDLE, head); this.domain?.update(dt);
    { const w = this.blues.some((b) => b.on && (b.state === 'max' || b.state === 'sweep')); for (const D of this.foes) D.wait = w; }
    let pr = 0; if (G) { pr = this.gather(dt, hands, origin); this.poses(dt, hands, pr); this.purple.pose(hands); this.domain?.pose(hands); } else if (Y) { this.seed.set(this.kin[0].palm, 0, 0, dt); this.pushed = 0; this.mid = this.headP; this.luffy.headQ = head.q; this.luffy.input(dt, hands, head, rig); } else if (T) { this.seed.set(this.kin[0].palm, 0, 0, dt); this.pushed = 0; this.mid = this.headP; this.teach.input(dt, hands, head); } else { this.seed.set(this.kin[0].palm, 0, 0, dt); this.pushed = 0; this.mid = this.headP; this.shrine.input(dt, hands); this.sukuna.pose(dt, hands, head); this.shrine.pose(hands); this.heart.pose(dt, hands); }
    this.shrine.update(dt); this.heart.update(dt, hands, S);
    if (!Y) this.melee(dt, hands, origin); this.sukuna.update(dt, hands, head, S); this.luffy.update(dt, hands, Y); this.teach.update(dt, hands, T);
    for (const b of this.blues) this.blue(dt, b, hands, origin, pr);
    if (G) hands.forEach((h, i) => this.red(dt, h, i, pr, origin));
    this.windUpdate(dt);

    // explosion wavefront running through the grass
    const W = this.shock; W.t += dt; world.uS.value.w = W.t * (W.v || 15); world.uSA.value = W.t < 1.1 ? (W.power || 0) * (1 - W.t / 1.1) : 0;
    if (W.t < .35) { addEnergy(W.p, W.c, 5 * (1 - W.t / .35) * W.power, 9 * Math.max(1, W.power), 0); this.out.flutter = 1; }
    const s = this.snd; sound.loop('blue_gather', s.gather, s.gp, s.gr); sound.loop('blue_pull', s.pull, s.pp); sound.loop('max_blue', s.max, s.mp, s.mr);
  }

  // ---- circling hands: makes Blue, then feeds a Blue that already exists --------------------------
  gather(dt, hands, origin) {
    const { parts, arcs, shocks, sound } = this.fx;
    const redBusy = this.reds.some((r) => r.t > TUNE.redWait || r.max), held = this.blues.some((b) => b.on && b.state === 'held');
    const fist = hands.some((h) => h.grip > .5 && h.trigger > .5) || hands.some((h) => h.gone) || this.purple.busy || this.purple.near;          // a fist never makes Blue
    const mid = this.mid = this.kin[0].palm.clone().add(this.kin[1].palm).multiplyScalar(.5);
    const max = this.blues.find((b) => b.on && (b.state === 'max' || b.state === 'sweep')), orb = this.blues.find((b) => b.on && b.state === 'hover' && b.p.distanceTo(mid) < .7);
    const pr = this.circle.update(dt, hands[0].local, hands[1].local, !redBusy && !held && !fist && !this.hold && (max || orb || this.blues.some((b) => !b.on)));
    if (!this.ce && pr > .3) { this.needCE(); this.circle.clear(); return 0; }
    const f = this.kin.map((k) => k.palm.clone().sub(origin).dot(this.flat)), reach = (f[0] + f[1]) / 2; this.pushed = reach - this.ext; this.ext = lerp(this.ext, reach, damp(3, dt));

    if (!max && !orb && pr > .12) {
      const k = smooth(.12, 1, pr); this.seed.set(mid, .012 + k * .055, .35 + k * .8, dt); Object.assign(this.snd, { gather: .15 + k * .75, gp: mid, gr: .85 + k * .5 });
      addEnergy(mid, BLUE, k * 1.1, 2.4, k * .5); this.out.lift = Math.max(this.out.lift, k * .5); this.out.flutter = Math.max(this.out.flutter, k * .5); this.out.aura.set(.02, .1, .3).multiplyScalar(k);
      if (this.beat) { parts.inflow(mid, .15, .55, BLUE, 1 + Math.floor(k * 4), 9, .006); for (const q of this.kin) if (Math.random() < k * .25) arcs.add(q.palm, mid, BLUE, .004, .09, .3); }
      this.both(.1 + k * .4, 20);
    } else this.seed.set(mid, 0, 0, dt);
    if (!max && !orb && pr >= 1) {
      const b = this.blues.find((x) => !x.on); this.circle.clear();
      if (b) { Object.assign(b, { on: true, state: 'hover', age: 0, hand: -1, r: .067, kick: 0, q: 0, ready: false, armed: false, fed: 0, idle: 0, caught: false, ending: false }); b.p.copy(mid); b.v.set(0, 0, 0);
        shocks.add('shell', mid, BLUE, .6, .06, .3); shocks.add('flash', mid, BLUE, .5, 1.1, .35); sound.play('blue_form', { p: mid, from: .3 }); this.both(.9, 120); this.say('blue-made'); }
    }
    return pr;
  }

  poses(dt, hands, pr) {
    const { sound } = this.fx;
    hands.forEach((h, i) => {
      const g = h.grip > .5, t = h.trigger > .5, k = this.kin[i], r = this.reds[i]; h.raw = h.gone ? 'none' : g && t ? 'fist' : g ? 'point' : t ? 'two' : 'open';
      h.pose = h.raw === 'open' ? (r.max || k.sp > 1 && this.hold ? 'palm' : pr > .08 ? 'cup' : 'open') : h.raw; h.charge = 0;
      if (g && !this.prevGrip[i]) {
        const near = this.blues.find((b) => b.on && b.state === 'hover' && b.age > .15 && b.p.distanceTo(k.palm) < .24 + b.r);
        if (near) { near.state = 'held'; near.hand = i; near.ready = false; near.q = 0; sound.play('blue_grab', { p: near.p, vol: .8 }); this.haptic(i, .7, 60); this.say('blue-grabbed'); }
        else if (!this.hold) { const n = this.dummy.near(k.palm); if (n.d < .24) { this.hold = { i, k: n.k, hits: 0, cool: 0, since: 0, clear: true }; this.dummy.grab(n.k, k.palm); sound.play('dummy_grab', { p: k.palm }); this.haptic(i, .6, 70); this.say('dummy-grabbed'); } }
      }
      this.prevGrip[i] = g;
    });
  }

  // ---- fists and palms -----------------------------------------------------------------------------
  melee(dt, hands, origin) {
    const { parts, arcs, shocks, sound } = this.fx, D = this.dummy, H = this.hold;
    if (H) {
      const h = hands[H.i], j = 1 - H.i, o = hands[j], k = this.kin[j]; h.pose = 'grab'; H.cool -= dt; H.since += dt; if (H.since > 4) H.hits = 0;
      if (this.who === 'teach' && h.grip > .35 && !D.pin && !D.dead && !D.gone) D.grab(H.k, this.kin[H.i].palm); // Black Vortex does not let go when he is hit
      if (h.grip < .35 || !D.pin) { D.release(); this.hold = null; this.say('dummy-released'); }
      else {
        D.pin.p.copy(this.kin[H.i].palm); const n = D.near(k.palm); if (n.d > .3 || k.sp < .5) H.clear = true;
        if (o.raw === 'open' && H.clear && H.cool <= 0 && k.sp > TUNE.palmSpeed && n.d < .25) {
          H.hits++; H.cool = .2; H.since = 0; H.clear = false; const p = k.palm.clone(), dir = k.v.clone().normalize(), w = H.hits / TUNE.palmHits; this.say('palm-' + H.hits);
          shocks.add('flash', p, WIND, .25, .6 + w * .9, .22); shocks.add('ring', p, WIND, .06, .5 + w * 1.1, .32, dir); shocks.add('shell', p, WIND, .05, .35 + w * .5, .28); parts.outflow(p, .04, WIND, 18 + H.hits * 14, 3 + H.hits * 1.6, .008, .35); parts.smoke(p, .08, 4, DUST, 1.6, .22);
          D.flash(WHITE, .8); D.shove(p, dir, 2.5 + H.hits); this.haptic(j, .6 + w * .4, 90); this.haptic(H.i, .4 + w * .4, 90);
          if (H.hits >= TUNE.palmHits) {
            const go = this.flat.clone().lerp(dir, .15).setY(.24).normalize(); this.hold = null; D.release(); D.launch(go, TUNE.palmLaunch); this.hit(TUNE.hurt.palm[2] * this.mul); this.say('palm-launch'); sound.play('palm_launch', { p, vol: 1.4 }); this.both(1, 240);
            for (let i = 0; i < 4; i++) this.later(i * .05, () => shocks.add('ring', p.clone().addScaledVector(go, .3 + i * .8), WIND, .1, 1 + i * .5, .5, go));
            shocks.add('disc', p, WIND, .2, 5, .6); parts.chips(p, 1.2, 50, 4, 4.5); parts.smoke(p, .2, 12, DUST, 5, .6); this.streaks(p, go, WIND, 50, 12, 26, .3); for (let i = 0; i < 6; i++) arcs.add(p, p.clone().addScaledVector(randDir(), rand(.5, 1.4)), WIND, .012, .18, .25);
            this.boomRing(p, WIND, .3, 18); this.trail = .55;
          } else this.hit(TUNE.hurt.palm[H.hits - 1] * this.mul), sound.play('palm_hit', { p, rate: .9 + H.hits * .14, vol: 1.2 });
        }
      }
    }
    if (this.trail > 0) { this.trail -= dt; if (this.beat) { parts.smoke(D.center, .15, 1, DUST, .4, .35); this.streaks(D.center, this.flat.clone().negate(), WIND, 2, 1, 4, .4); } }

    // Punches: a fist thrown forward fires the air in front of it.
    hands.forEach((h, i) => {
      const k = this.kin[i], P = this.punch[i]; P.cool -= dt; if (k.sp < .9) P.ready = true;
      if (P.pow) { // Cursed Energy punch close to the dummy: the fist itself has to land
        P.swing -= dt; const go = () => { const w = P.pow; P.pow = 0; P.swing = 0; return w; };
        if (h.raw === 'fist' && D.near(k.palm).d < .17) this.strike(i, P.dir, go()); else if (P.swing <= 0) { const w = go(); this.gust(k.palm.clone().addScaledVector(P.dir, .12), P.dir, w); }
      } else if ((P.swing = (P.swing || 0) - dt) > 0 && D.near(k.palm).d < .14) { P.swing = 0; this.hit(TUNE.hurt.fist * this.mul); D.launch(P.dir.clone().setY(.15).normalize(), 3.5 * this.mul); D.flash(WHITE, .5); sound.play('palm_hit', { p: k.palm, rate: 1.15 }); this.haptic(i, .8, 80); shocks.add('flash', k.palm, WIND, .1, .5, .15); this.say('fist-hit'); }
      if (h.raw !== 'fist' || h.pose !== 'fist' || !P.ready || P.cool > 0 || k.sp < TUNE.punchSpeed) return;
      const dir = k.v.clone().normalize(); if (dir.dot(this.fwd) < .4) return;
      dir.lerp(this.fwd, .4).normalize(); P.ready = false; P.cool = .22;
      if (!this.ce) { P.swing = .22; P.dir = dir; return; } // no Cursed Energy: just a fist, it has to connect
      const pow = clamp(k.sp / 3, .8, 1.6), n = D.near(k.palm).d; this.haptic(i, .9, 110);
      if (!D.dead && n < .8 && D.center.clone().sub(k.palm).setY(0).normalize().dot(dir) > .5) { P.swing = .2; P.dir = dir; P.pow = pow; return; } // within reach: wait for the fist to land
      this.gust(k.palm.clone().addScaledVector(dir, .12), dir, pow);
    });
  }
  // An enchanted fist connects. One time in three the energy lands with it: Black Flash.
  strike(i, dir, pow) {
    const { parts, shocks, sound } = this.fx, D = this.dummy, p = this.kin[i].palm.clone().addScaledVector(dir, .08); this.say('ce-punch');
    if (this.who !== 'teach' && (this.sure || Math.random() < TUNE.blackFlash))  // `sure` is only for the preview button
      return this.blackFlash(i, p, dir, pow);
    D.launch(dir.clone().setY(dir.y * .5 + .22).normalize(), 11 * pow * this.mul); this.hit(TUNE.hurt.ceFist * pow * this.mul); const BLUE = this.tone; D.flash(BLUE, .9); this.both(.4, 60); this.haptic(i, 1, 140); sound.play('palm_hit', { p, rate: .85, vol: 1.3 }); sound.play('punch_wind', { p, vol: .7 }); sound.play('thump', { p, vol: 1.2, rate: 1.15 }); this.fx.freeze = Math.max(this.fx.freeze, .07);
    shocks.add('flash', p, BLUE, .2, 1.3, .2); shocks.add('ring', p, WIND, .06, 1.1, .3, dir); shocks.add('shell', p, BLUE, .05, .8, .3); for (let n = 0; n < 16; n++) parts.flame(p.clone(), randDir().multiplyScalar(.6).add(dir).multiplyScalar(rand(1.5, 5)), rand(.05, .1), .3, BLUE); this.streaks(p, dir, BLUE, 26, 6, 18, .5);
  }
  blackFlash(i, p, dir, pow) {
    const { parts, arcs, shocks, sound, shade } = this.fx, D = this.dummy; this.say('black-flash'); sound.play('black_flash', { vol: 1.9 }); this.both(1, 420); this.zone = 6;
    this.fx.freeze = .15; shade.hit(p); // the world holds its breath while the lightning strikes
    const side = randDir().cross(dir).normalize(), fork = (n, l, w, t) => { for (let q = 0; q < n; q++) { const d = side.applyAxisAngle(dir, 6.283 / n + rand(-.4, .4)).clone().addScaledVector(dir, rand(-.25, 1)).normalize(); arcs.black(p, d, l * rand(.6, 1.3), w, t); } };
    shocks.add('ink', p, RED, .9, 1.5, .3); shocks.add('flash', p, RED, .8, 3, .45); fork(8, 1.7, .034, .32); parts.sparks(p, 70, 2, 11, .016, .7); parts.outflow(p, .05, RED, 60, 9, .012, .5);
    this.later(.13, () => { const q = D.center.clone(); fork(5, 2.4, .04, .34); shocks.add('ring', p, RED, .1, 3.2, .4, dir); shocks.add('shell', p, RED, .1, 2.8, .45); shocks.add('disc', p, RED, .3, 7, .7); parts.chips(p, 1.6, 90, 6, 5); parts.rocks(p, 1.2, 14, 5); parts.smoke(new V3(q.x, .3, q.z), .4, 9, DUST, 5, .8); this.streaks(p, dir, RED, 60, 12, 32, .3); this.boomRing(p, RED, 1.2, 20); });
    for (let n = 0; n < 9; n++) this.later(.2 + n * .055, () => { const q = D.center; for (let m = 0; m < 2; m++) arcs.black(q, randDir(), rand(.4, .9), .017, .14); parts.sparks(q, 5, 1, 4, .011, .4); });
    D.launch(dir.clone().setY(dir.y * .5 + .2).normalize(), 26 + 4 * pow); D.flash(RED, 1); this.hit(TUNE.hurt.ceFist * TUNE.hurt.black * pow * this.mul, '#ff3344', 'BLACK FLASH');
  }
  gust(p, dir, pow) {
    const { parts, shocks, sound } = this.fx; this.say('punch-wind'); sound.play('punch_wind', { p: p.clone().addScaledVector(dir, .6), vol: .9 + pow * .3, rate: rand(.92, 1.08) });
    this.gusts.push({ p, dir, pow, t: 0, ring: 0 }); shocks.add('flash', p, WIND, .15, .7 * pow, .16); shocks.add('ring', p, WIND, .06, .6 * pow, .25, dir); this.streaks(p, dir, WIND, 34, 9, 24, .22); for (let n = 0; n < 9; n++) parts.flame(p.clone(), randDir().multiplyScalar(.35).add(dir).multiplyScalar(rand(2, 6)), rand(.04, .08), .26, this.tone);
    if (p.y < 1.9) parts.smoke(new V3(p.x, .2, p.z).addScaledVector(dir, .8), .3, 5, DUST, 2, .4);
  }
  streaks(p, dir, c, n, v0, v1, spread) { for (let i = 0; i < n; i++) this.fx.parts.add({ p: p.clone().addScaledVector(randDir(), .07), v: randDir().multiplyScalar(spread).add(dir).normalize().multiplyScalar(rand(v0, v1)), c: Math.random() < .3 ? WHITE : c, s: rand(.006, .015), life: rand(.18, .5), a: .75, drag: 2, st: .05 }); }
  windUpdate(dt) {
    const { parts, shocks } = this.fx, D = this.dummy;
    this.gusts = this.gusts.filter((g) => {
      g.t += dt; g.p.addScaledVector(g.dir, 19 * dt); const w = .4 + g.t * 2.2, fade = 1 - g.t / .55; if (fade <= 0) return false;
      addEnergy(new V3(g.p.x, Math.max(.2, g.p.y * .35), g.p.z), WHITE, 0, 1, -3.2 * g.pow * fade);
      if ((g.ring -= dt) < 0) { g.ring = .055; shocks.add('ring', g.p, WIND, w * .35, w * 1.15 * g.pow, .3, g.dir); }
      if (this.beat) { // air twisting round the line of the punch
        const a = new V3(0, 1, 0).cross(g.dir).normalize(), b = new V3().crossVectors(g.dir, a);
        for (let i = 0; i < 5; i++) { const q = g.t * 38 + i * 1.257, r = a.clone().multiplyScalar(Math.cos(q)).addScaledVector(b, Math.sin(q)); parts.add({ p: g.p.clone().addScaledVector(r, w * .6), v: g.dir.clone().multiplyScalar(9).addScaledVector(r, 2.5), c: WIND, s: .011, life: .32, a: .7 * fade, drag: 3, st: .06 }); }
        if (g.p.y < 2.4) parts.chips(g.p, .7 * w, 3, 2.6, 1.5);
      }
      this.each((D) => { if (!g.hit?.includes(D) && !D.gone && D.center.distanceTo(g.p) < .75 + w * .5) { (g.hit ||= []).push(D); const J = TUNE.punchPower * g.pow * (.5 + .5 * fade) * this.mul; D.launch(g.dir.clone().add(new V3(0, .28, 0)).normalize(), J); this.hit(TUNE.hurt.wind * g.pow * this.mul); D.flash(WHITE, .7); this.fx.sound.play('dummy_hit', { p: D.center }); this.say('punch-hit'); shocks.add('flash', D.center, WIND, .3, 1.3, .22); } });
      return true;
    });
  }

  // ---- Lapis Blue: hover, hold, fly, and Maximum Output --------------------------------------------
  blue(dt, b, hands, origin, pr) {
    const { parts, arcs, shocks, sound } = this.fx, D = this.dummy, beat = this.beat;
    if (!b.on) { b.vis.set(b.p, 0, 0, dt); return; }
    b.age += dt; let pull = 0, big = 0; const circling = pr > .1;
    if (b.state === 'hover') {
      b.v.multiplyScalar(Math.exp(-4 * dt)); b.p.addScaledVector(b.v, dt); b.p.y += Math.sin(this.clock * 2.4) * .0006;
      if (circling && b.p.distanceTo(this.mid) < .7) { // still circling: overcharge it
        b.p.lerp(this.mid, damp(9, dt)); b.age = .3; b.q = Math.min(1, b.q + dt / TUNE.maxBlueCharge);
        if (b.q >= 1 && !b.ready) { b.ready = true; sound.play('max_ready', { p: b.p }); shocks.add('shell', b.p, BLUE, 1.6, .12, .35); shocks.add('flash', b.p, BLUE, .6, 1.6, .35); shocks.add('disc', b.p, BLUE, 3.5, .2, .5); this.both(1, 200); this.say('max-blue-ready'); }
      }
      if (b.ready) {
        b.p.lerp(this.mid, damp(this.mid.distanceTo(b.p) < .6 ? 10 : 0, dt)); this.both(.35, 20); if (beat && Math.random() < .5) arcs.add(b.p, b.p.clone().addScaledVector(randDir(), rand(.15, .4)), BLUE, .007, .1, .35);
        const v = this.kin.map((k) => k.v.dot(this.flat)); if (!this.lost.some(Boolean) && Math.min(v[0], v[1]) > .55 && this.pushed > .1) return this.pushOut(b, origin);
      }
      b.r = lerp(b.r, .085 + b.q * .055 + (b.ready ? .02 : 0), damp(5, dt)); Object.assign(this.snd, { gather: .3 + b.q * .6, gp: b.p, gr: 1.15 - b.q * .35 });
      this.out.lift = Math.max(this.out.lift, b.q * .8); if (b.q > .02) { this.out.aura.set(.02, .1, .3).multiplyScalar(b.q); this.out.flutter = Math.max(this.out.flutter, b.q); }
      if (beat) parts.inflow(b.p, .2, .5 + b.q * 1.2, BLUE, 2 + Math.floor(b.q * 5), 8 + b.q * 6, .005 + b.q * .004);
      if (b.age > 15) return this.implode(b);
    } else if (b.state === 'held') {
      const h = hands[b.hand], k = this.kin[b.hand]; h.pose = 'grab'; b.p.lerp(k.palm, damp(34, dt)); b.r = lerp(b.r, .062, damp(8, dt)); this.haptic(b.hand, .12, 20); Object.assign(this.snd, { gather: .3, gp: b.p, gr: 1.2 });
      if (beat) parts.inflow(b.p, .2, .5, BLUE, 2, 8, .005);
      if (h.grip < .35) {
        b.hand = -1; b.v.copy(k.v).multiplyScalar(1.8).clampLength(0, 19);
        if (k.sp > .7) { b.state = 'fly'; b.age = 0; b.ending = false; sound.play('blue_throw', { p: b.p.clone().addScaledVector(b.v, .06) }); shocks.add('shell', b.p, BLUE, .08, .7, .35); this.say('blue-thrown'); } else { b.state = 'hover'; b.age = .2; }
      }
    } else if (b.state === 'fly') {
      const slow = b.age < .45 ? .5 : 2.6; b.v.multiplyScalar(Math.exp(-slow * dt)); b.p.addScaledVector(b.v, dt);
      if (b.p.y < .55) { b.p.y = .55; b.v.y = Math.abs(b.v.y) * .4; }
      pull = smooth(0, .3, b.age); b.r = lerp(b.r, .27, damp(3, dt)); const L = TUNE.blueLife; if (b.age > L - .5) b.r = lerp(b.r, .42, damp(6, dt));
      if (b.age > L - .33 && !b.ending) { b.ending = true; sound.play('blue_end', { p: b.p, vol: 1.2 }); }
      if (D.center.distanceTo(b.p) < 1.1) b.v.multiplyScalar(Math.exp(-9 * dt));
      this.drag(b, TUNE.bluePull * pull, TUNE.blueReach);
      if (beat) { parts.inflow(b.p, 1.4, 5.5, BLUE, 7, 19, .019); if (b.p.y < 3) parts.chips(b.p, 3.2, 3, 1, 0, b.p); if (Math.random() < .4) arcs.add(b.p, b.p.clone().addScaledVector(randDir(), rand(.5, 1.2)), BLUE, .016, .12, .35); }
      if ((b.kick -= dt) < 0) { b.kick = .42; shocks.add('shell', b.p, BLUE, 3, .25, .42); if (b.p.y < 2.2) shocks.add('disc', b.p, BLUE, 4.6, .4, .5); }
      if (pull >= this.snd.pull) { this.snd.pull = pull; this.snd.pp = b.p; }
      if (b.age > L || blocked(b.p, 12)) return this.implode(b);
    } else if (b.state === 'max') { // pushed out: grows for as long as you keep circling
      b.p.lerp(b.to, damp(3.4, dt)); const k = b.fed / TUNE.maxBlueFeed; big = .35 + k * .65; pull = smooth(0, .5, b.age);
      if (circling) { b.fed = Math.min(TUNE.maxBlueFeed, b.fed + dt); b.idle = 0; this.both(.2 + k * .5, 20); } else b.idle += dt;
      b.r = lerp(b.r, .3 + k * .62, damp(3, dt)); this.drag(b, TUNE.maxBluePull * (.45 + .55 * k) * pull, TUNE.maxBlueReach); Object.assign(this.snd, { max: .55 + k * .45, mp: b.p, mr: .85 + k * .3 });
      this.out.lift = .4 + k * .6; this.out.flutter = 1; this.out.aura.set(.03, .14, .45).multiplyScalar(.4 + k * .6);
      this.storm(b, k, dt);
      if (beat && circling && Math.random() < .5) arcs.add(this.kin[Math.random() < .5 ? 0 : 1].palm, b.p, BLUE, .008 + k * .008, .1, .12);
      if (b.fed >= TUNE.maxBlueFeed && !b.armed) { b.armed = true; b.wait = 0; sound.play('max_ready', { p: b.p, vol: 1.3, rate: .8 }); shocks.add('shell', b.p, WHITE, 5, .9, .4); shocks.add('flash', b.p, BLUE, 2, 5, .5); this.both(1, 300); this.say('max-blue-armed'); }
      if (b.armed) { b.wait += dt; const s = b.wait > .45 && this.swipe(); if (s) { b.state = 'sweep'; b.age = 0; b.dir = s.dir; b.kick = 0; sound.play('max_sweep', { vol: 1.5 }); this.haptic(s.i, 1, 400); shocks.add('flash', b.p, BLUE, 2, 6, .35); shocks.add('ring', b.p, WHITE, .5, 5, .45, b.dir); this.say('max-blue-swiped'); } }
      if (b.idle > (b.armed ? 9 : 3.5)) return this.foes.some((q) => q.dead) ? this.hang(b) : this.implode(b, 1);
    } else if (b.state === 'hang') { // it got the kill, so it stays: a target for Maximum Red
      big = .7; b.p.lerp(b.to, damp(2, dt)); b.p.y += Math.sin(this.clock * 1.3) * .002; b.r = lerp(b.r, .85, damp(2, dt)); Object.assign(this.snd, { max: .5, mp: b.p, mr: .8 }); this.storm(b, .25, dt); if (b.age > TUNE.hangTime) return this.implode(b, 1);
    } else { // sweep: tears off where your hand pointed, then it is gone
      big = 1; pull = 1; const v = _v.copy(b.dir).multiplyScalar(TUNE.maxBlueSpeed * smooth(0, .22, b.age)); b.p.addScaledVector(v, dt); if (b.p.y < b.r * .8) b.p.y = b.r * .8;
      this.each((D) => { D.carry(b.p, v, 3.2, dt); if (b.age > .3 && D.center.distanceTo(b.p) < 4) D.swept = b; }); this.drag(b, TUNE.maxBluePull, TUNE.maxBlueReach); this.storm(b, 1, dt); Object.assign(this.snd, { max: 1, mp: b.p, mr: 1.35 }); this.out.flutter = 1;
      if (beat) { this.streaks(b.p, b.dir.clone().negate(), BLUE, 9, 6, 20, .5); if (b.p.y < 3) { parts.chips(b.p, 1.8, 9, 5, 3); parts.smoke(new V3(b.p.x, .2, b.p.z), .5, 1, DUST, 2, .7); } }
      if ((b.kick2 = (b.kick2 || 0) - dt) < 0) { b.kick2 = .09; shocks.add('ring', b.p, BLUE, .8, 3, .4, b.dir); }
      if (b.age > 1.15 || blocked(b.p)) { this.each((D) => { if (D.swept === b || D.center.distanceTo(b.p) < 6) this.hit(TUNE.hurt.maxBlueEnd, '#8cc8ff'); D.swept = null; }); return this.foes.some((q) => q.dead) ? this.hang(b) : this.finishMax(b); }
    }
    b.vis.set(b.p, b.r, 1 + big * .25, dt); addEnergy(b.p, BLUE, 1.6 + pull * 2.2 + big * 2.5, 2.5 + pull * 6 + big * 6, .4 + b.q * .8 + pull * 3 + big * 2.5);
    this.out.flutter = Math.max(this.out.flutter, clamp(1 - b.p.distanceTo(origin) / 8) * (.35 + pull * .7));
  }
  hang(b) {
    const o = this.headP, { shocks, sound } = this.fx; b.state = 'hang'; b.age = 0; b.to = new V3(b.p.x, 3.6, b.p.z); keep(b.to, 1.6); const d = b.to.clone().sub(o).setY(0); if (d.length() < 7) { d.lengthSq() < .01 && d.copy(this.flat); b.to.copy(o).add(d.setLength(7)); keep(b.to, 1.6); if (b.to.clone().sub(o).setY(0).length() < 5) b.to.sub(o).multiplyScalar(-1).setLength(7).add(o); b.to.y = 3.6; }
    shocks.add('shell', b.p, BLUE, 5, 1, .5); shocks.add('flash', b.p, BLUE, 1, 5, .5); sound.play('max_ready', { p: b.p, rate: .65, vol: 1.3 }); this.both(.8, 250); this.say('blue-hangs');
  }
  drag(b, power, reach) { this.each((D) => this.dragOne(D, b, power, reach)); }
  dragOne(D, b, power, reach) {
    const got = D.attract(b.p, power, reach, Math.max(.5, b.r * 1.7)); if (got <= 7) return; D.flash(BLUE, .18); if (D.center.distanceTo(b.p) < 2.6) this.bleed(b.state === 'fly' ? TUNE.hurt.bluePerSec : TUNE.hurt.maxBluePerSec, this.dtNow, '#8cc8ff');
    if (!b.caught) { b.caught = true; this.fx.sound.play('dummy_hit', { p: D.center, vol: .6, rate: .85 }); this.say('dummy-pulled'); }
    if (this.beat && Math.random() < .35) this.fx.arcs.add(D.p[(Math.random() * 15) | 0], b.p, BLUE, .012, .1, .2);
  }
  storm(b, k, dt) { // the weather around a Maximum Blue
    const { parts, arcs, shocks } = this.fx;
    if (this.beat) { parts.inflow(b.p, 2.5, 9, BLUE, 8 + Math.floor(k * 7), 26, .024 + k * .012); parts.chips(b.p, 4 + k * 3, 4 + Math.floor(k * 4), 1.6, 0, b.p); if (b.p.y < 4.5 && Math.random() < .5 + k * .5) parts.rocks(b.p, 3 + k * 3, 1 + (k > .6 ? 1 : 0), 2, b.p); for (let i = 0; i < 2; i++) if (Math.random() < .3 + k * .5) arcs.add(b.p, b.p.clone().addScaledVector(randDir(), b.r + rand(.6, 1.8 + k)), BLUE, .022 + k * .016, .13, .3); }
    if ((b.kick -= dt) < 0) { b.kick = lerp(.42, .24, k); shocks.add('shell', b.p, BLUE, 4 + k * 3, b.r, .45); shocks.add('disc', b.p, BLUE, 6 + k * 4, .6, .55); }
  }
  pushOut(b, origin) {
    const { parts, shocks, sound } = this.fx; b.state = 'max'; b.age = 0; b.fed = 0; b.idle = 0; b.kick = .1; b.caught = false; b.cut = false; this.circle.clear(); this.say('max-blue-pushed');
    b.to = origin.clone().addScaledVector(this.flat, 6.5); b.to.y = 1.9; keep(b.to, 1.2); sound.play('max_push', { p: b.p, vol: 1.3 }); this.both(1, 260);
    shocks.add('flash', b.p, BLUE, .5, 2.2, .3); for (let i = 0; i < 3; i++) this.later(i * .07, () => shocks.add('ring', b.p, BLUE, .15, 1.6 + i * .5, .45, this.flat)); this.streaks(b.p, this.flat, BLUE, 60, 6, 20, .35); parts.chips(origin, 1.8, 40, 3, 4); this.boomRing(origin, BLUE, .6, 13);
  }
  finishMax(b) {
    const { parts, arcs, shocks, sound } = this.fx, p = b.p.clone(), dir = b.dir; b.on = false; b.vis.set(p, 0, 0, 0); this.say('max-blue-gone');
    shocks.add('shell', p, BLUE, 7, .1, .28); sound.play('max_end', { vol: 1.6 }); this.both(1, 350);
    this.later(.2, () => { shocks.add('flash', p, BLUE, 2, 8, .45); shocks.add('shell', p, BLUE, .3, 9, .8); shocks.add('shell', p, WHITE, .2, 4, .4); shocks.add('disc', p, BLUE, .5, 13, 1); parts.outflow(p, .3, BLUE, 260, 17, .03, .9); parts.chips(p, 3.5, 110, 8, 6); parts.smoke(p, .8, 14, DUST, 7, 1.2); for (let i = 0; i < 12; i++) arcs.add(p, p.clone().addScaledVector(randDir(), rand(1.5, 4)), BLUE, .035, .28, .28);
      this.boomRing(p, BLUE, 1.5, 19); this.each((D) => { if (D.center.distanceTo(p) < 6) { D.launch(dir.clone().add(new V3(0, .3, 0)).normalize(), 32); D.flash(BLUE, 1); } }); });
  }
  implode(b, big = 0) {
    const { parts, shocks, sound } = this.fx; b.on = false; b.caught = false; this.say('blue-ended'); const m = 1 + big;
    shocks.add('shell', b.p, BLUE, 1.6 * m, .05, .25); shocks.add('flash', b.p, BLUE, .6, 2.6 * m, .4); shocks.add('shell', b.p, BLUE, .1, 3.4 * m, .6);
    parts.outflow(b.p, .1, BLUE, 110, 6 * m, .015, .7); if (!b.ending) sound.play('blue_end', { p: b.p, from: .3, vol: 1.2 }); b.ending = false; b.vis.set(b.p, 0, 0, 0);
    if (this.shock.t > 1.1) this.boomRing(b.p, BLUE, .5, 15);
  }
  boomRing(p, c, power, v) { if (p.y < 3.2 && power > .45) this.fx.scars.crack(p, c, .5 + power * 1.5); if (power > .25) this.fx.sound.play('thump', { p, vol: .6 + power * .5, rate: 1.1 - Math.min(.35, power * .15), gap: .12 }); this.shock = { t: 0, p: p.clone(), c, power, v }; world.uS.value.set(p.x, 0, p.z, 0); }

  // ---- Reversal Red, then Maximum Output Red in an open palm ------------------------------------------
  red(dt, h, i, pr, origin) {
    const { parts, arcs, shocks, sound } = this.fx, r = this.reds[i], A = this.avatar, K = this.kin[i];
    const hush = () => { if (r.snd) { r.snd.stop(); r.snd = null; sound.play('red_fizzle', { p: r.p, vol: .7 }); } r.said = false; };
    // Right after a Red, a palm held out in front of you starts the big one.
    r.win = Math.max(0, r.win - dt); const facing = K.out.dot(this.fwd);
    if (!r.max && r.win > 0 && this.ce && h.raw === 'open' && facing > .4) { r.max = true; r.mt = 0; r.lost = 0; r.win = 0; r.t = 0; r.spent = false; r.snd = sound.play('maxred_charge', { p: K.palm, vol: 1.2, rate: 2 / TUNE.maxRedCharge }); shocks.add('shell', K.palm, RED, 1.2, .05, .3); this.say('max-red-charging'); }
    let k, max = false, aim;
    if (r.max) {
      if (h.raw !== 'open' || facing < .1 || !this.ce) r.lost += dt; else r.lost = 0;
      if (r.lost > .3) { r.max = false; hush(); parts.outflow(r.p, .05, RED, 50, 2, .01, .5); this.say('max-red-cancelled'); r.vis.set(r.p, 0, 0, dt); return; }
      max = true; r.mt += dt; k = clamp(r.mt / TUNE.maxRedCharge); aim = K.out.clone().lerp(this.fwd, .3).normalize(); r.p.copy(A.palm[i]).addScaledVector(K.out, .07 + k * .07);
    } else {
      const two = h.pose === 'two' && pr < .3 && !this.purple.near && !this.purple.busy, on = two && this.ce; if (two && !this.ce && (r.dry = (r.dry || 0) + dt) > .5) this.needCE(); if (!two) r.dry = 0;
      if (!on) { hush(); if (r.t > TUNE.redWait + .2 && !r.spent) { parts.outflow(r.p, .02, RED, 24, 1.2, .007, .4); this.say('red-cancelled'); } r.t = 0; r.spent = h.raw === 'two' && r.spent; r.vis.set(r.p, 0, 0, dt); return; }
      if (r.spent) { r.vis.set(r.p, 0, 0, dt); return; }
      r.t += dt; aim = A.fdir[i].clone(); r.p.copy(A.tip[i]).addScaledVector(aim, .03);
      k = clamp((r.t - TUNE.redWait) / TUNE.redCharge); if (k <= 0) { r.vis.set(r.p, 0, 0, dt); return; }
      if (!r.said) { r.said = true; r.snd = sound.play('red_charge', { p: r.p, vol: .95, rate: 2.4 / TUNE.redCharge }); this.say('red-glowing'); }
    }
    const m = max ? 2 : 1; h.charge = Math.min(1, k * (max ? 1.2 : 1)); if (r.snd) r.snd.move(r.p); const end = k > .85 ? (k - .85) / .15 : 0;
    r.vis.set(r.p, (max ? .022 + k * .085 : .008 + k * .05) - end * .022 * m, .5 + k * .8 + end * .6, dt); addEnergy(r.p, RED, (.5 + k * 2.4) * m, (1.6 + k * 3.5) * (max ? 1.5 : 1), -k * 2.4 * m);
    this.out.lift = Math.max(this.out.lift, k * (max ? 1.3 : 1)); this.out.flutter = Math.max(this.out.flutter, k); this.out.aura.x += .4 * k * m; this.out.aura.y += .03 * k;
    if (this.beat) {
      parts.outflow(r.p, .015 * m, RED, (1 + Math.floor(k * 5)) * m, (1 + k * 3) * m, .004 + k * .005 * m, .45); if (Math.random() < k * .5 * m) arcs.add(r.p, r.p.clone().addScaledVector(randDir(), (.08 + k * .22) * m), RED, .004 * m, .08, .35);
      if (k > .35 && Math.random() < .5 * m) parts.chips(origin, 1.8 * m, m, 1.4 * k * m + .4, .8 * m); if (max) parts.inflow(r.p, .3, 1.4, RED, 3, 12, .006);
    }
    r.pulse = (r.pulse || 0) - dt; if (r.pulse < 0) { r.pulse = lerp(.42, .13, k); shocks.add('shell', r.p, RED, .03, (.18 + k * .6) * (max ? 1.6 : 1), .4); if (max) shocks.add('disc', origin, RED, .3, 2 + k * 3, .45); }
    this.haptic(i, .15 + k * .7, 20); if (max) this.haptic(1 - i, k * .4, 20); if (!this.hold) this.each((D) => D.attract(r.p, -k * 5 * m, 2.6 * m));
    for (const b of this.blues) if (b.on && b.state !== 'held' && b.state !== 'hang') { const d = b.p.clone().sub(r.p), l = d.length(); if (l < 2.5) b.v.addScaledVector(d.divideScalar(l + .01), k * 9 * m * dt * (1 - l / 2.5)); }
    if (k < 1) return;
    if (r.snd) { r.snd.stop(.03); r.snd = null; } r.vis.set(r.p, 0, 0, dt); r.t = 0; r.said = false; r.spent = !max; r.max = false; r.win = max ? 0 : TUNE.maxRedWindow;
    this.explode(r.p.clone().addScaledVector(aim, .5 * m), aim, max ? TUNE.maxRedTimes : 1); this.both(1, 260 * m);
  }

  explode(p, aim, m = 1) {
    const { parts, arcs, shocks, sound } = this.fx, big = m > 1, s = big ? 1.7 : 1.15; this.say(big ? 'max-red-burst' : 'red-burst');
    shocks.add('flash', p, RED, 1, 3.4 * s, .3); shocks.add('shell', p, RED, .1, 3.4 * s, .55); shocks.add('shell', p, HOT, .1, 1.7 * s, .28); shocks.add('shell', p, RED, .2, 7.5 * s, .95); shocks.add('disc', p, RED, .3, 10 * s, .9);
    parts.outflow(p, .1, RED, 170 * s, 14 * s, .022 * s, .75); parts.outflow(p, .05, WHITE, 40, 7, .012, .5);
    for (let i = 0; i < 70 * m; i++) parts.add({ p, v: randDir().lerp(aim, big ? .7 : .45).multiplyScalar(rand(9, 24) * s), c: RED, s: rand(.012, .03) * s, life: rand(.35, .9), drag: 1.8, st: .06 });
    for (let i = 0; i < 40; i++) parts.add({ p: p.clone().addScaledVector(randDir(), rand(.3, 2) * s), v: randDir().multiplyScalar(.5).add(_up), c: RED, s: rand(.006, .013), life: rand(1.2, 2.8), drag: .6, g: -.35, st: .02 });
    parts.smoke(p, .3, 14, new THREE.Color(.55, .06, .07), 5 * s, .8 * s); parts.chips(p, 2.4 * s, 90, 5.5 * s, 5 * s);
    for (let i = 0; i < 12; i++) arcs.add(p, p.clone().addScaledVector(randDir(), rand(.8, 2.6) * s), RED, .022 * s, .22, .28);
    if (big) for (let i = 1; i <= 5; i++) this.later(i * .055, () => { const q = p.clone().addScaledVector(aim, i * 2.3); shocks.add('ring', q, RED, .4, 2.4 + i * .5, .5, aim); this.streaks(q, aim, RED, 26, 12, 34, .35); if (q.y < 3.5) { parts.chips(q, 1.6, 26, 7, 4); parts.smoke(new V3(q.x, .3, q.z), .5, 3, DUST, 4, .9); } arcs.add(p, q, HOT, .05, .22, .12); });
    sound.play(big ? 'maxred_burst' : 'red_burst', { vol: big ? 1.9 : 1.5 }); this.boomRing(p, RED, big ? 1.8 : 1.1, big ? 21 : 16);
    if (big) this.purple.redBolt(p, aim);
    const reach = TUNE.redReach * (big ? 1.4 : 1); this.each(() => { const J = this.dummy.blast(p, TUNE.redPower * m, reach, aim); if (J > 0) { this.hit(TUNE.hurt.red * m * clamp(J / (TUNE.redPower * m), .35, 1.15), '#ff9a8c'); this.dummy.flash(RED, 1); sound.play('dummy_hit', { p: this.dummy.center }); this.say('dummy-blasted'); } });
    for (const b of this.blues) if (b.on && b.state !== 'held' && b.state !== 'hang' && !(big && b.state === 'max')) { const d = b.p.clone().sub(p), l = d.length(); if (l < reach) { b.v.addScaledVector(d.divideScalar(l + .01).lerp(aim, .3), 24 * m * (1 - l / reach)); arcs.add(p, b.p, WHITE, .02, .25, .15); shocks.add('shell', b.p, BLUE, .1, 1, .4); sound.play('clash', { p: b.p, vol: .9, gap: .2 }); if (b.state !== 'fly') { b.state = 'fly'; b.age = 0; b.ready = false; b.ending = false; } this.say('blue-repelled'); } }
  }
}
const IDLE = [0, 1].map(() => ({ grip: 0, trigger: 0, face: 0, face2: 0, p: new V3(), q: new Q4(), local: new V3() }));
const AURA = ['bone_Hips', 'bone_Spine', 'bone_Spine1', 'bone_LeftArm', 'bone_RightArm', 'bone_LeftForeArm', 'bone_RightForeArm', 'bone_LeftHand', 'bone_RightHand', 'bone_LeftLeg', 'bone_RightLeg', 'bone_LeftAnkle', 'bone_RightAnkle', 'bone_LeftLegUpper', 'bone_RightLegUpper'];
const _f = new V3(), _up = new V3(0, .5, 0), _v = new V3();
