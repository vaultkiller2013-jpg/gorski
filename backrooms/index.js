// The Backrooms: the big map for Be the Monster. It stands far away from the hub in the same scene, and loads on the first visit.
//   const back = new Backrooms({ scene, renderer });   await back.load(share => ...)
//   back.update(eye, camera)      every frame while the player is inside: draws only what can be seen from there
//   back.probe(p, r)              what can be touched, in world positions, same as in map-collision.js
//   back.places                   { name: { pos, yaw } } to stand the player at, in world positions
// The files next to this one are made by the map builder. The light is painted in, so no lamps are needed.
import * as T from 'three';
import { createProbe } from '../map-collision.js';
export const AWAY = 400;                                    // the map's middle is this far along x, out of sight of the hub
const LAYERS = ['wall', 'carpet', 'ceil', 'wood', 'concrete', 'cloth', 'paint', 'foliage'], GAIN = [1.218, 1.64, 1.404, 2.02, 3.7, 1.667, 1.227, 4, 1];
const HAZE = new T.Color(0x6f6838), here = f => new URL(f, import.meta.url).href;
const picture = async (f, size) => { const b = await (await fetch(here(f))).blob(); return createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none', ...(size ? { resizeWidth: size, resizeHeight: size } : {}) }); };
const ok = r => { if (!r.ok) throw Error(r.url + ' ' + r.status); return r; };
export const inside = x => x > AWAY / 2;

export class Backrooms {
  constructor(o) { Object.assign(this, o); this.group = new T.Group(); this.group.position.x = AWAY; this.group.visible = false; this.scene.add(this.group); this.ready = false; }
  /** Fetches and builds everything once. onShare gets 0 to 1. */
  load(onShare = () => {}) { this.onShare = onShare; return this.loading ??= this.build().catch(e => { this.loading = null; throw e; }); }
  async build() {
    let done = 0; const jobs = 4 + LAYERS.length, tick = p => p.then(v => (this.onShare(++done / jobs), v));
    const [meta, solid, bin, light, snow, ...tex] = await Promise.all([tick(fetch(here('map.json')).then(ok).then(r => r.json())), tick(fetch(here('solid.json')).then(ok).then(r => r.json())),
      tick(fetch(here('map.bin.gz')).then(ok).then(r => new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())), tick(picture('light.webp')), picture('snow.webp'), ...LAYERS.map(n => tick(picture(`tex/${n}.webp`)))]);
    this.meta = meta; const M = meta, g = this.group, max = this.renderer.capabilities.getMaxAnisotropy();
    // ---- pictures: one stack for all surfaces, so that a whole block of rooms is a single draw
    const n = 1024, all = new Uint8Array(n * n * 4 * LAYERS.length), c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true });
    tex.forEach((t, i) => { x.drawImage(t, 0, 0, n, n); all.set(x.getImageData(0, 0, n, n).data, i * n * n * 4); t.close(); });
    const stack = new T.DataArrayTexture(all, n, n, LAYERS.length); Object.assign(stack, { colorSpace: T.SRGBColorSpace, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, magFilter: T.LinearFilter, minFilter: T.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: Math.min(4, max), needsUpdate: true });
    const flat = (img, mips) => { const t = new T.Texture(img); Object.assign(t, { flipY: false, generateMipmaps: mips, magFilter: T.LinearFilter, minFilter: mips ? T.LinearMipmapLinearFilter : T.LinearFilter, needsUpdate: true }); if (mips) t.wrapS = t.wrapT = T.MirroredRepeatWrapping; return t; };
    const uni = { stack: { value: stack }, light: { value: flat(light, false) }, snow: { value: flat(snow, true) }, gain: { value: GAIN }, haze: { value: HAZE }, half_: { value: M.half }, white: { value: M.white } };
    const fog = `float d = length(vEye); c = mix(haze * .35, c, exp(-d * d * .000085)); gl_FragColor = linearToOutputTexel(vec4(c, 1.)); }`;
    const vert = `#include <common>\n#include <logdepthbuf_pars_vertex>\n`, head = `precision highp float; precision highp sampler2DArray;\n`;
    this.solidMat = new T.ShaderMaterial({ uniforms: uni, vertexShader: `attribute vec4 at; attribute vec2 st; attribute vec4 tint; varying vec2 vUv; varying vec3 vTint, vEye; varying vec2 vP; flat varying float vL;
      void main() { vUv = st / 256.; vP = at.xz / 400.; vTint = tint.rgb * tint.rgb; vL = at.w; vec4 e = modelViewMatrix * vec4(at.xyz / 400., 1.); vEye = e.xyz; gl_Position = projectionMatrix * e; }`,
      fragmentShader: `${head} uniform sampler2DArray stack; uniform float gain[9], half_; uniform sampler2D snow; uniform vec3 haze, white; varying vec2 vUv, vP; varying vec3 vTint, vEye; flat varying float vL;
      void main() { int l = int(vL + .5); vec3 c = vTint; if (l == 9) { vec3 w = texture(stack, vec3(vP / 1.7, 1.)).rgb * 1.64; float s = texture(snow, vec2(vP.x, -vP.y) / (2. * half_) + .4).r + (w.r - 1.) * .035, a = max(fwidth(s), .055); c *= mix(mix(vec3(1.), w, .7), white, smoothstep(.5 - a, .5 + a, s)); } else if (l < 8) { vec3 t = texture(stack, vec3(vUv, float(l))).rgb * gain[l]; c *= l == 0 ? mix(vec3(1.), t, .62) : l == 2 ? mix(vec3(1.), t, .5) : t; } ${fog}` });
    // floors and ceilings: one flat piece each for the whole map, lit by a picture of the light
    const sheet = (floor) => new T.ShaderMaterial({ uniforms: uni, vertexShader: `attribute vec3 tint; attribute vec3 cold; varying vec2 vP; varying vec3 vTint, vCold, vEye;
      void main() { vP = position.xz; vTint = tint; vCold = cold; vec4 e = modelViewMatrix * vec4(position, 1.); vEye = e.xyz; gl_Position = projectionMatrix * e; }`,
      fragmentShader: `${head} uniform sampler2DArray stack; uniform sampler2D light, snow; uniform vec3 haze; uniform float half_; varying vec2 vP; varying vec3 vTint, vCold, vEye;
      void main() { vec2 q = vec2(vP.x, -vP.y) / (2. * half_) + .5; vec3 l = texture(light, vec2(q.x, clamp(q.y, .001, .999) * .5 + ${floor ? '0.' : '.5'})).rgb; l *= l; vec3 c;
      ${floor ? `vec3 w = texture(stack, vec3(vP / 1.7, 1.)).rgb * 1.64; float s = texture(snow, q).r + (w.r - 1.) * .035, a = max(fwidth(s), .055); s = smoothstep(.5 - a, .5 + a, s) ; c = mix(vTint * mix(vec3(1.), w, .7), vCold * (.9 + .1 * smoothstep(.5, .8, texture(snow, q).r)), s);`
        : `c = vTint * mix(vec3(1.), texture(stack, vec3(vP / 1.2, 2.)).rgb * 1.404, .5);`} c *= l; ${fog}` });
    // ---- the rooms, in blocks
    this.blocks = M.chunks.map(k => { const b = new T.BufferGeometry(); b.setAttribute('at', new T.BufferAttribute(new Int16Array(bin, k.pos, k.n * 4), 4)); b.setAttribute('st', new T.BufferAttribute(new Int16Array(bin, k.uv, k.n * 2), 2)); b.setAttribute('tint', new T.BufferAttribute(new Uint8Array(bin, k.col, k.n * 4), 4, true));
      b.setIndex(new T.BufferAttribute(k.big ? new Uint32Array(bin, k.idx, k.f) : new Uint16Array(bin, k.idx, k.f), 1)); b.boundingBox = new T.Box3(new T.Vector3(...k.lo), new T.Vector3(...k.hi)); b.boundingSphere = b.boundingBox.getBoundingSphere(new T.Sphere());
      const m = new T.Mesh(b, this.solidMat); m.matrixAutoUpdate = false; g.add(m); return m; });
    for (const floor of [true, false]) {
      const P = [], C = [], S = [], I = []; for (let i = 0; i < M.n; i++) for (let j = 0; j < M.n; j++) { const o = P.length / 3, x0 = i * M.cell - M.half, z0 = M.half - j * M.cell, x1 = x0 + M.cell, z1 = z0 - M.cell, y = floor ? 0 : M.h[i][j], z = M.zone[i][j];
        for (const [a, b] of [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) { P.push(a, y, b); C.push(...(floor ? M.floor : M.ceil)[z]); S.push(...M.snow[z]); } I.push(...(floor ? [o, o + 1, o + 2, o, o + 2, o + 3] : [o, o + 2, o + 1, o, o + 3, o + 2])); }
      const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(P, 3)); b.setAttribute('tint', new T.Float32BufferAttribute(C, 3)); b.setAttribute('cold', new T.Float32BufferAttribute(S, 3)); b.setIndex(I); const m = new T.Mesh(b, sheet(floor)); m.matrixAutoUpdate = false; m.renderOrder = 1; m.frustumCulled = false; g.add(m); }
    // ---- the sign over the way out
    { const e = M.places['Exit door'].pos, c = document.createElement('canvas'); c.width = 256; c.height = 104; const x = c.getContext('2d'); x.fillStyle = '#120606'; x.fillRect(0, 0, 256, 104); x.shadowColor = '#ff2a1c'; x.shadowBlur = 16; x.fillStyle = '#ff5a48'; x.font = '900 82px ui-monospace, Consolas, monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('EXIT', 128, 57);
      const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const m = new T.Mesh(new T.PlaneGeometry(.66, .268), new T.MeshBasicMaterial({ map: t, fog: false })); m.position.set(e[0] - .056, 2.42, e[2]); m.rotation.y = -Math.PI / 2; g.add(m); }
    g.updateMatrixWorld(true);
    this.touch = createProbe(solid); this.places = Object.fromEntries(Object.entries(M.places).map(([k, p]) => [k, { pos: [p.pos[0] + AWAY, p.pos[1], p.pos[2]], yaw: p.yaw }]));
    // compile and send to the graphics chip now, not at the first look
    g.visible = true; this.renderer.compile(this.scene, this.camera); [stack, uni.light.value, uni.snow.value].forEach(t => this.renderer.initTexture(t)); g.visible = false; this.ready = true; return this;
  }
  cell(x, z) { const M = this.meta, f = v => Math.max(0, Math.min(M.n - 1, Math.floor(v))); return f((x + M.half) / M.cell) * M.n + f((M.half - z) / M.cell); }
  /** How light it is where someone stands, and its colour group: y yellow, o orange, m lamp light. */
  zone(x, z, y = 0) { const c = this.cell(x - AWAY, z); return y > this.meta.upper - .3 && this.meta.see2[c] ? 'y' : this.meta.zone[Math.floor(c / this.meta.n)][c % this.meta.n]; }
  /** Whether the block of rooms around x, z (the map's own positions) is being drawn. */
  sees(x, z) { const s = this.shown; if (!s) return true; this.wide ??= new Map(); let w = this.wide.get(s); if (!w) this.wide.set(s, w = new Set(s.map(i => this.meta.chunks[i].id))); const c = this.cell(x, z), n = this.meta.n; return w.has(Math.floor(c / n / this.meta.block) * 10 + Math.floor(c % n / this.meta.block)); }
  update(eye) { const M = this.meta, c = this.cell(eye.x - AWAY, eye.z), s = eye.y > M.upper - .3 && M.see2[c] || M.see[c]; if (s === this.shown) return; this.shown = s; this.blocks.forEach(b => b.visible = false); for (const i of s) this.blocks[i].visible = true; }
  probe(p, r) {
    if (!this.ready) return null; const x = p[0] - AWAY, M = this.meta; let best = this.touch([x, p[1], p[2]], r);
    if (Math.abs(x) > M.half + 1 || Math.abs(p[2]) > M.half + 1) return best;
    const c = this.cell(x, p[2]), h = M.h[Math.floor(c / M.n)][c % M.n]; let d = r - p[1]; if (d > 0 && d < 1.5 && (!best || d > best.depth)) best = { depth: d, n: [0, 1, 0] };
    d = p[1] + r - h; if (d > 0 && p[1] < h + 1 && (!best || d > best.depth)) best = { depth: d, n: [0, -1, 0] }; return best;
  }
}
