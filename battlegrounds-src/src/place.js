import { clamp } from './shared.js';

// Where you can walk, what you can stand on, and what stops things that fly.
export const EDGE = { x0: -58, x1: 58, z0: -56.4, z1: 30 };
let S = [];
export const setPlace = (solids) => { S = solids; };
const curve = (v) => v * (.60 + .40 * v);
// height of a roof over a point, or -1 when the point is not under it
const roofY = (o, x, z) => { if (!o.r) return -1; const a = Math.abs(o.ax ? z - o.z : x - o.x), b = Math.abs(o.ax ? x - o.x : z - o.z); if (a > o.W || b > o.D) return -1; let v = (o.D - b) / o.D; const s = (o.W - a) / o.D; if (s < o.hip) v = Math.min(v, s); return o.e + o.r * curve(v); };
const BR = { x: -25, z: -50, w: 2.05, d: 5.9, h: 1.15 }; // the bridge
const top = (o, x, z, r = 0) => { const q = roofY(o, x, z); if (q >= 0) return q; return Math.abs(x - o.x) < o.w + r && Math.abs(z - o.z) < o.d + r ? o.h : -1; };

// The ground under a point for something whose feet are at y: a roof, a step, the bridge or the earth.
export function floorAt(x, z, y = 0) {
  let g = 0; if (Math.abs(x - BR.x) < BR.w && Math.abs(z - BR.z) < BR.d) g = BR.h * (1 - Math.min(1, Math.abs(z - BR.z) / 5.6) ** 2);
  for (const o of S) { if (Math.abs(x - o.x) > 26 || Math.abs(z - o.z) > 26) continue; const q = top(o, x, z); if (q > g && q <= y + .6) g = q; } return g;
}
// Pushes a circle out of walls and keeps it inside the campus. y: height of the feet. Returns true if it moved.
export function keep(p, r = .3, y = 0) {
  let hit = false; for (let n = 0; n < 2; n++) for (const o of S) { const dx = p.x - o.x, dz = p.z - o.z, w = o.w + r - Math.abs(dx), d = o.d + r - Math.abs(dz); if (w <= 0 || d <= 0 || (o.water ? y > .3 : y > (o.r ? roofY(o, p.x, p.z) : o.h) - .6)) continue; hit = true; if (w < d) p.x += Math.sign(dx || 1) * w; else p.z += Math.sign(dz || 1) * d; }
  if (Math.abs(p.z - BR.z) < 4.2 && p.x < -11 && Math.abs(p.x - BR.x) < BR.w + .5) { const L = BR.w - .15; const q = clamp(p.x, BR.x - L, BR.x + L); if (q !== p.x) { p.x = q; hit = true; } }
  const x = clamp(p.x, EDGE.x0, EDGE.x1), z = clamp(p.z, EDGE.z0, EDGE.z1); if (x !== p.x || z !== p.z) { p.x = x; p.z = z; hit = true; } return hit;
}
export const near = (x, z, r) => S.filter((o) => !o.water && Math.abs(x - o.x) < (o.W || o.w) + 2 + r && Math.abs(z - o.z) < (o.W || o.d) + 2 + r);
// A loose point (part of a ragdoll) against walls and roofs. Returns the axis that stopped it.
export function bump(p, list, r) {
  let ax = null; for (const o of list) { const q = roofY(o, p.x, p.z); if (q >= 0 && p.y < q + r && p.y > Math.max(o.e - .1, q - 1.2)) { p.y = q + r; ax = ax || 'y'; continue; }
    const w = o.w + r - Math.abs(p.x - o.x), d = o.d + r - Math.abs(p.z - o.z); if (w <= 0 || d <= 0 || p.y > o.h + r) continue; if (!o.r && o.h - p.y < .35) { p.y = o.h + r; ax = 'y'; } else if (w < d) { p.x += Math.sign(p.x - o.x) * w; ax = 'x'; } else { p.z += Math.sign(p.z - o.z) * d; ax = 'z'; } }
  if (p.x < EDGE.x0 - .5 || p.x > EDGE.x1 + .5) { p.x = clamp(p.x, EDGE.x0 - .5, EDGE.x1 + .5); ax = 'X'; } if (p.z < EDGE.z0 - .5 || p.z > EDGE.z1) { p.z = clamp(p.z, EDGE.z0 - .5, EDGE.z1); ax = 'Z'; } return ax;
}
// Is this point inside a building, or off the map? For things that fly until they hit something.
export function blocked(p, pad = 0) { if (p.x < EDGE.x0 - pad || p.x > EDGE.x1 + pad || p.z < EDGE.z0 - pad || p.z > EDGE.z1 + pad) return true; for (const o of S) if (!o.water && o.h > 3.1 && Math.abs(p.x - o.x) < o.w && Math.abs(p.z - o.z) < o.d && p.y < (o.r ? roofY(o, p.x, p.z) : o.h)) return true; return false; }
