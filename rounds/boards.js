// Everything to read and press in the Be the Monster lobby: the big clock with your chance, the map and mode votes, the monster cam,
// the PLAY AS cards in the red room, the win streaks and the panel for playing with bots.
import * as T from 'three';
import { Panel, Button, INK, DIM, DARK, GOLD } from '../play/panels.js';
import { STANDS, SIDE, areaOf } from './lobby.js';
import { BEASTS, MAPS, MODES } from './modes.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), GREY = '#6e6e73', RED = '#ff2a20';
const LIST = Object.keys(MODES);
// a small blocky gorilla, drawn with its feet at y
const ape = (g, x, y, s, c) => { g.fill(c, x - 4 * s, y - 13 * s, 8 * s, 7 * s); g.fill(c, x - 6 * s, y - 7 * s, 12 * s, 4 * s); g.fill(c, x - 8 * s, y - 6 * s, 3 * s, 8 * s); g.fill(c, x + 5 * s, y - 6 * s, 3 * s, 8 * s); g.fill(c, x - 4 * s, y - 4 * s, 8 * s, 3 * s); g.fill('#26262a', x - 2.6 * s, y - 11 * s, 5.2 * s, 3 * s); g.fill(c, x - 1.6 * s, y - 10.2 * s, 1.1 * s, 1.1 * s); g.fill(c, x + .5 * s, y - 10.2 * s, 1.1 * s, 1.1 * s); };
export class Boards {
  constructor(R) { this.R = R; this.list = []; this.n = 0; this.art = new Image(); this.art.onload = () => this.stale(); this.art.src = new URL('backrooms.jpg', import.meta.url).href; }
  stale() { this.list.forEach(p => p.redraw()); }
  build() {
    if (this.list.length) return; const { R } = this, L = R.lobby, G = R.G, put = (m, w, h, uw, uh, paint, o = {}) => { const p = G.touch.add(new Panel({ m, w, h, uw, uh, paint, depth: .05, lift: 0, near: 17, detail: 3, ...o })); this.list.push(p); return p; };
    this.head = put(L.matrix(13.44, 3, 2.42, 180), 4.7, 1.1, 470, 110, g => this.clock(g), { detail: 2.5, name: 'round-clock' });
    for (let i = 0; i < 4; i++) put(L.matrix(13.44, 3 + 2.76 - i * 1.84, 1.17, 180), 1.68, 1.26, 168, 126, g => this.card(g, i), { detail: 3.5, name: 'round-card-' + i });
    this.tv = put(L.matrix(9.6, -2.85, 1.62, 90), 2.9, 1.7, 290, 170, g => this.screen(g), { name: 'monster-cam', depth: .03 });
    this.rt = new T.WebGLRenderTarget(400, 210, { samples: 0 }); this.film_ = new T.PerspectiveCamera(80, 400 / 210, .05, 90); this.pic = new T.Mesh(new T.PlaneGeometry(2.8, 1.47), new T.MeshBasicMaterial({ map: this.rt.texture, fog: false })); this.pic.matrixAutoUpdate = false; this.pic.matrix.copy(L.matrix(9.6, -2.845, 1.535, 90)); this.pic.visible = false; G.scene.add(this.pic);
    STANDS.forEach(([x, y, f], i) => { const kind = Object.keys(BEASTS)[i], a = f * Math.PI / 180; put(L.matrix(x + Math.cos(a) * 1.02, y + Math.sin(a) * 1.02, .47, f, .16), .66, .68, 132, 136, g => this.monster(g, kind), { detail: 4, near: 9, name: 'play-as-' + kind }); });
    put(L.matrix(12.55, -1.75, 1.0, 140, .18), .86, .62, 172, 124, g => this.server(g), { detail: 4, near: 9, name: 'server-panel' });
    put(L.matrix(10.75, 8.53, 1.35, 270), 1.3, 1.0, 195, 150, g => this.streaks(g), { near: 10, name: 'win-streaks' });
    const s = [-2.05, .95], d = Math.SQRT1_2; this.list.push(G.touch.add(new Button({ m: L.matrix(s[0] - d * .93, s[1] + d * .93, .17, 135), w: .34, h: .15, s: 2, label: 'PLAY', color: '#5a0f12', ink: '#ff8d80', near: 9, fn: () => { G.sfx.whoosh(); R.home(); } })));
    this.show(); this.stale();
  }
  // the three monsters breathing on their stands
  async show() { try { this.pets = await Promise.all(STANDS.map(async ([x, y, f], i) => { const kind = Object.keys(BEASTS)[i], b = await this.R.body(kind); b.group.position.set(x + SIDE, .89, -y); b.group.rotation.y = (f + 90) * Math.PI / 180; b.group.visible = false; return { b, kind, s: { dt: 0, t: i * 7, speed: 0, turn: 0, walk: 0, mouth: 0, reach: 0, hide: 0, stun: 0, tired: 0, still: 0, dash: 0, notice: 0, scare: 0, look: V(0, 1, 4) } }; })); } catch (e) { console.warn(e); } }
  update(dt) {
    const { R } = this, S = R.S, t = Math.ceil(S.t), sum = [S.p, t, R.crowd.n, Math.round(R.chance * 10), R.runners.length, S.turned].join(); if (sum !== this.sum) { this.sum = sum; this.head?.redraw(); } this.n += dt; if (this.n > .5) { this.n = 0; const q = JSON.stringify([R.votes('map'), R.votes('mode'), R.crowd, S.p, !!this.target()]); if (q !== this.q) { this.q = q; this.stale(); } }
    const e = R.G.eye; for (const p of this.pets || []) { const o = p.b.group.position, d = Math.hypot(e.x - o.x, e.z - o.z), on = d < 15; p.b.group.visible = on; if (!on) continue; const s = p.s, near = d < 3.4 ? 1 : 0, k = 1 - Math.exp(-3 * dt); s.dt = dt; s.t += dt; s.notice += (near - s.notice) * k; s.mouth += ((R.beast === p.kind && near ? .6 : 0) - s.mouth) * k; s.look.copy(e).sub(o).applyAxisAngle(V(0, 1, 0), -p.b.group.rotation.y); p.b.update(s); }
  }
  hide() { for (const p of this.pets || []) p.b.group.visible = false; if (this.pic) this.pic.visible = false; }
  // ---- the clock
  clock(g) {
    const { R } = this, S = R.S, { n, bots } = R.crowd, c = R.chance, pct = (Number.isInteger(c) || c >= 10 ? Math.round(c) : c.toFixed(1)) + '% CHANCE TO BE THE MONSTER', all = Object.values(S.who).filter(w => !w.m || w.was).length, left = R.runners.length, more = S.p === 'hunt' || S.p === 'end';
    g.back('#0c0c0d', false, '#151518'); g.dots(6, 5, 458, '#e4e4e6'); g.box(4, 4, 462, 102, '#3a3a3e'); g.title('BE THE MONSTER', 235, 12, 1.9, INK, 'c');
    const what = { idle: 'VOTE FOR A MAP', map: 'VOTING ENDS IN', mode: 'PICK A MODE. ENDS IN', hunt: S.mode === 'shape' ? S.turned ? 'THE SHAPESHIFTER HAS TURNED' : 'ONE OF THEM IS THE SHAPESHIFTER' : S.mode === 'infect' ? 'THE INFECTION SPREADS' : MODES[S.mode].monsters > 1 ? 'THE MONSTERS ARE HUNTING' : 'THE MONSTER IS HUNTING', end: S.win === 'monster' ? 'THE MONSTER WINS' : 'THE GORILLAS WIN' }[S.p]; g.text(what, 235, 28, 1.5, INK, 'c');
    g.title(R.time(S.p === 'idle' ? 20 : S.t), 235, 43, 4.6, S.p === 'idle' ? '#9a9a9e' : INK, 'c');
    const ok = LIST.filter(k => n >= MODES[k].need).map(k => MODES[k].title); g.fit({ idle: 'TOUCH A MAP TO VOTE. THEN PICK THE MODE', map: 'TOUCH A MAP TO VOTE. THEN PICK THE MODE', mode: 'NEXT MAP: ' + MAPS[S.map][0] + '. PICK ' + (ok.length > 1 ? ok.slice(0, -1).join(', ') + ' OR ' : '') + ok.at(-1), hunt: left + ' OF ' + all + ' GORILLAS LEFT', end: S.win === 'monster' ? 'NOBODY GOT AWAY' : left + ' OF ' + all + ' GOT AWAY' }[S.p], 235, 80, 1.1, 440, INK, 'c');
    g.text(bots ? 'YOU AND ' + bots + ' BOT' + (bots > 1 ? 'S' : '') : 'PLAYERS IN THE ROOM: ' + n, 22, 93, 1.1, DIM); g.text(pct + (more ? ' NEXT ROUND' : ''), 448, 93, 1.1, INK, 'r');
  }
  // ---- the four cards under it: three maps and the list of modes, or the four modes
  card(g, i) {
    const { R } = this, S = R.S; if (S.p === 'mode') return this.mode(g, LIST[i]); if (i === 3) return this.modes(g); const id = i === 1 ? 'den' : null, M = id && MAPS[id], busy = S.p === 'hunt' || S.p === 'end', now = busy && S.map === id, mine = R.mine.r === S.r && R.mine.map === id && !!id, votes = R.votes('map')[id] || 0, ink = !M || busy && !now ? GREY : INK;
    g.back('#0b0b0c', false, '#161619'); g.box(4.5, 4.5, 159, 117, mine || now ? '#ffffff' : '#55555a', mine || now ? 2 : 1); g.title(M ? M[0] : 'NO MAP YET', 11, 11, 1.35, ink); if (M && !busy) g.text(votes + (votes === 1 ? ' VOTE' : ' VOTES'), 157, 12, .85, DIM, 'r');
    if (M) { g.c.globalAlpha = busy && !now ? .4 : 1; if (this.art.complete && this.art.naturalWidth) g.img(this.art, 10, 25, 148, 69); g.fill('#0000008c', 10, 25, 148, 69); g.fit('BE THE MONSTER', 84, 46, 1.05, 130, RED, 'c', true); g.fit(M[1], 84, 57, 1.9, 138, '#e9e4c8', 'c', true); g.c.globalAlpha = 1; for (let k = 0; k < votes; k++) g.fill('#d8d8dc', 12 + k * 7, 98, 5, 5); }
    else { g.fill('#000000', 10, 25, 148, 69); for (let k = 0; k < 40; k++) g.fill('#ffffff0c', 10 + (k * 37) % 146, 25 + (k * 23) % 67, 3, 1.5); g.text('?', 84, 44, 4.4, '#2c2c30', 'c', true); }
    g.fit(!M ? 'COMING LATER' : S.p === 'end' && now ? 'GAME OVER' : now ? 'PLAYING NOW' : busy ? '' : mine ? 'YOUR VOTE' : 'TOUCH TO VOTE', 84, 106, 1.2, 146, ink, 'c'); if (M && !busy) g.hit(4, 4, 160, 118, () => R.vote('map', id));
  }
  mode(g, k) {
    const { R } = this, S = R.S, M = MODES[k], can = R.crowd.n >= M.need, mine = R.mine.r === S.r && R.mine.mode === k, votes = R.votes('mode')[k] || 0, ink = can ? INK : GREY, red = can ? RED : '#7c1712', w = can ? '#f0f0f0' : '#77777b';
    g.back('#0b0b0c', false, '#161619'); g.box(4.5, 4.5, 159, 117, mine ? '#ffffff' : '#55555a', mine ? 2 : 1); g.title(M.title, 11, 11, 1.35, ink); if (can) g.text(votes + (votes === 1 ? ' VOTE' : ' VOTES'), 157, 12, .85, DIM, 'r');
    const row = { one: [[red, 1.8], [w, 1.15], [w, 1.15], [w, 1.15]], two: [[red, 1.6], [red, 1.6], [w, 1.1], [w, 1.1], [w, 1.1]], shape: [[w, 1.35], [w, 1.35], [red, 1.35], [w, 1.35]], infect: [[red, 1.8], [red, 1.15], [red, 1.15], [w, 1.15]] }[k]; row.forEach(([c, s], i) => ape(g, 84 + (i - (row.length - 1) / 2) * (row.length > 4 ? 28 : 33), 60, s, k === 'shape' && i === 2 ? w : c)); if (k === 'shape') { g.fill(red, 84 + .5 * 33 - 2.2, 60 - 13.8, 1.7, 1.7); g.fill(red, 84 + .5 * 33 + .6, 60 - 13.8, 1.7, 1.7); }
    M.say.forEach((t, i) => g.text(t, 84, 72 + i * 9, .9, can ? '#c9c9cc' : GREY, 'c')); for (let q = 0; q < votes; q++) g.fill('#d8d8dc', 12 + q * 7, 97, 5, 5); g.fit(!can ? 'NEEDS ' + M.need + ' PLAYERS' : mine ? 'YOUR VOTE' : 'TOUCH TO VOTE', 84, 106, 1.2, 146, ink, 'c'); g.hit(4, 4, 160, 118, () => R.vote('mode', k));
  }
  modes(g) { const S = this.R.S, busy = S.p === 'hunt' || S.p === 'end'; g.back('#0b0b0c', false, '#161619'); g.box(4.5, 4.5, 159, 117, busy ? '#ffffff' : '#55555a', busy ? 2 : 1); g.title('MODES', 11, 11, 1.35); LIST.forEach((k, i) => g.text(MODES[k].title, 84, 32 + i * 16, 1.3, !busy ? INK : S.mode === k ? '#ffffff' : GREY, 'c', busy && S.mode === k)); g.text(S.p === 'end' ? 'GAME OVER' : busy ? 'PLAYING NOW' : 'PICK AFTER THE MAP', 84, 106, 1.1, busy ? INK : DIM, 'c'); }
  // ---- the monster cam
  screen(g) { const on = !!this.target(); g.fill('#060607'); g.back('#0a0a0b', false, '#121214'); g.fill('#0f0f11', 5, 4, 280, 15); g.title('MONSTER CAM', 10, 8, 1.1); g.fill(on ? RED : '#55555a', 243, 8.5, 6, 6); g.text(on ? 'LIVE' : 'OFF AIR', 252, 8, on ? 1.1 : .75, on ? INK : DIM); if (!on) { g.text('NO SIGNAL', 145, 78, 2.6, '#8c8c91', 'c'); g.text(this.R.hunting ? 'LOOKING FOR THE MONSTER' : 'WAITING FOR THE HUNT', 145, 104, 1.2, '#6e6e73', 'c'); } }
  // whose eyes to look through: a friend who is the monster, a computer monster, or a bot that joined the hunt
  target() {
    const { R } = this; if (!R.hunting || !R.den.ready) return null; for (const [id, w] of Object.entries(R.S.who)) { if (!w.m || w.d) continue; const f = R.G.net.friends.get(id); if (f?.last && !f.away && areaOf(f.pos.x) === 'den') return { eye: f.eye, yaw: f.yaw + f.last.look.y, pitch: f.last.look.x, me: f }; }
    for (const n of R.wild || []) { const m = R.hunters()?.all?.list[n]; if (m?.enabled) return { eye: V(m.pos.x + 400, m.pos.y + m.info.face, m.pos.z), yaw: m.yaw, pitch: .08, body: m.body }; } for (const b of R.bots.values()) if ((b.beast || b.sly) && !b.out) return { eye: b.eye, yaw: b.yaw, pitch: .05, me: b }; return null;
  }
  film() {
    const { R } = this; if (!this.pic) return; const G = R.G, q = this.target(), e = G.eye, near = Math.hypot(e.x - SIDE - 9.6, e.z - 3) < 11 && e.z > -8.6; for (const f of G.net.friends.values()) f.watched = !!q && near; for (const b of R.bots.values()) b.watched = !!q && near; this.pic.visible = !!q && near && this.shot; if (!q || !near) { this.shot = this.shot && !!q; return; } if (++this.k % 5) return; this.k = 0;
    const C = this.film_, gl = G.renderer, d = V(Math.sin(q.yaw) * Math.cos(q.pitch), -Math.sin(q.pitch), Math.cos(q.yaw) * Math.cos(q.pitch)); C.position.copy(q.eye).addScaledVector(d, .12); C.lookAt(C.position.clone().add(d)); C.updateMatrixWorld(); const den = R.den, was = [], set = (o, v) => { if (o) { was.push([o, o.visible]); o.visible = v; } }, seen = p => areaOf(p.x) === 'den';
    set(den.group, true); set(R.lobby.group, false); set(this.pic, false); set(G.msg.p.mesh, false); set(R.note.p.mesh, false); set(G.avatar.model, false); for (const p of this.pets || []) set(p.b.group, false); for (const p of G.touch.list) if (areaOf(p.centre?.x ?? 0) !== 'den') set(p.mesh, false);
    for (const f of [...G.net.friends.values(), ...R.bots.values()]) { const on = seen(f.pos) && !f.away && !f.out; set(f.avatar.model, on && !f.beast); if (f.beast) set(f.beast.group, on && f !== q.me); set(f.tag, false); } if (q.body) set(q.body.group, false); const old = den.shown; den.update(C.position); const xr = gl.xr.enabled, to = gl.getRenderTarget(); gl.xr.enabled = false; gl.setRenderTarget(this.rt); gl.clear(); gl.render(G.scene, C); gl.setRenderTarget(to); gl.xr.enabled = xr; if (old) { den.shown = null; den.blocks.forEach(b => { b.visible = false; }); for (const i of old) den.blocks[i].visible = true; den.shown = old; } for (const [o, v] of was.reverse()) o.visible = v; this.shot = true;
  }
  k = 0;
  // ---- the cards in the red room
  monster(g, kind) { const { R } = this, [name, a, b] = BEASTS[kind], on = R.beast === kind; g.back('#0c0c0e', true, '#17171a'); g.title(name, 66, 14, 1.75, INK, 'c'); g.dots(8, 32, 116); g.text('PLAYABLE MONSTER:', 66, 40, .85, DIM, 'c'); [a, b].forEach((t, i) => g.fit(t, 66, 52 + i * 11, .9, 112, INK, 'c')); g.text('YOURS TO PLAY', 66, 78, .9, GOLD, 'c'); g.fill(on ? '#28f06e' : '#f4f4f4', 24, 96, 84, 24); g.fit(on ? 'PICKED' : 'PLAY AS', 66, 103, 1.5, 76, DARK, 'c', on); g.hit(10, 88, 112, 40, () => R.choose(kind)); }
  // ---- playing alone, and stopping a hunt with bots
  server(g) {
    const { R } = this, S = R.S, { bots, n } = R.crowd, alone = n - bots === 1; g.back('#0d0d0e', true, '#19191c'); g.title(alone ? 'PLAYING ALONE' : 'PLAYING TOGETHER', 86, 12, 1.4, INK, 'c');
    if (!alone) { g.text(n + ' GORILLAS IN THE LOBBY', 86, 42, 1, INK, 'c'); g.text('BOTS STAY HOME WHEN', 86, 60, .95, DIM, 'c'); g.text('FRIENDS ARE HERE', 86, 72, .95, DIM, 'c'); return; }
    if (S.solo && R.hunting) { g.text(R.runners.length + ' LEFT.  ' + R.time(S.t), 86, 42, 1.2, INK, 'c'); g.btn(26, 66, 120, 32, 'END THIS HUNT', () => R.stop(), { s: 1.2 }); return; }
    g.text('BOTS', 14, 38, 1.1, DIM); g.btn(62, 31, 28, 22, '-', () => { R.botCount = Math.max(1, R.botCount - 1); this.stale(); }, { s: 1.6 }); g.title(String(R.botCount), 107, 36, 1.6, INK, 'c'); g.btn(124, 31, 28, 22, '+', () => { R.botCount = Math.min(7, R.botCount + 1); this.stale(); }, { s: 1.6 }); g.text('I WANT TO BE', 86, 62, .95, DIM, 'c'); [['any', 'BY CHANCE'], ['monster', 'MONSTER'], ['runner', 'SURVIVOR']].forEach(([k, t], i) => g.btn(10 + i * 51.5, 74, 49, 24, t, () => { R.role = k; this.stale(); this.head.redraw(); }, { on: R.role === k, s: .8 })); g.text('FRIENDS JOIN FROM THE FRIENDS MENU', 86, 106, .68, DIM, 'c');
  }
  streaks(g) { const { R } = this, me = R.G.store.me, l = [{ n: R.G.net.myName, s: me.stats.streak, b: me.stats.best, me: 1 }, ...R.G.net.players.map(p => ({ n: p.name, s: p.stats.streak, b: p.stats.best }))].sort((a, b) => b.s - a.s || b.b - a.b).slice(0, 8); g.back('#0c0c0d', true); g.title('WIN STREAKS', 14, 14, 1.6); g.text('BEST', 182, 17, .85, DIM, 'r'); g.dots(10, 30, 176); l.forEach((p, i) => { const y = 38 + i * 11.5; g.text(i + 1, 14, y, .95, DIM); g.text(p.n, 30, y, .95, p.me ? '#ffffff' : '#c9c9cc', 'l', !!p.me); g.text(p.s, 146, y, 1, GOLD, 'r'); g.text(p.b, 182, y, 1, DIM, 'r'); }); g.text('WIN A HUNT TO KEEP IT GOING', 97, 134, .8, DIM, 'c'); }
}
