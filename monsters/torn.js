// Takes a gorilla apart. The model is cut once, along ragged lines through the neck, both shoulders and the waist, and every cut gets
// flesh and bone on both sides. A Torn body moves with the same bones as the whole one, so it can be swapped in while the player hangs there.
//   const t = new Torn(avatar);   const piece = t.take(['armL']);   t.restore();
import * as T from 'three';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export const PARTS = ['head', 'armL', 'armR', 'up', 'low'];
const CUTS = ['head', 'armL', 'armR', 'low'];                                    // the part that comes off at each cut. The other side is always 'up'
const jag = (x, y, z) => .5 * Math.sin(x * 71 + z * 53 + 1.3) + .3 * Math.sin(z * 97 - x * 83 + y * 61) + .35 * Math.sin((x + y - z) * 151);
let seed = 7; const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * seed / 2147483647; };
const cache = new WeakMap();

// ---- cutting, done once for each model
function cut(mesh) {
  if (cache.has(mesh.geometry)) return cache.get(mesh.geometry);
  const g = mesh.geometry, A = g.attributes, names = mesh.skeleton.bones.map(b => b.name), n0 = A.position.count, vs = [];
  const arm = s => { const i = names.map((n, k) => new RegExp(`^(upper_arm|lower_arm|hand|fingers|index|middle|ring|thumb)(_tip)?${s}$`).test(n) ? k : -1); return new Set(i.filter(k => k >= 0)); };
  const sets = { armL: arm('L'), armR: arm('R'), head: new Set(names.map((n, k) => /^(head|ear)/.test(n) ? k : -1).filter(k => k >= 0)) };
  for (let i = 0; i < n0; i++) vs.push({ p: V().fromBufferAttribute(A.position, i), n: V().fromBufferAttribute(A.normal, i), u: [A.uv.getX(i), A.uv.getY(i)], j: [0, 1, 2, 3].map(k => A.skinIndex.getComponent(i, k)), w: [0, 1, 2, 3].map(k => A.skinWeight.getComponent(i, k)) });
  const part = (v, set) => v.j.reduce((a, j, k) => a + (set.has(j) ? v.w[k] : 0), 0);
  // how far a point is past each cut. Above 0 it belongs to the part that comes off
  const S = V(.14, .505, -.01), D = V(.27, -.189, -.02).normalize(), field = {
    head: v => Math.min(v.p.y - .572 - .009 * jag(v.p.x, 0, v.p.z), (part(v, sets.head) - .22) * .25),
    armL: v => Math.min(v.p.clone().sub(S).dot(D) - .035 - .011 * jag(v.p.x, v.p.y, v.p.z), (part(v, sets.armL) - .3) * .2),
    armR: v => { const q = v.p.clone(); q.x *= -1; return Math.min(q.sub(S).dot(D) - .035 - .011 * jag(v.p.z, v.p.y, v.p.x), (part(v, sets.armR) - .3) * .2); },
    low: v => .335 + .010 * jag(v.p.x, 0, v.p.z) - v.p.y };
  const mix = (a, b, t) => { const m = new Map(); a.j.forEach((j, k) => m.set(j, (m.get(j) || 0) + a.w[k] * (1 - t))); b.j.forEach((j, k) => m.set(j, (m.get(j) || 0) + b.w[k] * t)); const e = [...m].sort((x, y) => y[1] - x[1]).slice(0, 4), s = e.reduce((q, x) => q + x[1], 0); while (e.length < 4) e.push([0, 0]);
    return { p: a.p.clone().lerp(b.p, t), n: a.n.clone().lerp(b.n, t).normalize(), u: [0, 1].map(k => a.u[k] + (b.u[k] - a.u[k]) * t), j: e.map(x => x[0]), w: e.map(x => x[1] / s) }; };
  const ix = g.index.array; let rest = []; for (let i = 0; i < ix.length; i += 3) rest.push([ix[i], ix[i + 1], ix[i + 2]]); const out = {}, rims = {};
  for (const c of CUTS) { const f = field[c], F = [], val = i => F[i] ??= f(vs[i]) || 1e-9, edge = new Map(), on = [], off = [], seg = [];
    const mid = (a, b) => { const k = a < b ? a + '_' + b : b + '_' + a; if (!edge.has(k)) { const t = val(a) / (val(a) - val(b)); edge.set(k, vs.push(mix(vs[a], vs[b], t)) - 1); } return edge.get(k); };
    for (const t of rest) { const s = t.map(i => val(i) > 0), n = s.filter(Boolean).length; if (n === 0) { on.push(t); continue; } if (n === 3) { off.push(t); continue; }
      const k = s.findIndex(x => x === (n === 1)), a = t[k], b = t[(k + 1) % 3], d = t[(k + 2) % 3], p = mid(a, b), q = mid(a, d), one = n === 1 ? off : on, two = n === 1 ? on : off; one.push([a, p, q]); two.push([p, b, d], [p, d, q]); seg.push([p, q]); }
    out[c] = off; rest = on; rims[c] = loops(seg, vs); }
  out.up = rest;
  // fur, with how far each point is from every cut, for the blood on it
  const used = new Map(), P = [], N = [], U = [], J = [], W = [], C = [], I = [], groups = {};
  for (const name of PARTS) { const start = I.length; for (const t of out[name]) for (const i of t) { const key = name + i; if (!used.has(key)) { const v = vs[i]; used.set(key, P.length / 3); P.push(...v.p.toArray()); N.push(...v.n.toArray()); U.push(...v.u); J.push(...v.j); W.push(...v.w);
      C.push(Math.abs(v.p.y - .572), v.p.clone().sub(S).length() - .02, V(-v.p.x, v.p.y, v.p.z).sub(S).length() - .02, Math.abs(v.p.y - .335)); } I.push(used.get(key)); } groups[name] = [start, I.length - start]; }
  const fur = new T.BufferGeometry(); fur.setAttribute('position', new T.Float32BufferAttribute(P, 3)); fur.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); fur.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); fur.setAttribute('skinIndex', new T.Uint16BufferAttribute(J, 4)); fur.setAttribute('skinWeight', new T.Float32BufferAttribute(W, 4)); fur.setAttribute('cuts', new T.Float32BufferAttribute(C, 4)); fur.setIndex(I);
  const made = { fur, groups, ...flesh(rims, vs, names) }; cache.set(mesh.geometry, made); return made;
}
// joins the cut edges into closed rings. Points on a texture seam are doubled, so they are matched by place
function loops(seg, vs) {
  const key = i => vs[i].p.toArray().map(v => Math.round(v * 2e4)).join(), next = new Map(); for (const [a, b] of seg) for (const [x, y] of [[a, b], [b, a]]) { const k = key(x); if (!next.has(k)) next.set(k, []); next.get(k).push(y); }
  const done = new Set(), all = []; for (const [a] of seg) { let i = a, k = key(i); if (done.has(k)) continue; const l = []; while (!done.has(k)) { done.add(k); l.push(i); const n = next.get(k).find(y => !done.has(key(y))); if (n === undefined) break; i = n; k = key(i); } if (l.length > 7) all.push(l); }
  return all.sort((a, b) => b.length - a.length).slice(0, 1);
}
// ---- what is inside: rings of skin, fat and muscle around a bone, hanging shreds, and for the waist a spine and some innards
const RED = [[.20, .012, .014], [.62, .27, .20], [.42, .022, .022], [.55, .050, .042], [.30, .010, .012]], BONE = [.80, .70, .52], MARROW = [.35, .05, .04];
function flesh(rims, vs, names) {
  const P = [], C = [], J = [], W = [], I = [], gore = {}, put = (p, c, v) => { P.push(p.x, p.y, p.z); const k = .82 + rnd(0, .36); C.push(c[0] * k, c[1] * k, c[2] * k); J.push(...v.j); W.push(...v.w); return P.length / 3 - 1; }, solid = n => { const k = Math.max(0, names.indexOf(n)); return { j: [k, 0, 0, 0], w: [1, 0, 0, 0] }; };
  const tube = (pts, r, c, v, n = 7, cap = c) => { let old = null; const x = V(), y = V(); pts.forEach((p, i) => { const d = (pts[i + 1] || p).clone().sub(pts[i - 1] || p).normalize(); x.set(Math.abs(d.y) > .8 ? 1 : 0, Math.abs(d.y) > .8 ? 0 : 1, 0).cross(d).normalize(); y.crossVectors(d, x); const R = typeof r === 'function' ? r(i / (pts.length - 1), i) : r, ring = []; for (let k = 0; k < n; k++) { const a = k / n * 6.2832; ring.push(put(p.clone().addScaledVector(x, Math.cos(a) * R).addScaledVector(y, Math.sin(a) * R), c, v)); }
      if (old) for (let k = 0; k < n; k++) { const q = (k + 1) % n; I.push(old[k], old[q], ring[k], old[q], ring[q], ring[k]); } old = ring; if (i === pts.length - 1 || !i) { const m = put(p, cap, v); for (let k = 0; k < n; k++) I.push(...(i ? [m, ring[k], ring[(k + 1) % n]] : [m, ring[(k + 1) % n], ring[k]])); } }); };
  for (const c of CUTS) for (const side of [c, 'up']) {
    const start = I.length, L = rims[c][0]; if (!L) { gore[c + '/' + side] = [start, 0]; continue; } const mid = V(); L.forEach(i => mid.add(vs[i].p)); mid.divideScalar(L.length); const nrm = V(); L.forEach((i, k) => { const a = vs[i].p.clone().sub(mid), b = vs[L[(k + 1) % L.length]].p.clone().sub(mid); nrm.add(a.cross(b)); }); nrm.normalize();
    const away = c === 'low' ? V(0, -1, 0) : c === 'head' ? V(0, 1, 0) : V(c === 'armL' ? .82 : -.82, -.57, 0), out = (side === 'up' ? away : away.clone().negate()), flip = nrm.dot(out) < 0;     // out: the way the wound faces
    const size = L.reduce((a, i) => a + vs[i].p.distanceTo(mid), 0) / L.length, R = [1, .90, .80, .52, .26]; let old = null;
    R.forEach((r, q) => { const ring = L.map((i, k) => { const p = vs[i].p.clone().lerp(mid, 1 - r); if (q) p.addScaledVector(out, size * (q === 1 ? .05 : -.10 + .16 * Math.sin(k * 1.7 + q * 2.1) * rnd(.3, 1))); return put(p, RED[q], vs[i]); }); if (old) for (let k = 0; k < L.length; k++) { const n = (k + 1) % L.length, t = [old[k], old[n], ring[k], old[n], ring[n], ring[k]]; if (flip) { t.reverse(); } I.push(...t); } old = ring; });
    const near = vs[L[0]], m = put(mid.clone().addScaledVector(out, -.01), RED[4], near); for (let k = 0; k < L.length; k++) { const n = (k + 1) % L.length; I.push(...(flip ? [old[n], old[k], m] : [old[k], old[n], m])); }
    // shreds of skin around the edge
    const step = Math.max(1, Math.round(L.length / 15)); for (let k = Math.floor(rnd(0, step)); k < L.length; k += step) { const v = vs[L[k]], a = v.p.clone().lerp(mid, .05), l = size * rnd(.18, .5), t = v.p.clone().sub(mid).normalize(); tube([0, .5, 1].map(q => a.clone().addScaledVector(out, l * q - .008).addScaledVector(t, size * (.10 * q - .22 * q * q)).add(V(rnd(-.006, .006), rnd(-.006, .006), rnd(-.006, .006)))), q => size * .085 * (1 - q * .85), RED[k % 2 ? 2 : 0], v, 5); }
    const hard = solid(c === 'low' ? (side === 'up' ? 'body' : 'body') : side === 'up' ? 'body' : c === 'head' ? 'head' : 'upper_arm' + c[3]);
    if (c === 'armL' || c === 'armR') { const l = side === 'up' ? .030 : .058, b = mid.clone().addScaledVector(out, -.03); tube([0, .55, .8, .93, 1].map(q => b.clone().addScaledVector(out, .03 + l * q)), (q, i) => [.017, .0165, .021, .020, .012][i], BONE, hard, 9, side === 'up' ? MARROW : BONE); }
    else { const n = side === 'up' && c === 'low' ? 5 : side === 'head' ? 4 : 2, back = V(0, 0, c === 'low' ? -.035 : -.028); for (let k = 0; k < n; k++) { const b = mid.clone().add(back).addScaledVector(out, -.006 + k * .026).add(V(.004 * Math.sin(k * 2), 0, -.004 * k * (k > 2))), r = .021 - .0016 * k; tube([0, .2, .5, .8, 1].map(q => b.clone().addScaledVector(out, q * .021)), (q, i) => r * [.62, .95, .72, .95, .62][i], BONE, hard, 8); tube([b.clone().addScaledVector(out, .010), b.clone().add(V(0, 0, -.034)).addScaledVector(out, .012)], q => .007 * (1 - .6 * q), BONE, hard, 5); } }
    if (c === 'low' && side === 'up') for (let k = 0; k < 5; k++) { const a = k * 1.35 + .4, b = mid.clone().add(V(Math.cos(a) * size * .42, .01, Math.sin(a) * size * .42 + .02)), l = [.21, .13, .17, .10, .15][k]; tube([...Array(9)].map((_, i) => { const q = i / 8; return b.clone().add(V(Math.sin(q * 9 + k) * .016 * q * 2, -l * q, Math.cos(q * 8 + k * 2) * .015 * q * 2)); }), (q, i) => .0125 * (i === 8 ? .5 : 1 + .16 * (i % 2)), k % 2 ? [.60, .16, .13] : [.48, .07, .07], hard, 7); }
    gore[c + '/' + side] = [start, I.length - start];
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setAttribute('skinIndex', new T.Uint16BufferAttribute(J, 4)); g.setAttribute('skinWeight', new T.Float32BufferAttribute(W, 4)); g.setIndex(I); g.computeVertexNormals(); return { flesh: g, gore };
}
// ---- wet meat, and fur that is soaked around the open cuts
export const meat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .24, metalness: 0, side: T.DoubleSide });
function bloody(from, open) { const m = from.clone(); m.onBeforeCompile = s => { s.uniforms.open_ = { value: open };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 cuts; varying vec4 vCuts; varying vec3 vRest;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCuts = cuts; vRest = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 open_; varying vec4 vCuts; varying vec3 vRest; float soak;').replace('#include <map_fragment>', `#include <map_fragment>
      vec3 q_ = vRest * 58.; float n_ = .5 + .25 * sin(q_.x + 2. * sin(q_.y * .7)) + .25 * sin(q_.z * 1.3 + 2. * sin(q_.x * .6 + q_.y)); vec4 k_ = open_ * (1. - smoothstep(vec4(.012), vec4(.03) + vec4(.10 * n_), vCuts)); soak = max(max(k_.x, k_.y), max(k_.z, k_.w)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.13, .005, .007), soak * .9);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .5, soak);'); }; m.customProgramCacheKey = () => 'bloody'; return m; }
/** Builds the cut model ahead of time, so that the first kill does not make the game stutter. */
export function prepare(avatar) { let m; avatar.model.traverse(o => { if (o.isSkinnedMesh && !o.userData.torn) m ??= o; }); return cut(m); }
export class Torn {
  constructor(avatar) {
    this.avatar = avatar; avatar.model.traverse(o => { if (o.isSkinnedMesh && !o.userData.torn) this.mesh ??= o; }); const M = this.mesh, c = this.c = cut(M); this.on = new Set(PARTS); this.open = new Set(); this.wet = new T.Vector4();
    const skin = (geo, mat) => { const g = new T.BufferGeometry(); for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); g.setIndex(geo.index); g.boundingSphere = new T.Sphere(V(0, .5, 0), 9); const m = new T.SkinnedMesh(g, mat); m.userData.torn = true; m.frustumCulled = false; m.bind(M.skeleton, M.bindMatrix); M.parent.add(m); return m; };
    this.fur = skin(c.fur, [bloody(M.material, this.wet)]); this.flesh = skin(c.flesh, [meat]); M.visible = false; this.hidden = []; this.show();
  }
  show() { const set = (g, l) => { g.clearGroups(); for (const [s, n] of l) if (n) g.addGroup(s, n, 0); }; set(this.fur.geometry, PARTS.filter(p => this.on.has(p)).map(p => this.c.groups[p])); set(this.flesh.geometry, this.wounds(this.on)); this.wet.set(...CUTS.map(c => this.open.has(c) ? 1 : 0)); }
  wounds(on) { const l = []; for (const c of this.open) for (const s of [c, 'up']) if (on.has(s)) l.push(this.c.gore[c + '/' + s]); return l; }
  /** Cuts loose what is named and returns it as one solid thing in world positions, clothes and all. Its own middle is its origin. */
  take(parts) {
    parts = parts.filter(p => this.on.has(p)); if (!parts.length) return null; for (const c of CUTS) if (parts.includes(c) !== parts.includes('up') && (this.on.has(c) || parts.includes(c)) && this.on.has('up')) this.open.add(c);
    const g = new T.Group(), set = new Set(parts); this.mesh.skeleton.bones.forEach(b => b.updateWorldMatrix(true, false)); this.mesh.skeleton.update(); const F = bake(this.fur, parts.map(p => this.c.groups[p]), true), wounds = this.wounds(set), wet = this.wet.clone().set(...CUTS.map(c => this.open.has(c) ? 1 : 0)), box = new T.Box3().setFromBufferAttribute(F.attributes.position), at = box.getCenter(V());
    F.translate(-at.x, -at.y, -at.z); const m = new T.Mesh(F, bloody(this.mesh.material, wet)); g.add(m); if (wounds.length) { const f = bake(this.flesh, wounds); f.translate(-at.x, -at.y, -at.z); g.add(new T.Mesh(f, meat)); } g.position.copy(at); g.updateMatrixWorld(true);
    // hats, glasses, scarves and backpacks go with the part they sit on
    for (const [bone, part] of [['head', 'head'], ['body', 'up']]) if (set.has(part)) for (const o of this.avatar.bone[bone].children) if (!o.isBone && o.visible) { o.updateWorldMatrix(true, true); const k = o.clone(); k.matrixAutoUpdate = true; k.traverse(q => { q.frustumCulled = true; }); g.matrixWorld.clone().invert().multiply(o.matrixWorld).decompose(k.position, k.quaternion, k.scale); g.add(k); o.visible = false; this.hidden.push(o); }
    parts.forEach(p => this.on.delete(p)); this.show(); g.userData.box = box; return g;
  }
  restore() { this.mesh.visible = true; this.hidden.forEach(o => { o.visible = true; }); for (const m of [this.fur, this.flesh]) { m.removeFromParent(); m.geometry.dispose(); } this.fur.material[0].dispose(); }
}
const m4 = new T.Matrix4(), sum = new T.Matrix4();
// freezes some triangles of a posed body into a plain model
function bake(mesh, ranges, fur) {
  const g = mesh.geometry, A = g.attributes, ix = g.index.array, map = new Map(), I = [], P = [], N = [], X = [], p = V(), n = V(), S = mesh.skeleton, B = S.bones.map((b, i) => new T.Matrix4().multiplyMatrices(b.matrixWorld, S.boneInverses[i]).multiply(mesh.bindMatrix));
  for (const [s, c] of ranges) for (let k = s; k < s + c; k++) { const i = ix[k]; if (!map.has(i)) { map.set(i, P.length / 3); const e = sum.elements; e.fill(0); for (let q = 0; q < 4; q++) { const w = A.skinWeight.getComponent(i, q); if (!w) continue; const b = B[A.skinIndex.getComponent(i, q)].elements; for (let z = 0; z < 16; z++) e[z] += b[z] * w; }
      p.fromBufferAttribute(A.position, i).applyMatrix4(sum); n.fromBufferAttribute(A.normal, i).transformDirection(sum); P.push(p.x, p.y, p.z); N.push(n.x, n.y, n.z); X.push(i); } I.push(map.get(i)); }
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); const copy = (k, s) => { const a = []; for (const i of X) for (let q = 0; q < s; q++) a.push(A[k].getComponent(i, q)); o.setAttribute(k, new T.Float32BufferAttribute(a, s)); }; if (fur) { copy('uv', 2); copy('cuts', 4); } else copy('color', 3); o.setIndex(I); return o;
}
