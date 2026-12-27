// Where monsters can walk. Built from the same collision data the player uses, so it follows any change to the map.
// const nav = new Nav(probe); await nav.build([x,y,z]); const f = new Field(nav); f.aim(x, z); f.step(1500); f.next(pos, out)
export const CELL = .25;
const W = 512, MID = 256, N8 = [[1, 0, 5], [-1, 0, 5], [0, 1, 5], [0, -1, 5], [1, 1, 7], [1, -1, 7], [-1, 1, 7], [-1, -1, 7]];
export const at = (x, z) => (Math.round(z / CELL) + MID) * W + Math.round(x / CELL) + MID;
export const cx = c => (c % W - MID) * CELL, cz = c => (Math.floor(c / W) - MID) * CELL;
export class Nav {
  constructor(probe) { this.probe = probe; this.y = new Float32Array(W * W).fill(NaN); this.room = new Uint8Array(W * W); this.zone = new Uint8Array(W * W); this.cells = []; this.ready = false; }
  floor(x, z, y, up = .35, down = .4) { const p = [x, 0, z]; for (let h = y + up; h > y - down; h -= .05) { p[1] = h; const q = this.probe(p, .05); if (q) return q.n[1] > .6 ? h + q.depth * q.n[1] - .05 : null; } return null; }
  // zoneOf(x, z) -> small number naming the part of the map. 0 is where monsters may not go.
  async build(start, zoneOf) {
    const { y, room, probe } = this, first = at(start[0], start[2]), q = [first]; y[first] = start[1];
    for (let i = 0; i < q.length; i++) {
      if (i % 700 === 699) await new Promise(r => setTimeout(r));          // spread the work out so the game keeps running
      const c = q[i], x = cx(c), z = cz(c);
      for (let k = 0; k < 4; k++) { const d = c + N8[k][0] + N8[k][1] * W; if (!isNaN(y[d])) continue; const X = x + N8[k][0] * CELL, Z = z + N8[k][1] * CELL, f = this.floor(X, Z, y[c]);
        if (f === null || probe([X, f + .42, Z], .28) || probe([X, f + .9, Z], .28)) continue; y[d] = f; q.push(d); }
    }
    // how many cells of free, level floor lie around each cell, up to 6
    const edge = []; for (const c of q) if (N8.some(([a, b]) => { const d = c + a + b * W; return isNaN(y[d]) || Math.abs(y[d] - y[c]) > .09; })) { room[c] = 1; edge.push(c); }
    for (let i = 0; i < edge.length; i++) { const c = edge[i]; if (room[c] > 6) continue; for (const [a, b] of N8) { const d = c + a + b * W; if (!isNaN(y[d]) && !room[d]) { room[d] = room[c] + 1; edge.push(d); } } }
    for (const c of q) { if (!room[c]) room[c] = 7; this.zone[c] = zoneOf(cx(c), cz(c)); }
    this.cells = q; this.ready = true; return this;
  }
  height(x, z, y) { // floor height, smoothed between cells
    const u = x / CELL, v = z / CELL, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j; let s = 0, w = 0;
    for (let k = 0; k < 4; k++) { const f = this.y[(j + (k >> 1) + MID) * W + i + (k & 1) + MID]; if (isNaN(f)) continue; const g = ((k & 1) ? a : 1 - a) * ((k >> 1) ? b : 1 - b); s += f * g; w += g; }
    return w > .01 ? s / w : y; }
  near(x, z, ok) { // closest cell that passes ok(cell)
    const c = at(x, z); let best = -1, bd = 1e9; for (let r = 0; r < 16; r++) { for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) { if (Math.max(Math.abs(i), Math.abs(j)) !== r) continue; const d = c + i + j * W; if (d < 0 || d >= W * W || isNaN(this.y[d]) || !ok(d)) continue; const l = i * i + j * j; if (l < bd) { bd = l; best = d; } } if (best >= 0 && r * r > bd) break; } return best; }
  clear(ax, az, bx, bz, ok) { const l = Math.hypot(bx - ax, bz - az), n = Math.ceil(l / .12); for (let i = 1; i <= n; i++) if (!ok(at(ax + (bx - ax) * i / n, az + (bz - az) * i / n))) return false; return true; }
}
// Walking distance from everywhere to one goal, worked out a little per frame. Two buffers, so the old answer is used until the new one is done.
export class Field {
  constructor(nav, ok) { this.nav = nav; this.ok = ok; this.d = [0, 1].map(() => new Uint16Array(W * W)); this.front = 0; this.busy = false; this.goal = -1; this.b = Array.from({ length: 32 }, () => []); }
  aim(c) { if (this.busy || c < 0) return; const d = this.d[1 - this.front]; d.fill(65535); this.b.forEach(l => l.length = 0); d[c] = 0; this.b[0].push(c); this.cur = 0; this.left = 1; this.next_ = c; this.busy = true; }
  step(n) { if (!this.busy) return; const d = this.d[1 - this.front], { room, y } = this.nav, b = this.b;
    while (this.left > 0 && n > 0) { const l = b[this.cur & 31]; if (!l.length) { this.cur++; continue; } const c = l.pop(); this.left--; if (d[c] !== this.cur) continue; n--;
      for (const [i, j, w] of N8) { const e = c + i + j * W; if (!this.ok(e)) continue; if (w === 7 && !(this.ok(c + i) && this.ok(c + j * W))) continue; const v = this.cur + w + (room[e] < 4 ? (4 - room[e]) * 4 : 0) + (Math.abs(y[e] - y[c]) > .12 ? 8 : 0); if (v < d[e]) { d[e] = v; b[v & 31].push(e); this.left++; } } }
    if (this.left <= 0) { this.busy = false; this.front = 1 - this.front; this.goal = this.next_; } }
  dist(x, z) { return this.goal < 0 ? 65535 : this.d[this.front][at(x, z)]; }
  // the furthest point along the way that can be walked to in a straight line
  next(x, z, out) { if (this.goal < 0) return false; const d = this.d[this.front]; let c = this.nav.near(x, z, this.ok), far = -1; if (c < 0 || d[c] === 65535) return false;
    for (let s = 0; s < 14; s++) { let best = c; for (const [i, j] of N8) { const e = c + i + j * W; if (d[e] < d[best]) best = e; } if (best === c) break; c = best; if (this.nav.clear(x, z, cx(c), cz(c), this.ok)) far = c; else if (far >= 0) break; else far = c; }
    if (far < 0) far = c; out.x = cx(far); out.z = cz(far); return true; }
}
