// Window glass that shatters when somebody runs into it, for everyone in the room.
//   const glass = new Glass({ scene, map: map.scene, panes, loco });   panes: gorski_glass.json, one row per window
//   glass.wrap(probe)                    the probe with the whole panes added, so hands and bodies stop at them
//   glass.loco = loco; glass.game = game                    for sounds, thrown things, punches and friends
//   glass.update(dt)                     once per frame
//   glass.shatter(i, point, push)        breaks window i. glass.heard([x, y, z, nx, ny, nz]) does it when a friend broke one
import * as T from 'three';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const RUN = 2.0;            // metres per second straight at the glass that break it. Walking up to it does not
const PUNCH = 3.4, THROW = 4.5, BACK = 120, LIE = 9;       // hand and thing speeds that break it, seconds until it is whole again, seconds that splinters stay
export class Glass {
  constructor({ scene, map, panes, loco = null }) {
    Object.assign(this, { scene, loco, game: null });
    this.panes = panes.map((p, i) => ({ ...p, i, whole: true, t: 0, mesh: map.getObjectByName(p.mesh), shards: null, mid: V(p.x, (p.y[0] + p.y[1]) / 2, (p.z[0] + p.z[1]) / 2) }));
    this.mat = new T.MeshBasicMaterial({ color: 0xb9d3dc, transparent: true, opacity: .34, side: T.DoubleSide, depthWrite: false, vertexColors: true });
  }
  /** Adds the whole panes to what hands and bodies can touch. A pane that is hit hard enough breaks and lets the player through. */
  wrap(probe) {
    this.solid = probe;
    return (p, r) => { let a = probe(p, r); for (const g of this.panes) { if (!g.whole) continue; const d = p[0] - g.x, e = Math.abs(d) - g.thick - r; if (e >= 0 || p[1] < g.y[0] - r || p[1] > g.y[1] + r || p[2] < g.z[0] - r || p[2] > g.z[1] + r) continue;
      if (this.rammed(g, p)) continue; if (!a || -e > a.depth) a = { depth: -e, n: [Math.sign(d) || 1, 0, 0] }; } return a; };
  }
  rammed(g, p) {
    const L = this.loco; if (!L) return false; const side = L.pos[0] - g.x, v = -L.vel[0] * Math.sign(side); if (v < RUN || Math.abs(side) > 1.5 || Math.hypot(p[0] - L.pos[0], p[1] - L.pos[1], p[2] - L.pos[2]) > 1.9) return false;
    this.shatter(g.i, V(g.x, p[1], p[2]), V(...L.vel)); return true;
  }
  /** Breaks window i. quiet: a friend did it, so do not send it on. old: it was broken before we came, so no splinters. */
  shatter(i, at, push, quiet = false, old = false) {
    const g = this.panes[i]; if (!g || !g.whole) return false; g.whole = false; g.t = BACK; if (g.mesh) g.mesh.visible = false;
    at = V(g.x, T.MathUtils.clamp(at.y, ...g.y), T.MathUtils.clamp(at.z, ...g.z)); this.splinter(g, at, push, old); if (old) return true;
    const G = this.game; if (G) { const d = G.eye.distanceTo(at), S = G.sfx; S.hiss(3400, .10, .9, .6, 0, d, 'highpass'); S.tone(190, 60, .12, .4, 'sine', 0, d); S.hiss(5200, .45, .5, .8, .03, d, 'highpass'); for (let k = 0; k < 16; k++) { const f = 2200 + Math.random() * 4200; S.tone(f, f * .97, .05 + Math.random() * .16, .10, k % 3 ? 'sine' : 'triangle', .05 + Math.random() ** 1.6 * .95, d); }
      G.things.burst(at, ['#ffffff', '#d5e8ee', '#a9c6d0'], 26, 2.6, { up: .6, life: .5 }); if (!quiet) { G.net?.fx('glass', at, push); if (G.vrOn) for (const h of [0, 1]) G.buzz(h, .9, 90); } }
    return true;
  }
  heard(d) { const p = V(d[0], d[1], d[2]), v = V(d[3], d[4], d[5]), old = v.length() > 40; let best = null, near = 2.5; for (const g of this.panes) { const q = g.mid.distanceTo(p) - Math.hypot(g.y[1] - g.y[0], g.z[1] - g.z[0]) / 2; if (q < near) { near = q; best = g; } } if (best) this.shatter(best.i, p, v.clampLength(0, 8), true, old); }
  /** Tells somebody who just joined which windows are already broken. */
  tell(send) { for (const g of this.panes) if (!g.whole) send(['glass', ...g.mid.toArray().map(v => +v.toFixed(2)), 99, 0, 0]); }
  // Cuts the pane into rings and spokes round the hit. Pieces at the edge may stay in the frame, the rest fly.
  splinter(g, at, push, old) {
    const [y0, y1] = g.y, [z0, z1] = g.z, N = 15, cut = (a, r) => { let k = r; const c = Math.cos(a), s = Math.sin(a); if (c > 0) k = Math.min(k, (z1 - at.z) / c); if (c < 0) k = Math.min(k, (z0 - at.z) / c); if (s > 0) k = Math.min(k, (y1 - at.y) / s); if (s < 0) k = Math.min(k, (y0 - at.y) / s); return [at.z + c * k, at.y + s * k, k < r]; };
    const spokes = [...Array(N)].map((_, i) => (i + .1 + Math.random() * .8) / N * 6.2832), radii = [.16, .38, .74, 1.25, 2.1, 9].map(r => r * (.85 + Math.random() * .3)), tris = [];
    for (const [z, y] of [[z0, y0], [z0, y1], [z1, y0], [z1, y1]]) spokes.push((Math.atan2(y - at.y, z - at.z) + 6.2832) % 6.2832); spokes.sort((a, b) => a - b);
    const ring = radii.map(r => spokes.map(a => cut(a, r * (r > 8 ? 1 : .8 + Math.random() * .4)))), M = spokes.length, c = [at.z, at.y];
    const add = (...q) => { const [a, b, d] = q, area = Math.abs((b[0] - a[0]) * (d[1] - a[1]) - (d[0] - a[0]) * (b[1] - a[1])) / 2; if (area > .0004) tris.push({ q, area, edge: q.some(p => p[2]) }); };
    for (let i = 0; i < M; i++) { const j = (i + 1) % M; add(c, ring[0][i], ring[0][j]); for (let k = 1; k < radii.length; k++) { const a = ring[k - 1][i], b = ring[k - 1][j], d = ring[k][j], e = ring[k][i]; if (Math.random() < .5) { add(a, b, d); add(a, d, e); } else { add(a, b, e); add(b, d, e); } } }
    const S = [], P = [], C = [], way = Math.sign(push.x) || 1, sp = Math.min(7, Math.max(1.4, push.length()));
    for (const t of tris) {
      const m = t.q.reduce((s, p) => s.add(V(g.x, p[1], p[0])), V()).divideScalar(3), r = m.distanceTo(at), stay = t.edge && r > .55 && Math.random() < .42; if (old && !stay) continue;
      const loc = t.q.map(p => V(g.x, p[1], p[0]).sub(m).multiplyScalar(.97)), k = Math.exp(-r * 1.3), l = .72 + Math.random() * .28;
      S.push({ m, loc, stay, q: new T.Quaternion(), v: V(way * sp * (.18 + .75 * k) * (.6 + Math.random() * .7), (m.y - at.y) * 1.6 * k + Math.random() * .8 - .2, (m.z - at.z) * 2.2 * k + Math.random() * .6 - .3), w: V(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(7 + 9 * k), wait: Math.max(0, r - .5) * .05, still: false, s: 1 });
      for (let i = 0; i < 3; i++) { P.push(0, 0, 0); C.push(l, l, l); }
    }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); geo.setAttribute('color', new T.BufferAttribute(new Float32Array(C), 3)); const mesh = new T.Mesh(geo, this.mat); mesh.frustumCulled = false; mesh.renderOrder = 2; this.scene.add(mesh); g.shards = { S, mesh, age: 0, moving: true }; this.fly(g, 0);
  }
  fly(g, dt) {
    const { S, mesh } = g.shards, a = mesh.geometry.attributes.position, u = V(), dq = new T.Quaternion(); let n = 0, moving = false; g.shards.age += dt; const fade = Math.max(0, Math.min(1, (LIE - g.shards.age) / 1.5));
    for (const s of S) {
      if (!s.stay) { if (!s.still && (s.wait -= dt) <= 0) { moving = true; s.v.y -= 9.8 * dt; s.m.addScaledVector(s.v, dt); const w = s.w.length(); if (w > .01) s.q.premultiply(dq.setFromAxisAngle(u.copy(s.w).divideScalar(w), w * dt));
          const hit = this.solid([s.m.x, s.m.y, s.m.z], .02); if (hit) { const k = V(...hit.n); s.m.addScaledVector(k, hit.depth); const into = s.v.dot(k); if (into < 0) s.v.addScaledVector(k, -into * 1.22); s.v.multiplyScalar(.55); s.w.multiplyScalar(.45); if (k.y > .6 && s.v.length() < .45) { s.still = true; s.q.setFromUnitVectors(V(1, 0, 0), k).multiply(dq.setFromAxisAngle(V(1, 0, 0), Math.random() * 6)); s.m.addScaledVector(k, -.012); } } if (s.m.y < g.y[0] - 9) s.still = true; }
        else if (s.wait > 0) moving = true; s.s = fade; }
      for (const l of s.loc) { u.copy(l).multiplyScalar(s.s).applyQuaternion(s.q).add(s.m); a.setXYZ(n++, u.x, u.y, u.z); }
    }
    a.needsUpdate = true; g.shards.moving = moving || fade > 0 && fade < 1;
  }
  update(dt) {
    const G = this.game;
    for (const g of this.panes) {
      if (g.whole) { if (!G) continue;                  // a hard punch or something thrown hard breaks it too
        const near = (p, r) => Math.abs(p.x - g.x) < r && p.y > g.y[0] && p.y < g.y[1] && p.z > g.z[0] && p.z < g.z[1];
        if (G.vrOn) for (const h of G.hands) if (Math.abs(h.v.x) > PUNCH && near(h.p, .16)) { this.shatter(g.i, h.p, h.v.clone()); break; }
        if (g.whole) for (const t of G.things.list) if (t.held < 0 && !t.gone && Math.abs(t.v.x) > THROW && t.v.x * (g.x - t.p.x) > 0 && near(t.p, t.r + .06 + Math.abs(t.v.x) * dt)) { this.shatter(g.i, t.p, t.v.clone()); break; }
        continue; }
      if (g.shards && (g.shards.moving || g.shards.age < LIE)) this.fly(g, dt);
      if ((g.t -= dt) <= 0) { const p = this.loco.pos; if (Math.abs(p[0] - g.x) < 1.2 && p[2] > g.z[0] - .5 && p[2] < g.z[1] + .5) { g.t = 2; continue; }       // not while somebody stands in it
        g.whole = true; if (g.mesh) g.mesh.visible = true; if (g.shards) { this.scene.remove(g.shards.mesh); g.shards.mesh.geometry.dispose(); g.shards = null; } }
    }
  }
}
