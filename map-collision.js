// What hands and bodies can touch in the Gorski map. No engine code in here.
// usage: const probe = createProbe(await (await fetch('gorski_colliders.json')).json());
// probe([x,y,z], radius) -> null | { depth, n: [x,y,z] } for the deepest surface the ball is pushed into. Metres, Y up.
// Collider rows: a = upright box [centre, half size], b = turned box [centre, half size, 3 axis vectors], s = ball [centre, radius], c = capsule [end, end, radius],
// t = triangle [corner, corner, corner], solid for DEEP metres behind the side from which the corners run anticlockwise (the cave walls)
export const SPAWN = { pos: [-6.3, 0, 5.2], yaw: -1.57 };     // on the rug, facing the computer desk. yaw 0 looks along +Z, and yaw grows towards +X
export const FLOOR_LIMIT = -14;                            // anything below this has left the map and should respawn
const DEEP = .3;
export function createProbe(rows, cell = 1) {
  const grid = new Map(), key = (i, j, k) => (i + 512) * 1048576 + (j + 512) * 1024 + k + 512, fl = v => Math.floor(v / cell);
  const shapes = rows.map(c => {
    const t = c[0]; let lo, hi;
    if (t === 'a') { lo = [c[1] - c[4], c[2] - c[5], c[3] - c[6]]; hi = [c[1] + c[4], c[2] + c[5], c[3] + c[6]]; }
    else if (t === 'b') { const e = [0, 1, 2].map(k => Math.abs(c[7 + k]) * c[4] + Math.abs(c[10 + k]) * c[5] + Math.abs(c[13 + k]) * c[6]); lo = e.map((v, k) => c[1 + k] - v); hi = e.map((v, k) => c[1 + k] + v); }
    else if (t === 's') { lo = [0, 1, 2].map(k => c[1 + k] - c[4]); hi = [0, 1, 2].map(k => c[1 + k] + c[4]); }
    else if (t === 't') {
      const u = [0, 1, 2].map(k => c[4 + k] - c[1 + k]), v = [0, 1, 2].map(k => c[7 + k] - c[1 + k]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1, m = n.map(q => q / l);
      lo = [0, 1, 2].map(k => Math.min(c[1 + k], c[4 + k], c[7 + k]) - Math.max(0, m[k]) * DEEP); hi = [0, 1, 2].map(k => Math.max(c[1 + k], c[4 + k], c[7 + k]) + Math.max(0, -m[k]) * DEEP);
      const uu = u[0] ** 2 + u[1] ** 2 + u[2] ** 2, vv = v[0] ** 2 + v[1] ** 2 + v[2] ** 2, uv = u[0] * v[0] + u[1] * v[1] + u[2] * v[2], det = uu * vv - uv * uv || 1e-9; return { t, c, lo, hi, u, v, m, uu, vv, uv, det };
    }
    else { lo = [0, 1, 2].map(k => Math.min(c[1 + k], c[4 + k]) - c[7]); hi = [0, 1, 2].map(k => Math.max(c[1 + k], c[4 + k]) + c[7]); }
    return { t, c, lo, hi };
  });
  const PAD = .3;                                          // biggest ball radius the grid is built for
  shapes.forEach((s, n) => { for (let i = fl(s.lo[0] - PAD); i <= fl(s.hi[0] + PAD); i++) for (let j = fl(s.lo[1] - PAD); j <= fl(s.hi[1] + PAD); j++) for (let k = fl(s.lo[2] - PAD); k <= fl(s.hi[2] + PAD); k++) { const q = key(i, j, k); let l = grid.get(q); if (!l) grid.set(q, l = []); l.push(n); } });
  const ball = (dx, dy, dz, R) => { const l = Math.hypot(dx, dy, dz); return l >= R ? null : l < 1e-6 ? { depth: R, n: [0, 1, 0] } : { depth: R - l, n: [dx / l, dy / l, dz / l] }; };
  function box(x, y, z, hx, hy, hz, r) {                   // ball centre in the box's own axes
    const ex = Math.abs(x) - hx, ey = Math.abs(y) - hy, ez = Math.abs(z) - hz;
    if (ex >= r || ey >= r || ez >= r) return null;
    if (ex <= 0 && ey <= 0 && ez <= 0) {                   // centre inside: leave through the nearest face
      if (ex >= ey && ex >= ez) return { depth: r - ex, n: [Math.sign(x) || 1, 0, 0] };
      return ey >= ez ? { depth: r - ey, n: [0, Math.sign(y) || 1, 0] } : { depth: r - ez, n: [0, 0, Math.sign(z) || 1] };
    }
    return ball(ex > 0 ? Math.sign(x) * ex : 0, ey > 0 ? Math.sign(y) * ey : 0, ez > 0 ? Math.sign(z) * ez : 0, r);
  }
  function tri(x, y, z, s, r) {                             // ball centre measured from the first corner
    const { u, v, m, uu, vv, uv, det } = s, d = x * m[0] + y * m[1] + z * m[2]; if (d >= r || d < -DEEP) return null;
    const a = x * u[0] + y * u[1] + z * u[2], b = x * v[0] + y * v[1] + z * v[2], g = (vv * a - uv * b) / det, h = (uu * b - uv * a) / det;
    if (g >= 0 && h >= 0 && g + h <= 1) return { depth: r - d, n: [...m] };
    if (d < 0) return null; let best = null;                 // beside it and in front: the nearest edge counts
    const edge = (g0, h0, g1, h1) => { const ex = u[0] * (g1 - g0) + v[0] * (h1 - h0), ey = u[1] * (g1 - g0) + v[1] * (h1 - h0), ez = u[2] * (g1 - g0) + v[2] * (h1 - h0), qx = x - u[0] * g0 - v[0] * h0, qy = y - u[1] * g0 - v[1] * h0, qz = z - u[2] * g0 - v[2] * h0, k = Math.max(0, Math.min(1, (qx * ex + qy * ey + qz * ez) / (ex * ex + ey * ey + ez * ez || 1))), o = ball(qx - ex * k, qy - ey * k, qz - ez * k, r); if (o && (!best || o.depth > best.depth)) best = o; };
    edge(0, 0, 1, 0); edge(1, 0, 0, 1); edge(0, 1, 0, 0); return best;
  }
  return function probe(p, r) {
    const l = grid.get(key(fl(p[0]), fl(p[1]), fl(p[2]))); if (!l) return null; let best = null;
    for (const n of l) {
      const { t, c, lo, hi } = shapes[n];
      if (p[0] < lo[0] - r || p[0] > hi[0] + r || p[1] < lo[1] - r || p[1] > hi[1] + r || p[2] < lo[2] - r || p[2] > hi[2] + r) continue;
      const x = p[0] - c[1], y = p[1] - c[2], z = p[2] - c[3]; let h;
      if (t === 'a') h = box(x, y, z, c[4], c[5], c[6], r);
      else if (t === 'b') { h = box(x * c[7] + y * c[8] + z * c[9], x * c[10] + y * c[11] + z * c[12], x * c[13] + y * c[14] + z * c[15], c[4], c[5], c[6], r); if (h) { const [a, b, d] = h.n; h.n = [0, 1, 2].map(k => a * c[7 + k] + b * c[10 + k] + d * c[13 + k]); } }
      else if (t === 's') h = ball(x, y, z, r + c[4]);
      else if (t === 't') h = tri(x, y, z, shapes[n], r);
      else { const u = [c[4] - c[1], c[5] - c[2], c[6] - c[3]], m = Math.max(0, Math.min(1, (x * u[0] + y * u[1] + z * u[2]) / (u[0] ** 2 + u[1] ** 2 + u[2] ** 2 || 1))); h = ball(x - u[0] * m, y - u[1] * m, z - u[2] * m, r + c[7]); }
      if (h && (!best || h.depth > best.depth)) best = h;
    }
    return best;
  };
}
