// The Gorski monsters, gorilla hybrids with tools for hands: Buzzjaw (chainsaw), Borer (drill) and Snips (scissors).
//   const monsters = new Monsters({ scene, probe, spawn, onCaught(name) {} }); monsters.load();
//   monsters.update(dt, { eye, forward, camera, vr });      every frame, all three are Vector3 in the world
//   monsters.on('borer', false)   monsters.all(true)         switch them off and on
//   monsters.speed = 1.3                                     harder or easier
//   monsters.noise(1)                                       the player made a sound where they stand
// To use them in another map, pass its own probe and spawn, and a level: { zoneOf(x, z), canSee(me, monster), borer: { zones, spots }, ... }.
// Online: update() also takes others: [{ id, eye }], friends the monsters may hunt. state() describes the monsters in plain numbers, and
// follow(thatList) makes another player's monsters copy them, still catching the player who is here. follow(null) gives them their own minds back.
// zoneOf names the parts of the map with small numbers, and 0 is safe ground. Every field is optional. Without spots, monsters pick their own.
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Nav, Field, at, cx, cz } from './nav.js';
import { Hybrid } from './bodies.js';
import { Voices } from './sound.js';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), turnTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), pick = l => l[Math.floor(Math.random() * l.length)];
// Parts of the map. The spawn room is 0, and no monster can enter it.
export const zoneOf = (x, z) => x < 1.2 && z < -8.3 || x < -8.6 && z < -13 ? 1 : x < .35 ? 0 : x < 8.3 ? 2 : 3;
const GORSKI = { zoneOf, borer: { spots: [[-4, -20.5], [-3, -11], [-13.5, -19.5], [-5.5, -15.5], [-3, -17]] }, // no line of sight joins the long west hall to the atrium and shops, so whichever side the player is not on is left undrawn
  canSee: (me, p) => !(me.x > .6 && p.x < 1.2 && p.z < -8.3) && !(me.x < 1.2 && me.z < -8.6 && p.x > .35) };
// style: stalk keeps coming, dash revs up and then charges, ambush plays dead until somebody comes close
export const INFO = {
  borer: { title: 'Borer', style: 'stalk', zones: [1], gap: 2, walk: .95, run: 1.9, turn: 2.8, sight: 13, grab: .95, top: 2.1, face: 1.22, scare: .72 },
  buzzjaw: { title: 'Buzzjaw', style: 'dash', zones: [2, 3], gap: 2, walk: 1.1, run: 3.2, turn: 6, sight: 12, grab: 1.0, top: 2.1, face: 1.24, scare: .74 },
  snips: { title: 'Snips', style: 'ambush', zones: [2, 3], gap: 2, walk: 1.1, run: 3.3, turn: 4, sight: 3.3, grab: 1.05, top: 2.4, face: 1.64, scare: .70 } };
const MOODS = ['speed', 'mouth', 'reach', 'hide', 'stun', 'tired', 'still', 'dash', 'notice'];
class Monster {
  constructor(name, gltf, all) { const c = this.info = { ...INFO[name], ...(all.level.zoneOf ? {} : { zones: [1], spots: null }), ...all.level[name] }; Object.assign(this, { name, all, nav: all.nav, enabled: true, state: 'rest', wait: 0, lost: 0, hurt: 0, vx: 0, vz: 0, yaw: 0, plan: 0, burst: 0, see: 0, seen: false, spot: 0 }); this.ok = i => this.nav.room[i] >= c.gap && c.zones.includes(this.nav.zone[i]);
    if (!c.spots) { const l = this.nav.cells.filter(this.ok); c.spots = [l[0]]; while (c.spots.length < 8 && l.length) { let best = l[0], far = -1; for (let i = 0; i < 300; i++) { const p = pick(l), d = Math.min(...c.spots.map(q => Math.hypot(cx(p) - cx(q), cz(p) - cz(q)))); if (d > far) { far = d; best = p; } } c.spots.push(best); } c.spots = c.spots.map(p => [cx(p), cz(p)]); }
    this.field = new Field(this.nav, this.ok); this.pos = new T.Vector3(); this.aim = { x: 0, z: 0 }; this.s = { dt: 0, t: Math.random() * 50, speed: 0, turn: 0, walk: 0, mouth: 0, reach: 0, hide: 0, stun: 0, tired: 0, still: 0, dash: 0, notice: 0, scare: 0, look: new T.Vector3(0, 1, 5) };
    this.lazy = c.style === 'ambush'; this.prey = new T.Vector3(); this.body = new Hybrid(gltf, null, name); all.scene.add(this.body.group); this.home(); }
  home(far) { let l = this.info.spots; if (far) l = l.filter(([x, z]) => Math.hypot(x - far.x, z - far.z) > 9); this.stand(pick(l.length ? l : this.info.spots)); }
  stand([x, z]) { const c = this.nav.near(x, z, this.ok); if (c < 0) return; this.pos.set(cx(c), this.nav.y[c], cz(c)); this.yaw = Math.random() * 6.28; this.vx = this.vz = this.hurt = this.lost = this.seen = 0; this.go('rest', 2 + Math.random() * 3); this.body.reset?.(); if (this.lazy) this.s.hide = 1; }
  go(state, wait = 0) { if (state === 'notice') { this.all.sound.play(this.name, 'notice'); this.all.emit('notice', this.name); } this.state = state; this.wait = wait; }
  roam() { const l = this.info.spots.filter(([x, z]) => Math.hypot(x - this.pos.x, z - this.pos.z) > 2.5), [x, z] = pick(l); this.goal = this.nav.near(x, z, this.ok); this.field.goal = -1; this.field.busy = false; this.field.aim(this.goal); this.go('roam', 40); }
  hit(dir, force = 1) { if (!this.enabled || this.state === 'scare') return; const d = Array.isArray(dir) ? { x: dir[0], z: dir[2] } : dir || { x: 0, z: 0 }, k = Math.min(4, 1.5 + force), l = Math.hypot(d.x, d.z) || 1; this.vx = d.x / l * k; this.vz = d.z / l * k; this.hurt = 2.6; this.s.hide = Math.min(this.s.hide, .3); this.all.sound.play(this.name, 'stun'); this.all.emit('hit', this.name); this.go('stun', 2.6); }
  target() { return this.nav.near(this.prey.x, this.prey.z, this.ok); }
  // whoever is closest among the people it may hunt
  choose() { const { all, pos } = this; let best = null, bd = 1e9; const look = (e, mine) => { const z = all.zoneOf(e.x, e.z), ok = z !== 0 && this.info.zones.includes(z) && !(mine && all.calm > 0), d = Math.hypot(e.x - pos.x, e.z - pos.z) + (ok ? 0 : 1000); if (d < bd) { bd = d; best = e; } }; look(all.me, true); for (const o of all.others) look(o.eye, false); this.prey.copy(best); this.safe = bd >= 1000; }
  sight() { const { probe } = this.all, me = this.prey, a = this.pos, y = a.y + this.info.face, dx = me.x - a.x, dy = me.y - y, dz = me.z - a.z, l = Math.hypot(dx, dy, dz), n = Math.ceil(l / .22), p = [0, 0, 0]; for (let i = 2; i < n; i++) { const k = i / n; p[0] = a.x + dx * k; p[1] = y + dy * k; p[2] = a.z + dz * k; if (probe(p, .05)) return false; } return true; }
  catches() { const { me, zone, calm } = this.all, p = this.pos; return calm <= 0 && zone !== 0 && this.info.zones.includes(zone) && Math.hypot(me.x - p.x, me.z - p.z) < this.info.grab && me.y - p.y < this.info.top && me.y > p.y - .3; }
  // puppet: glide to where the other player's monster is
  copy(dt) { const e = this.all.puppets[this.name], s = this.s, p = this.pos; if (!e) return; const k = 1 - Math.exp(-9 * dt), far = Math.hypot(e.x - p.x, e.z - p.z) > 3; if (far) { p.set(e.x, e.y, e.z); this.yaw = e.r; } else { p.x += (e.x - p.x) * k; p.y += (e.y - p.y) * k; p.z += (e.z - p.z) * k; this.yaw += turnTo(this.yaw, e.r) * k; } MOODS.forEach((n, i) => { s[n] += ((e.a[i] || 0) - s[n]) * k; }); s.walk += s.speed * dt; const w = e.w - s.walk; if (Math.abs(w) > 1.5) s.walk = e.w; else s.walk += w * Math.min(1, dt * 2);
    if (e.s !== this.state) { if (e.s === 'notice') this.all.sound.play(this.name, 'notice'); if (e.s === 'stun') this.all.sound.play(this.name, 'stun'); this.state = e.s === 'scare' ? 'chase' : e.s; } if (this.state === 'chase' && this.catches()) this.all.grab(this); }
  step(dt, tx, tz, speed) { const want = Math.atan2(tx - this.pos.x, tz - this.pos.z), d = turnTo(this.yaw, want), r = clamp(d * 8, -this.info.turn, this.info.turn); this.yaw += r * dt; this.s.turn = r; const v = speed * clamp(1.25 - Math.abs(d) * .8, .12, 1), l = Math.hypot(tx - this.pos.x, tz - this.pos.z), m = Math.min(l, v * dt), a = Math.abs(d) < .8 ? this.yaw + d * Math.min(1, dt * 6) : this.yaw; this.push(Math.sin(a) * m, Math.cos(a) * m); return v; }
  push(x, z) { const p = this.pos, inside = this.ok(at(p.x, p.z)); if (this.ok(at(p.x + x, p.z + z)) || !inside) { p.x += x; p.z += z; } else if (this.ok(at(p.x + x, p.z))) p.x += x; else if (this.ok(at(p.x, p.z + z))) p.z += z; }
  update(dt) {
    if (this.all.puppets && this.state !== 'scare') { const e = this.all.puppets[this.name]; if (!e || e.on === 0) { this.body.group.visible = false; this.all.sound.place(this.name, this.pos, 0); return; } }
    this.choose(); const { all, info, pos, s, nav } = this, me = this.prey, k = all.speed, dx = me.x - pos.x, dz = me.z - pos.z, dist = Math.hypot(dx, dz), safe = this.safe, away = Math.hypot(all.me.x - pos.x, all.me.z - pos.z); let speed = 0, pace = 0, mouth = 0, reach = 0, dash = 0, still = 0, tired = 0, alert = 0, hide = 0; s.turn = 0; this.wait -= dt;
    if (this.state === 'scare') { alert = mouth = reach = 1; }
    else if (all.puppets) { this.copy(dt); }
    else {
      this.field.step(700); if ((this.see -= dt) <= 0) { this.see = .18 + Math.random() * .06; const facing = Math.abs(turnTo(this.yaw, Math.atan2(dx, dz))); this.seen = !safe && dist < info.sight * (this.state === 'chase' ? 1.5 : facing > 1.9 && !this.lazy ? .35 : 1) && Math.abs(me.y - pos.y) < 3.2 && this.sight(); }
      const heard = !safe && all.loud > 0 && away < all.loud * (this.lazy ? 1.6 : 6) && info.zones.includes(all.zone) && all.zone !== 0; const spot = (this.seen || heard) && this.hurt <= 0;
      const follow = v => { if (this.field.next(pos.x, pos.z, this.aim)) speed = this.step(dt, this.aim.x, this.aim.z, v); };
      switch (this.state) {
        case 'rest': hide = this.lazy ? 1 : 0; if (spot) { this.go('notice', this.lazy ? 1.15 : .8); break; } if (this.wait <= 0 && !this.lazy) this.roam(); break;
        case 'roam': if (spot && this.burst <= 0) { this.go('notice', .8); break; } tired = this.lazy && this.wait > 36 ? 1 : 0; follow(info.walk * k * (tired ? .7 : 1)); if (this.field.goal >= 0 && this.field.dist(pos.x, pos.z) < 12 || this.wait <= 0) this.go('rest', 2 + Math.random() * 4); break;
        case 'notice': alert = 1; mouth = this.wait < .6 ? 1 : 0; this.yaw += clamp(turnTo(this.yaw, Math.atan2(dx, dz)) * 7, -6, 6) * dt; if (this.wait <= 0) { this.lost = 0; this.plan = 0; this.burst = this.lazy ? 4.6 : -.01; this.field.goal = -1; this.go('chase'); } break;
        case 'chase': { alert = 1; if ((this.plan -= dt) <= 0 && !this.field.busy) { this.plan = .3; this.field.aim(this.target()); } this.lost = this.seen ? 0 : this.lost + dt; let v = info.run * k; this.burst -= dt;
          if (this.info.style === 'dash') { if (this.burst < -.65) this.burst = 1.0 + Math.random() * .6; if (this.burst < 0) { v = 0; still = 1; this.yaw += clamp(turnTo(this.yaw, Math.atan2(dx, dz)) * 6, -4, 4) * dt; } else dash = 1; }
          if (this.info.style === 'stalk') v *= dist < 3 ? 1.12 : 1; const near = dist < 3.2 && this.seen; mouth = near ? 1 : .35; reach = clamp((4.2 - dist) / 1.8, 0, 1) * (this.seen ? 1 : 0);
          if (near && dist < 1.6 && nav.clear(pos.x, pos.z, me.x, me.z, i => nav.room[i] > 0)) { if (dist > info.grab * .6) speed = this.step(dt, me.x, me.z, v); } else if (v) follow(v);
          if (dist < info.grab && !safe && this.seen && this.catches()) { all.grab(this); return; }
          if (safe && this.lost > .8 || this.lost > (this.info.style === 'stalk' ? 7 : 4) || this.lazy && this.burst <= 0) { this.burst = this.lazy ? 3.8 : 0; this.roam(); } break; }
        case 'stun': this.push(this.vx * dt, this.vz * dt); this.vx *= Math.exp(-4 * dt); this.vz *= Math.exp(-4 * dt); if (this.wait <= 0) this.roam(); break; }
      if (this.state === 'roam' && this.burst > 0) this.burst -= dt; this.hurt = Math.max(0, this.hurt - dt); pos.y += (nav.height(pos.x, pos.z, pos.y) - pos.y) * Math.min(1, dt * 10); }
    if (this.state === 'scare' || !all.puppets) {
    const f = (n, v, r) => { s[n] += (v - s[n]) * (1 - Math.exp(-r * dt)); }; pace = speed; f('speed', pace, 7); f('mouth', mouth, 9); f('reach', reach, 5); f('stun', this.state === 'stun' ? 1 : 0, 12); f('tired', tired, 3); f('still', still, 20); f('dash', dash, 14); f('notice', alert || this.seen ? 1 : 0, 6); s.hide = clamp(s.hide + (hide > s.hide ? 1.1 : -2.4) * dt * (hide === s.hide ? 0 : 1), 0, 1); s.walk += s.speed * dt; } s.dt = dt; s.t += dt;
    s.scare = this.state === 'scare' ? 1 : 0; const c = Math.cos(this.yaw), n = Math.sin(this.yaw); s.look.set(dx * c - dz * n, me.y - pos.y, dx * n + dz * c); const g = this.body.group; g.position.copy(pos); g.rotation.y = this.yaw; g.visible = all.canSee(pos, away) || this.state === 'scare'; if (g.visible || away < 14) this.body.update(s);
    // sounds
    const v = all.sound; if (away < 18) { const b = this.body, lvl = this.state === 'scare' ? 0 : s.hide > .5 ? .05 : info.style === 'dash' ? .30 + .6 * b.power : .22 + .55 * s.notice; v.place(this.name, { x: pos.x, y: pos.y + info.face, z: pos.z }, lvl, b.power); if (b.steps && s.speed > .25) v.play(this.name, 'step'); if (b.cut) { b.cut = 0; if (this.state !== 'scare') v.play(this.name, 'snip'); } } else v.place(this.name, pos, 0);
  }
}
export class Monsters {
  constructor(o) { Object.assign(this, { spawn: { pos: [0, 0, 0] }, base: new URL('./', import.meta.url).href, assets: null, onCaught() {}, level: GORSKI }, o); this.zoneOf = this.level.zoneOf || (() => 1); this.nav = new Nav(this.probe); this.list = {}; this.me = new T.Vector3(); this.zone = 0; this.calm = 6; this.loud = 0; this.speed = 1; this.caught = 0; this.others = []; this.puppets = null; this.events = new T.EventDispatcher(); this.sound = new Voices(); this.ready = false; this.off = new Set(); this.dir = new T.Vector3();
    this.dark = new T.Mesh(new T.SphereGeometry(.45, 12, 8), new T.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0, side: T.BackSide, depthTest: false, depthWrite: false, fog: false })); this.dark.renderOrder = 999; this.dark.frustumCulled = false; this.dark.visible = false; this.scene.add(this.dark); this.fade = 0; }
  async load() { const gl = new GLTFLoader(), names = Object.keys(INFO); const [files] = await Promise.all([Promise.all(names.map(n => gl.loadAsync(this.assets?.[n] || this.base + n + '.glb'))), this.nav.build(this.spawn.pos, this.zoneOf)]); names.forEach((n, i) => { const m = this.list[n] = new Monster(n, files[i], this); m.enabled = !this.off.has(n); m.body.group.visible = false; }); this.ready = true; return this; }
  get names() { return Object.keys(INFO); }
  isOn(n) { return !this.off.has(n); }
  on(n, yes = true) { if (!INFO[n]) throw Error('No monster called ' + n); yes ? this.off.delete(n) : this.off.add(n); const m = this.list[n]; if (!m || m.enabled === yes) return; m.enabled = yes; if (yes) m.home(this.me); else { m.body.group.visible = false; this.sound.place(n, m.pos, 0); if (this.act?.m === m) { this.act = null; this.fade = 0; this.dark.visible = false; } } }
  all(yes) { this.names.forEach(n => this.on(n, yes)); }
  /** What another player's page needs to show the same monsters: plain numbers and short names only. */
  state() { const q = v => Math.round(v * 1000) / 1000; return this.names.filter(n => this.list[n]).map(n => { const m = this.list[n], p = m.pos; return { n, x: q(p.x), y: q(p.y), z: q(p.z), r: q(m.yaw % 6.2831853), s: m.state, on: m.enabled ? 1 : 0, w: q(m.s.walk), a: MOODS.map(k => q(m.s[k])) }; }); }
  follow(list) { if (!list) { if (this.puppets) { this.puppets = null; for (const n of this.names) { const m = this.list[n]; if (m && m.state !== 'scare') { m.lost = 0; m.seen = false; if (this.nav.cells.length) m.roam(); } } } return; }
    const o = {}; for (const e of list) if (e && INFO[e.n] && [e.x, e.y, e.z, e.r, e.w].every(Number.isFinite) && Array.isArray(e.a)) o[e.n] = { ...e, s: ['rest', 'roam', 'notice', 'chase', 'stun', 'scare'].includes(e.s) ? e.s : 'roam', a: MOODS.map((k, i) => Number.isFinite(e.a[i]) ? clamp(e.a[i], 0, k === 'speed' ? 8 : 1) : 0) }; this.puppets = o; }
  noise(k = 1) { this.loud = Math.max(this.loud, k); }
  emit(type, name) { this.events.dispatchEvent({ type, name }); }
  canSee(p, d) { return d < 30 && (this.level.canSee?.(this.me, p) ?? true); }
  grab(m) { if (this.act) return; m.state = 'scare'; m.s.hide = 0; this.act = { m, t: 0, done: false }; this.caught++; this.sound.play(m.name, 'scare'); this.emit('caught', m.name); }
  scare(dt) { const a = this.act, m = a.m, i = m.info, d = this.dir; a.t += dt; const e = clamp(a.t / .16, 0, 1), far = (this.vr ? i.scare : i.scare + .1) + .7 * (1 - e * (2 - e)); if (!a.done) {
      if (a.yaw === undefined) { const back = Math.atan2(m.pos.x - this.me.x, m.pos.z - this.me.z), look = Math.atan2(d.x, d.z), open = y => { for (let r = .3; r <= i.scare + .25; r += .15) if (this.probe([this.me.x + Math.sin(y) * r, this.me.y, this.me.z + Math.cos(y) * r], .12)) return false; return true; }; a.yaw = [0, .4, -.4, .8, -.8, 1.3, -1.3].map(o => look + o).find(open) ?? back; a.y = m.pos.y; }
      m.pos.set(this.me.x + Math.sin(a.yaw) * far, this.vr ? this.me.y - i.face + .03 * Math.sin(a.t * 60) : a.y, this.me.z + Math.cos(a.yaw) * far); m.yaw = a.yaw + Math.PI; }
    this.fade = a.done ? clamp(1 - (a.t - 1.35) / .6, 0, 1) : clamp((a.t - .80) / .25, 0, 1); if (a.t > 1.15 && !a.done) { a.done = true; this.calm = 9; if (this.puppets) m.state = 'roam'; else for (const n of this.names) if (this.list[n] === m || !this.others.length) this.list[n].home(new T.Vector3(...this.spawn.pos)); this.onCaught(m.name); } if (a.t > 2) this.act = null; }
  update(dt, o) { this.me.copy(o.eye); this.others = o.others || []; this.vr = o.vr; this.dir.copy(o.forward); if (!this.ready) return; if (!this.linked && window.game?.targets) { this.linked = true; for (const n of this.names) { const m = this.list[n], p = [0, 0, 0]; window.game.targets.push({ monster: n, radius: .5, get pos() { if (!m.enabled || m.s.hide > .5) { p[1] = -99; return p; } p[0] = m.pos.x; p[1] = m.pos.y + m.info.face * .8; p[2] = m.pos.z; return p; }, hit: (d, f) => m.hit(d, f) }); } }
    this.zone = this.zoneOf(this.me.x, this.me.z); this.calm = Math.max(0, this.calm - dt); this.loud = Math.max(0, this.loud - dt * 4); this.sound.listener(this.me, this.dir); if (this.act) this.scare(dt); for (const n of this.names) if (this.list[n].enabled) this.list[n].update(dt);
    this.dark.visible = this.fade > .01; if (this.dark.visible) { this.dark.material.opacity = this.fade; this.dark.position.copy(o.camera || o.eye); } if (!this.act) this.fade = 0; }
}
