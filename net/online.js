// Playing with friends. Ties a private room to the game: sends how the player stands, what they wear and hold, and shows the friends who do the same.
//   const net = game.net = new Online(game, { spare, ground, inDen, away, hunters, home, step });   net.host()   net.join('K7RX2M')   net.leave()   net.update(dt) every frame
// Each player's own game decides about their own body, coins and things, and only tells the others. What is shared: gorillas, clothes, names,
// scores, things somebody picked up or threw, hits, bangs and the monsters. Dummies, rounds, ore rocks and loose scrap are each player's own.
import * as T from 'three';
import { Room, newCode, readCode, MOST } from './room.js';
import { Friend, packThings, THINGS } from './friend.js';
import { pack } from './pose.js';
import { VERSION } from '../version.js';
import { areaOf } from '../rounds/lobby.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), numbers = (a, n, most) => Array.isArray(a) && a.length === n && a.every(v => Number.isFinite(v) && Math.abs(v) <= most);
const WORDS = { off: 'PLAYING ALONE', joining: 'OPENING THE ROOM', waiting: 'WAITING FOR FRIENDS', on: 'CONNECTED', full: 'THIS ROOM IS FULL', blocked: 'YOUR NETWORKS BLOCK EACH OTHER', lost: 'NO CONNECTION. TRYING AGAIN' };
export class Online {
  constructor(G, o) {
    Object.assign(this, { G, friends: new Map(), listeners: [], since: 0, poseT: 0, thingT: 0, packT: 0, cardT: 0, keys: 0, tail: Math.floor(Math.random() * 90 + 10), hitAt: new Map() }, o);
    const R = this.room = new Room({ onJoin: id => this.met(id), onLeave: id => this.left(id), onState: s => this.changed(s) });
    R.on('card', (d, id) => { const f = this.friends.get(id); if (!f) return; const first = !f.known; f.setCard(d); if (first) { G.say(f.name + ' JOINED'); G.sfx.coin(); if (f.card.version && f.card.version !== VERSION) G.say(f.name + ' HAS ANOTHER VERSION. BOTH RELOAD THE PAGE', 6); } this.tell(); });
    R.on('pose', (d, id) => this.friends.get(id)?.addPose(d, performance.now() / 1e3));
    R.on('things', (d, id) => this.friends.get(id)?.setThings(d));
    R.on('hit', (d, id) => this.struck(d, id));
    R.on('fx', (d, id) => this.effect(d, id));
    R.on('gore', (d, id) => G.gore?.receive(d, id));
    R.on('take', (key, id) => { const t = G.things.list.find(q => q.key === key && this.shared(q) && q.held < 0); if (!t) return; G.things.remove(t); R.send('give', [key, t.id, t.fuse ?? null], id); this.thingT = 0; });
    R.on('give', (d, id) => this.given(d, id));
    R.on('pack', (d, id) => { if (id === this.leader) this.pack = Array.isArray(d) && d.length <= 8 ? d : null; });
    R.on('poke', d => { const m = this.hunters()?.all; if (!Array.isArray(d) || !numbers(d.slice(1), 4, 20) || this.leader || !m || !Object.hasOwn(m.list, d[0])) return; m.list[d[0]].hit([d[1], d[2], d[3]], Math.abs(d[4])); });
    G.store.on(w => { if (['player', 'wear', 'all'].includes(w)) this.cardT = Math.min(this.cardT, .2); });
  }
  get code() { return this.room.code; }
  get on() { return this.room.state !== 'off'; }
  get count() { return this.friends.size + 1; }
  get words() { const s = this.room.state; return s === 'on' ? this.count + ' PLAYERS HERE' : s === 'waiting' && !this.made && this.since > 25 ? 'NOBODY HERE YET. CHECK THE CODE' : WORDS[s]; }
  get link() { return location.origin + location.pathname + '#room=' + this.code; }
  get myName() { const n = this.G.store.me.name; return n === 'GORILLA' ? 'GORILLA ' + this.tail : n; }   // so that friends who never picked a name can be told apart
  /** Everybody in the room, as the leaderboard wants them. */
  get players() { return [...this.friends.values()].filter(f => f.known).map(f => f.card); }
  listen(fn) { this.listeners.push(fn); }
  tell() { this.listeners.forEach(f => f(this)); }
  host() { this.made = true; return this.open(newCode()); }
  join(text) { const c = readCode(text); if (!c) return false; if (c === this.code && this.on && this.room.state !== 'full') return true; this.made = false; this.open(c); return true; }
  open(code) { history.replaceState(null, '', '#room=' + code); const p = this.room.join(code); this.tell(); return p; }
  async leave() { const was = this.on; history.replaceState(null, '', location.pathname + location.search); await this.room.leave(); if (was) this.G.say('YOU LEFT THE ROOM'); this.tell(); }
  changed(s) { this.since = 0; const G = this.G; if (s === 'waiting' && this.last === 'joining') G.say('ROOM ' + this.code + ' IS OPEN', 5); if (s === 'full') G.say('THAT ROOM IS FULL. ' + MOST + ' PLAYERS IS THE MOST', 5); if (s === 'blocked') G.say('FOUND A FRIEND, BUT YOUR NETWORKS BLOCK EACH OTHER. TRY OTHER WI-FI', 8); if (s === 'lost') G.say('CAN NOT REACH THE INTERNET', 4); this.last = s; this.tell(); }
  met(id) { const f = new Friend(id, this.G, this.spare, this.ground); f.onHit = (dir, force) => { this.room.send('hit', [dir.x, dir.y, dir.z, Math.min(12, force)].map(v => +v.toFixed(3)), id); this.G.things.burst(f.eye, ['#ffffff', '#ffd23c'], 10, 2, { life: .35 }); this.G.sfx.punch(Math.min(1.2, .3 + force * .08), this.G.eye.distanceTo(f.eye)); }; this.friends.get(id)?.remove(); this.friends.set(id, f); this.room.send('card', this.card(), id); this.G.glass?.tell(d => this.room.send('fx', d, id)); this.thingT = this.poseT = 0; this.tell(); }
  left(id) { const f = this.friends.get(id); if (!f) return; if (f.known) this.G.say(f.name + ' LEFT'); f.remove(); this.friends.delete(id); this.hitAt.delete(id); this.tell(); }
  card() { const m = this.G.store.me; return { name: this.myName, wear: m.wear, level: m.level, xp: m.xp, vip: m.own.set_vip ? 1 : 0, stats: m.stats, version: VERSION, den: this.inDen() && !this.G.round?.live ? 1 : 0, hunted: this.hunted() ? 1 : 0 }; }
  // whether the monsters are awake here. Each player's own switch by the exit door decides that
  hunted() { const h = this.hunters(); return !!h?.all?.state && h.wanted !== false && this.inDen() && !this.G.round?.live; }
  // ---- hits and bangs
  struck(d, id) { const f = this.friends.get(id), now = performance.now(); if (!f || !numbers(d, 4, 12) || now - (this.hitAt.get(id) || -1e9) < 200 || f.pos.distanceTo(this.G.eye) > 40) return; this.hitAt.set(id, now); const G = this.G, L = G.loco, dir = V(d[0], d[1], d[2]), force = Math.abs(d[3]); if (dir.length() < .01) return; dir.normalize();
    const k = Math.min(5.5, .8 + force * .42); L.vel[0] += dir.x * k; L.vel[1] += Math.max(0, dir.y * k) + k * .22; L.vel[2] += dir.z * k; const a = Math.min(1, .3 + force * .07); G.buzz(0, a, 90); G.buzz(1, a, 90); G.sfx.punch(Math.min(1.3, .4 + force * .08), 0); G.things.burst(G.eye.clone().addScaledVector(dir, -.4), ['#ffffff', '#ffd23c'], 10, 2, { life: .35 }); }
  fx(kind, p, n) { if (this.friends.size) this.room.send('fx', [kind, +p.x.toFixed(2), +p.y.toFixed(2), +p.z.toFixed(2), ...(n ? [n.x, n.y, n.z].map(v => +v.toFixed(2)) : [0, 1, 0])]); }
  effect(d) { if (!Array.isArray(d) || !numbers(d.slice(1), 6, 2000)) return; if (d[0] === 'glass') return this.G.glass?.heard(d.slice(1)); const p = V(d[1], d[2], d[3]), n = V(d[4], d[5], d[6]), T_ = this.G.things, S = this.G.sfx, l = p.distanceTo(this.G.eye); if (l > 40) return; if (d[0] === 'boom') T_.blast(p); else if (d[0] === 'firework') T_.stars(p); else if (d[0] === 'egg' || d[0] === 'snowball') { const egg = d[0] === 'egg'; if (n.length() > .5) T_.splat(p, n.normalize(), egg ? '#f5c531' : '#eef3fa'); T_.burst(p, egg ? ['#fff6e0', '#ffd23c'] : ['#ffffff', '#d9e3f0'], 16, 1.7); S.splat(l); } }
  // ---- things. Whoever holds or threw a thing last owns it. To pick up a friend's thing, ask for it
  shared(t) { return t.id !== 'camera' && !t.gone && (t.grabbed || t.held >= 0) && !(t.loot && !t.grabbed); }
  nearest(test) { let best = null, d = Infinity; for (const f of this.friends.values()) for (const t of f.things.values()) { if (t.held || !t.mesh.visible) continue; const q = test(t); if (q < d) { d = q; best = { f, t }; } } return best && d < 0 ? best : null; }
  ask(hand, hit) { if (!hit) return false; this.asked = { key: hit.t.key, id: hit.f.id, hand, t: 2 }; this.room.send('take', hit.t.key, hit.f.id); return true; }
  grab(hand, p, reach) { return this.ask(hand, this.nearest(t => t.mesh.position.distanceTo(p) - t.r - reach)); }
  click(ray, eye) { return this.ask(1, this.nearest(t => t.mesh.position.distanceTo(eye) > 2.6 ? 1 : ray.distanceToPoint(t.mesh.position) - t.r - .16)); }
  given(d, id) { const a = this.asked, G = this.G, f = this.friends.get(id), t = f?.things.get(a?.key); if (!a || !Array.isArray(d) || a.id !== id || a.key !== d[0] || !t || t.id !== d[1]) return; this.asked = null; const T_ = G.things, n = T_.spawn(t.id, t.mesh.position, V(), { grabbed: true }); t.mesh.removeFromParent(); f.things.delete(t.key); if (Number.isFinite(d[2])) n.fuse = Math.max(0, Math.min(3, d[2])); if (!T_.held[a.hand] && (!G.vrOn || G.hands[a.hand].grip || G.hands[a.hand].trigger)) { T_.take(a.hand, n); if (G.vrOn) G.hands[a.hand].held = G.hands[a.hand].grip ? 'grip' : 'trigger'; } }
  // ---- monsters. One player's game thinks for them, the one in the Backrooms with monsters on whose id comes first, and the others copy it
  monsters(dt) {
    const m = this.hunters()?.all, on = this.hunted(); this.leader = null; if (on !== this.wasHunted) { this.wasHunted = on; this.cardT = 0; } if (!m?.follow) return; this.wire(m); const others = [...this.friends.values()].filter(f => f.card.den && f.known && !f.away);
    const minds = others.filter(f => f.card.hunted);
    if (!on || !others.length) { if (this.puppet) { this.puppet = false; m.follow(null); } m.others = []; this.pack = null; return; }
    const first = minds.map(f => f.id).sort()[0], mine = !first || this.room.self < first; m.others = others.map(f => ({ id: f.id, eye: V(f.eye.x - this.away, f.eye.y, f.eye.z) }));
    if (mine) { if (this.puppet) { this.puppet = false; m.follow(null); } if ((this.packT -= dt) <= 0) { this.packT = .1; this.room.send('pack', m.state()); } } else { this.leader = first; if (this.pack) { this.puppet = true; m.follow(this.pack); this.pack = null; } }
  }
  // a hit on a monster goes to whoever thinks for it
  wire(m) { if (this.wired === m) return; this.wired = m; for (const n in m.list) { const k = m.list[n], hit = k.hit; k.hit = (d, f = 1) => { if (!this.leader) return hit.call(k, d, f); const v = Array.isArray(d) ? d : [d?.x || 0, 0, d?.z || 0]; this.room.send('poke', [n, ...v, Math.min(20, f)], this.leader); }; } }
  // everyone starts on the same spot, so whoever has the later id steps aside when they first see each other
  spread(f) {
    if (f.spaced || !f.shown) return; f.spaced = true; const { eye, still } = this.G, h = this.home().pos; if (this.room.self < f.id || Math.hypot(eye.x - f.eye.x, eye.z - f.eye.z) > .5 || Math.hypot(eye.x - h[0], eye.z - h[2]) > 1) return;
    const from = Math.random() * 8 | 0; for (let i = 0; i < 8; i++) { const a = (from + i) * Math.PI / 4, p = [h[0] + Math.sin(a) * .9, h[1], h[2] + Math.cos(a) * .9]; if ([.3, .6, .45].some((k, j) => still(j < 2 ? [p[0], p[1] + k, p[2]] : [(p[0] + h[0]) / 2, p[1] + k, (p[2] + h[2]) / 2], .2)) || !still([p[0], p[1], p[2]], .08)) continue; this.step(p); return; }
  }
  update(dt) {
    if (!this.on) return; const G = this.G, R = this.room, now = performance.now() / 1e3; const was = this.since; this.since += dt; if (was < 25 && this.since >= 25) this.tell(); if (this.asked && (this.asked.t -= dt) <= 0) this.asked = null;
    if (!this.friends.size) return; const den = this.inDen() && !G.round?.live, mine = areaOf(G.loco.pos[0]), here = p => areaOf(p.x) === mine;
    if ((this.poseT -= dt) <= 0 && G.avatar.last) { this.poseT = Math.max(0, this.poseT + .05); R.send('pose', pack(G.avatar.last, now)); }
    const list = G.things.list.filter(t => this.shared(t)).slice(-THINGS); list.forEach(t => { t.key ??= ++this.keys; }); if ((this.thingT -= dt) <= 0) { this.thingT = list.some(t => t.held >= 0 || t.still < .3) ? .066 : 1; R.send('things', packThings(list)); }
    if (den !== this.wasDen) { this.wasDen = den; this.cardT = 0; } if ((this.cardT -= dt) <= 0) { this.cardT = 5; R.send('card', this.card()); }
    for (const f of this.friends.values()) { f.update(dt, now, G.eye, here); this.spread(f); } this.monsters(dt);
  }
}
