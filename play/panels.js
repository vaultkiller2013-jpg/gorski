// Touch screens. Finds the blank boards in the map by their place in the shared picture, lays a sharp canvas over each one,
// and turns fingertips, a pointed trigger pull or a mouse click into presses, holds and slides.
import * as T from 'three';
import { text, width } from './font.js';
export const INK = '#f0f0f0', DIM = '#97979b', DARK = '#0d0d0e', GOLD = '#ffb028', GREEN = '#28f06e', LINE = '#4a4a4d';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), DETAIL = 3;
// Every flat board of the map: { name: [{ m: Matrix4 (centre, facing +Z), w, h }, ...] } in metres
export function findBoards(root, rects, size = 2048) {
  const out = {}; root.updateMatrixWorld(true);
  root.traverse(o => {
    if (!o.isMesh || o.material.name !== 'Gorski_screen') return; const p = o.geometry.attributes.position, uv = o.geometry.attributes.uv, ix = o.geometry.index;
    for (let i = 0; i + 5 < ix.count; i += 6) {
      const id = [...new Set([0, 1, 2, 3, 4, 5].map(k => ix.getX(i + k)))]; if (id.length !== 4) continue;
      const u = id.reduce((s, k) => s + uv.getX(k), 0) / 4 * size, v = id.reduce((s, k) => s + uv.getY(k), 0) / 4 * size;
      for (const name in rects) { const [x, y, w, h] = rects[name]; if (u < x || u > x + w || v < y || v > y + h) continue;
        const at = (a, b) => { let best = id[0], d = 1e9; for (const k of id) { const q = Math.hypot(uv.getX(k) * size - a, uv.getY(k) * size - b); if (q < d) { d = q; best = k; } } return V().fromBufferAttribute(p, best).applyMatrix4(o.matrixWorld); };
        const bl = at(x, y + h), br = at(x + w, y + h), tl = at(x, y), X = br.clone().sub(bl), Y = tl.clone().sub(bl), W = X.length(), H = Y.length(), Z = V().crossVectors(X, Y).normalize();
        (out[name] ??= []).push({ m: new T.Matrix4().makeBasis(X.normalize(), Y.normalize(), Z).setPosition(bl.addScaledVector(X, W / 2).addScaledVector(Y, H / 2)), w: W, h: H }); break; }
    }
  });
  return out;
}
// What a screen draws with. Buttons register the area that answers to touch.
class Pen {
  constructor(p) { this.p = p; this.c = p.ctx; this.w = p.uw; this.h = p.uh; }
  text(t, x, y, s = 1, color = INK, a = 'l', bold = false) { text(this.c, t, x, y, s, color, a, bold); }
  title(t, x, y, s, color = INK, a = 'l') { text(this.c, t, x, y, s, color, a, true); }
  fit(t, x, y, s, max, color = INK, a = 'c', bold = false) { const w = width(t, s, bold); text(this.c, t, x, y + (w > max ? s * 3.5 * (1 - max / w) : 0), w > max ? s * max / w : s, color, a, bold); }
  fill(color, x = 0, y = 0, w = this.w, h = this.h) { this.c.fillStyle = color; this.c.fillRect(x, y, w, h); }
  box(x, y, w, h, color = INK, t = 1) { this.c.strokeStyle = color; this.c.lineWidth = t; this.c.strokeRect(x, y, w, h); }
  line(x, y, w, color = LINE, t = 1) { this.fill(color, x, y, w, t); }
  dots(x, y, w, color = '#c9c9cc') { this.c.fillStyle = color; for (let i = 0; i < w; i += 5) this.c.fillRect(x + i, y, 2.6, 1.3); }
  back(color = DARK, frame = true, glow = '#1b1b1e', left = 6) { const g = this.c.createRadialGradient(this.w / 2, this.h / 2, 0, this.w / 2, this.h / 2, Math.max(this.w, this.h) * .62); g.addColorStop(0, glow); g.addColorStop(1, color); this.fill(g);
    if (frame) { const e = 6, c = '#e4e4e6'; this.dots(left, e, this.w - left - e, c); this.dots(left, this.h - e - 1.3, this.w - left - e, c); this.c.fillStyle = c; for (let i = 0; i < this.h - 2 * e; i += 5) { this.c.fillRect(left, e + i, 1.3, 2.6); this.c.fillRect(this.w - e - 1.3, e + i, 1.3, 2.6); } } }
  img(i, x, y, w, h) { if (i) this.c.drawImage(i, x, y, w, h); }
  hit(x, y, w, h, fn, o = {}) { this.p.hits.push({ x, y, w, h, fn, type: 'tap', ...o }); }
  btn(x, y, w, h, label, fn, { on = false, s = 1, color = INK, off = false, ink = DARK, bg, ...o } = {}) {
    if (bg) this.fill(bg, x, y, w, h); if (on) this.fill(color, x, y, w, h); this.box(x + .5, y + .5, w - 1, h - 1, off ? '#555' : color); this.box(x + 3, y + 3, w - 6, h - 6, on ? ink + '55' : (off ? '#55555555' : color + '55'), .7);
    this.fit(label, x + w / 2, y + h / 2 - 3.5 * s, s, w - 12, off ? '#77777a' : on ? ink : color, 'c', on); if (fn && !off) this.hit(x, y, w, h, fn, o); }
  hold(x, y, w, h, label, fn, { s = 2, note = 'HOLD', off = false, time = .8, color = INK } = {}) {
    this.box(x + .5, y + .5, w - 1, h - 1, off ? '#555' : color, 1.2); this.box(x + 4, y + 4, w - 8, h - 8, off ? '#444' : '#8a8a8e', .7);
    this.fit(label, x + w / 2, y + h / 2 - (note ? 5.5 : 3.5) * s, s, w - 16, off ? '#6d6d70' : color, 'c', true); if (note) this.fit(note, x + w / 2, y + h / 2 + 4 * s, 1, w - 12, DIM); if (!off) this.hit(x, y, w, h, fn, { type: 'hold', time, color }); }
  slide(x, y, w, h, fn, { off = false, color = INK, note = '' } = {}) { const c = this.c, r = h / 2, cy = y + r, ts = Math.min(.85, (w - 2 * h - 6) / Math.max(1, width(note))); this.line(x + h, cy - .5, w - 2 * h, note ? '#4d4d52' : DIM); if (note) { this.fill('#121214', x + w / 2 - width(note, ts) / 2 - 2, cy - 5, width(note, ts) + 4, 10); this.text(note, x + w / 2, cy - 3.5 * ts, ts, DIM, 'c'); } c.lineWidth = 1.4; c.strokeStyle = off ? '#666' : DIM; c.beginPath(); c.arc(x + w - r, cy, r - 1.5, 0, 7); c.stroke(); c.fillStyle = off ? '#666' : color; c.beginPath(); c.arc(x + r, cy, r - 3, 0, 7); c.fill(); c.strokeStyle = off ? '#666' : color; c.setLineDash([2.4, 2]); c.beginPath(); c.arc(x + r, cy, r - 1, 0, 7); c.stroke(); c.setLineDash([]); if (!off) this.hit(x, y, w, h, fn, { type: 'slide', color }); }
}
export class Panel {
  // uw, uh: size in drawing units. w, h: size in metres. paint(pen) draws the whole screen.
  constructor({ m, w, h, uw, uh, paint, detail = DETAIL, lift = .004, depth = 0, name = '', alpha = false, near = 11, ease = 0 }) {
    Object.assign(this, { w, h, uw, uh, paint, name, hits: [], dirty: true, depth, on: true, near, ease, scale: 1 }); const c = this.canvas = document.createElement('canvas'); c.width = Math.round(uw * detail); c.height = Math.round(uh * detail);
    this.ctx = c.getContext('2d'); this.k = c.width / uw; const t = this.tex = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
    let g; if (depth) { g = new T.BoxGeometry(w, h, depth); g.translate(0, 0, -depth / 2); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) if (i < 16 || i > 19) u.setXY(i, .01, .8); const col = new Float32Array(u.count * 3).fill(1), shade = [.55, .55, .8, .35]; for (let f = 0; f < 4; f++) for (let k = 0; k < 12; k++) col[f * 12 + k] = shade[f]; g.setAttribute('color', new T.BufferAttribute(col, 3)); } else g = new T.PlaneGeometry(w, h);
    this.mesh = new T.Mesh(g, new T.MeshBasicMaterial({ map: t, transparent: alpha, depthWrite: !alpha, vertexColors: !!depth, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); this.mesh.matrixAutoUpdate = false; this.lift = lift; if (m) this.place(m);
  }
  place(m, push = 0) { this.base = m; const z = V().setFromMatrixColumn(m, 2).normalize(); this.mesh.matrix.copy(m); this.mesh.matrix.elements[12] += z.x * (this.lift + push); this.mesh.matrix.elements[13] += z.y * (this.lift + push); this.mesh.matrix.elements[14] += z.z * (this.lift + push); this.mesh.matrixWorld.copy(this.mesh.matrix); this.inv = this.mesh.matrix.clone().invert(); this.normal = z; this.centre = V().setFromMatrixPosition(this.mesh.matrix); this.mesh.matrixWorldNeedsUpdate = true; return this; }
  redraw() { this.dirty = true; }
  render() { this.dirty = false; this.hits = []; const c = this.ctx; c.setTransform(this.k, 0, 0, this.k, 0, 0); c.clearRect(0, 0, this.uw, this.uh); this.paint(new Pen(this)); this.tex.needsUpdate = true; }
  find(x, y, pad = 3) { let best = null, d = pad; for (const h of this.hits) { const q = Math.max(h.x - x, x - h.x - h.w, h.y - y, y - h.y - h.h); if (q < d) { d = q; best = h; } } return best; }
}
// A block that sinks when pressed, with its label on the front
export class Button extends Panel {
  constructor({ label, fn, on = () => false, color = '#6d7078', ink = '#ffffff', depth = .03, s = 1.5, ...o }) {
    super({ uw: o.w * 420, uh: o.h * 420, depth, detail: 3, lift: 0, ...o, paint: g => { const lit = on(); g.fill(lit ? '#f0f0f0' : color); g.fill('#ffffff30', 0, 0, g.w, 1.4); g.fill('#00000050', 0, g.h - 1.6, g.w, 1.6); g.fit(typeof label === 'function' ? label() : label, g.w / 2, g.h / 2 - 3.5 * s, s, g.w - 5, lit ? '#0d0d0e' : ink, 'c', lit); g.hit(0, 0, g.w, g.h, fn); } });
    this.sink = 0;
  }
}
// Watches both hands and the mouse
export class Touch {
  constructor(scene, { click = () => {}, buzz = () => {} } = {}) {
    Object.assign(this, { scene, click, buzz, list: [] }); this.state = [0, 1, 2].map(() => ({ panel: null, down: false, hit: null, t: 0, used: false }));
    const ring = () => { const m = new T.Mesh(new T.RingGeometry(.0045, .0075, 24), new T.MeshBasicMaterial({ color: 0x7ad0fa, transparent: true, depthWrite: false, depthTest: false, fog: false })); m.renderOrder = 30; m.visible = false; m.matrixAutoUpdate = false; scene.add(m); return m; };
    this.rings = [ring(), ring(), ring()]; const bar = () => { const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ transparent: true, opacity: .38, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6, fog: false })); m.renderOrder = 29; m.visible = false; m.matrixAutoUpdate = false; scene.add(m); return m; }; this.bars = [bar(), bar(), bar()];
  }
  add(p) { this.list.push(p); this.scene.add(p.mesh); return p; }
  remove(p) { this.list = this.list.filter(q => q !== p); this.scene.remove(p.mesh); p.tex.dispose(); p.mesh.geometry.dispose(); p.mesh.material.dispose(); }
  // eye: where the player looks from. Screens too far away or seen from behind are not drawn. At most two are repainted a frame.
  show(eye, budget = 2) { const seen = []; for (const p of this.list) { if (!p.on || !p.centre) { p.mesh.visible = false; continue; } const dx = eye.x - p.centre.x, dy = eye.y - p.centre.y, dz = eye.z - p.centre.z, d = dx * dx + dy * dy + dz * dz; p.away = d; p.mesh.visible = p.on && d < p.near * p.near && dx * p.normal.x + dy * p.normal.y + dz * p.normal.z > -.02; if (p.mesh.visible && p.dirty) seen.push(p); if (p.sink > 0 && !this.state.some(s => s.down && s.panel === p)) { p.sink = Math.max(0, p.sink - .003); p.place(p.base, -p.sink); } }
    seen.sort((a, b) => a.away - b.away); for (const p of seen.slice(0, budget)) p.render(); }
  // hand: { p: where the pointing finger starts, level with the palm, f: pointing direction, trigger, busy, skip } in world space. Returns true while the hand is over a screen.
  // ease: how much sooner a screen feels a hand, for screens behind a counter.
  hand(i, h, dt, size = 1) {
    const s = this.state[i]; let best = null, near = .30 * size;
    const tryPanel = (p, far) => { if (!p.mesh.visible || p.on === false || h.skip === p || p.away > 9) return; const a = h.p.clone().applyMatrix4(p.inv), f = h.f.clone().transformDirection(p.inv), sc = p.scale; a.z *= sc; if (a.z < -.05 || a.z > (far ? 1.7 : near)) return; const tip = a.z + f.z * .115 * size; let k = f.z < -.25 ? Math.min(a.z / -f.z, far ? 2.2 : .32) : 0; if (far && f.z > -.55) return; const x = a.x + f.x * k / sc, y = a.y + f.y * k / sc, pad = far ? 0 : .02; if (Math.abs(x) > p.w / 2 + pad || Math.abs(y) > p.h / 2 + pad) return; if (!best || a.z < best.z) best = { p, x, y, z: a.z, tip, far }; };
    for (const p of this.list) tryPanel(p, false); if (!best && !h.busy) for (const p of this.list) tryPanel(p, true);
    if (s.down && s.panel && (!best || best.p !== s.panel) && s.hit?.type !== 'slide') { best = null; }
    if (!best) { this.end(i); s.panel = null; this.rings[i].visible = false; return false; }
    const e = best.p.ease, touch = best.far ? false : s.down && !s.byTrigger ? best.tip < .035 + e && best.z < .2 || best.z < .10 * size + e : best.tip < .010 + e || best.z < .078 * size + e, pull = !h.busy && h.trigger;
    if (best.p !== s.panel) { this.end(i); s.panel = best.p; s.armed = !touch && !pull; } if (!touch && !pull) s.armed = true;
    this.point(i, best.p, best.x, best.y, s.armed && (touch || pull), dt, pull && !touch); return true;
  }
  mouse(ray, down, dt) { let best = null; if (ray) for (const p of this.list) { if (!p.mesh.visible) continue; const o = ray.origin.clone().applyMatrix4(p.inv), d = ray.direction.clone().transformDirection(p.inv); if (d.z > -.05 || o.z < 0) continue; const k = o.z / -d.z, x = o.x + d.x * k, y = o.y + d.y * k; if (Math.abs(x) < p.w / 2 && Math.abs(y) < p.h / 2 && (!best || k < best.k)) best = { p, x, y, k }; }
    const s = this.state[2]; if (!best) { this.end(2); s.panel = null; this.rings[2].visible = false; return null; } if (s.panel !== best.p) { this.end(2); s.panel = best.p; } this.point(2, best.p, best.x, best.y, down, dt); this.rings[2].visible = false; return best; }
  point(i, p, x, y, down, dt, byTrigger) {
    const s = this.state[i], ux = (x / p.w + .5) * p.uw, uy = (.5 - y / p.h) * p.uh, r = this.rings[i]; r.visible = !p.depth; r.material.color.set(down ? 0xffffff : 0x7ad0fa); r.matrix.copy(p.mesh.matrix).multiply(new T.Matrix4().makeTranslation(x, y, .004)); r.matrixWorldNeedsUpdate = true; s.x = ux; s.y = uy;
    if (down && !s.down) { s.down = true; s.byTrigger = byTrigger; s.hit = p.dirty ? null : p.find(ux, uy); s.t = 0; s.used = false; if (p.sink !== undefined) { p.sink = p.depth * .45; p.place(p.base, -p.sink); }
      if (s.hit) { if (s.hit.type === 'tap') { s.used = true; this.click(1, p); this.buzz(i, .5, 25); s.hit.fn(ux, uy, i); } else if (s.hit.type === 'slide') { if (ux > s.hit.x + s.hit.w * .45) s.hit = null; else this.click(.6, p); } else this.click(.6, p); } }
    else if (!down && s.down) this.end(i);
    if (s.down && s.hit && !s.used) { const h = s.hit; let k;
      if (h.type === 'hold') { if (ux < h.x - 8 || ux > h.x + h.w + 8 || uy < h.y - 8 || uy > h.y + h.h + 8) { this.end(i); s.down = true; return; } s.t += dt; k = Math.min(1, s.t / h.time); this.bar(i, p, h.x, h.y, h.w * k, h.h, h.color); this.buzz(i, .12 + .25 * k, 15); }
      else { k = Math.max(0, Math.min(1, (ux - h.x - h.h / 2) / (h.w - h.h))); this.bar(i, p, h.x, h.y, h.h + (h.w - h.h) * k, h.h, h.color); if (k > .9) k = 1; else if (k === 1) k = .99; }
      if (k >= 1) { s.used = true; this.bars[i].visible = false; this.click(1.6, p); this.buzz(i, .9, 60); h.fn(ux, uy, i); } }
  }
  bar(i, p, x, y, w, h, color) { const b = this.bars[i], sx = p.w / p.uw, sy = p.h / p.uh; b.visible = w > 0; b.material.color.set(color || INK); b.matrix.copy(p.mesh.matrix).multiply(new T.Matrix4().makeTranslation((x + w / 2) * sx - p.w / 2, p.h / 2 - (y + h / 2) * sy, .001)).multiply(new T.Matrix4().makeScale(Math.max(.0001, w * sx), h * sy, 1)); b.matrixWorldNeedsUpdate = true; }
  end(i) { const s = this.state[i]; s.down = false; s.hit = null; s.t = 0; s.armed = false; this.bars[i].visible = false; }
}
