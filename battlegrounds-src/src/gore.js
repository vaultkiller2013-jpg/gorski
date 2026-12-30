import * as THREE from 'three';
import { world, addEnergy, GLOW_GLSL, NOISE_GLSL, SUN, V3, Q4, clamp, lerp, rand, randDir, smooth, damp } from './shared.js';
import { BLUE, RED, WHITE } from './vfx.js';

// Everything along an arm is measured as T: metres from the shoulder toward the fingertips on the unposed body.
const TIP = .76, JOINTS = [{ n: 'shoulder', at: 0, cut: .075, bone: 'Arm' }, { n: 'elbow', at: .258, cut: .235, bone: 'Arm' }, { n: 'wrist', at: .518, cut: .500, bone: 'ForeArm' }];
// Regrowth, in order. Each starts as the one before it reaches the fingertips.
export const HEAL = [['bone', 0, 1.6], ['nerves', 1.45, 2.8], ['arteries', 2.65, 4.0], ['skin', 3.85, 5.3], ['clothes', 5.2, 6.3]];
const C = (r, g, b) => new THREE.Color(r, g, b);
const BONE = C(.95, .89, .74), MARROW = C(.42, .05, .05), FLESH = C(.62, .05, .06), MEAT = C(.42, .015, .03), FAT = C(.95, .72, .42), NERVE = C(1, .80, .22), ARTERY = C(.85, .02, .04), VEIN = C(.16, .22, .62), BLOOD = C(.31, .003, .008), STEEL = C(.62, .67, .72);

const SOLID_V = (skin) => `${skin ? '#include <common>\n#include <skinning_pars_vertex>\n' : ''}uniform float uMirrorX; attribute vec3 tint; attribute vec3 info; varying vec3 vN,vW,vC,vP; varying vec3 vI;
void main(){ vC=tint; vI=info; vP=position; ${skin ? `
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  vN=normalize(objectNormal); vec4 sv=bindMatrix*vec4(position,1.); vec3 w=(boneMatX*sv*skinWeight.x+boneMatY*sv*skinWeight.y+boneMatZ*sv*skinWeight.z+boneMatW*sv*skinWeight.w).xyz;` : `
  vec4 q=vec4(position,1.); mat3 m3=mat3(modelMatrix);
  #ifdef USE_INSTANCING
  q=instanceMatrix*q; m3=m3*mat3(instanceMatrix);
  #endif
  vN=normalize(m3*normal); vec3 w=(modelMatrix*q).xyz;`}
  vW=w; if(uMirrorX>-90.) w.x=2.*uMirrorX-w.x; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`;
// info: x = T along the arm, y = layer (0 bone 1 nerve 2 vessel 3 skin), z = how wet it looks
const SOLID_F = `varying vec3 vN,vW,vC,vP; varying vec3 vI; uniform vec3 uSun,uCam,uTone; uniform float uMirrorX,uBase,uGlow,uTime; uniform vec4 uFront; ${GLOW_GLSL} ${NOISE_GLSL}
void main(){ vec3 cam=uCam; if(uMirrorX>-90.) cam.x=2.*uMirrorX-cam.x; vec3 n=normalize(vN),v=normalize(cam-vW); if(dot(n,v)<0.) n=-n; vec3 c=vC; float hot=0.;
  if(uBase>=0.){ if(vI.x<uBase-.004) discard; float f=vI.y<.5?uFront.x:vI.y<1.5?uFront.y:vI.y<2.5?uFront.z:uFront.w; float e=f+(n3(vP*160.)-.5)*.02-vI.x; if(e<0.) discard; hot=exp(-e*42.)*uGlow; }
  float l=smoothstep(.0,.1,dot(n,uSun)); c*=mix(vec3(.55,.5,.66),vec3(1.),l);
  float s=pow(max(dot(n,normalize(uSun+v)),0.),60.); c+=vec3(1.,.93,.9)*smoothstep(.25,.4,s)*vI.z*.85; c+=vec3(.5,.3,.35)*pow(1.-max(dot(n,v),0.),3.)*vI.z*.35;
  c+=(c*1.4+.05)*energyLight(vW,n); c+=(uTone*1.5+vec3(.7)*hot)*hot; gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`;

// Collects tubes and surfaces into one mesh.
export const INK = { BONE, MARROW, FLESH, MEAT, FAT, NERVE, ARTERY, VEIN, BLOOD };
export class Build {
  constructor() { this.p = []; this.n = []; this.c = []; this.i = []; this.x = []; this.si = []; this.sw = []; }
  vert(p, n, c, info, sk) { this.p.push(p.x, p.y, p.z); this.n.push(n.x, n.y, n.z); this.c.push(c.r, c.g, c.b); this.i.push(...info); if (sk) { this.si.push(...sk[0]); this.sw.push(...sk[1]); } return this.p.length / 3 - 1; }
  // pts: [{ p, r, T, c, sk }]
  tube(pts, sides, layer, wet, close = true) {
    const d = new V3(), a = new V3(1, .3, .2), b = new V3(), q = new V3(), P = new V3(); let last;
    pts.forEach((o, k) => { d.copy(pts[Math.min(k + 1, pts.length - 1)].p).sub(pts[Math.max(k - 1, 0)].p).normalize(); a.addScaledVector(d, -a.dot(d)).normalize(); b.crossVectors(d, a); const row = [];
      for (let s = 0; s < sides; s++) { const t = s / sides * 6.28318; q.copy(a).multiplyScalar(Math.cos(t)).addScaledVector(b, Math.sin(t)); row.push(this.vert(P.copy(o.p).addScaledVector(q, o.r), q, o.c, [o.T, layer, wet], o.sk)); }
      if (last) for (let s = 0; s < sides; s++) { const s1 = (s + 1) % sides; this.x.push(last[s], row[s], last[s1], last[s1], row[s], row[s1]); }
      if (close && (k === 0 || k === pts.length - 1)) { const m = this.vert(P.copy(o.p).addScaledVector(d, k ? o.r * .6 : -o.r * .6), q.copy(d).multiplyScalar(k ? 1 : -1), o.c, [o.T, layer, wet], o.sk); for (let s = 0; s < sides; s++) this.x.push(m, row[s], row[(s + 1) % sides]); }
      last = row; });
  }
  geo() { const g = new THREE.BufferGeometry(), f = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k)); f('position', this.p, 3); f('normal', this.n, 3); f('tint', this.c, 3); f('info', this.i, 3); if (this.si.length) { g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(this.si, 4)); f('skinWeight', this.sw, 4); } g.setIndex(this.x); return g; }
}

export class Gore {
  constructor(scene, avatar, fx, haptic, hint) {
    Object.assign(this, { scene, fx, haptic, hint }); this.tone = BLUE; this.time = 0; this.log = []; this.pieces = []; this.drops = []; this.pressed = false; this.stain = 0;
    this.common = { ...world, uSun: { value: SUN }, uCam: { value: new V3() }, uTone: { value: new V3() } }; this.bodies = []; this.use(this.body(avatar)); this.saw(); this.blood();
  }
  // A body that can be cut: its skeleton, and what is inside the arms.
  body(avatar, o = {}) { const top = avatar.top, sk = top.skeleton, B = { avatar, top, sk, index: Object.fromEntries(sk.bones.map((b, i) => [b.name, i])), rate: avatar.look.heal, bare: avatar.look.bare, ...o }; B.arms = [0, 1].map((i) => this.arm(i, B)); if (o.doll) { B.legs = [0, 1].map((i) => this.leg(i, B)); B.neck = this.neck(B); } this.bodies.push(B); return B; }
  use(B) { if (this.avatar) this.mend(this.me); this.me = B; this.avatar = B.avatar; this.arms = B.arms; }
  say(e) { this.log.push({ e, t: +this.time.toFixed(2) }); if (this.log.length > 80) this.log.shift(); }
  mat(skin, own, mirror) { return new THREE.ShaderMaterial({ vertexShader: SOLID_V(skin), fragmentShader: SOLID_F, side: THREE.DoubleSide, uniforms: { ...this.common, uBase: { value: -1 }, uGlow: { value: 0 }, uFront: { value: new THREE.Vector4() }, ...own, uMirrorX: { value: mirror ? -4.5 : -100 } }, ...(mirror ? { stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc } : {}) }); }
  // a mesh and its reflection
  pair(geo, own = {}, parent = this.scene) { const m = new THREE.Mesh(geo, this.mat(false, own)), r = new THREE.Mesh(geo, this.mat(false, own, true)); r.renderOrder = 6; r.frustumCulled = m.frustumCulled = false; const g = new THREE.Group(); g.add(m, r); parent.add(g); return g; }

  // ---- what an arm is made of -------------------------------------------------------------------
  arm(i, B) {
    const s = i ? 'Right' : 'Left', R = B.avatar.rest, at = (n) => R[`bone_${s}${n}`].p, S = at('Arm'), E = at('ForeArm'), W = at('Hand'), size = W.distanceTo(S) / .518, u = W.clone().sub(S).normalize(), v = new V3().crossVectors(u, new V3(0, 0, 1)).normalize(), w = new V3().crossVectors(u, v);
    const id = (n) => B.index[`bone_${s}${n}`], T = (p) => p.clone().sub(S).dot(u) / size, b = new Build();
    const sk = (t) => { const e = smooth(.225, .29, t), h = smooth(.5, .535, t); return h > 0 ? [[id('ForeArm'), id('Hand'), 0, 0], [1 - h, h, 0, 0]] : [[id('Arm'), id('ForeArm'), 0, 0], [1 - e, e, 0, 0]]; };
    const line = (t) => t < .258 ? S.clone().lerp(E, t / .258) : E.clone().lerp(W, (t - .258) / .26), off = (t, x, y) => line(t).addScaledVector(v, x).addScaledVector(w, y);
    const fingers = [0, 1, 2, 3, 4].map((k) => { const A = R[`bone_${s}_Finger${k}1`].p, B = R[`bone_${s}_Finger${k}2`].p, d = B.clone().sub(A).normalize(); return { k, A, B, end: B.clone().addScaledVector(d, k ? .036 : .026), a: id(`_Finger${k}1`), b: id(`_Finger${k}2`) }; });
    const one = (n) => [[n, 0, 0, 0], [1, 0, 0, 0]], HB = one(id('Hand'));
    // bones: knobbly ends, thinner in the middle
    const bone = (P, Q, r, end, sk1, n = 9) => { const pts = []; for (let k = 0; k <= n; k++) { const t = k / n, e = Math.abs(t * 2 - 1), p = P.clone().lerp(Q, t); pts.push({ p, r: r + (end - r) * smooth(.62, .93, e) * (1 - .35 * smooth(.95, 1, e)), T: T(p), c: BONE, sk: typeof sk1 === 'function' ? sk1(T(p)) : sk1 }); } b.tube(pts, 9, 0, .12); };
    const arm1 = one(id('Arm')), arm2 = one(id('ForeArm')), low = (t) => t > .4 ? sk(t) : arm2;
    bone(line(0), line(.247), .0125, .023, arm1, 14); bone(off(.264, .004, .012), off(.526, .002, .010), .0075, .0125, low, 16); bone(off(.258, -.004, -.011), off(.524, -.002, -.009), .0068, .0115, low, 16);
    for (const [x, y, z] of [[.522, .012, .004], [.524, -.004, -.004], [.523, -.018, .003], [.534, .006, 0], [.535, -.012, -.002]]) { const p = off(.51, 0, 0).addScaledVector(u, x - .51).addScaledVector(w, y).addScaledVector(v, z); bone(p.clone().addScaledVector(u, -.005), p.clone().addScaledVector(u, .006), .0075, .006, HB, 3); }
    for (const f of fingers) { const from = W.clone().lerp(f.A, f.k ? .26 : .2); bone(from, f.A.clone().lerp(W, .06), .0036, .0062, HB, 7); bone(f.A, f.B.clone().lerp(f.A, .05), .0036, .0056, one(f.a), 6); bone(f.B, f.end, .003, .0048, one(f.b), 6); }
    // strands that wander down the arm, then follow the fingers
    const wire = (layer, c, r, t0, t1, a0, turn, rad, seed, wet) => { const pts = [], n = Math.ceil((t1 - t0) / .013); for (let k = 0; k <= n; k++) { const t = t0 + (t1 - t0) * k / n, a = a0 + turn * t * 6 + Math.sin(t * 38 + seed) * .32, q = rad * (1 - .32 * smooth(.3, .52, t)) * (1 + .16 * Math.sin(t * 61 + seed * 2)), p = off(t, Math.cos(a) * q, Math.sin(a) * q); pts.push({ p, r: r * (1 - .35 * (t - t0)), T: t, c, sk: sk(t) }); }
      b.tube(pts, 6, layer, wet); for (let k = 3; k < pts.length - 3; k += 3 + ((seed * 7 + k) % 3 | 0)) { const o = pts[k], d = randDir().addScaledVector(u, 1.1).normalize(), tw = []; const L = rand(.02, .045); for (let m = 0; m <= 4; m++) { const p = o.p.clone().addScaledVector(d, L * m / 4); p.x += Math.sin(m * 2 + k) * .0025; p.z += Math.cos(m * 1.7 + k) * .0025; const ax = line(o.T), l = p.distanceTo(ax); if (l > .034) p.sub(ax).multiplyScalar(.034 / l).add(ax); tw.push({ p, r: r * (.5 - m * .09), T: o.T + L * m / 4, c, sk: o.sk }); } b.tube(tw, 4, layer, wet); } return pts[pts.length - 1]; };
    const hand = (layer, c, r, from, f, side, wet) => { const o = new V3().copy(w).multiplyScalar(side * .0045).addScaledVector(v, side * .004), pts = [{ ...from, r }], add = (p, k) => pts.push({ p: p.clone().add(o), r: r * (1 - pts.length * .05), T: T(p), c, sk: k }); for (let n = 1; n < 5; n++) add(from.p.clone().sub(o).lerp(f.A, n / 5).addScaledVector(v, Math.sin(n * 1.9 + f.k) * .003), HB); add(f.A, one(f.a)); add(f.A.clone().lerp(f.B, .5), one(f.a)); add(f.B, one(f.b)); add(f.B.clone().lerp(f.end, .85), one(f.b)); b.tube(pts, 5, layer, wet); };
    const N = [wire(1, NERVE, .0024, .02, .52, .4, .5, .021, 1, .3), wire(1, NERVE, .0021, .02, .52, 2.6, -.4, .023, 2.4, .3), wire(1, NERVE, .0019, .05, .52, 4.6, .7, .022, 4.1, .3)]; fingers.forEach((f) => hand(1, NERVE, .0014, N[f.k % 3], f, 1, .3));
    const A = [wire(2, ARTERY, .0042, .0, .52, 1.4, .3, .017, .6, 1), wire(2, ARTERY, .0031, .24, .52, 3.6, -.5, .018, 3.3, 1), wire(2, VEIN, .0031, .0, .52, 5.5, .3, .028, 5.2, .8), wire(2, VEIN, .0026, .03, .52, 3.1, .6, .029, 1.9, .8)]; fingers.forEach((f) => { hand(2, ARTERY, .0019, A[f.k % 2], f, -1, 1); hand(2, VEIN, .0015, A[2 + f.k % 2], f, 1.7, .8); });
    // the skin a sleeve normally hides; the hand has its own
    const rad = (t) => lerp(.050, .041, smooth(.0, .2, t)) - .004 * smooth(.2, .26, t) + .003 * Math.sin(clamp((t - .26) / .15) * Math.PI) - .009 * smooth(.36, .51, t), tone = B.avatar.skinTone, pts = []; if (!B.bare) for (let k = 0; k <= 30; k++) { const t = .01 + .515 * k / 30; pts.push({ p: line(t), r: rad(t), T: t, c: tone, sk: sk(t) }); } if (!B.bare) b.tube(pts, 14, 3, .08); // a bare arm already has all its skin
    const own = { uBase: { value: 9 }, uGlow: { value: 0 }, uTone: B.avatar.uni.uTone, uFront: { value: new THREE.Vector4() } }, geo = b.geo(), mk = (mir) => { const m = new THREE.SkinnedMesh(geo, this.mat(true, own, mir)); m.bind(B.sk, B.top.bindMatrix); m.frustumCulled = false; m.matrixAutoUpdate = false; m.visible = false; if (mir) m.renderOrder = 6; this.scene.add(m); return m; };
    return { B, i, s, S, u, v, w, line, size, own, meshes: [B.top], inner: [mk(false), mk(true)], uni: B.avatar.uni.uArm.value[i], cut: null, heal: -1, stage: -1, bleed: 0, clear: true, prev: null, stump: null };
  }
  // Legs and necks have no inner layers, only the wound.
  leg(i, B) { const s = i ? 'Right' : 'Left', R = B.avatar.rest, at = (n) => R[`bone_${s}${n}`].p, S = at('LegUpper'), E = at('Leg'), W = at('Ankle'), u = W.clone().sub(S).normalize(), v = new V3().crossVectors(u, new V3(0, 0, 1)).normalize(), w = new V3().crossVectors(u, v);
    return { B, i, s, S, u, v, w, leg: true, size: W.distanceTo(S) / .518, line: (t) => t < .259 ? S.clone().lerp(E, t / .259) : E.clone().lerp(W, (t - .259) / .259), meshes: B.avatar.legs, inner: [], uni: B.avatar.uni.uLeg.value[i], cut: null, heal: -1, stage: -1, bleed: 0, stump: null }; }
  // The head meets the neck at an open edge: the wound is fitted to that loop.
  neck(B) {
    const top = B.top.geometry, p = top.attributes.position, ix = top.index, key = (k) => `${Math.round(p.getX(k) * 5e3)},${Math.round(p.getY(k) * 5e3)},${Math.round(p.getZ(k) * 5e3)}`, E = new Map(), adj = new Map(), S0 = B.avatar.rest.bone_Neck.p, H0 = B.avatar.rest.bone_Head.p, pt = (k) => new V3().fromBufferAttribute(p, k);
    for (let q = 0; q < ix.count; q += 3) for (const [e, f] of [[0, 1], [1, 2], [2, 0]]) { const a = ix.getX(q + e), b = ix.getX(q + f), A = key(a), C = key(b); if (A === C) continue; const n = A < C ? A + '|' + C : C + '|' + A; if (E.has(n)) E.set(n, null); else E.set(n, [a, b, A, C]); }
    for (const e of E.values()) if (e) for (const [x, y, v] of [[e[2], e[3], e[0]], [e[3], e[2], e[1]]]) { if (!adj.has(x)) adj.set(x, { k: v, to: [] }); adj.get(x).to.push(y); }
    let best = null; const seen = new Set(); for (const s of adj.keys()) { if (seen.has(s)) continue; const L = []; let x = s; while (x && !seen.has(x)) { seen.add(x); const o = adj.get(x); L.push(o.k); x = o.to.find((y) => !seen.has(y)); } if (L.length < 6) continue; const c = L.reduce((a, k) => a.add(pt(k)), new V3()).divideScalar(L.length), d = c.distanceTo(S0.clone().lerp(H0, .9)); if (!best || d < best.d) best = { L, c, d }; }
    const { L, c } = best, u = new V3(); L.forEach((k, i) => { const a = pt(k).sub(c), b = pt(L[(i + 1) % L.length]).sub(c); u.add(a.cross(b)); }); u.normalize(); if (u.y < 0) u.negate(); const v = new V3().crossVectors(u, new V3(0, 0, 1)).normalize(), w = new V3().crossVectors(u, v), N = 40, rim = new Array(N).fill(0), mix = new Map();
    L.forEach((k, i) => { const a = pt(k).sub(c), b = pt(L[(i + 1) % L.length]).sub(c); for (let q = 0; q < 12; q++) { _v.lerpVectors(a, b, q / 12); const x = _v.dot(v), y = _v.dot(w), s = Math.round((Math.atan2(y, x) / 6.28318 + 1) * N) % N; rim[s] = Math.max(rim[s], Math.hypot(x, y)); } for (let q = 0; q < 4; q++) { const n = top.attributes.skinIndex.getComponent(k, q), W = top.attributes.skinWeight.getComponent(k, q) / L.length; if (W) mix.set(n, (mix.get(n) || 0) + W); } }); for (let q = 0; q < N; q++) rim[q] ||= rim[(q + N - 1) % N] || .05;
    return { B, i: 0, s: '', S: c, u, v, w, neck: true, size: 1, loop: rim, mix: [...mix], uni: B.avatar.uni.uNeck.value[1], line: (t) => c.clone().addScaledVector(u, t), meshes: B.avatar.head, inner: [], cut: null, heal: -1, bleed: 0, stump: null };
  }
  // The cut end itself: a lumpy face of muscle ringed with skin, with broken bone and vessel ends standing out of it.
  face(A, J, dir, sleeve) {
    const b = new Build(), c0 = this.mid(A, J.cut), n = A.u.clone().multiplyScalar(dir), RN = 40, RR = 9, P = new V3(), rows = [];
    const on = (x, y, h) => c0.clone().addScaledVector(A.v, x).addScaledVector(A.w, y).addScaledVector(n, h), info = [J.cut, 0, 1], seed = rand(50), wob = (t, f) => Math.sin(t * f + seed) * .5 + Math.sin(t * f * 1.7 + seed * 2.3) * .5;
    for (let r = 0; r <= RR; r++) { const row = [], k = r / RR; for (let s = 0; s < RN; s++) { const t = s / RN * 6.28318, edge = sleeve[s] * (.992 - .03 * k * (r < RR)), x = Math.cos(t) * edge * k, y = Math.sin(t) * edge * k, lump = (Math.sin(x * 260 + seed) * Math.sin(y * 300 + seed) * .0032 + wob(t, 9) * .0022) * (k > .9 ? .4 : 1), h = .004 + lump + (1 - k * k) * .009 + (r === RR ? -.004 - Math.abs(wob(t, 13)) * .003 : 0);
        const fibre = Math.sin(t * 34 + k * 9) * .5 + .5, c = k > .93 ? A.B.avatar.skinTone.clone().lerp(ARTERY, .35) : k > .82 ? FAT.clone().lerp(FLESH, .3 + .5 * fibre * fibre) : FLESH.clone().lerp(MEAT, .75 * fibre + (Math.sin(t * 5 + seed) > .75 ? .4 : 0)); row.push(b.vert(on(x, y, h), P.copy(n).addScaledVector(A.v, Math.cos(t) * k * .5 + lump * 70).addScaledVector(A.w, Math.sin(t) * k * .5 - lump * 60).normalize(), c, info)); } rows.push(row); }
    for (let r = 0; r < RR; r++) for (let s = 0; s < RN; s++) { const s1 = (s + 1) % RN; b.x.push(rows[r][s], rows[r + 1][s], rows[r][s1], rows[r][s1], rows[r + 1][s], rows[r + 1][s1]); }
    // broken bone: a jagged ivory ring around red marrow
    const bones = J.n === 'wrist' ? [[.002, .012, .0098], [-.002, -.0105, .0088]] : [[0, 0, J.n === 'elbow' ? .0165 : .0165]];
    for (const [x, y, r] of bones) { const M = 16, ring = (rr, h, c, jag, wet) => Array.from({ length: M }, (_, s) => { const t = s / M * 6.28318, j = jag * (.5 + .5 * Math.sin(s * 2.7 + seed)) * (s % 2 ? 1 : .35); return b.vert(on(x + Math.cos(t) * rr, y + Math.sin(t) * rr, h + j), P.copy(A.v).multiplyScalar(Math.cos(t)).addScaledVector(A.w, Math.sin(t)).addScaledVector(n, .35).normalize(), c, [J.cut, 0, wet]); });
      const tall = dir > 0 ? .026 : .012, R = [ring(r * 1.12, .002, BONE.clone().lerp(BLOOD, .75), 0, 1), ring(r, .012, BONE.clone().lerp(BLOOD, .22), 0, .5), ring(r * .97, tall, BONE, .012, .15), ring(r * .58, tall - .001, BONE.clone().multiplyScalar(.86), .008, .15), ring(r * .5, tall - .008, MARROW, 0, 1), ring(.0008, tall - .006, MARROW.clone().multiplyScalar(1.4), 0, 1)];
      for (let q = 0; q < R.length - 1; q++) for (let s = 0; s < M; s++) { const s1 = (s + 1) % M; b.x.push(R[q][s], R[q + 1][s], R[q][s1], R[q][s1], R[q + 1][s], R[q + 1][s1]); } }
    // severed vessels, nerves and strings of flesh
    const m = sleeve.reduce((a, x) => a + x, 0) / RN, stub = (a, q, r, L, c, wet) => { const pts = [], x = Math.cos(a) * m * q, y = Math.sin(a) * m * q; for (let k = 0; k < 6; k++) { const t = k / 5; pts.push({ p: on(x * (1 + t * .25), y * (1 + t * .25), .002 + L * t).add(_v.set(Math.sin(t * 4 + a) * L * .18, -L * t * t * .55, Math.cos(t * 3 + a) * L * .18)), r: r * (1 - t * .35), T: J.cut, c }); } b.tube(pts, 7, 0, wet); };
    stub(1.4, .55, .0045, .016, ARTERY, 1); stub(3.7, .6, .0036, .014, ARTERY, 1); stub(5.3, .62, .0038, .013, VEIN, 1); stub(.5, .5, .002, .034, NERVE, .5); stub(2.7, .58, .0018, .028, NERVE, .5); for (let k = 0; k < 7; k++) stub(rand(6.28), rand(.7, .92), rand(.0025, .005), rand(.012, .032), FLESH.clone().lerp(MEAT, rand(1)), 1);
    return b.geo();
  }
  // how wide the sleeve is all the way round at the cut
  rim(A, J) {
    if (A.loop) return A.loop;
    const N = 40, out = new Array(N).fill(0), c = this.mid(A, J.cut), sg = A.i || A.neck ? 1 : -1, mix = new Map(), a = new V3(), b = new V3(); let tw = 0;
    for (const m of A.meshes) { const G = m.geometry, p = G.attributes.position, T = G.attributes.arm, si = G.attributes.skinIndex, sw = G.attributes.skinWeight, ix = G.index, at = (e, f, o) => { const x = T.getX(e) * sg, y = T.getX(f) * sg, t = (J.cut - x) / (y - x); o.fromBufferAttribute(p, e).lerp(_x.fromBufferAttribute(p, f), t); for (const [v, w] of [[e, 1 - t], [f, t]]) for (let q = 0; q < 4; q++) { const W = sw.getComponent(v, q) * w; if (W) { const B = si.getComponent(v, q); mix.set(B, (mix.get(B) || 0) + W); tw += W; } } };
      for (let q = 0; q < ix.count; q += 3) { const v = [ix.getX(q), ix.getX(q + 1), ix.getX(q + 2)], t = v.map((e) => T.getX(e) * sg - J.cut); if (v.some((e) => T.getX(e) * sg <= .001) || t.every((x) => x > 0) || t.every((x) => x <= 0)) continue; const P = [a, b]; let n = 0; for (const [e, f] of [[0, 1], [1, 2], [2, 0]]) if (t[e] > 0 !== t[f] > 0 && n < 2) at(v[e], v[f], P[n++]); if (n < 2) continue;
        for (let u = 0; u <= 6; u++) { _v.lerpVectors(a, b, u / 6).sub(c); const x = _v.dot(A.v), y = _v.dot(A.w), l = Math.hypot(x, y), S = Math.round((Math.atan2(y, x) / 6.28318 + 1) * N) % N; if (l < .2) out[S] = Math.max(out[S], l); } } }
    A.mix = [...mix].map(([B, w]) => [B, w / tw]).filter(([, w]) => w > .004); const ok = out.filter((x) => x), mean = ok.reduce((x, y) => x + y, 0) / (ok.length || 1) || .045; if (!ok.length) return out.fill(mean);
    return out.map((x, q) => { if (x) return x; let l = 1, r = 1; while (!out[(q - l + N) % N]) l++; while (!out[(q + r) % N]) r++; return lerp(out[(q - l + N) % N], out[(q + r) % N], l / (l + r)); }); }
  // the middle of the limb where a cut at T goes through
  mid(A, t) { const c = A.line(t); return c.addScaledVector(A.u, t * A.size - c.clone().sub(A.S).dot(A.u)); }
  // Moves with the skin around the cut, blended across bones the way the skin is.
  boneM(A, J, out) { const S = A.B.sk, B = A.mix || [[A.B.index[`bone_${A.s}${J.bone}`], 1]]; out.elements.fill(0); let w0 = 0; for (const [k, w] of B) { _n.multiplyMatrices(S.bones[k].matrixWorld, S.boneInverses[k]); for (let q = 0; q < 16; q++) out.elements[q] += _n.elements[q] * w; w0 += w; } for (let q = 0; q < 16; q++) out.elements[q] /= w0; return out; }

  // ---- the saw -------------------------------------------------------------------------------------
  saw() {
    const at = this.at = new V3(-1.9, 1.0, 2.75), R = this.R = .3, g = this.sawG = new THREE.Group(); this.scene.add(g);
    const wood = new THREE.MeshLambertMaterial({ color: 0x9a6b3d }), dark = new THREE.MeshLambertMaterial({ color: 0x39424c }), red = new THREE.MeshLambertMaterial({ color: 0xb8342a }); g.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, 2.2)); const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.copy(SUN); g.add(sun, sun.target);
    const box = (w, h, d, x, y, z, m) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(at.x + x, y, at.z + z); g.add(q); return q; };
    box(.95, .06, .34, 0, .86, 0, wood); for (const x of [-.4, .4]) for (const z of [-.12, .12]) box(.07, .84, .07, x, .42, z, wood); box(.86, .06, .05, 0, .3, .12, wood); box(.86, .06, .05, 0, .3, -.12, wood);
    box(.68, .1, .1, 0, .93, .075, dark); box(.68, .1, .1, 0, .93, -.075, dark); box(.2, .16, .12, 0, .97, -.11, red); this.top0 = { x: .475, z: .17, y: .89 };
    // blade with real teeth
    const n = 26, sh = new THREE.Shape(); for (let k = 0; k < n; k++) { const a = -k / n * 6.28318, b = -(k + .72) / n * 6.28318; sh[k ? 'lineTo' : 'moveTo'](Math.cos(a) * R, Math.sin(a) * R); sh.lineTo(Math.cos(b) * R * .86, Math.sin(b) * R * .86); } sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: .006, bevelEnabled: false }); geo.translate(0, 0, -.003);
    this.bladeU = { ...this.common, uBlood: { value: 0 } }; this.blade = new THREE.Mesh(geo, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: this.bladeU, vertexShader: `varying vec3 vO,vN,vW; void main(){ vO=position; vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `varying vec3 vO,vN,vW; uniform float uBlood; uniform vec3 uSun,uCam; ${GLOW_GLSL} ${NOISE_GLSL} void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.) n=-n; float r=length(vO.xy)/${R.toFixed(2)}; vec3 c=vec3(.52,.57,.62)*(.8+.12*sin(r*90.)); if(abs(r-.62)<.012||r<.2) c=vec3(.2,.23,.27); if(r<.09) c=vec3(.75,.6,.25);
        vec2 q=normalize(vW.xy-vec2(${at.x.toFixed(2)},${at.y.toFixed(2)})); c+=vec3(.5)*pow(abs(dot(q,normalize(vec2(.7,.5)))),18.)*step(.2,r); float b=smoothstep(.12,-.05,1.05-r+(n3(vO*26.)-.5)*1.1-uBlood*.85); c=mix(c,vec3(.36,.004,.012)+.25*pow(abs(dot(q,vec2(.8,.6))),30.),b*step(.001,uBlood)); c+=c*2.*energyLight(vW,n); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }` })); this.blade.position.copy(at); g.add(this.blade);
  }

  // ---- blood: solid drops in the air, solid splats where they land -----------------------------------
  blood() {
    const tint = (g, wet = 1) => { const n = g.attributes.position.count, t = new Float32Array(n * 3), f = new Float32Array(n * 3); for (let i = 0; i < n; i++) { t.set([BLOOD.r, BLOOD.g, BLOOD.b], i * 3); f.set([0, 0, wet], i * 3); } g.setAttribute('tint', new THREE.BufferAttribute(t, 3)); g.setAttribute('info', new THREE.BufferAttribute(f, 3)); return g; };
    const mk = (geo, n) => { const m = new THREE.InstancedMesh(geo, this.mat(false, {}), n); m.count = n; m.frustumCulled = false; for (let i = 0; i < n; i++) m.setMatrixAt(i, ZERO); this.scene.add(m); return m; };
    this.dropM = mk(tint(new THREE.IcosahedronGeometry(1, 1)), 260);
    // a splat is a low dome with long fingers and stray beads around it
    const splat = (seed) => { const b = new Build(), dome = (cx, cz, r, spikes, h) => { const N = spikes ? 44 : 10, ring = [], c = b.vert(_v.set(cx, h, cz), _w.set(0, 1, 0), BLOOD, [0, 0, 1]); let last = null; for (const k of [.45, .8, 1]) { const row = []; for (let s = 0; s < N; s++) { const t = s / N * 6.28318, f = spikes ? .74 + .12 * Math.sin(t * 3 + seed) + .09 * Math.sin(t * 8 + seed * 3) + .42 * Math.max(0, Math.sin(t * spikes + seed * 1.7)) ** 7 : 1, q = r * k * (1 + (f - 1) * k); row.push(b.vert(_v.set(cx + Math.cos(t) * q, h * (1 - k ** 3), cz + Math.sin(t) * q), _w.set(Math.cos(t) * k, 1.1 - k * .7, Math.sin(t) * k).normalize(), k > .9 ? BLOOD.clone().multiplyScalar(.7) : BLOOD, [0, 0, 1])); } if (!last) for (let s = 0; s < N; s++) b.x.push(c, row[(s + 1) % N], row[s]); else for (let s = 0; s < N; s++) { const s1 = (s + 1) % N; b.x.push(last[s], last[s1], row[s], last[s1], row[s1], row[s]); } last = row; } };
      dome(0, 0, 1, 7 + seed % 5, .13); for (let k = 0; k < 9; k++) { const a = k * 2.4 + seed, d = 1.1 + ((k * 37 + seed * 11) % 10) / 12; dome(Math.cos(a) * d, Math.sin(a) * d, .05 + ((k * 13 + seed) % 7) / 60, 0, .05); } return b.geo(); };
    this.splats = [1, 4, 8].map((s) => { const m = mk(splat(s), 70); return { m, i: 0, list: Array.from({ length: 70 }, () => ({ t: 1e3 })) }; });
  }
  drop(p, v, r) { if (this.drops.length < 260) this.drops.push({ p: p.clone(), v: v.clone(), r, t: 0 }); }
  spray(p, dir, n, v0, v1, spread, r = .009) { for (let k = 0; k < n; k++) this.drop(_w.copy(p).addScaledVector(randDir(), .02), randDir().multiplyScalar(spread).add(dir).normalize().multiplyScalar(rand(v0, v1)), r * rand(.3, 1) * rand(.6, 1.5)); }
  mist(p, k = 1) { this.fx.parts.smoke(p, .05 * k, 5, C(.36, .008, .016), 1.1, .16 * k); } // the fine red cloud a deep cut leaves in the air
  splat(x, y, z, r) { const S = this.splats[(Math.random() * 3) | 0]; S.i = (S.i + 1) % 70; S.list[S.i] = { x, y, z, r, a: rand(6.28), t: 0 }; }
  flow(dt) {
    let n = 0; const T = this.top0, G = this.at; for (const d of this.drops) { d.t += dt; d.v.y -= 9.8 * dt; d.p.addScaledVector(d.v, dt); const on = Math.abs(d.p.x - G.x) < T.x && Math.abs(d.p.z - G.z) < T.z && d.p.y < T.y && d.p.y - d.v.y * dt >= T.y - .02; if (on || d.p.y < .035) { if (d.r > .0045) this.splat(d.p.x, on ? T.y + .004 : .034, d.p.z, d.r * rand(5, 9) * (on ? .6 : 1.25)); continue; } if (d.t > 3) continue; const sp = d.v.length(); _q.setFromUnitVectors(_y, _v.copy(d.v).normalize()); this.dropM.setMatrixAt(n, _m.compose(d.p, _q, _v.set(d.r * .8, d.r * (1 + sp * .22), d.r * .8))); this.drops[n++] = d; }
    this.drops.length = n; this.dropM.count = n; this.dropM.instanceMatrix.needsUpdate = true;
    for (const S of this.splats) { let hi = 0; S.list.forEach((s, i) => { if (s.t <= 60) hi = i + 1; if (s.t > 60) { if (s.x !== undefined) { S.m.setMatrixAt(i, ZERO); s.x = undefined; } return; } s.t += dt; const k = s.r * (1 - (1 - clamp(s.t / .14)) ** 3) * (1 - smooth(50, 60, s.t)); S.m.setMatrixAt(i, _m.compose(_v.set(s.x, s.y, s.z), _q.setFromAxisAngle(_y, s.a), _w.set(k, Math.max(k, .02) * .6, k))); }); S.m.count = hi; S.m.visible = hi > 0; S.m.instanceMatrix.needsUpdate = true; }
  }

  // ---- cutting ---------------------------------------------------------------------------------------
  chop(i, J) { return this.take(this.arms[i], J, true); }
  // A: which limb. J: where. saw: it was the saw, not a slash.
  take(A, J, saw, push) {
    const i = A.i, { sound, parts } = this.fx, whole = !A.cut || A.heal > HEAL[3][2] || A.leg && A.heal > 1.5; this.say(`${saw ? '' : 'foe-'}cut-${A.neck ? 'neck' : `${i ? 'right' : 'left'}-${A.leg ? 'leg' : J.n}`}`); let piece = null;
    const rim = this.rim(A, J); this.boneM(A, J, _m); const at = this.mid(A, J.cut).applyMatrix4(_m), out = A.u.clone().transformDirection(_m); if (whole) piece = this.sever(A, J, _m.clone(), rim, out, push);
    if (A.stump) this.drop1(A); A.cut = J; A.heal = -1; A.fast = 0; A.stage = -1; A.bleed = 0; A.clear = false; A.stump = this.pair(this.face(A, J, 1, rim)); A.stump.children.forEach((m) => { m.matrixAutoUpdate = false; }); A.stump.matrixAutoUpdate = false;
    this.mist(at, 1.6); if (!saw) { this.spray(at, out, 46, .8, 4.5, .7, .011); this.spray(at, new V3(0, 1, 0), 26, 1, 4, .6); sound.play('flesh_cut', { p: at, vol: 1.3 }); return piece; }
    sound.play('saw_cut', { p: this.at, vol: 1.6 }); this.haptic(i, 1, 600); this.haptic(1 - i, .4, 200); this.stain = Math.min(1, this.stain + .55);
    this.spray(at, new V3(0, 1, .3), 60, 1.5, 5.5, .55); this.spray(at, out, 40, .8, 3.5, .8, .012); this.spray(this.at.clone().setY(this.at.y + this.R), new V3(-1, .8, 0), 34, 2, 6, .25, .007); parts.smoke(at, .04, 5, C(.35, .01, .02), .9, .16); return piece;
  }
  drop1(A) { if (A.stump) { this.scene.remove(A.stump); A.stump.children[0].geometry.dispose(); A.stump = null; } }
  // Freezes the part that comes off into its own solid mesh and lets it fall.
  sever(A, J, M, rim, out, push) {
    const grp = new THREE.Group(), all = [], c = new V3(); let n = 0; for (const m of A.meshes) { const q = this.freeze(m, A, J); if (q) { all.push(q); c.add(q.c.multiplyScalar(q.n)); n += q.n; } } if (!n) return null; c.divideScalar(n); const feel = [];
    for (const { g, m, P, T, sg } of all) { for (let k = 0; k < P.length; k += 3) { P[k] -= c.x; P[k + 1] -= c.y; P[k + 2] -= c.z; } g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); const mk = (mir) => { const q = new THREE.Mesh(g, m.userData.loose(A.neck ? .5 : J.cut, mir)); q.frustumCulled = false; if (mir) q.renderOrder = 6; grp.add(q); }; mk(false); mk(true); for (let k = 0; k < P.length; k += 3 * Math.max(1, Math.floor(P.length / 3 * all.length / 36))) if (T[k / 3] * sg > J.cut) feel.push(new V3(P[k], P[k + 1], P[k + 2])); }
    const face = this.pair(this.face(A, J, -1, rim), {}, grp); face.matrixAutoUpdate = false; face.matrix.copy(M).premultiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z)); face.children.forEach((m) => { m.matrixAutoUpdate = false; });
    grp.position.copy(c); this.scene.add(grp); const v = out.clone().multiplyScalar(.7).add(new V3(rand(-.5, .5), 1.3, .3)); if (push) v.addScaledVector(push, rand(2, 3.5));
    return this.loose({ g: grp, feel, at: this.mid(A, J.cut).applyMatrix4(M).sub(c), v, w: randDir().multiplyScalar(4), t: 0, drip: 0 });
  }
  loose(o) { this.pieces.push(o); if (this.pieces.length > 8) this.bin(this.pieces.shift()); return o; }
  // The same for straw: whole pieces of the practice dummy.
  straw(ms, at, dir) { const g = new THREE.Group(), c = new V3(); ms.forEach((m) => c.add(m.position)); c.divideScalar(ms.length); g.position.copy(c); const feel = []; for (const m of ms) { m.visible = true; m.position.sub(c); g.add(m); m.updateMatrix(); const p = m.geometry.attributes.position; for (let k = 0; k < p.count; k += Math.ceil(p.count / 24)) feel.push(new V3().fromBufferAttribute(p, k).applyMatrix4(m.matrix)); } this.scene.add(g);
    for (let k = 0; k < 40; k++) this.fx.parts.add({ p: at, v: randDir().multiplyScalar(rand(.5, 3)).add(_v.set(0, 1.5, 0)), c: C(.62, .46, .18), s: rand(.006, .016), s1: .004, kind: 2, g: 7, life: rand(.6, 1.5), drag: .8, st: .035 }); this.fx.sound.play('dummy_hit', { p: at, vol: .8, rate: 1.3 });
    return this.loose({ g, feel, at: at.clone().sub(c), v: new V3(rand(-.4, .4), 1.6, rand(-.4, .4)).addScaledVector(dir || _y, dir ? rand(2, 3.5) : 0), w: randDir().multiplyScalar(5), t: 0, straw: true, keep: true }); }
  freeze(top, A, J) {
    const c = new V3(), any = false, G = top.geometry, a = G.attributes.arm || ZEROS, uv = G.attributes.uv, nr = G.attributes.normal, ps = G.attributes.position, sk = G.attributes.skinp || ZEROS, sg = A.i || A.neck ? 1 : -1, map = new Map(), P = [], N = [], U = [], T = [], K = [], X = []; let n = 0;
    const add = (k) => { let q = map.get(k); if (q !== undefined) return q; q = P.length / 3; map.set(k, q); _v.fromBufferAttribute(ps, k); _w.fromBufferAttribute(nr, k).multiplyScalar(.01).add(_v); top.applyBoneTransform(k, _v); top.applyBoneTransform(k, _w); _v.applyMatrix4(top.matrixWorld); _w.applyMatrix4(top.matrixWorld).sub(_v).normalize(); P.push(_v.x, _v.y, _v.z); N.push(_w.x, _w.y, _w.z); U.push(uv.getX(k), uv.getY(k)); T.push(a.getX(k)); K.push(sk.getX(k)); return q; };
    for (let k = 0; k < G.index.count; k += 3) { const t = [0, 1, 2].map((q) => G.index.getX(k + q)); if (any || t.some((q) => a.getX(q) * sg > J.cut)) X.push(...t.map(add)); }
    for (let k = 0; k < T.length; k++) if (any || T[k] * sg > J.cut) { c.x += P[k * 3]; c.y += P[k * 3 + 1]; c.z += P[k * 3 + 2]; n++; } if (!n) return null; c.divideScalar(n);
    const g = new THREE.BufferGeometry(), f = (nm, x, k) => g.setAttribute(nm, new THREE.Float32BufferAttribute(x, k)); f('normal', N, 3); f('uv', U, 2); f('arm', T, 1); f('skinp', K, 1); g.setIndex(X);
    return { g, m: top, P, T, sg, c, n };
  }
  bin(o) { o.gone = true; this.scene.remove(o.g); if (!o.keep) o.g.traverse((m) => { if (m.geometry) m.geometry.dispose(); }); }
  fall(dt) {
    this.pieces = this.pieces.filter((o) => { o.t += dt; if (o.t > 45) { o.g.scale.setScalar(Math.max(.001, 1 - (o.t - 45) / .6)); if (o.t > 45.6) { this.bin(o); return false; } }
      if (o.held) { o.held(o); o.t = 0; if (!o.straw && Math.random() < dt * 22) this.drop(_w.copy(o.at).applyQuaternion(o.g.quaternion).add(o.g.position), _x.set(rand(-.2, .2), 0, rand(-.2, .2)), .008); return true; }
      if (o.wait > 0) { o.wait -= dt; if (o.ooze) this.spray(_w.copy(o.at).add(o.g.position), o.out, 2, .5, 2.6, .6, .009); return true; } if (o.ooze > 0) { o.ooze -= dt; if (Math.random() < dt * 34 * Math.min(1, o.ooze / 3)) this.spray(_w.copy(o.at).applyQuaternion(o.g.quaternion).add(o.g.position).clone(), _y, 3, .3, 1.8, 1.2, .010); }
      if (o.still) return true; const I = o.I || .006, st = Math.min(dt, 1 / 60), g = o.g; o.v.y -= 9.8 * st; g.position.addScaledVector(o.v, st); const w = o.w.length(); if (w > .01) g.quaternion.premultiply(_q.setFromAxisAngle(_v.copy(o.w).divideScalar(w), w * st)).normalize();
      let deep = 0, hits = 0; for (const q of o.feel) { const r = _w.copy(q).applyQuaternion(g.quaternion), y = g.position.y + r.y - .028; if (y >= 0) continue; hits++; deep = Math.min(deep, y); const vel = _x.crossVectors(o.w, r).add(o.v); if (vel.y < 0) { const J = -vel.y * 1.15 / (1 + (r.x * r.x + r.z * r.z) / I); o.v.y += J; o.w.add(_x.set(-r.z * J / I, 0, r.x * J / I).multiplyScalar(.9)); } }
      if (hits) { g.position.y -= deep; if (!o.thud || o.v.y > 1.2) { if (!o.thud) { this.fx.sound.play('dummy_land', { p: g.position, vol: .7, rate: 1.3 }); if (!o.straw) for (let k = 0; k < 5; k++) this.splat(g.position.x + o.at.x + rand(-.15, .15), .034, g.position.z + o.at.z + rand(-.15, .15), rand(.05, .13)); } o.thud = true; } o.v.x *= Math.exp(-9 * st); o.v.z *= Math.exp(-9 * st); o.w.multiplyScalar(Math.exp(-7 * st)); o.w.clampLength(0, 14); if (o.t > 1.2 && o.v.length() < .35 && o.w.length() < .5) o.rest = (o.rest || 0) + st; if (o.rest > .4) o.still = true; }
      if (o.t > 6) o.still = true; if (!o.straw && (o.drip -= dt) < 0) { o.drip = .07; this.drop(_w.copy(o.at).applyQuaternion(g.quaternion).add(g.position), _x.set(rand(-.3, .3), rand(0, .5), rand(-.3, .3)), .007); } return true; });
  }

  // Called before the techniques: a hand that is not there cannot hold, punch or cast.
  input(hands, ce) {
    const self = this.avatar.look.rubber, both = !self && hands[0].face2 > .5 && hands[1].face2 > .5, hurt = this.arms.filter((A) => A.cut && A.heal < 0); this.ce = ce; if (self) for (const A of hurt) if (A.bleed > 2.5) this.regrow(A); // B and Y are Luffy's Haki, so his arms come back by themselves
    if (both && !this.pressed && ce && this.time - (this.tapped ?? -9) < .75 && this.rapid()) this.tapped = -9; else if (both && !this.pressed) this.tapped = this.time;
    if (both && !this.pressed && hurt.length) { if (!ce) this.hint('Cursed Energy first: X + A'); else for (const A of hurt) this.regrow(A); } this.pressed = both;
    hands.forEach((h, i) => { h.gone = !!this.arms[i].cut; if (h.gone) h.grip = h.trigger = 0; });
  }
  // Pressed twice: everything that is missing comes back within a second.
  rapid() {
    const L = this.arms.filter((A) => A.cut), { sound, parts, shocks } = this.fx; if (!L.length && !this.heart?.open) return false; const c = this.avatar.look.name === 'sukuna' ? RED : BLUE, p = this.avatar.hips.clone().setY(this.avatar.hips.y + .35); this.say('rapid'); this.hint('Reverse Cursed Technique');
    for (const A of L) { this.regrow(A); A.fast = Math.max(.1, HEAL[A.B.bare ? 3 : 4][2] - A.heal) / .95; } this.heart?.mend?.(true); sound.play('heal_fast', { p, vol: 1.6 }); this.haptic(0, 1, 500); this.haptic(1, 1, 500);
    shocks.add('disc', p, c, .3, 5, .6); shocks.add('shell', p, WHITE, 1.6, .2, .3); shocks.add('flash', p, c, .3, 1.6, .5); parts.inflow(p, .6, 2, WHITE, 40, 12, .008); parts.smoke(p, .3, 8, C(.85, .9, .95), 1.2, .5); return true;
  }
  regrow(A) { if (!A.cut || A.heal >= 0) return; A.fast = 0; A.heal = 0; A.stage = -1; this.say(`heal-${A.i ? 'right' : 'left'}`); }
  mend(B) { for (const A of [...B.arms, ...(B.legs || []), ...(B.neck ? [B.neck] : [])]) { A.cut = null; A.heal = -1; this.drop1(A); A.inner.forEach((m) => { m.visible = false; }); A.uni?.set(9, 9, 0, 0); } }
  whole() { this.heart?.clear(); for (const B of this.bodies) this.mend(B); for (const o of this.pieces) this.bin(o); this.pieces = []; }

  // After the body is posed.
  update(dt) {
    this.time += dt; this.common.uCam.value.copy(this.avatar.uni.uCam.value); const { sound } = this.fx; this.blade.rotation.z -= dt * 26; this.stain = Math.max(0, this.stain - dt / 45); this.bladeU.uBlood.value = this.stain; sound.loop('saw_loop', this.sawG.visible ? .3 : 0, this.at); this.bodies.forEach((b) => { if (b === this.me || b.doll) this.live(b, dt); }); this.flow(dt); this.fall(dt);
  }
  live(Bd, dt) {
    const { sound, parts, arcs } = this.fx, av = Bd.avatar, B = av.bones, s = av.scale, me = Bd === this.me, tone = av.look.name === 'sukuna' ? RED : BLUE; if (Bd.doll) { this.legs(Bd, dt); if (Bd.quiet) return; }
    for (const A of Bd.arms) {
      const W = (n) => B[`bone_${A.s}${n}`].getWorldPosition(new V3()), P = [W('Arm'), W('ForeArm'), W('Hand'), av.tip[A.i]], limit = A.cut ? (A.heal >= 0 ? A.own.uFront.value.w : A.cut.cut) : TIP; let best = null, touch = false; const now = [];
      if (me) for (let k = 0; k < 24; k++) { const t = k / 23 * .7, p = _v; if (t < .258) p.lerpVectors(P[0], P[1], t / .258); else if (t < .518) p.lerpVectors(P[1], P[2], (t - .258) / .26); else p.lerpVectors(P[2], P[3], (t - .518) / .182);
        const x = p.x - this.at.x, y = p.y - this.at.y, z = p.z - this.at.z, o = A.prev && A.prev[k]; now.push(z); if (Math.hypot(x, y) > this.R + .022 * s || (Math.abs(z) > .02 && !(o !== null && o !== undefined && Math.abs(o - z) < .5 && o * z < 0))) continue; touch = true; if (t < limit - .02 && (!best || Math.abs(z) + .06 * Math.hypot(x, y) < best.z)) best = { t, z: Math.abs(z) + .06 * Math.hypot(x, y) }; /* where the blade bites deepest */ }
      A.prev = now; if (!touch) A.clear = true;
      if (best && A.clear && this.sawG.visible) { const J = JOINTS.reduce((a, b) => Math.abs(b.at - best.t) < Math.abs(a.at - best.t) ? b : a); if (!A.cut || A.heal >= 0 || J.cut < A.cut.cut - .05) { this.chop(A.i, J); this.hint(this.avatar.look.rubber ? 'It will grow back' : this.ce ? 'Press B + Y to heal' : 'Heal: X + A, then B + Y'); } }
      if (!A.cut) continue;
      const J = A.cut, h = A.heal; this.boneM(A, J, _m); const end = this.mid(A, J.cut).applyMatrix4(_m), out = A.u.clone().transformDirection(_m); A.bleed += dt; if (A.stump) for (const m of [A.stump, ...A.stump.children]) { m.matrix.copy(m === A.stump ? ONE : _m); m.matrixWorldNeedsUpdate = true; }
      if (h < 0) { // bleeding: hard pulses at first, then a steady drip
        const beat = Math.max(0, Math.sin(A.bleed * 9)) ** 3 * Math.exp(-A.bleed * .45); if (Math.random() < beat * dt * 110) this.spray(end, out, 3, 1, 3.4 * beat + .8, .22, .008); if (Bd.doll && Bd.auto() && A.bleed > 1.3) this.regrow(A); if ((A.dr = (A.dr || 0) - dt) < 0) { A.dr = .11 + Math.min(.25, A.bleed * .02); this.drop(end.clone().addScaledVector(out, .02), out.clone().multiplyScalar(.3), rand(.006, .011)); }
        A.uni.set(J.cut, J.cut, 0, 2); A.inner.forEach((m) => { m.visible = false; }); continue;
      }
      if (me && !this.ce && !this.avatar.look.rubber) { this.hint('Cursed Energy: X + A'); A.own.uGlow.value = .15; continue; } // the energy is what heals: without it, it waits
      A.heal += dt * (A.fast || Bd.rate); if (A.fast && Math.random() < dt * 60) { const q = P[1].clone().lerp(P[2], Math.random()); parts.smoke(q, .04, 1, C(.9, .93, .96), .5, .12); parts.add({ p: q.addScaledVector(randDir(), .05), v: randDir().multiplyScalar(.8), c: WHITE, s: .008, life: .35, st: .04 }); } const F = HEAL.map(([, a, b]) => J.cut - .012 + (TIP - J.cut + .03) * smooth(a, b, A.heal)), f = A.own.uFront.value; f.set(F[0], F[1], F[2], F[3]); A.own.uBase.value = J.cut; A.own.uGlow.value = 1; A.inner.forEach((m) => { m.visible = true; }); A.uni.set(F[3], F[4], 1, 1);
      const st = HEAL.reduce((a, [, t0], k) => A.heal >= t0 ? k : a, -1); if (st !== A.stage) { A.stage = st; this.say(HEAL[st][0]); sound.play(st === 0 ? 'heal_bone' : st < 4 ? 'heal_flesh' : 'heal_cloth', { p: end, vol: 1.1, rate: st === 1 ? 1.35 : st === 3 ? .85 : 1, gap: .1 }); if (me) this.haptic(A.i, .6, 160); }
      if (A.stump && F[3] > J.cut + .02) this.drop1(A);
      // where the growth has reached, in the world
      const t = Math.min(F[st], .7), p = new V3(); if (t < .258) p.lerpVectors(P[0], P[1], t / .258); else if (t < .518) p.lerpVectors(P[1], P[2], (t - .258) / .26); else p.lerpVectors(P[2], P[3], (t - .518) / .182); addEnergy(p, tone, .45, .7, 0); if (me) this.haptic(A.i, .2, 20);
      if (Math.random() < dt * 20) parts.flame(p.clone().addScaledVector(randDir(), .035), new V3(rand(-.15, .15), rand(.4, .9), rand(-.15, .15)), rand(.018, .034), .28, tone, 1, .4); if (Math.random() < dt * 14) arcs.add(p, p.clone().addScaledVector(randDir(), rand(.06, .16)), tone, .003, .1, .35); if (st === 0 && Math.random() < dt * 14) this.drop(p, randDir().multiplyScalar(.7), .005);
      if (A.heal > HEAL[Bd.bare ? 3 : 4][2]) { A.cut = null; A.heal = -1; A.clear = false; A.inner.forEach((m) => { m.visible = false; }); A.uni.set(9, 9, 0, 0); this.say(`healed-${A.i ? 'right' : 'left'}`); parts.outflow(p, .06, tone, 30, 1.6, .008, .5); this.fx.shocks.add('flash', p, tone, .1, .5, .3); if (me) this.haptic(A.i, 1, 200); }
    }
  }
  // legs and neck of a cut-up opponent
  legs(Bd, dt) { for (const A of [...Bd.legs, Bd.neck]) { if (!A.cut) continue; const J = A.cut; this.boneM(A, J, _m); const end = this.mid(A, J.cut).applyMatrix4(_m), out = A.u.clone().transformDirection(_m); A.bleed += dt; if (A.stump) for (const m of [A.stump, ...A.stump.children]) { m.matrix.copy(m === A.stump ? ONE : _m); m.matrixWorldNeedsUpdate = true; }
      if (A.heal < 0) { if (Bd.quiet) continue; const beat = Math.max(0, Math.sin(A.bleed * 9)) ** 3 * Math.exp(-A.bleed * .4); if (Math.random() < beat * dt * (A.neck ? 190 : 110)) this.spray(end, out, 4, 1, (A.neck ? 5 : 3.4) * beat + .8, .2, .009); A.uni?.set(J.cut, J.cut, 0, 2); if (!A.neck && Bd.auto() && A.bleed > 1.3) A.heal = 0; continue; }
      A.heal += dt; const f = J.cut + (.82 - J.cut) * smooth(0, 2.4, A.heal); A.uni.set(f, f, 1, 1); if (A.stump && A.heal > .25) this.drop1(A); if (Math.random() < dt * 20) this.fx.parts.flame(end.clone(), new V3(0, .6, 0), .03, .3, BLUE, 1, .4); if (A.heal > 2.5) { A.cut = null; A.heal = -1; A.uni.set(9, 9, 0, 0); this.say('foe-leg-back'); } } }
}
const ZEROS = { getX: () => 0 };
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0), ONE = new THREE.Matrix4(), _m = new THREE.Matrix4(), _n = new THREE.Matrix4(), _v = new V3(), _w = new V3(), _x = new V3(), _q = new Q4(), _y = new V3(0, 1, 0);
