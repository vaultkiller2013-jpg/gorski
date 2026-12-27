// Be the Monster: the votes, who gets to be the monster, the hunt itself and what happens after it.
//   const round = game.round = new Rounds(game, { lobby, move, den, hunters, spare, ground, probe, cell, open, home });   open() fetches the hunting ground, home() goes back to the first map
//   round.before(dt)  after the friends have moved, round.update(dt)  just before drawing
// One player's game keeps the time and the votes (the host). It sends the whole round, `S`, to the others every second. Everybody sends
// a small card about themselves: where they are, their votes, their monster and whether they were caught. Each player's own game says when
// they are caught. If the host goes away, the next player carries on from the last copy.
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Hybrid, PLAYER_SIZE } from '../monsters/bodies.js';
import { copyGorilla } from '../net/friend.js';
import { areaOf } from './lobby.js';
import { Bot } from './bots.js';
import { Boards } from './boards.js';
import { VOTE, PICK, AFTER, BEASTS, MAPS, MODES } from './modes.js';
import { Panel } from '../play/panels.js';
import { width } from '../play/font.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), pick = l => l[Math.floor(Math.random() * l.length)], AWAY = 400;
const idle = r => ({ r, p: 'idle', t: VOTE, map: 'den', mode: 'one', who: {}, win: '' });
const word = (v, o) => typeof v === 'string' && Object.hasOwn(o, v) ? v : null, num = (v, a, b, d = a) => Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d;
export class Rounds {
  constructor(G, o) {
    Object.assign(this, { G, S: idle(1), recs: new Map(), bots: new Map(), mine: {}, dead: false, begun: 0, host: null, sendT: 0, cardT: 0, heard: -1e9, quiet: 0, kills: 0, clock: 0, bodies: {}, forfeit: 0, botCount: 4, role: 'any' }, o);
    G.bots = this.bots; const R = G.net.room; R.on('round', (d, id) => this.hear(d, id)); R.on('mine', (d, id) => { this.recs.set(id, this.readMine(d)); this.boards?.stale(); });
    this.boards = new Boards(this); this.hud();
  }
  // ---- who is here
  get connected() { return this.G.net.on && this.G.net.friends.size > 0; }
  get uid() { return this.connected ? this.G.net.room.self : 'me'; }
  get live() { return !!this.begun; }                                    // this player is in the hunt right now, as runner or monster
  get hunting() { return this.S.p === 'hunt'; }
  get monster() { return this.live && !!this.mineNow?.m; }
  get mineNow() { return this.S.who[this.my]; }
  get aiRound() { return this.hunting && Object.entries(this.S.who).some(([id, w]) => w.bot && w.m && !w.was); }
  get people() { return [...this.G.net.friends.values()].filter(f => { const q = this.recs.get(f.id); return f.known && !f.away && q && (q.a === 'lobby' || q.in === this.S.r && ['hunt', 'end'].includes(this.S.p)); }); }
  /** Everybody the next hunt would take: this player, friends in the lobby, and bots when nobody else is here. */
  get crowd() { const n = this.people.length + 1; return n > 1 ? { n, bots: 0 } : { n: n + this.botCount, bots: this.botCount }; }
  get monsters() { const { n } = this.crowd, m = MODES[this.S.p === 'mode' || this.S.p === 'idle' || this.S.p === 'map' ? this.leading() || 'one' : this.S.mode]; return n >= m.need ? m.monsters : 1; }
  // the longer somebody has not been the monster, the better their chance
  get luck() { return 1 + Math.min(8, this.G.store.me.luck || 0) * .25; }
  /** This player's chance to be the monster, 0 to 100. */
  get chance() { const { n, bots } = this.crowd; if (bots && this.role !== 'any') return this.role === 'monster' ? 100 : 0; const l = this.luck, all = bots ? l + bots * 1.0 : l + this.people.reduce((q, f) => q + this.recs.get(f.id).l, 0), one = l / all; return 100 * (this.monsters === 1 ? one : Math.min(1, one * 2 * (1 - one / 2))); }
  get isHost() { return !this.connected || this.host === this.uid; }
  nameOf(id) { return id === this.my || id === 'me' ? this.G.net.myName : (this.bots.get(id) || this.G.net.friends.get(id))?.name || 'A GORILLA'; }
  get runners() { return Object.entries(this.S.who).filter(([, w]) => !w.m && !w.d); }
  // ---- votes. Each belongs to one round, so old ones never count
  votes(kind) { const c = {}, add = v => { if (v) c[v] = (c[v] || 0) + 1; }; if (this.mine.r === this.S.r) add(this.mine[kind]); for (const f of this.people) { const q = this.recs.get(f.id); if (q.r === this.S.r) add(q[kind]); } return c; }
  leading() { const c = this.votes('mode'), l = Object.keys(c); if (!l.length) return null; const top = Math.max(...Object.values(c)); return l.find(k => c[k] === top); }
  vote(kind, v) { const p = this.S.p, G = this.G; if (kind === 'map' ? p !== 'idle' && p !== 'map' : p !== 'mode') return; if (kind === 'mode' && this.crowd.n < MODES[v].need) { G.sfx.no(); return; } if (this.mine.r !== this.S.r) this.mine = { r: this.S.r }; this.mine[kind] = v; G.sfx.click(1.4); this.cardT = 0; this.boards.stale(); }
  choose(kind) { const G = this.G; G.store.me.beast = kind; G.store.change('beast'); G.sfx.coin(); G.say('YOU HUNT AS ' + BEASTS[kind][0]); this.cardT = 0; this.boards.stale(); }
  get beast() { return word(this.G.store.me.beast, BEASTS) || 'buzzjaw'; }
  // ---- messages
  card() { return { a: areaOf(this.at()[0]), r: this.mine.r === this.S.r ? this.S.r : 0, map: this.mine.map || '', mode: this.mine.mode || '', k: this.beast, in: this.live ? this.S.r : 0, d: this.dead ? this.S.r : 0, t: this.turned || 0, l: this.luck }; }
  at() { const e = this.G.vrOn && this.G.vr.eye; return e ? [e.x, e.y, e.z] : this.G.loco.pos; }
  readMine(d) { d = d && typeof d === 'object' ? d : {}; return { a: ['hub', 'lobby', 'den'].includes(d.a) ? d.a : 'hub', r: num(d.r, 0, 1e9), map: word(d.map, MAPS), mode: word(d.mode, MODES), k: word(d.k, BEASTS) || 'buzzjaw', in: num(d.in, 0, 1e9), d: num(d.d, 0, 1e9), t: num(d.t, 0, 1e9), l: num(d.l, 1, 3) }; }
  hear(d, id) {
    if (!d || typeof d !== 'object' || !['idle', 'map', 'mode', 'hunt', 'end'].includes(d.p)) return; const rank = s => s.p === 'hunt' ? 2 : s.p === 'end' ? 1.5 : s.p === 'idle' ? 0 : 1, busy = this.host === this.uid;
    if (this.S.solo && this.live) return;                                 // playing with bots: finish that first
    if (busy) { const a = rank(this.S), b = rank(d); if (a > b || a === b && this.uid < id) return; } else if (this.host && this.host !== id && this.G.net.friends.has(this.host) && this.clock - this.heard < 4) return;
    const who = {}; for (const [k, w] of Object.entries(d.who && typeof d.who === 'object' ? d.who : {}).slice(0, 12)) if (w && typeof w === 'object') who[k] = { m: w.m ? 1 : 0, d: num(w.d, 0, 2), k: word(w.k, BEASTS) || 'buzzjaw', s: num(w.s, 0, 999) };
    this.host = id; this.heard = this.clock; this.take({ r: num(d.r, 1, 1e9), p: d.p, t: num(d.t, 0, 999), map: word(d.map, MAPS) || 'den', mode: word(d.mode, MODES) || 'one', who, win: ['monster', 'runners'].includes(d.win) ? d.win : '', turned: d.turned ? 1 : 0 });
  }
  // a new state from here or from the host. Everything that has to happen once happens here
  take(n) {
    const o = this.S; this.S = n; if (o.r !== n.r || o.p !== n.p) { this.boards.stale(); this.G.sfx.click(1.2);
      if (n.p === 'hunt' && (n.who[this.uid] || n.who.me) && this.begun !== n.r && this.dead !== n.r) this.begin(); if (n.p === 'end' && o.p === 'hunt') this.finish(); if (n.p === 'idle' && this.live) this.quit(true); }
    const w = this.mineNow; if (this.live && w && w.m && !this.wearing) this.become(w.k);              // caught in an infection: back up as a monster
  }
  send(id) { const { r, p, t, map, mode, who, win, turned } = this.S; if (this.connected) this.G.net.room.send('round', { r, p, t: Math.round(t * 10) / 10, map, mode, who, win, turned: turned ? 1 : 0 }, id); this.sendT = 1; }
  change(p, t, more = {}) { this.take({ ...this.S, p, t, ...more }); this.send(); }
  // ---- the host's part
  lead(dt) {
    const S = this.S, inLobby = areaOf(this.at()[0]) === 'lobby', { n, bots } = this.crowd;
    if (S.p === 'idle') { if (inLobby && this.votes('map') && Object.keys(this.votes('map')).length) this.change('map', bots ? 5 : VOTE); }
    else if (S.p === 'map') { S.t -= dt; const c = this.votes('map'), all = Object.values(c).reduce((a, b) => a + b, 0); if (!all) return this.change('idle', VOTE); if (all >= this.people.length + (inLobby ? 1 : 0)) S.t = Math.min(S.t, 5); if (S.t <= 0) { const top = Math.max(...Object.values(c)); this.change('mode', PICK, { map: pick(Object.keys(c).filter(k => c[k] === top)) }); } }
    else if (S.p === 'mode') { S.t -= dt; const c = this.votes('mode'), l = Object.keys(c).filter(k => n >= MODES[k].need), all = Object.values(c).reduce((a, b) => a + b, 0); if (all && all >= this.people.length + (inLobby ? 1 : 0)) S.t = Math.min(S.t, 3); if (S.t <= 0) { const top = Math.max(0, ...l.map(k => c[k])); this.start(top ? pick(l.filter(k => c[k] === top)) : 'one'); } }
    else if (S.p === 'hunt') {
      S.t -= dt; const W = S.who; for (const id in W) { const w = W[id]; if (w.d || w.bot) continue; if (id === this.my) { if (this.dead === S.r) this.fall(id); continue; } const f = this.G.net.friends.get(id), q = this.recs.get(id); if (!f || f.away) { w.away = (w.away || 0) + dt; if (w.away > 5) w.d = 2; } else { w.away = 0; if (q?.d === S.r) this.fall(id); else if (S.t < MODES[S.mode].time - 20 && q && q.in !== S.r) w.d = 2; } }
      if (S.mode === 'shape' && !S.turned && (this.turned === S.r || Object.keys(W).some(id => this.recs.get(id)?.t === S.r))) { S.turned = 1; this.boards.stale(); this.send(); } const M = Object.values(W).filter(w => w.m && w.d !== 2), R = this.runners; if (!M.length || S.t <= 0) this.change('end', AFTER, { win: 'runners' }); else if (!R.length) this.change('end', AFTER, { win: 'monster' });
    } else if (S.p === 'end' && (S.t -= dt) <= 0) { this.change('idle', VOTE, { r: S.r + 1, who: {}, win: '', solo: 0 }); }
  }
  // somebody was caught. In an infection a runner becomes a hunter
  fall(id) { const w = this.S.who[id]; if (!w || w.d || w.m) return; if (this.S.mode === 'infect') { w.m = 1; w.was = 1; } else w.d = 1; this.boards.stale(); this.send(); this.take(this.S); }
  start(mode) {
    const who = {}, ids = [], inLobby = areaOf(this.at()[0]) === 'lobby', { bots } = this.crowd; if (inLobby) ids.push([this.uid, this.beast]); for (const f of this.people) ids.push([f.id, this.recs.get(f.id).k]); if (!inLobby && !ids.length) return this.change('idle', VOTE);
    for (let i = 0; i < bots; i++) ids.push(['bot' + (i + 1), pick(Object.keys(BEASTS)), 1]);
    for (const [id, k, bot] of ids) who[id] = { m: 0, d: 0, k, s: 0, ...(bot ? { bot: 1 } : {}) };
    let pool = ids.map(q => q[0]), need = Math.min(MODES[mode].monsters, pool.length - 1); const mark = id => { who[id].m = 1; pool = pool.filter(q => q !== id); need--; };
    if (bots && this.role === 'monster') mark(this.uid); if (bots && this.role === 'runner') pool = pool.filter(q => q !== this.uid); const lucky = id => id === this.uid ? this.luck : this.recs.get(id)?.l || 1; while (need > 0) { let x = Math.random() * pool.reduce((q, id) => q + lucky(id), 0); mark(pool.find(id => (x -= lucky(id)) <= 0) || pool[0]); }
    // two computer monsters must not be the same one, there is only one of each
    const used = new Set(); for (const w of Object.values(who)) if (w.bot && w.m) { if (used.has(w.k)) w.k = Object.keys(BEASTS).find(k => !used.has(k)); used.add(w.k); }
    const spots = this.spots(ids.length); ids.forEach(([id], i) => { who[id].s = spots[i]; }); this.change('hunt', MODES[mode].time, { who, mode, solo: bots ? 1 : 0, turned: 0 });
  }
  // different places to start, spread over the map
  get places() { return this.hunters()?.rooms || []; }
  spots(n) { const l = [...Array(24).keys()], out = []; while (out.length < n && l.length) out.push(l.splice(Math.floor(Math.random() * l.length), 1)[0]); while (out.length < n) out.push(0); return out; }
  // ---- this player's part
  async begin() {
    const G = this.G, S = this.S, r = S.r; this.my = S.who[this.uid] ? this.uid : 'me'; this.begun = r; this.dead = false; this.kills = 0; this.forfeit = 0; this.settled = 0; const w = this.mineNow; G.gore?.reset?.(); G.powers.reset(); G.powers.open = false; G.powers.repaint(); for (const i of [0, 1]) if (G.things.held[i]) G.things.drop(i, V());
    G.store.me.luck = w.m ? 0 : Math.min(8, (G.store.me.luck || 0) + 1); G.store.change('luck'); this.turned = 0; const long = this.time(S.t) + ' LEFT IN THE HUNT'; this.tell(w.m ? S.mode === 'shape' ? 'YOU ARE THE SHAPESHIFTER' : 'YOU ARE THE MONSTER' : 'YOU ARE THE SURVIVOR', w.m ? '#ff4038' : '#3f9bff', 9, S.mode === 'shape' ? (w.m ? 'GRAB SOMEBODY TO TURN.  ' : 'ONE OF YOU IS THE SHAPESHIFTER.  ') + long : long);
    try { await this.open(); } catch (e) { console.warn(e); G.say('THE MAP DID NOT LOAD', 5); this.quit(); return; } if (this.begun !== r || this.S.r !== r || this.S.p !== 'hunt') return;
    const p = this.places, home = this.den.places.Backrooms, s = p[w.s % p.length]; if (w.m || !s) this.move(home.pos, home.yaw); else this.move([s[0] + AWAY, 0, s[1]], Math.random() * 6.28); if (w.m) this.become(w.k); this.settled = 1; G.sfx.whoosh();
    if (S.solo) this.fill(); this.cardT = 0;
  }
  // bodies are fetched once and copied for each monster
  async body(kind) { const g = await (this.bodies[kind] ??= new GLTFLoader().loadAsync(new URL('../monsters/' + kind + '.glb', import.meta.url).href)), b = new Hybrid({ scene: copyGorilla(g.scene) }, null, kind); b.kind = kind; this.G.scene.add(b.group); return b; }
  preload() { return Promise.all(Object.keys(BEASTS).map(k => this.bodies[k] ??= new GLTFLoader().loadAsync(new URL('../monsters/' + k + '.glb', import.meta.url).href))); }
  async become(kind) { if (this.wearing) return; this.wearing = kind; const r = this.S.r, G = this.G, late = this.S.p === 'hunt' && this.S.t < MODES[this.S.mode].time - 12; this.dead = false; if (late) { const h = this.den.places.Backrooms; this.move(h.pos, h.yaw); this.tell('NOW YOU HUNT TOO', '#ff4038', 5); } const b = await this.body(kind); if (this.wearing !== kind || this.S.r !== r) { b.group.removeFromParent(); return; } this.suit = b; this.shy = this.S.mode === 'shape' ? 1 : 0; G.powers.setSize(this.shy ? 1 : PLAYER_SIZE); G.gore?.monster('me', { name: kind, body: b, ...(this.shy ? { hidden: true } : {}) }); }
  undress() { this.wearing = null; const b = this.suit; this.suit = null; if (!b) return; this.G.gore?.monster('me', null); b.group.removeFromParent(); this.G.avatar.model.visible = true; this.G.powers.setSize(1); }
  // shapeshifter: a plain gorilla until the first grab, then the monster for the rest of the hunt
  reveal(id) { const f = this.G.net.friends.get(id); if (f?.suit && !f.beast) this.turnFriend(id, f); if (!this.shy || !this.suit || id !== 'me' && id !== this.my) return; this.shy = 0; this.turned = this.S.r; this.cardT = 0; const G = this.G; G.powers.setSize(PLAYER_SIZE); G.gore?.monster('me', { name: this.suit.kind, body: this.suit }); G.sfx.whoosh(); this.tell('YOU HAVE TURNED', '#ff4038', 4); }
  /** Out of the hunt: back to a plain gorilla in the lobby. */
  quit(stay) { const was = this.live; this.begun = 0; this.undress(); this.empty(); this.G.gore?.reset?.(); if (was && !stay || areaOf(this.at()[0]) === 'den') this.enter(); this.cardT = 0; this.hunters()?.show(areaOf(this.at()[0]) === 'den'); this.boards.stale(); }
  // on a screen the mod menu would cover the boards, so it stays away until the Menu button brings it back
  async enter() { const G = this.G; if (!this.lobby.ready) G.say('OPENING THE LOBBY', 20); try { await this.lobby.load(); } catch (e) { console.warn(e); G.say('THE LOBBY DID NOT LOAD. TRY AGAIN', 5); return; } this.boards.build(); G.powers.open = G.vrOn; this.move(this.lobby.spawn.pos, this.lobby.spawn.yaw); G.say(this.hunting ? 'A HUNT IS ON. SEE THE CAM' : 'TOUCH A MAP TO VOTE', 5); this.open().catch(e => console.warn(e)); this.preload().catch(e => console.warn(e)); this.cardT = 0; }
  // ---- being caught
  onDeath({ victim, by }) {
    if (!this.hunting) return areaOf(this.at()[0]) === 'lobby'; const G = this.G, me = victim === 'me' || victim === this.my, id = me ? this.my : victim, w = this.S.who[id]; if (!w || w.d || w.m) return false; const mine = by === 'me' || by === this.my;
    if (mine && this.live) { this.kills++; const s = G.store.me.stats; if (this.kills > s.monster) G.stat('monster', this.kills); G.earn({ xp: 20, coins: 60 }); G.did('monster', this.kills); G.sfx.coin(); }
    const left = this.runners.filter(([q]) => q !== id).length, tail = left ? '  ' + left + ' LEFT' : ''; this.tell(me ? 'YOU WERE CAUGHT' : this.nameOf(id) + ' WAS CAUGHT', me || !this.monster ? '#ff4038' : '#28f06e', 4, me ? '' : tail.trim());
    this.hunters()?.all?.list[by]?.home(this.hunters().all.me); if (w.bot) { const b = this.bots.get(id); if (b) { b.out = true; b.hide(); } if (this.isHost) this.fall(id); if (this.S.mode === 'infect' && b) this.rise(b, w.k); }
    if (me && this.dead !== this.S.r) { this.dead = this.S.r; this.cardT = 0; if (this.isHost) this.fall(id); if (this.S.mode !== 'infect') { this.begun = 0; this.enter(); } }
    return true;
  }
  async rise(b, kind) { const r = this.S.r, body = await this.body(kind); if (this.S.r !== r || !this.bots.has(b.id)) { body.group.removeFromParent(); return; } b.beast = body; b.scale = PLAYER_SIZE; b.out = false; b.prey = null; }
  finish() {
    const S = this.S, G = this.G, w = S.who[this.my], won = w && (w.m && !w.was ? S.win === 'monster' : !w.m && !w.d && S.win === 'runners'), was = this.live || this.dead === S.r; if (!w || !was) return; const s = G.store.me.stats, free = this.runners.length;
    if (won) { s.streak++; s.best = Math.max(s.best, s.streak); G.earn({ xp: 40, coins: 150 }); G.sfx.win(); } else { s.streak = 0; } G.store.change('stats'); this.tell(S.win === 'monster' ? 'THE MONSTER GOT EVERYONE' : free ? free + (free > 1 ? ' GORILLAS GOT AWAY' : ' GORILLA GOT AWAY') : 'THE HUNT IS OVER', won ? '#28f06e' : '#ff4038', 6, won ? 'YOU WIN  +150 COINS' : w.m && !w.was ? 'YOU CAUGHT ' + this.kills : 'BETTER LUCK NEXT TIME');
    const r = S.r; setTimeout(() => { if (this.begun === r) this.quit(); else this.empty(); }, 5200);
  }
  /** Stop a hunt with bots early. */
  stop() { if (this.S.solo && this.hunting) this.change('end', 2, { win: this.runners.length ? 'runners' : 'monster' }); }
  // ---- bots
  fill() {
    this.empty(); const G = this.G, all = this.hunters().all, nav = all.nav, ok = i => nav.room[i] >= 2, P = this.places; let i = 0;
    for (const [id, w] of Object.entries(this.S.who)) { if (!w.bot || w.m && this.S.mode !== 'shape') continue; const b = new Bot(+id.slice(3) - 1, G, this.spare, this.ground, { nav, cell: this.cell, probe: this.probe, away0: AWAY, spots: P }); const s = P[w.s % P.length]; b.stand(nav.near(s[0], s[1], ok)); if (w.m) b.sly = w.k; this.bots.set(id, b); i++; }
    // a computer monster hunts through the whole map, and nowhere is safe
    const kinds = Object.values(this.S.who).filter(w => w.bot && w.m).map(w => w.k); this.wild = this.S.mode === 'shape' ? [] : kinds; this.zoned ??= { of: all.zoneOf, z: Object.fromEntries(all.names.map(n => [n, [all.list[n].info.zones, all.list[n].info.spots]])) };
    if (this.wide = kinds.length > 0) { this.hunters().open = true; all.zoneOf = x => x < -200 ? 0 : 1; all.follow?.(null); all.calm = 8; for (const n of all.names) { Object.assign(all.list[n].info, { zones: [0, 1, 2, 3], spots: P }); all.on(n, false); if (this.wild.includes(n)) all.on(n, true); } }
  }
  empty() { for (const b of this.bots.values()) { b.beast?.group.removeFromParent(); b.remove(); } this.bots.clear(); const all = this.hunters()?.all; if (this.zoned && all) { all.zoneOf = this.zoned.of; for (const n of all.names) [all.list[n].info.zones, all.list[n].info.spots] = this.zoned.z[n]; if (this.wide) { this.wide = false; all.others = []; all.all(false); this.hunters().show(areaOf(this.at()[0]) === 'den' && !this.live); } this.wild = []; } }
  // the shapeshifter has got close enough to somebody: the gorilla goes and the monster stands in its place
  unmask(b) { const all = this.hunters().all, m = all.list[b.sly]; b.out = true; b.hide(); all.on(b.sly, true); m.stand([b.x, b.z]); m.yaw = b.yaw; m.s.hide = 0; m.go('notice', .9); all.calm = 0; this.wild = [b.sly]; b.sly = null; this.S.turned = 1; this.G.sfx.whoosh(); this.boards.stale(); this.tell('THE SHAPESHIFTER HAS TURNED', '#ff4038', 5, 'IT WAS ' + b.name); }
  // the computer monsters take the bots too, and every so often they pick up the trail of whoever is closest
  wildUpdate(dt) {
    const all = this.hunters()?.all; if (!all || !this.wild?.length) return; const free = [...this.bots.values()].filter(b => !b.out && !b.held && !b.beast && !b.sly); all.others = free.map(b => ({ id: b.id, eye: V(b.x, b.y + .74, b.z) }));
    for (const n of this.wild) { const m = all.list[n]; if (!m) continue; m.nose = (m.nose ?? 6) - dt; if (m.nose <= 0 && ['rest', 'roam'].includes(m.state) && this.hunting) { m.nose = 14; const l = free.map(q => [q.x, q.z]); if (this.live && !this.monster) { const p = this.at(); l.push([p[0] - AWAY, p[2]]); } const far = q => Math.hypot(q[0] - m.pos.x, q[1] - m.pos.z), q = l.sort((a, b) => far(a) - far(b))[0]; if (q) { m.go('roam', 40); m.field.goal = -1; m.field.busy = false; m.field.aim(all.nav.near(q[0], q[1], m.ok)); } } if (m.state !== 'chase' || this.S.t > MODES[this.S.mode].time - 8) continue; const b = free.find(q => !q.held && Math.hypot(q.x - m.pos.x, q.z - m.pos.z) < m.info.grab); if (b) this.strike(b, n); }
  }
  // the gore does the ripping for the computer monsters. A bot that joined the hunt just bursts who it catches
  strike(b, by) { if (this.G.gore.take(b.id, by) || b.held) return; this.G.things.burst(b.eye, ['#a3101a', '#7c0c12', '#c3121b'], 50, 3.2, { up: 1.4, life: 1.1, g: 6 }); this.G.sfx.crunch(this.G.eye.distanceTo(b.eye)); this.onDeath({ victim: b.id, by, how: 'half' }); }
  /** Whether that body may be grabbed by a monster. */
  canGrab(id) { if (!this.hunting) return !this.live && areaOf(this.at()[0]) === 'den'; const w = this.S.who[id === 'me' ? this.my : id]; return !!w && !w.m && !w.d && !(id === 'me' && this.dead === this.S.r); }
  // the monsters everybody else should see
  dressFriends() {
    for (const [id, f] of this.G.net.friends) { const w = this.hunting ? this.S.who[id] : null, want = w && w.m && !w.d && this.S.p === 'hunt' ? w.k : null; if (want === (f.beastKind || null)) continue;
      f.beastKind = want; if (f.suit) { f.suit.group.removeFromParent(); f.suit = f.beast = null; this.G.gore?.monster(id, null); } if (want) this.body(want).then(b => { if (f.beastKind !== want || !this.G.net.friends.has(id)) { b.group.removeFromParent(); return; } f.suit = b; b.group.visible = false; const shy = this.S.mode === 'shape'; if (!shy) f.beast = b; this.G.gore?.monster(id, { name: want, body: b, ...(shy ? { hidden: true } : {}) }); }).catch(e => { f.beastKind = null; console.warn(e); }); }
    if (this.S.mode === 'shape') for (const [id, f] of this.G.net.friends) if (f.suit && !f.beast && this.recs.get(id)?.t === this.S.r) this.turnFriend(id, f);
  }
  turnFriend(id, f) { f.beast = f.suit; this.G.gore?.monster(id, { name: f.suit.kind, body: f.suit }); this.tell('THE SHAPESHIFTER HAS TURNED', '#ff4038', 4); }
  // ---- each frame
  before(dt) {
    this.clock += dt; const G = this.G, S = this.S;
    if (this.connected) { const near = id => { const a = this.recs.get(id)?.a, f = G.net.friends.get(id); return f && !f.away && (a === 'lobby' || this.recs.get(id)?.in === S.r); };
      if (this.host !== this.uid && !(this.host && G.net.friends.has(this.host) && this.clock - this.heard < 4)) { this.quiet += dt; if (this.quiet > 2.5) { const l = [...G.net.friends.keys()].filter(near).concat(areaOf(this.at()[0]) !== 'hub' || this.live ? [this.uid] : []).sort(); if (l[0] === this.uid) { this.host = this.uid; this.quiet = 0; this.send(); } } } else this.quiet = 0;
      if (this.host === this.uid && !this.live && areaOf(this.at()[0]) === 'hub' && S.p !== 'hunt') { this.host = null; this.quiet = 0; if (S.p !== 'idle') this.S = idle(S.r); }
      if ((this.cardT -= dt) <= 0) { this.cardT = 1.5; G.net.room.send('mine', this.card()); } if (this.host === this.uid && (this.sendT -= dt) <= 0) this.send(); for (const id of this.recs.keys()) if (!G.net.friends.has(id)) this.recs.delete(id);
    } else { this.host = null; this.cardT = 0; }
    if (this.isHost) this.lead(dt); else if (S.p !== 'idle') S.t = Math.max(0, S.t - dt);
    const solo = [...this.bots.values()], M = []; if (this.monster) { const p = this.at(); M.push({ x: p[0] - AWAY, y: p[1], z: p[2] }); } for (const n of this.wild || []) { const m = this.hunters()?.all?.list[n]; if (m) M.push(m.pos); } for (const b of solo) if (b.beast && !b.out) M.push(b);
    const R = solo.filter(b => !b.beast && !b.sly && !b.out && !b.held); if (this.live && !this.monster && this.settled && this.dead !== S.r && !G.gore.held) { const p = this.at(), y = G.vrOn ? .74 : 0; R.push({ x: p[0] - AWAY, y: p[1] - y, z: p[2], me: true }); } if (this.hunting || S.p === 'end') for (const b of solo) { if (b.held) continue; if (!b.out && this.hunting) { b.think(dt, M, R); const q = b.prey; b.prey = null; if (q && b.sly) { if (S.t < MODES[S.mode].time - 15) this.unmask(b); } else if (q?.me) this.onDeath({ victim: 'me', by: b.id }); else if (q && !q.out && !q.held) this.strike(q, b.id); } b.update(dt, 0, G.eye, p => areaOf(p.x) === areaOf(this.at()[0])); }
    this.wildUpdate(dt); if (this.connected) this.dressFriends();
    // walking out of the map gives up
    if (this.live && this.settled && this.hunting && this.dead !== S.r) { if (areaOf(this.at()[0]) !== 'den') { if ((this.forfeit += dt) > .5) { const w = this.mineNow; if (this.isHost && w) { w.d = 2; } G.say('YOU LEFT THE HUNT', 3); this.quit(true); } } else this.forfeit = 0; }
    if (this.live && this.hunting) { const t = Math.ceil(S.t); if (t !== this.tock) { this.tock = t; if (t % 30 === 0 && t && t < MODES[S.mode].time) this.tell(this.time(t), '#f0f0f0', 3, 'LEFT IN THE HUNT'); if (t <= 10 && t > 0) { this.tell(String(t), t <= 3 ? '#ff4038' : '#f0f0f0', 1.2, 'SECONDS LEFT'); G.sfx.click(1.3); } } }
    this.lobby.group.visible = areaOf(this.at()[0]) === 'lobby'; if (this.lobby.group.visible) this.boards.update(dt);
  }
  update(dt) {
    const G = this.G, a = G.avatar, b = this.suit; if (b) { const on = !this.shy, seen = G.vrOn || a.model.visible; if (on && a.last) { const held = G.vrOn ? Math.max(...G.hands.map(h => +h.trigger)) : 0; this.rev = (this.rev || 0) + (Math.max(.12, held) - (this.rev || 0)) * Math.min(1, dt * 6); b.pose({ ...a.last, dt, power: this.rev, mouth: this.roar > 0 ? 1 : held * .4 }); this.roar = Math.max(0, (this.roar || 0) - dt); } b.group.visible = on && seen; if (on) a.model.visible = false; }
    this.showHud(dt); if (this.lobby.group.visible) this.boards.film(dt);
  }
  // ---- the words in front of the player: what they are and how long the hunt still takes
  hud() { const h = this.note = { a: '', b: '', c: '#fff', t: 0 }; h.p = new Note(this); }
  tell(a, c = '#f0f0f0', t = 4, b = null) { Object.assign(this.note, { a, b, c, t, all: t }); this.note.p.redraw(); }
  showHud(dt) { const h = this.note, G = this.G; h.t -= dt; const m = h.p.mesh; m.visible = h.t > 0; if (!m.visible) return; const line = h.b || ''; if (line !== h.line) { h.line = line; h.p.redraw(); } if (h.p.dirty) h.p.render(); m.material.opacity = Math.min(1, h.t * 1.5);
    const c = G.cam, q = c.getWorldQuaternion(new T.Quaternion()), e = c.getWorldPosition(V()), s = G.vrOn ? G.powers.size : Math.min(1, c.aspect * 1.8), to = V(0, G.vrOn ? -.26 : .2, -1).applyQuaternion(q).multiplyScalar(G.vrOn ? s : 1); h.at ??= to.clone(); if (h.size !== s) { h.size = s; h.at.copy(to); } h.at.lerp(to, G.vrOn ? 1 - Math.exp(-7 * dt) : 1); const p = e.clone().add(h.at), z = e.clone().sub(p).normalize(), x = V(0, 1, 0).applyQuaternion(q).cross(z).normalize(), y = z.clone().cross(x); h.p.place(new T.Matrix4().makeBasis(x, y, z).scale(V(s, s, s)).setPosition(p)); }
  time(t) { t = Math.max(0, Math.ceil(t - .001)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); }
}
class Note extends Panel {
  constructor(R) { super({ w: .60, h: .145, uw: 300, uh: 72, detail: 3, alpha: true, lift: 0, paint: g => { const h = R.note, a = Math.min(2, 270 / width(h.a, 1, true)), b = h.line || '', z = Math.min(1.35, 270 / width(b || ' ', 1)), w = Math.max(width(h.a, a, true), width(b, z)) + 28; g.fill('#0b0b0cb8', 150 - w / 2, 3, w, b ? 66 : 40); g.title(h.a, 150, 23 - 3.5 * a, a, h.c, 'c'); if (b) g.text(b, 150, 47, z, '#d4d4d8', 'c'); } }); const m = this.mesh; m.renderOrder = 41; m.material.depthTest = false; m.material.fog = false; m.visible = false; R.G.scene.add(m); }
}
