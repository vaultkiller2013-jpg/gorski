// How a gorilla stands, packed into numbers to send, and played back smoothly on the other side.
import * as T from 'three';
const FINGERS = ['index', 'middle', 'ring', 'thumb', 'swing', 'steer', 'spread'], SIZE = 13 + 2 * 16, LATE = .12, V = a => new T.Vector3(...a);
const near = (a, b) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)), mix = (a, b, t) => a + (b - a) * t;
// numbers that are angles, so that they turn the short way round: body yaw and head yaw
const ANGLE = new Set([4, 11]);
/** o: what GorillaAvatar.pose() was last given. t: the sender's clock in seconds. */
export function pack(o, t) {
  const e = new T.Euler(0, 0, 0, 'YXZ'); if (o.look) e.setFromQuaternion(new T.Quaternion().setFromEuler(o.look), 'YXZ');
  const a = [t, ...o.pos, o.yaw, o.scale || 1, o.lean || 0, o.roll || 0, o.down || 0, o.firstPerson ? 1 : 0, e.x, e.y, e.z];
  for (const h of o.hands) { a.push(...h.p.map((v, i) => v - o.pos[i]), h.back.x, h.back.y, h.back.z, h.fwd.x, h.fwd.y, h.fwd.z); for (const f of FINGERS) a.push(h.fingers ? h.fingers[f] ?? 0 : NaN); }
  return new Float32Array(a);
}
/** The bytes of a message as numbers, or null when they are not a pose. Fingers may be NaN, which means relaxed. */
export function unpack(bytes) {
  if (!(bytes instanceof Uint8Array) || bytes.byteLength !== SIZE * 4) return null; const a = [...new Float32Array(bytes.slice().buffer)];
  for (let i = 0; i < SIZE; i++) { const finger = i > 12 && (i - 13) % 16 > 8; if (finger ? !(Number.isNaN(a[i]) || Math.abs(a[i]) < 9) : !(Math.abs(a[i]) < (i ? 2000 : 1e7))) return null; }
  a[5] = Math.min(2, Math.max(.4, a[5])); for (let i = 13; i < SIZE; i++) if ((i - 13) % 16 < 3) a[i] = Math.max(-4, Math.min(4, a[i])); return a;
}
// Holds the last few poses of one friend and gives the one from a moment ago, so that uneven arrival does not show
export class Track {
  constructor() { this.list = []; this.off = null; this.at = -1e9; }
  add(a, now) { const l = this.list, last = l[l.length - 1]; if (last && a[0] <= last[0]) { if (last[0] - a[0] < 5) return; l.length = 0; this.off = null; }   // late, or the friend started over
    const d = now - a[0]; this.off = this.off === null ? d : Math.min(d, this.off + .002); this.at = now; l.push(a); if (l.length > 30) l.shift(); }
  get(now) {
    const l = this.list; if (!l.length) return null; const t = now - this.off - LATE; while (l.length > 2 && l[1][0] <= t) l.shift(); const [a, b] = l; if (!b || t <= a[0]) return a; if (t >= b[0]) return b;
    if (Math.hypot(a[1] - b[1], a[2] - b[2], a[3] - b[3]) > 2.5) return t - a[0] < (b[0] - a[0]) / 2 ? a : b;                         // teleported
    const k = (t - a[0]) / (b[0] - a[0]); return a.map((v, i) => Number.isNaN(b[i]) || Number.isNaN(v) ? b[i] : mix(v, ANGLE.has(i) ? near(v, b[i]) : b[i], k));
  }
}
/** Turns the numbers back into what GorillaAvatar.pose() takes. */
export function toPose(a, dt) {
  const pos = a.slice(1, 4); return { pos, yaw: a[4], scale: a[5], lean: a[6], roll: a[7], down: a[8], far: a[9] > .5, look: new T.Euler(a[10], a[11], a[12], 'YXZ'), dt,
    hands: [0, 1].map(i => { const q = a.slice(13 + i * 16, 29 + i * 16), f = q.slice(9); return { p: [0, 1, 2].map(k => pos[k] + q[k]), back: V(q.slice(3, 6)), fwd: V(q.slice(6, 9)), rate: 60, palm: a[9] > .5, fingers: Number.isNaN(f[0]) ? undefined : Object.fromEntries(FINGERS.map((n, k) => [n, f[k]])) }; }) };
}
