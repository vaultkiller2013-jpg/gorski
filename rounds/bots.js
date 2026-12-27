// Gorillas that fill the hunt when a player is alone. They look and stand like friends in a room, but this page moves them.
// A runner wanders, runs from a monster it can see, and gets tired. A hunter (after an infection) goes for the nearest runner.
// A sly one is the shapeshifter: it strolls up to somebody like any other gorilla.
import * as T from 'three';
import { Friend } from '../net/friend.js';
import { Field, cx, cz } from '../monsters/nav.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), rnd = (a, b) => a + (b - a) * Math.random(), turn = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), pick = l => l[Math.floor(Math.random() * l.length)];
const LOOKS = [['BONGO', 'green', 'propeller'], ['PEANUT', 'red', 'party'], ['MOCHI', 'pink', 'bunny'], ['TUGBOAT', 'blue', 'cap'], ['NOODLE', 'orange', 'chef'], ['PICKLE', 'purple', 'viking'], ['WAFFLE', 'snow', 'cowboy']];
export class Bot extends Friend {
  constructor(n, G, spare, ground, o) { super('bot' + (n + 1), G, spare, ground); Object.assign(this, o); const [name, skin, hat] = LOOKS[n % LOOKS.length]; this.setCard({ name, wear: { skin: 'skin_' + skin, hat } }); this.bot = true; this.ok = i => this.nav.room[i] >= 2; this.field = new Field(this.nav, this.ok); this.aim = { x: 0, z: 0 }; this.yaw = rnd(0, 6); this.speed = 0; this.phase = Math.random(); this.tired = 0; this.wait = rnd(0, 3); this.look = 0; this.seeT = rnd(0, .3); this.plan = 0; this.onHit = (d, f) => { this.kx = d.x * Math.min(3, f); this.kz = d.z * Math.min(3, f); this.scared = 3; G.sfx.punch(.6, G.eye.distanceTo(this.eye)); }; this.kx = this.kz = this.scared = 0; }
  // positions are the map's own: world x less the map's offset
  stand(c) { this.x = cx(c); this.z = cz(c); this.y = this.nav.y[c]; }
  sees(p) { const a = [0, 0, 0], y = this.y + .7, l = Math.hypot(p.x - this.x, p.z - this.z), n = Math.ceil(l / .3); for (let i = 1; i < n; i++) { const k = i / n; a[0] = this.x + (p.x - this.x) * k + this.away0; a[1] = y + (p.y - y) * k; a[2] = this.z + (p.z - this.z) * k; if (this.probe(a, .05)) return false; } return true; }
  go(x, z) { const c = this.nav.near(x, z, this.ok); if (c >= 0) { this.field.busy = false; this.field.aim(c); } }
  // the way is worked out from the goal outwards, a bit each frame, and it is good enough as soon as it reaches this gorilla
  plot() { const f = this.field; if (!f.busy) return; f.step(this.scared > 0 || this.beast ? 700 : 260); if (f.busy) { const d = f.d[1 - f.front][this.cell(this.x, this.z)]; if (d < 65535 && f.cur > d + 60) { f.busy = false; f.front = 1 - f.front; f.goal = f.next_; } } }
  // somewhere the monster is not, and not past it either
  escape(m) { let best = null, top = -1e9; for (let i = 0; i < 14; i++) { const [x, z] = pick(this.spots), away = Math.hypot(x - m.x, z - m.z), far = Math.hypot(x - this.x, z - this.z); if (far < 5) continue; const dot = ((x - this.x) * (m.x - this.x) + (z - this.z) * (m.z - this.z)) / (far * (Math.hypot(m.x - this.x, m.z - this.z) || 1)), s = away - far * .35 - Math.max(0, dot + .3) * 25; if (s > top) { top = s; best = [x, z]; } } if (best) this.go(...best); }
  /** monsters and runners: lists of { x, y, z } in the map's own positions. */
  think(dt, monsters, runners) {
    this.plot(); let want = 0, near = null, d = 1e9; const hunts = this.beast || this.sly, list = hunts ? runners : monsters; for (const m of list) { const l = Math.hypot(m.x - this.x, m.z - this.z); if (l < d) { d = l; near = m; } }
    if (hunts) { this.prey = d < (this.sly ? 2 : 1.1) && this.sees(near) ? near : null; if (near && (this.plan -= dt) <= 0) { this.plan = .5; if (!this.field.busy) this.go(near.x, near.z); } want = near ? this.beast ? 2.7 : 1.7 : 0; }
    else {
      if ((this.seeT -= dt) <= 0) { this.seeT = .3; const facing = near && Math.abs(turn(this.yaw, Math.atan2(near.x - this.x, near.z - this.z))) < 1.7; if (near && (d < 3.5 || d < (facing ? 13 : 6)) && this.sees(near)) { if (this.scared <= 0) this.plan = 0; this.scared = 4.5; } }
      if (this.scared > 0) { this.scared -= dt; this.tired = Math.min(1, this.tired + dt / 9); if (near && (this.plan -= dt) <= 0) { this.plan = 2.2; this.escape(near); } want = this.tired < .95 ? 2.9 : 2.0; if (this.scared <= 0) { this.wait = rnd(1, 4); this.field.goal = -1; } }
      else { this.tired = Math.max(0, this.tired - dt / 7); if ((this.wait -= dt) > 0) { want = 0; this.look += dt; } else if (this.field.goal < 0 && !this.field.busy) { const [x, z] = pick(this.spots.filter(([a, b]) => Math.hypot(a - this.x, b - this.z) < 40).concat(this.spots.slice(0, 2))); this.go(x, z); } else want = 1.35; if (this.field.goal >= 0 && this.field.dist(this.x, this.z) < 14) { this.field.goal = -1; this.wait = rnd(1.5, 6); } }
    }
    let v = 0; if (want && this.field.next(this.x, this.z, this.aim)) { const a = Math.atan2(this.aim.x - this.x, this.aim.z - this.z), q = turn(this.yaw, a); this.yaw += clamp(q * 8, -6, 6) * dt; v = want * clamp(1.2 - Math.abs(q) * .8, .1, 1); this.push(Math.sin(this.yaw + q * Math.min(1, dt * 6)) * v * dt, Math.cos(this.yaw + q * Math.min(1, dt * 6)) * v * dt); } else if (want) { if (!this.field.busy) this.field.goal = -1; } else if (!this.beast) this.yaw += Math.sin(this.look * .8 + this.phase * 9) * .5 * dt;
    if (this.kx || this.kz) { this.push(this.kx * dt, this.kz * dt); const k = Math.exp(-5 * dt); this.kx *= k; this.kz *= k; }
    this.speed += (v - this.speed) * Math.min(1, dt * 8); this.y += (this.nav.height(this.x, this.z, this.y) - this.y) * Math.min(1, dt * 12);
  }
  push(x, z) { const c = (a, b) => this.ok(this.cell(a, b)); if (c(this.x + x, this.z + z) || !c(this.x, this.z)) { this.x += x; this.z += z; } else if (c(this.x + x, this.z)) this.x += x; else if (c(this.x, this.z + z)) this.z += z; }
  /** What GorillaAvatar.pose() takes, for arms that walk at the bot's speed. */
  posed(dt) {
    const run = clamp((this.speed - 1.4) / 1.4, 0, 1), k = this.scale || 1, long = .74 + .5 * run, tr = clamp(this.speed / .4, 0, 1), c = Math.cos(this.yaw), s = Math.sin(this.yaw), Y = V(0, 1, 0); this.phase += this.speed / k * dt / long / 1.25; const x0 = this.x + this.away0, bob = Math.abs(Math.sin(this.phase * 6.283)) * (.02 + .05 * run) * tr;
    const hands = [0, 1].map(i => { const q = ((this.phase + i * .5) % 1 + 1) % 1, side = i ? -1 : 1; let z = .1, y = .056; if (q < .55) z += long / 2 * (1 - 2 * q / .55) * tr; else { const e = (q - .55) / .45; z += long / 2 * (2 * e * e * (3 - 2 * e) - 1) * tr; y += (.14 + .1 * run) * Math.sin(Math.PI * e) * tr; } const x = .3 * side; return { p: [x0 + (x * c + z * s) * k, this.y + y * k, this.z + (z * c - x * s) * k], back: V(0, 1, 0), fwd: V(side * .18, y > .07 ? -.5 : 0, 1).applyAxisAngle(Y, this.yaw), rate: 40 }; });
    return { pos: [x0, this.y + bob * k, this.z], yaw: this.yaw, scale: k, lean: .1 * run, roll: .06 * Math.sin(this.phase * 6.283) * tr, down: 0, look: new T.Euler(-.05, tr < .5 ? .5 * Math.sin(this.look * .9) : 0, 0, 'YXZ'), dt, hands };
  }
  update(dt, now, eye, here) { if (this.held || this.out) { if (this.out) this.hide(); return; } this.show(this.posed(dt), dt, eye, here); }
}
