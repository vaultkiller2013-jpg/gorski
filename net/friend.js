// One friend in the room: their gorilla with clothes and name, the things they hold or threw, and the numbers for the leaderboard.
import * as T from 'three';
import { GorillaAvatar } from '../gorilla-avatar.js';
import { item, ITEMS, WEAR, SKINS, wearable } from '../play/models.js';
import { text, width } from '../play/font.js';
import { Track, toPose, unpack } from './pose.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), IDS = Object.keys(ITEMS), SLOTS = ['hat', 'face', 'neck', 'back'], STATS = ['distance', 'speed', 'height', 'punches', 'recycled', 'splash', 'brawl', 'monster', 'time', 'streak', 'best'];
export const THINGS = 24;                                      // how many of one player's things the others see
const has = (o, k) => typeof k === 'string' && Object.hasOwn(o, k), number = (v, most) => Number.isFinite(v) ? Math.min(most, Math.max(0, v)) : 0;
/** A copy of a gorilla with bones of its own. */
export function copyGorilla(model) {
  const m = model.clone(true), bone = {}; m.traverse(o => { if (o.isBone) bone[o.name] = o; });
  m.traverse(o => { if (o.isSkinnedMesh) { o.bind(new T.Skeleton(o.skeleton.bones.map(b => bone[b.name]), o.skeleton.boneInverses), o.bindMatrix); o.material = o.material.clone(); } }); return m;
}
/** Another player's card. Anything may arrive here, so only what the game knows is let through. Same shape as a saved player. */
export function readCard(d) {
  if (!d || typeof d !== 'object' || Array.isArray(d)) d = {}; const w = d.wear && typeof d.wear === 'object' ? d.wear : {}, s = d.stats && typeof d.stats === 'object' ? d.stats : {}, wear = { skin: has(SKINS, String(w.skin).slice(5)) ? String(w.skin) : 'skin_black' };
  for (const k of SLOTS) if (has(WEAR, w[k]) && WEAR[w[k]][1] === k) wear[k] = w[k];
  return { name: String(d.name ?? '').toUpperCase().replace(/[^ -Z]/g, '').trim().slice(0, 12) || 'GORILLA', wear, level: Math.max(1, Math.floor(number(d.level, 9999))), xp: number(d.xp, 1e7), own: d.vip === 1 ? { set_vip: 1 } : {}, stats: Object.fromEntries(STATS.map(k => [k, number(s[k], 1e9)])), version: String(d.version ?? '').replace(/[^\d.]/g, '').slice(0, 8), den: d.den === 1, hunted: d.hunted === 1 };
}
export class Friend {
  constructor(id, G, spare, ground) {
    Object.assign(this, { id, G, ground, card: readCard({}), known: false, track: new Track(), things: new Map(), worn: {}, pos: V(0, -99, 0), eye: V(0, -99, 0), size: 1, shown: false, shadeT: 0 });
    const m = copyGorilla(spare); this.avatar = new GorillaAvatar(m); m.visible = false; G.scene.add(m);
    const c = this.tagArt = document.createElement('canvas'); c.width = 384; c.height = 64; const t = this.tagTex = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; this.tag = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false })); this.tag.renderOrder = 27; this.tag.visible = false; G.scene.add(this.tag);
    this.shade = new T.Mesh(new T.PlaneGeometry(1.25, 1), new T.MeshBasicMaterial({ map: G.shadeArt, color: 0, transparent: true, opacity: .45, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); this.shade.rotation.order = 'YXZ'; this.shade.rotation.x = -Math.PI / 2; this.shade.visible = false; G.scene.add(this.shade);
    const f = this; this.target = { friend: id, radius: .27, get pos() { return [f.pos.x, f.pos.y + .5 * f.size, f.pos.z]; }, get off() { return !f.shown; }, hit: (dir, force) => this.onHit?.(dir, force) }; G.targets.push(this.target);
  }
  get name() { return this.card.name; }
  setCard(d) {
    this.card = readCard(d); this.known = true; const w = this.card.wear, A = this.avatar;
    for (const slot of SLOTS) { const id = w[slot] || null, old = this.worn[slot]; if (old?.id === id) continue; old?.g?.removeFromParent(); this.worn[slot] = { id }; if (!id) continue;
      const bone = slot === 'hat' || slot === 'face' ? 'head' : 'body', r = A.rest[bone], g = wearable(id); g.matrixAutoUpdate = false; g.matrix.compose(r.p, r.q, V(1, 1, 1)).invert(); g.traverse(q => { q.frustumCulled = false; }); A.bone[bone].add(g); this.worn[slot].g = g; }
    const s = w.skin.slice(5); if (s !== this.skin) { this.skin = s; const gold = s === 'gold', map = this.G.paint(s); A.model.traverse(q => { if (q.isSkinnedMesh) Object.assign(q.material, { map, roughness: gold ? .3 : .85, metalness: gold ? .35 : 0 }); }); }
    const n = this.card.name; if (n !== this.written) { this.written = n; const x = this.tagArt.getContext('2d'), k = 4, l = width(n, k, true) + 28; x.clearRect(0, 0, 384, 64); x.fillStyle = '#0b0b0cb0'; x.fillRect(192 - l / 2, 6, l, 52); text(x, n, 192, 18, k, '#ffffff', 'c', true); this.tagTex.needsUpdate = true; }
  }
  addPose(bytes, now) { const a = unpack(bytes); if (a) this.track.add(a, now); }
  // nine numbers for each thing: its key, which kind and whether it is in a hand, where it is and how it is turned
  setThings(bytes) {
    if (!(bytes instanceof Uint8Array) || bytes.byteLength % 36 || bytes.byteLength > THINGS * 36) return; const a = new Float32Array(bytes.slice().buffer), keep = new Set();
    for (let i = 0; i < a.length; i += 9) { const v = a.subarray(i, i + 9); if (![...v].every(n => Math.abs(n) < 1e7)) continue; const [key, code] = v, id = IDS[Math.floor(Math.abs(code) / 2)]; if (!id) continue; keep.add(key); let t = this.things.get(key); if (t && t.id !== id) { t.mesh.removeFromParent(); t = null; }
      if (!t) { t = { id, key, mesh: item(id), to: V(), q: new T.Quaternion(), r: ITEMS[id][3] }; t.mesh.position.set(v[2], v[3], v[4]); this.G.scene.add(t.mesh); this.things.set(key, t); }
      t.held = Math.abs(code) % 2 === 1; t.to.set(v[2], v[3], v[4]); t.q.set(v[5], v[6], v[7], v[8]).normalize(); if (t.mesh.position.distanceTo(t.to) > 4) t.mesh.position.copy(t.to); }
    for (const [key, t] of this.things) if (!keep.has(key)) { t.mesh.removeFromParent(); this.things.delete(key); }
  }
  /** here(position): whether that place is on the map being drawn. */
  update(dt, now, eye, here) { const a = this.track.get(now), fresh = a && now - this.track.at < 12; this.away = !fresh; if (fresh) this.show(toPose(a, dt), dt, eye, here); else this.hide(); this.shift(dt, here); }
  // beast: a monster's body to wear instead of the gorilla. suit: that body while it is still a secret. watched: keep it posed for a camera even when the player can not see it
  show(p, dt, eye, here) {
    this.last = p; this.size = p.scale; this.yaw = p.yaw; if (!this.held) { this.pos.set(...p.pos); this.eye.set(p.pos[0], p.pos[1] + .74 * p.scale, p.pos[2]); } const show = this.known && here(this.pos) && this.pos.distanceTo(eye) < 60 && !this.hidden;   // held: a monster has them and gore.js poses them
    if (show || this.watched) { if (!this.held) this.avatar.pose(p); (this.beast || this.suit)?.pose({ ...p, dt }); }
    this.shown = show; this.avatar.model.visible = show && !this.beast; if (this.beast) this.beast.group.visible = show; const d = eye.distanceTo(this.eye); this.tag.visible = show && d < 25 && !this.beast; if (this.tag.visible) { const k = this.size * Math.max(1, d / 5); this.tag.position.set(this.eye.x, this.eye.y + (this.card.wear.hat ? .56 : .36) * this.size, this.eye.z); this.tag.scale.set(.60 * k, .10 * k, 1); }
    this.shade.visible = show && d < 25; if (this.shade.visible) { this.shadeT -= dt; if (this.shadeT <= 0) { this.shadeT = .12; this.floor = this.ground([this.pos.x, this.pos.y, this.pos.z]); } this.shade.position.set(this.pos.x, this.floor + .02, this.pos.z); this.shade.rotation.y = this.yaw; this.shade.material.opacity = .45 * Math.min(1, Math.max(0, 1 - (this.pos.y - this.floor) / 1.6)); }
  }
  hide() { this.shown = this.avatar.model.visible = this.tag.visible = this.shade.visible = false; if (this.beast) this.beast.group.visible = false; }
  shift(dt, here) { const k = 1 - Math.exp(-16 * dt); for (const t of this.things.values()) { t.mesh.position.lerp(t.to, k); t.mesh.quaternion.slerp(t.q, k); t.mesh.visible = here(t.to); } }
  remove() { const G = this.G; for (const o of [this.avatar.model, this.tag, this.shade]) o.removeFromParent(); for (const t of this.things.values()) t.mesh.removeFromParent(); this.things.clear(); const i = G.targets.indexOf(this.target); if (i >= 0) G.targets.splice(i, 1);
    this.tagTex.dispose(); this.tag.material.dispose(); this.shade.geometry.dispose(); this.shade.material.dispose(); this.avatar.model.traverse(o => { if (o.isSkinnedMesh) { o.material.dispose(); o.skeleton.dispose(); } }); }
}
/** The things to show the others, as setThings reads them. */
export function packThings(list) { const a = []; for (const t of list) a.push(t.key, IDS.indexOf(t.id) * 2 + (t.held >= 0 ? 1 : 0), t.p.x, t.p.y, t.p.z, t.q.x, t.q.y, t.q.z, t.q.w); return new Float32Array(a); }
