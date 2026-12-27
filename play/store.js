// Everything the game remembers, kept in this browser only. Each name on the leaderboard is one player with their own save.
const KEY = 'gorski-save-1';
export const FRESH = () => ({ name: 'GORILLA', color: '#d8202c', coins: 3750, bolts: 250, xp: 0, level: 1, own: { skin_black: 1 }, wear: { skin: 'skin_black' }, outfits: [], menus: { tp: { own: 1, on: 1 } }, stash: [], rewards: {}, rate: 0, votes: {}, gift: '', house: '', beast: 'buzzjaw', quests: { day: '', ids: [], n: {}, paid: {} },
  stats: { distance: 0, speed: 0, height: 0, punches: 0, recycled: 0, splash: 0, brawl: 0, monster: 0, time: 0, streak: 0, best: 0 }, set: { turn: 45, sound: 1, music: 1 } });
const merge = (a, b) => { for (const k in a) if (b[k] === undefined || b[k] === null) b[k] = a[k]; else if (a[k] && typeof a[k] === 'object' && !Array.isArray(a[k]) && typeof b[k] === 'object') merge(a[k], b[k]); return b; };
export const need = level => 100 + level * 60;                      // XP from this level to the next
export const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
export class Store {
  constructor() { let d; try { d = JSON.parse(localStorage.getItem(KEY)); } catch {} if (!d || !Array.isArray(d.players) || !d.players.length) d = { cur: 0, players: [FRESH()] }; d.players = d.players.map(p => merge(FRESH(), p)); d.cur = Math.min(d.players.length - 1, Math.max(0, d.cur | 0)); this.d = d; this.listeners = []; this.stale = false; this.t = 0;
    const flush = () => this.flush(); addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => document.hidden && flush()); }
  get me() { return this.d.players[this.d.cur]; }
  get players() { return this.d.players; }
  on(fn) { this.listeners.push(fn); }
  // what: a word for which screens to repaint
  change(what = 'all') { this.stale = true; this.listeners.forEach(f => f(what)); }
  tick(dt) { this.t += dt; if (this.t > 4) { this.t = 0; if (this.stale) this.flush(); } }
  flush() { try { localStorage.setItem(KEY, JSON.stringify(this.d)); this.stale = false; } catch {} }
  add(name) { if (this.d.players.length >= 12) return false; this.d.players.push(merge(FRESH(), { name })); this.d.cur = this.d.players.length - 1; this.change('player'); return true; }
  pick(i) { if (this.d.players[i]) { this.d.cur = i; this.change('player'); } }
  drop(i) { if (this.d.players.length < 2) return; const me = this.me; this.d.players.splice(i, 1); this.d.cur = Math.max(0, this.d.players.indexOf(me)); this.change('player'); }
}
