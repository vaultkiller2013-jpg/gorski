// Borer, Buzzjaw and Snips in the Backrooms. Each keeps to its own part of the map, and the stair hall where you start is safe.
// They are fetched after the map has opened, so they never hold up the way in. A switch by the exit door turns them off.
import * as T from 'three';
import { Monsters } from '../monsters/index.js';
import { at } from '../monsters/nav.js';
import { Panel, INK } from '../play/panels.js';
import { AWAY } from './index.js';
export class Hunters {
  constructor(o) { Object.assign(this, o); this.eye = new T.Vector3(); this.cam = new T.Vector3(); this.button(); if (this.wanted) this.fetch(); }
  get wanted() { return this.game.store.me.set.scares !== 0; }
  fetch() { return this.loading ??= this.build().catch(e => { this.loading = null; console.warn('The monsters did not load', e); }); }
  async build() {
    const den = this.den, M = den.meta, w = await (await fetch(new URL('walk.json', import.meta.url))).json(), bits = Uint8Array.from(atob(w.bits), c => c.charCodeAt(0));
    const cell = (x, z) => den.cell(x, z), zoneOf = (x, z) => +w.zones[Math.floor(cell(x, z) / M.n)][cell(x, z) % M.n];
    const m = new Monsters({ scene: den.group, probe: (p, r) => den.probe([p[0] + AWAY, p[1], p[2]], r), spawn: { pos: [den.places.Backrooms.pos[0] - AWAY, 0, den.places.Backrooms.pos[2]] }, onCaught: n => this.caught(n), onGrab: k => !!this.game.gore?.take('me', k.name),
      level: { zoneOf, canSee: (me, p) => den.sees(p.x, p.z), borer: { zones: [1], spots: w.spots[1] }, buzzjaw: { zones: [2], spots: w.spots[2] }, snips: { zones: [3], spots: w.spots[3] } } });
    this.rooms = [1, 2, 3].flatMap(z => w.spots[z]);                       // places spread over the whole map, for the hunts in rounds/
    // the walkable floor was worked out ahead of time, because finding it here would make the game stutter
    m.nav.build = async function (start, zone) { const W = 512, q = []; for (let c = 0; c < W * W; c++) if (bits[c >> 3] >> (c & 7) & 1) { this.y[c] = 0; q.push(c); } const N8 = [1, -1, W, -W, W + 1, W - 1, 1 - W, -W - 1], edge = [];
      for (const c of q) if (N8.some(d => isNaN(this.y[c + d]))) { this.room[c] = 1; edge.push(c); } for (let i = 0; i < edge.length; i++) { const c = edge[i], r = this.room[c]; if (r > 6) continue; for (const d of N8) if (!isNaN(this.y[c + d]) && !this.room[c + d]) { this.room[c + d] = r + 1; edge.push(c + d); } }
      await new Promise(r => setTimeout(r)); for (const c of q) { if (!this.room[c]) this.room[c] = 7; this.zone[c] = zone((c % W - 256) / 4, (Math.floor(c / W) - 256) / 4); } this.cells = q; this.ready = true; return this; };
    m.linked = true; await m.load(); this.all = m; m.all(this.wanted && this.open !== false);
    for (const n of m.names) { const k = m.list[n], p = [0, 0, 0]; this.game.targets.push({ monster: n, radius: .5, get pos() { if (!k.enabled || k.s.hide > .5) { p[1] = -99; return p; } p[0] = k.pos.x + AWAY; p[1] = k.pos.y + k.info.face * .8; p[2] = k.pos.z; return p; }, hit: (d, f) => k.hit(d, f) }); }
  }
  button() { const e = this.den.places['Exit door'].pos, G = this.game, p = this.panel = G.touch.add(new Panel({ w: .62, h: .42, uw: 124, uh: 84, depth: .03, lift: 0, name: 'hunters', near: 6, paint: g => { const on = this.wanted; g.back('#0d0d0e', false); g.box(3, 3, 118, 78, '#c9c9cc'); g.title('MONSTERS', 62, 11, 1.6, INK, 'c'); [['ON', 1], ['OFF', 0]].forEach(([t, v], i) => g.btn(10 + i * 54, 34, 50, 36, t, () => this.set(v), { on: on === !!v, s: 1.7 })); } }));
    p.place(new T.Matrix4().makeRotationY(-Math.PI / 2).setPosition(e[0] - .02, .95, e[2] + 1.25)); }
  set(v) { const G = this.game; G.store.me.set.scares = v; G.store.change('scares'); G.sfx.click(); this.panel.redraw(); if (v) this.fetch(); this.all?.all(!!v); G.say(v ? 'THE MONSTERS ARE AWAKE' : 'THE MONSTERS ARE GONE'); }
  /** The player came in or went home. */
  show(yes) { this.open = yes; this.all?.all(yes && this.wanted); if (yes && this.all) this.all.calm = 6; }
  noise(f) { if (this.open !== false) this.all?.noise(f); }
  update(dt, eye, forward, camera, vr) { if (!this.all) return; this.eye.copy(eye); this.eye.x -= AWAY; this.cam.copy(camera); this.cam.x -= AWAY; this.all.update(dt, { eye: this.eye, forward, camera: vr ? this.eye : this.cam, vr, others: this.all.others || [] }); }
}
