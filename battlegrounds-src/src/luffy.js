import * as THREE from 'three';
import { world, addEnergy, GLOW_GLSL, NOISE_GLSL, SUN, V3, Q4, clamp, lerp, rand, randDir, smooth, damp } from './shared.js';
import { RUBBER_GLSL } from './avatar.js';
import { WHITE, FIRE, RED } from './vfx.js';
import { floorAt, blocked } from './place.js';
import { Nika } from './nika.js';

export const LU = {
  behind: .13, throwSpeed: 1.1,        // metres behind the body that stretches an arm; how fast a hand must come forward to throw it
  backLen: 4.2, together: .16,         // how far it stretches back; seconds between hands that still count as a Bazooka
  turns: 1.2, windFor: 1.8,            // circles that twist an arm, seconds the twist waits for you to pull it back
  speed: 44, reach: { punch: 5, pistol: 15, rifle: 15, bazooka: 15, hawk: 16 },
  hurt: { punch: 60, pistol: 150, rifle: 210, bazooka: 330, hawk: 340 }, push: { punch: 6.5, pistol: 17, rifle: 19, bazooka: 28, hawk: 24 },
  haki: 1.6, g3: 2.4, g3Size: 3.2, g3Hit: 9, g2Speed: 1.8, g2Run: 1.75,
  floorY: .30, floorFor: .35, blowFor: .8, blowDist: .27,
  tap: .45, gatFor: 2.6, gatRate: 26, gatHit: 7, gatReach: 8,
  chargeFor: 3,                        // the limit: after this many seconds a punch cannot get any faster
  g4For: 120, g4Rest: 15, biteFor: .7, // seconds Gear 4 lasts, seconds before it works again, seconds of biting
  kong: [34, 130], kongSize: 7.5, kingSize: 14, jump: 6.2, dash: 6.5, ceiling: 14,
  kingWait: 2.5, stun: 6, kingHurt: 150, seeFor: 8, slow: .25,
};
const WIND = new THREE.Color(.8, .9, 1), STEAM = new THREE.Color(.96, .93, .94), HAKI = new THREE.Color(.42, .16, .75), DUST = new THREE.Color(.62, .55, .42), INKRED = new THREE.Color(.9, .03, .08);
const PALE = new THREE.Color(.36, .41, .46);
const NAME = { pistol: 'PISTOL', rifle: 'RIFLE', bazooka: 'BAZOOKA', gatling: 'GATLING' };
const BOUND = { value: 0 };
const RINGS = 44, SIDES = 12, GHOSTS = 26, CUFF = .41, STEPS = 14;
const _a = new V3(), _b = new V3(), _c = new V3(), _d = new V3(), _m = new THREE.Matrix4();
const basis = (f, t) => { const x = f.clone().normalize(), z = new V3().crossVectors(x, t).normalize(), y = new V3().crossVectors(z, x); return new Q4().setFromRotationMatrix(_m.makeBasis(x, y, z)); };

// Rubber arms: the same skin as the model, drawn wherever the arm has to go.
function skin(uni, own, mirrorX, extra = {}) {
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, ...extra, uniforms: { ...world, uSun: { value: SUN }, uCam: uni.uCam, uPink: uni.uPink, uAura: uni.uAura, uRub: uni.uRub, uMirrorX: { value: mirrorX }, uG4: BOUND, ...own },
    vertexShader: `attribute vec2 au; uniform float uMirrorX; varying vec3 vN,vW; varying vec2 vU; varying float vF; void main(){ vU=au; vec4 p=vec4(position,1.); vec3 n=normal;
      #ifdef USE_INSTANCING
      p=instanceMatrix*p; n=mat3(instanceMatrix)*n;
      #endif
      vN=n; vW=p.xyz; if(uMirrorX>-90.) p.x=2.*uMirrorX-p.x; gl_Position=projectionMatrix*viewMatrix*p; }`,
    fragmentShader: `varying vec3 vN,vW; varying vec2 vU; uniform vec3 uSun,uCam,uLit,uSha,uAura; uniform float uMirrorX,uHk,uTwist,uFire,uTime,uVT,uG4; uniform vec4 uVoid; ${GLOW_GLSL} ${NOISE_GLSL} ${RUBBER_GLSL}
      void main(){ vec3 n=normalize(vN), cam=uCam; if(uMirrorX>-90.) cam.x=2.*uMirrorX-cam.x; vec3 v=normalize(cam-vW); if(dot(n,v)<0.) n=-n;
        float l=smoothstep(.02,.12,dot(n,uSun)), rim=pow(1.-max(dot(n,v),0.),3.); vec3 c=mix(uSha*vec3(.86,.9,1.05),uLit,l);
        if(uTwist>.01){ float q=fract(vU.y*3.+vU.x*uTwist), k=smoothstep(.0,.10,q)*smoothstep(1.,.80,q); c*=mix(vec3(.50,.30,.32),vec3(1.),k); }
        c+=vec3(.55,.7,.9)*rim*.16*(.4+l); if(uG4>.5){ vec2 q=vec2(vU.x*9.,vU.y*3.); float a=abs(n3(vec3(q,2.))-.5),b=abs(n3(vec3(q*1.7+9.,5.))-.5); float k=smoothstep(.030,.012,min(a,b*1.3)); float s=max(dot(reflect(-uSun,n),v),0.); c=mix(vec3(.004,.004,.006),vec3(.42,.012,.045)*(.55+.45*l),k)+vec3(.85,.80,.92)*smoothstep(.90,.975,s)*.42*(1.-k)+vec3(.30,.03,.07)*rim; }
        else c=rubber(c,1.,uHk,n,v,rim); c+=(c*1.6+.05)*energyLight(vW,n)+uAura*rim;
        if(uFire>.01){ float f=n3(vec3(vU.x*26.-uTime*9.,vU.y*7.,uTime*3.)); c=mix(c,mix(vec3(1.,.16,.01),vec3(1.,.72,.18),smoothstep(.55,.8,f)),smoothstep(.42,.62,f)*uFire*smoothstep(.15,.8,vU.x)*.9); }
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }` });
}

class Tube { // one stretched arm
  constructor(scene, uni, look) {
    const n = (RINGS + 1) * (SIDES + 1), g = this.g = new THREE.BufferGeometry(), au = new Float32Array(n * 2), ix = [];
    this.pos = new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage); this.nor = new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage);
    for (let r = 0; r <= RINGS; r++) for (let s = 0; s <= SIDES; s++) { const i = r * (SIDES + 1) + s; au[i * 2] = r / RINGS; au[i * 2 + 1] = s / SIDES; if (r < RINGS && s < SIDES) ix.push(i, i + 1, i + SIDES + 1, i + 1, i + SIDES + 2, i + SIDES + 1); }
    g.setIndex(ix); g.setAttribute('position', this.pos); g.setAttribute('normal', this.nor); g.setAttribute('au', new THREE.BufferAttribute(au, 2));
    this.u = { uLit: { value: look.lit }, uSha: { value: look.sha }, uHk: { value: 0 }, uTwist: { value: 0 }, uFire: { value: 0 } };
    this.m = new THREE.Mesh(g, skin(uni, this.u, -100)); this.r = new THREE.Mesh(g, skin(uni, this.u, -4.5, { stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc })); this.r.renderOrder = 6; for (const m of [this.m, this.r]) { m.frustumCulled = false; m.visible = false; scene.add(m); }
  }
  hide() { this.m.visible = this.r.visible = false; }
  // from the cuff to the far wrist: leaves along d0, arrives along d1
  set(p0, d0, r0, p1, d1, r1, { sag = 0, twist = 0, wave = 0, time = 0, thin = 1, bends = null }) {
    this.m.visible = this.r.visible = true; const L = p0.distanceTo(p1), h = Math.min(L * .38, 2.2), P = this.pos.array, N = this.nor.array, c1 = p0.clone().addScaledVector(d0, h), c2 = p1.clone().addScaledVector(d1, -h); c1.y -= sag; c2.y -= sag;
    const crv = bends?.length ? new THREE.CatmullRomCurve3([p0, ...bends, p1], false, 'catmullrom', .22) : null; if (crv) crv.arcLengthDivisions = 60;
    const at = (t, o) => { if (crv) return crv.getPointAt(clamp(t), o); const k = 1 - t; o.set(0, 0, 0).addScaledVector(p0, k * k * k).addScaledVector(c1, 3 * k * k * t).addScaledVector(c2, 3 * k * t * t).addScaledVector(p1, t * t * t); if (wave) { const w = Math.sin(t * Math.PI) * wave; o.y += Math.sin(t * 17 - time * 42) * w; o.x += Math.cos(t * 13 - time * 37) * w * .7; } return o; };
    const p = new V3(), q = new V3(), T = new V3(), X = new V3(), Y = new V3(); let last = null; this.path = [];
    for (let r = 0; r <= RINGS; r++) {
      const e = r / RINGS, t = L < .3 ? e : e < .5 ? .5 * (2 * e) ** 1.35 : 1 - .5 * (2 - 2 * e) ** 1.35; at(t, p); at(Math.min(1, t + .01), q); if (t > .989) { q.copy(p); at(t - .01, T); T.subVectors(p, T); } else T.subVectors(q, p); T.normalize(); if (!isFinite(T.x) || T.lengthSq() < .5) T.copy(d1);
      if (!last) { X.set(0, 1, 0); if (Math.abs(T.y) > .9) X.set(1, 0, 0); } X.addScaledVector(T, -X.dot(T)).normalize(); Y.crossVectors(T, X); last = 1; if (r % 4 === 0) this.path.push(p.clone());
      const mid = Math.sin(e * Math.PI), rad = lerp(r0, r1, smooth(r1 > r0 * 1.6 ? .35 : .1, 1, e)) * (1 - mid * (1 - thin));
      for (let s = 0; s <= SIDES; s++) { const a = s / SIDES * Math.PI * 2 + e * 0, i = (r * (SIDES + 1) + s) * 3, tw = twist ? 1 + .20 * Math.cos((s / SIDES * 3 + e * twist) * Math.PI * 2) * smooth(0, .06, e) * smooth(1, .94, e) : 1, c = Math.cos(a), k = Math.sin(a), nx = X.x * c + Y.x * k, ny = X.y * c + Y.y * k, nz = X.z * c + Y.z * k;
        P[i] = p.x + nx * rad * tw; P[i + 1] = p.y + ny * rad * tw; P[i + 2] = p.z + nz * rad * tw; N[i] = nx; N[i + 1] = ny; N[i + 2] = nz; }
    }
    this.u.uTwist.value = twist; this.pos.needsUpdate = this.nor.needsUpdate = true;
  }
}

export class Luffy {
  constructor(scene, powers, avatar, bound) {
    this.P = powers; this.fx = powers.fx; this.scene = scene; this.av = bound; this.radii(); this.big = { av: bound, r0: this.r0, r1: this.r1, len: this.len }; this.av = avatar; const look = this.look(); this.radii(); this.small = { av: avatar, r0: this.r0, r1: this.r1, len: this.len }; this.g4 = false; this.g4T = 0; this.g4Wait = 0; this.vy = new V3(); this.kick = null; this.form = () => {};
    this.arms = [0, 1].map((i) => ({ i, s: 'idle', F: new V3(), V: new V3(), dir: new V3(0, 0, -1), k: 1, t: 0, L: 0, wind: 0, spin: 0, w: new V3(), last: null, ld: null, idle: 0, hits: [], back: 0, blow: 0, tube: new Tube(scene, avatar.uni, look), far: { p: new V3(), q: null, k: 1 }, snd: null, palm: false }));
    this.ghosts(scene, look); this.sight(scene); this.haki = 0; this.g2 = false; this.pink = 0; this.floor = 0; this.see = 0; this.seeK = 0; this.king = 0; this.kingT = 9; this.gat = null; this.tapT = -9; this.time = 0; this.skinLook = look; this.nika = new Nika(scene, this, Tube, skin);
  }
  // the bodies he can wear, by name; `wear` puts one on
  bodies() { return [...new Set([this.small.av, this.big.av, ...(this.five ? [this.five.av] : [])])]; }
  addBody(av) { const o = { av: this.av, r0: this.r0, r1: this.r1, len: this.len }; this.av = av; const look = this.look(); this.radii(); this.five = { av, r0: this.r0, r1: this.r1, len: this.len, look }; Object.assign(this, o); }
  wear(n) { const B = n === 'gear4' ? this.big : n === 'gear5' && this.five || this.small; Object.assign(this, B); BOUND.value = n === 'gear4' ? 1 : 0; this.av.uni.uNika.value = n === 'gear5' && !this.five ? 1 : 0; const K = n === 'gear5' && this.five ? this.five.look : this.skinLook; for (const u of [this.gu, ...this.arms.map((A) => A.tube.u)]) { u.uLit.value = K.lit; u.uSha.value = K.sha; } this.form(n); }
  // colours of his arm, read off the model's own textures
  look() {
    const g = this.av.top.geometry, m = this.av.top.material.uniforms, uv = g.attributes.uv, arm = g.attributes.arm, sk = g.attributes.skinp, avg = (tex) => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(tex.image, 0, 0, 256, 256); const d = x.getImageData(0, 0, 256, 256).data, o = [0, 0, 0]; let n = 0;
      for (let i = 0; i < arm.count; i++) { const t = Math.abs(arm.getX(i)); if (sk.getX(i) < .5 || t < .38 || t > .5) continue; const q = (clamp(Math.floor(uv.getY(i) * 256), 0, 255) * 256 + clamp(Math.floor(uv.getX(i) * 256), 0, 255)) * 4; for (let k = 0; k < 3; k++) o[k] += d[q + k]; n++; } return new THREE.Color().setRGB(...o.map((v) => v / Math.max(1, n) / 255), THREE.SRGBColorSpace); };
    return { lit: avg(m.map.value), sha: avg(m.shade.value) };
  }
  // how thick the arm is where the stretch starts and ends
  radii() {
    const av = this.av, g = av.top.geometry, p = g.attributes.position, arm = g.attributes.arm, sk = g.attributes.skinp; const S = av.rest.bone_RightArm.p, W = av.rest.bone_RightHand.p, u = W.clone().sub(S), len = u.length() / .518; u.normalize(); this.len = len;
    const ring = (a, b) => { const q = []; for (let i = 0; i < p.count; i++) { const t = arm.getX(i); if (t > a && t < b && sk.getX(i) > .5) q.push(_a.fromBufferAttribute(p, i).clone()); } if (q.length < 4) return .03; const c = q.reduce((s, v) => s.add(v), new V3()).divideScalar(q.length); return q.reduce((s, v) => s + _b.copy(v).sub(c).addScaledVector(u, -_b.dot(u)).length(), 0) / q.length; };
    this.r0 = ring(CUFF - .03, CUFF + .03); this.r1 = ring(.50, .535);
  }
  // copies of his fists for the Gatling
  ghosts(scene, look) {
    const av = this.av, T = av.top, g = T.geometry, sk = g.attributes.skinp, arm = g.attributes.arm; for (let n = 0; n < 90; n++) av.poseFingers(1, { pose: 'fist' }, 1 / 60); av.root.updateMatrixWorld(true); T.skeleton.update();
    const W = av.rest.bone_RightHand.p, inv = av.hand[1].inv, map = new Map(), P = [], ix = [], src = g.index; for (let i = 0; i < src.count; i += 3) { const t = [0, 1, 2].map((k) => src.getX(i + k)); if (!t.every((v) => arm.getX(v) > .5 && sk.getX(v) > .5)) continue; for (const v of t) { if (!map.has(v)) { map.set(v, P.length / 3); _a.fromBufferAttribute(g.attributes.position, v); T.applyBoneTransform(v, _a); _a.applyMatrix4(T.matrixWorld).sub(W).applyQuaternion(inv); P.push(_a.x, _a.y, _a.z); } ix.push(map.get(v)); } }
    const fist = new THREE.BufferGeometry(); fist.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); fist.setIndex(ix); fist.computeVertexNormals(); fist.setAttribute('au', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2).fill(1), 2));
    const rod = new THREE.CylinderGeometry(1, 1, 1, 9, 1, true).rotateZ(-Math.PI / 2).translate(.5, 0, 0), uv = rod.attributes.uv; rod.setAttribute('au', new THREE.BufferAttribute(Float32Array.from({ length: uv.count * 2 }, (_, i) => (i % 2 ? uv.getX(i >> 1) : 1 - uv.getY(i >> 1))), 2));
    this.gu = { uLit: { value: look.lit }, uSha: { value: look.sha }, uHk: { value: 0 }, uTwist: { value: 0 }, uFire: { value: 0 } }; this.gm = [];
    for (const mir of [0, 1]) for (const geo of [fist, rod]) { const m = new THREE.InstancedMesh(geo, skin(av.uni, this.gu, mir ? -4.5 : -100, mir ? { stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc } : {}), GHOSTS); if (mir) m.renderOrder = 6; m.frustumCulled = false; m.count = 0; m.visible = false; scene.add(m); this.gm.push(m); }
    this.list = [];
  }
  // Observation Haki: everyone glows through walls while the world goes quiet
  sight(scene) {
    this.su = { uK: { value: 0 }, uTime: world.uTime }; const F = `varying vec3 vN,vV; uniform float uK,uTime; void main(){ float f=1.-abs(dot(normalize(vN),normalize(vV))); float b=.75+.25*sin(uTime*5.); vec3 c=vec3(1.,.10,.13)*(pow(f,1.6)*1.5+.22)*b+vec3(1.,.75,.7)*pow(f,6.); gl_FragColor=vec4(c*uK,max(c.r,.3)*uK*.7); }`, O = { transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: this.su, fragmentShader: F };
    this.m1 = new THREE.ShaderMaterial({ ...O, vertexShader: `varying vec3 vN,vV; void main(){ vec4 v=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-v.xyz; gl_Position=projectionMatrix*v; }` });
    this.m2 = new THREE.ShaderMaterial({ ...O, vertexShader: `#include <common>\n#include <skinning_pars_vertex>\nvarying vec3 vN,vV; void main(){\n#include <beginnormal_vertex>\n#include <skinbase_vertex>\n#include <skinnormal_vertex>\n#include <begin_vertex>\n#include <skinning_vertex>\n vec4 v=viewMatrix*vec4(transformed,1.); vN=mat3(viewMatrix)*objectNormal; vV=-v.xyz; gl_Position=projectionMatrix*v; }` });
    this.shells = []; for (const D of this.P.foes) { if (D.avatar) D.avatar.root.traverse((m) => { if (m.isSkinnedMesh) { const s = new THREE.SkinnedMesh(m.geometry, this.m2); s.bind(m.skeleton, m.bindMatrix); s.matrixAutoUpdate = false; s.userData.D = D; this.shells.push(s); } }); else for (const [m] of [...D.parts, [D.head]]) { const s = new THREE.Mesh(m.geometry, this.m1); s.matrixAutoUpdate = false; s.userData.of = m; s.userData.D = D; this.shells.push(s); } }
    for (const s of this.shells) { s.frustumCulled = false; s.renderOrder = 24; s.visible = false; scene.add(s); }
    this.dim = new THREE.Mesh(new THREE.SphereGeometry(5, 20, 12), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, side: THREE.BackSide, uniforms: { ...this.su, uF: { value: new V3() } }, vertexShader: `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `varying vec3 vW; uniform vec3 uF; uniform float uK; void main(){ float d=dot(normalize(vW-cameraPosition),uF); gl_FragColor=vec4(.02,.03,.07,uK*mix(.62,.28,smoothstep(.45,.95,d))); }` })); this.dim.renderOrder = 23; this.dim.frustumCulled = false; this.dim.visible = false; scene.add(this.dim);
  }
  get run() { return this.nika.on ? 1.5 * (this.nika.G > 1 ? 2 : 1) : this.g4 ? 1.5 * (this.g2 ? 1.25 : 1) : this.g2 ? LU.g2Run : 1; }
  get busy() { return this.arms.some((A) => A.s !== 'idle'); }

  // Gear 4 on or off. `form` (set by main.js) puts the other body on.
  shape(on, quiet) { this.g4 = on; Object.assign(this, on ? this.big : this.small); BOUND.value = on ? 1 : 0; for (const A of this.arms) { A.s = 'idle'; A.g3 = false; A.k = 1; A.fire = A.big4 = false; A.pend = 0; A.back = 0; A.charge = 0; A.wp = null; if (A.snd) { A.snd.stop(.05); A.snd = null; } } this.gat = null; if (!quiet) this.form(on ? 'gear4' : 'luffy'); }
  gear4(on, A) {
    const P = this.P, { shocks, arcs, parts, sound } = this.fx, p = P.headP.clone().setY(P.headP.y - .55), red = new THREE.Color(1, .12, .2); if (on === this.g4 || this.nika.on) return; if (on && this.g4Wait > 0) { P.hud.hint(`Gear 4 needs ${Math.ceil(this.g4Wait)} more seconds`); return; }
    this.g2 = false; this.g4T = 0; if (!on) this.g4Wait = LU.g4Rest; this.shape(on); P.say(on ? 'gear4' : 'gear4-off'); P.hud.hint(on ? 'Gear 4: Boundman' : 'Gear 4 is over'); P.both(1, on ? 900 : 300); sound.play(on ? 'gear4' : 'deflate', { vol: on ? 2 : 1.4, rate: on ? 1 : .6 }); this.steam(p, on ? 60 : 40, on ? 4 : 2.5); if (!on) return;
    this.fx.freeze = .1; P.boomRing(p, new THREE.Color(.8, .1, .16), 1.5, 22); shocks.add('shell', p, red, .3, 5, .7); shocks.add('disc', p, WHITE, .3, 8, .8); parts.rocks(p, 1.8, 18, 6); parts.chips(p, 2, 60, 6, 5); for (let n = 0; n < 8; n++) arcs.black(p.clone(), randDir(), rand(1, 2.6), .022, .35);
    [.25, .55, .8].forEach((t) => P.later(t, () => { if (!this.g4) return; shocks.add('disc', P.headP.clone(), red, .3, 4.5, .5); this.steam(P.headP.clone().setY(P.headP.y - .5), 14, 3); P.both(.8, 120); }));
  }
  calm() { if (this.g4) this.shape(false); if (this.nika.on) { this.nika.off(); this.wear('luffy'); } this.clear(); }

  clear() {
    if (this.nika.on) { this.nika.off(); Object.assign(this, this.small); this.av.uni.uNika.value = 0; } this.nika.n = 0; if (this.g4) this.shape(false, true); this.g4Wait = 0; this.kick = null; this.vy.set(0, 0, 0); if (this.rig) this.rig.position.y = 0; for (const v of [this.small.av, this.big.av]) { v.kick = null; v.floor = 0; } this.fx.sound.loop('squeeze_loop', 0, this.P.headP);
    for (const A of this.arms) { A.s = 'idle'; A.k = 1; A.g3 = false; A.wind = 0; A.w.set(0, 0, 0); A.tube.hide(); A.fire = false; A.pend = 0; A.blow = A.back = 0; A.last = null; if (this.hands) this.hands[A.i].far = null; } this.g2 = false; this.gat = null; this.list.length = 0; for (const m of this.gm) m.visible = false;
    this.see = this.seeK = 0; for (const s of this.shells) s.visible = false; this.dim.visible = false; this.pink = this.haki = 0; this.av.uni.uPink.value = 0; this.av.uni.uRub.value.forEach((v) => v.set(0, 0, 0, 0)); for (const n of ['steam_loop', 'gatling_loop']) this.fx.sound.loop(n, 0, this.P.headP); this.fx.sound.loop('hawk_loop', 0, this.P.headP);
  }
  // Haki instead of Cursed Energy: X and A
  coat(on) { const { arcs, shocks, sound } = this.fx; sound.play(on ? 'haki_on' : 'ce_off', { vol: on ? 1.5 : .7 }); this.P.both(on ? 1 : .3, on ? 260 : 90); if (on) for (const k of this.P.kin) { shocks.add('flash', k.palm, HAKI, .1, .7, .25); for (let n = 0; n < 4; n++) arcs.add(k.palm, k.palm.clone().addScaledVector(randDir(), rand(.15, .4)), WHITE, .008, .2, .35, true); } }

  // ---- reading the hands ------------------------------------------------------------------------------
  input(dt, hands, head, rig) {
    this.time += dt; this.rig = rig; this.hands = hands; const P = this.P, { sound, shocks, parts } = this.fx, av = this.av, s = av.scale; this.bk = new V3(0, 0, 1).applyAxisAngle(_up, av.yaw); this.rt = new V3(1, 0, 0).applyAxisAngle(_up, av.yaw); this.haki = lerp(this.haki, P.ce ? 1 : 0, damp(P.ce ? 7 : 10, dt));
    hands.forEach((h, i) => { const g = h.grip > .5, t = h.trigger > .5; h.raw = h.gone ? 'none' : g && t ? 'fist' : g || t ? 'point' : 'open'; h.pose = h.raw; h.charge = 0; h.far = null; });
    // both back buttons: Conqueror's Haki
    const by = hands[0].face2 > .5 && hands[1].face2 > .5; this.king -= dt; if (by && !this.by && this.king <= 0) this.conquer(); this.by = by; const b1 = hands[1].face2 > .5; if (b1 && !this.pb) this.bT = .12; if (this.bT > 0) { this.bT -= dt; if (by) this.bT = 0; else if (this.bT <= 0) { if (this.nika.on) this.nika.whip(); else this.schneider(); } } this.pb = b1;
    // A twice with a fist out: Gatling
    const a = hands[1].face > .5 && hands[0].face < .5; if (a && !this.pa) { if (this.time - this.tapT < LU.tap && hands.some((h) => h.raw === 'fist')) { this.tapT = -9; this.gatling(); } else this.tapT = this.time; } this.pa = hands[1].face > .5; if (hands[0].face > .5) this.tapT = this.jT = -9; if (a && !this.pj && !hands.some((h) => h.raw === 'fist')) this.jT = .1; if (this.jT > 0 && (this.jT -= dt) <= 0) this.jump(); this.pj = a; this.fly(dt);
    // a finger straight up in front of the eye: Observation Haki
    const eye = head.p; let look = false; hands.forEach((h, i) => { if (h.raw !== 'point' || this.arms[i].s !== 'idle' || this.arms[i].g3) return; const f = P.fingers(h.q), T = _a.copy(h.p).addScaledVector(f, .13 * s).sub(eye), fr = T.dot(P.flat), sd = Math.hypot(T.x - P.flat.x * fr, T.z - P.flat.z * fr); if (f.y > .72 && fr > -.02 && fr < .36 && sd < .2 && T.y > -.16 && T.y < .4) { look = true; h.charge = .2; } });
    this.lookT = look ? (this.lookT || 0) + dt : 0; if (this.lookT > .3) { if (this.see <= 0) { P.say('observation'); sound.play('observe', { vol: 1.4 }); P.both(.6, 160); shocks.add('shell', eye, INKRED, .2, 9, .9); } this.see = LU.seeFor; } else this.see = Math.max(0, this.see - dt);
    if (this.g4) { this.g4T += dt; if (this.g4T > LU.g4For) this.gear4(false); else if (this.g4T > LU.g4For - 10 && !this.warned) { this.warned = true; P.hud.hint('Gear 4: 10 seconds left'); } } else { this.warned = false; this.g4Wait = Math.max(0, this.g4Wait - dt); }
    // a fist on the ground: Gear 2
    const down = hands.findIndex((h, i) => h.raw === 'fist' && h.p.y - rig.position.y < LU.floorY * s && this.arms[i].s === 'idle'); if (this.nika.on) { this.floor = 0; } else if (down >= 0) { this.floor += dt; hands[down].charge = clamp(this.floor / LU.floorFor); P.haptic(down, .3 + this.floor, 20); if (this.floor > LU.floorFor && !this.floored) { this.floored = true; this.gear2(!this.g2, this.arms[down]); } } else { this.floor = 0; this.floored = false; }
    this.nika.chest(dt, hands, P.kin); if (this.nika.on) this.nika.input(dt, hands, P.kin);
    this.arms.forEach((A, i) => { if (A.s === 'nika' || this.nika.on && this.nika.took?.[i]) return; this.arm(dt, A, hands[i], P.kin[i], i); });
  }

  arm(dt, A, h, K, i) {
    const P = this.P, { sound, shocks, parts } = this.fx, s = this.av.scale; if (h.gone) { if (A.s !== 'idle' || A.g3) { A.s = 'idle'; A.g3 = false; A.k = 1; A.fire = false; } return; }
    const rel = _a.copy(h.p).sub(this.av.hips), z = rel.dot(this.bk), x = rel.dot(this.rt), behind = z > LU.behind * s && Math.abs(x) < .6 * this.nika.G && rel.y > -.35 * s; A.behind = behind; const fwd = -K.v.dot(this.bk);
    if (A.s === 'idle') {
      // circles twist the arm
      A.idle += dt; if (!A.last) A.last = h.local.clone(); const d = _b.copy(h.local).sub(A.last), l = d.length(); if (l > .5) { A.last.copy(h.local); A.ld = null; } else if (l >= .025) { d.divideScalar(l); if (A.ld && A.idle < .3) { const dot = clamp(A.ld.dot(d), -1, 1); if (dot < -.3) A.w.multiplyScalar(.4); else { const c = _c.crossVectors(A.ld, d), q = c.length(); if (q > 1e-4) A.w.addScaledVector(c, Math.acos(dot) / q); } } A.ld = (A.ld || new V3()).copy(d); A.last.copy(h.local); A.idle = 0; }
      const full = LU.turns * Math.PI * 2, m = A.w.length(); if (m > 0) A.w.setLength(clamp(m - (A.idle > .25 ? 5 : .6) * dt, 0, full * 1.1)); A.wind = Math.max(0, A.wind - dt); if (m >= full) { if (!A.wind) { P.say('twisted'); sound.play('stretch', { p: h.p, vol: .8, rate: 1.5 }); P.haptic(i, .7, 160); } A.wind = LU.windFor; }
      // thumb at the mouth: Gear 3
      const mouth = _c.set(0, -.085 * s, -.05).applyQuaternion(this.headQ).add(P.headP).clone(), fd = P.fingers(h.q), dm = _d.copy(mouth).sub(h.p), al = -dm.dot(fd), off = _b.copy(dm).addScaledVector(fd, al).length(), bite = al > .12 * s && al < .38 * s && off < .13 * s && Math.abs(fd.dot(P.fwd)) < .7; // the forearm, held across your face, is between your teeth
      if (bite && this.floor <= 0 && !this.nika.on) { if (!A.bitten) { A.bite = (A.bite || 0) + dt; h.charge = clamp(A.bite / LU.biteFor) * .8; if (A.bite > .2 && !P.ce && !this.g4) { P.hud.hint('Haki first: X + A'); A.bitten = true; } else if (A.bite > .12) { P.haptic(i, .2 + A.bite, 20); if (!A.chew) A.chew = sound.play('inflate', { p: mouth, vol: 1.4, rate: .8 }); if (P.beat) parts.add({ p: mouth.clone().addScaledVector(randDir(), .05), v: randDir().multiplyScalar(.8), c: WIND, s: .010, life: .2, a: .7, st: .04 }); } if (A.bite > LU.biteFor && !A.bitten) { this.arms.forEach((B) => { B.bitten = true; }); this.gear4(!this.g4, A); return; } } A.back = A.blow = 0; return; } if (!bite) { if (A.chew && !A.bitten) A.chew.stop(.05); A.chew = null; A.bite = 0; A.bitten = false; }
      const near = h.raw === 'fist' && h.p.distanceTo(mouth) - (A.g3 ? .10 : 0) < LU.blowDist * s; if (near) { h.pose = 'thumb'; if (!A.blown) { A.blow += dt; const k = clamp(A.blow / LU.blowFor); P.haptic(i, .15 + k * .6, 20); h.charge = k * .8; if (!A.puff && A.blow > .12) { A.puff = sound.play(A.g3 ? 'deflate' : 'inflate', { p: mouth, vol: 1.3 }); } if (P.beat && Math.random() < .5) parts.add({ p: mouth.clone(), v: _d.copy(h.p).sub(mouth).setLength(1.6).clone().add(randDir().multiplyScalar(.15)), c: WIND, s: .008, life: .12, a: .6, st: .05 });
          if (A.blow >= LU.blowFor) { A.blown = true; if (this.nika.on) { this.nika.giant(); return; } A.g3 = !A.g3; P.say(A.g3 ? 'gear3' : 'gear3-off'); P.haptic(i, 1, 300); if (A.g3) { const p = h.p; shocks.add('ring', p, WIND, .1, 1.4, .4, P.flat); shocks.add('flash', p, WIND, .2, 1.2, .25); sound.play('thump', { p, vol: 1.2, rate: .8 }); P.hud.hint('Gear 3'); } } } } else { if (A.blow > 0 && !A.blown && A.puff) A.puff.stop(.05); A.blow = 0; A.blown = false; A.puff = null; }
      // behind your back: the arm stretches
      const ready = h.raw === 'fist' && !near && (behind || this.g4 && z > .05 * s && rel.y > -.12 * s && Math.abs(x) < .75); A.back = ready ? A.back + dt : 0; if (A.back > .07) { A.s = 'back'; A.t = 0; A.L = .05; A.V.set(0, 0, 0); A.F.copy(h.p); A.twist = A.wind > 0; A.wind = 0; A.w.set(0, 0, 0); A.fire = false; A.pend = 0; A.charge = 0; A.full = false; A.loose = 0; A.big4 = this.g4; A.swell = -.16; A.snd = sound.play(this.g4 ? 'squeeze' : 'stretch', { p: h.p, vol: 1.1, rate: A.g3 ? .7 : 1 }); P.haptic(i, .5, 220); P.say(this.g4 ? 'compressed' : A.twist ? 'wound-back' : 'stretched-back'); return; }
      // an ordinary punch stretches too
      const U = P.punch[i]; U.cool -= dt; if (K.sp < .9) U.ready = true; if (h.raw === 'fist' && !near && U.ready && U.cool <= 0 && K.sp > 1.9 && !this.gat && !(A.bite > 0)) { const dir = K.v.clone().normalize(); if (dir.dot(P.fwd) > (m > 1.5 ? .85 : .6)) { U.ready = false; U.cool = this.g2 ? .1 : .2; this.throw(A, 'punch', h); } }
    } else if (A.s === 'back') {
      A.t += dt; A.charge = Math.min(1, A.charge + dt / LU.chargeFor); if (A.charge >= 1 && !A.full) { A.full = true; P.say('full-charge'); sound.play('max_ready', { p: h.p, vol: .9, rate: .8 }); P.haptic(i, 1, 260); shocks.add('shell', h.p, this.g4 ? RED : WIND, .9, .1, .3); } else P.haptic(i, .1 + A.charge * .45, 20);
      if (h.raw !== 'fist') { A.loose += dt; if (A.loose > .12) { A.s = 'ret'; A.t = 0; A.from = A.F.clone(); A.fire = A.big4 = false; A.kind = 'punch'; if (A.snd) A.snd.stop(.05); P.say('let-go'); return; } } else A.loose = 0; // open your hand and nothing is thrown
      const both = this.arms[1 - i].s === 'back'; const hot = P.ce && !this.nika.on && !this.g4 && !both && !A.twist && A.t > .2; if (hot && !A.fire) { A.fire = true; sound.play('fire_lit', { p: A.F, vol: 1.2 }); shocks.add('flash', A.F, FIRE, .2, 1.6, .3); P.say('hawk-lit'); P.haptic(i, .9, 200); } else if (!hot && A.fire) A.fire = false;
      if (A.fire) P.haptic(i, .25, 20);
      if (A.pend) { A.pend -= dt; const B = this.arms[1 - i]; if (B.s !== 'back') { this.go(A); } else if (B.pend) { this.bazooka(); } else if (A.pend <= 0) this.go(A); }
      else if (fwd > LU.throwSpeed && fwd > K.sp * .5 && z < .32 * this.nika.G && h.raw === 'fist') { if (both) A.pend = LU.together; else this.go(A); }
      else if (z < (this.g4 ? -.22 : -.06)) { A.s = 'ret'; A.t = 0; A.from = A.F.clone(); A.fire = A.big4 = false; if (A.snd) A.snd.stop(.05); P.say('let-go'); }
    }
  }
  go(A) { A.pend = 0; this.throw(A, A.twist ? 'rifle' : A.fire ? 'hawk' : 'pistol', this.hands[A.i]); }
  bazooka() { if (this.nika.on) { const h = this.hands[1], T = this.aim(h, this.P.kin[1], h.p); this.arms.forEach((A) => { A.pend = 0; A.s = 'ret'; A.t = 0; A.from = A.F.clone(); A.kind = 'punch'; if (A.snd) A.snd.stop(.05); }); this.nika.rocket(T); return; } const big = this.arms.some((A) => A.g3); this.arms.forEach((A) => { A.pend = 0; A.fire = false; this.throw(A, 'bazooka', this.hands[A.i]); }); this.volley = { D: [], big }; }

  // where a throw is going: at whoever is close to the line of your punch
  aim(h, K, from) {
    const P = this.P, dir = K.v.clone().normalize(); if (dir.dot(P.fwd) < .3) dir.copy(P.fwd); dir.lerp(P.fwd, .55).normalize(); let best = null, s = this.see > 0 ? .5 : this.nika.G > 1 ? .55 : .87;
    for (const D of P.foes) { if (D.gone) continue; const v = _d.copy(D.center).sub(from), l = v.length(), c = v.dot(dir) / (l || 1) + (l < 1.2 ? .25 : 0) - (D.dead ? .1 : 0); if (l < 17 && c > s) { s = c; best = D; } } return { dir, D: best };
  }
  throw(A, kind, h) {
    const P = this.P, { sound, shocks } = this.fx, K = P.kin[A.i], T = this.aim(h, K, h.p); if (A.snd) { A.snd.stop(.03); A.snd = null; } if (kind === 'bazooka' && this.volley?.T && this.time === this.volley.at) Object.assign(T, this.volley.T); else if (kind === 'bazooka') this.volley = { T, at: this.time, D: [] };
    const c = A.s === 'back' ? A.charge : 0; Object.assign(A, { c, g5: this.nika.on, bound: this.g4, wp: null, leg: 0, s: A.s === 'back' && !this.g4 ? 'snap' : 'out', kind, t: 0, D: T.D, from: A.F.clone(), gone: 0, n: 0, hits: [], big: A.g3, hk: P.ce }); A.big4 = false; A.dir.copy(T.dir); A.v = this.g4 && kind !== 'punch' ? (kind !== 'bazooka' && (kind === 'rifle' || this.g2) ? .42 : 1) * lerp(LU.kong[0], LU.kong[1], c) * (this.g2 ? 1.3 : 1) * (A.g3 ? .8 : 1) : LU.speed * (this.g2 ? LU.g2Speed : 1) * (A.g3 ? .8 : 1) * (kind === 'punch' ? this.g4 ? 1.3 : .8 : 1 + c) * Math.sqrt(this.nika.G); if (A.g5 && kind === 'rifle') this.hook(A, h.p, T); if (this.g4 && kind !== 'punch' && kind !== 'bazooka' && (kind === 'rifle' || this.g2)) this.python(A, h.p, T); if (this.g4 && kind !== 'punch') { sound.play('kong', { p: h.p, vol: 1.2 + c * .5, rate: .9 + c * .25 }); this.steam(h.p, 14, 2.4); P.boomRing(h.p, PALE, .4 + c * .4, 18); shocks.add('shell', h.p, WIND, .2, 2 + c * 2, .35); } if (A.s === 'out') { A.F.copy(h.p); A.fire = false; } if (kind === 'bazooka') A.off = this.rt.clone().multiplyScalar((A.i ? 1 : -1) * (this.g4 ? .5 : A.g3 ? .55 : .16)); else A.off = null;
    P.say(kind === 'punch' ? 'stretch-punch' : kind); if (A.g5) A.fire = false; P.haptic(A.i, kind === 'punch' ? .7 : 1, kind === 'punch' ? 70 : 180); const v = kind === 'punch' ? .8 : 1.4, r = (this.g2 ? 1.25 : 1) * (A.g3 ? .72 : 1); if (kind !== 'bazooka' || A.i) sound.play(kind === 'punch' ? 'whip' : 'snap', { p: h.p, vol: v, rate: r }); if (kind === 'hawk') sound.play('fire_shot', { p: h.p, vol: 1.2 });
    if (kind !== 'punch') { shocks.add('ring', h.p.clone().addScaledVector(A.dir, .5), WIND, .1, A.g3 ? 2.4 : 1.2, .35, A.dir); this.steam(h.p, this.g2 ? 10 : 0, 1.6); }
  }

  // Python: the arm turns corners in the air until it finds its target
  python(A, p, T) { const goal = T.D ? T.D.center.clone() : p.clone().addScaledVector(T.dir, 9), d = goal.clone().sub(p), l = d.length(); d.normalize(); const sd = new V3().crossVectors(d, _up).normalize().multiplyScalar(A.i ? 1 : -1), w = Math.min(2.4, .5 + l * .22); A.turns = [p.clone().addScaledVector(d, l * .28).addScaledVector(sd, w).add(_a.set(0, w * .35, 0)), p.clone().addScaledVector(d, l * .60).addScaledVector(sd, -w * .8).add(_a.set(0, w * .75, 0)), p.clone().addScaledVector(d, l * .86).addScaledVector(sd, w * .5).add(_a.set(0, w * .3, 0))]; A.wp = []; A.twist = false; this.P.say('python'); }

  // Star Gun: the fist swings round wide and lands from the side
  hook(A, p, T) { const g = T.D ? T.D.center.clone() : p.clone().addScaledVector(T.dir, 7), d = g.clone().sub(p), l = d.length(); d.normalize(); const sd = new V3().crossVectors(d, _up).normalize().multiplyScalar(A.i ? 1 : -1); A.turns = [p.clone().addScaledVector(d, l * .55).addScaledVector(sd, 1.2 + l * .3).add(_a.set(0, .5, 0)), g.clone().addScaledVector(sd, 1.6 + l * .1).add(_a.set(0, .25, 0))]; A.wp = []; A.twist = false; A.v *= .55; this.P.say('star-gun'); }

  // ---- moving ------------------------------------------------------------------------------------------
  update(dt, hands, active) {
    const { parts, sound, arcs } = this.fx, P = this.P; if (!active) return; this.nika.update(dt, hands); const av = this.av; const fast = this.g2 ? LU.g2Speed : 1, s = av.scale; let fireAt = null, near = 9;
    this.arms.forEach((A, i) => {
      const h = hands[i]; if (h.gone) { A.tube.hide(); av.uni.uRub.value[i].set(0, this.g4 ? 0 : this.haki, 0, 0); return; }
      A.t += A.s === 'back' ? 0 : dt; let goal = A.g3 ? this.g4 ? 2.1 : LU.g3Size : 1; const f0 = P.fingers(h.q).clone(); let f = f0.clone(), up = new V3(0, 0, -1).applyQuaternion(h.q), wave = 0, sag = 0, flying = false;
      if (A.s === 'nika') { if (A.nf) { f = A.nf.clone(); up.copy(A.nu); goal = A.ng; h.pose = A.np; } else A.F.copy(h.p); }
      else if (A.s === 'back') {
        if (this.g4) { A.swell = lerp(A.swell, .015 + A.charge * .045 + (A.g3 ? .07 : 0), damp(14, dt)); if (P.beat && Math.random() < .2 + A.charge * .6) this.steam(h.p, 1, .8); h.pose = 'fist'; h.charge = .5 + A.charge * .5; A.k = 1; av.uni.uRub.value[i].set(0, 0, 1, A.swell + (A.full ? .012 * Math.sin(this.time * 50) : 0)); A.F.copy(h.p); A.tube.hide(); this.sq = Math.max(this.sq || 0, .4 + A.charge * .6); this.sqP = A.F; return; }
        A.L = lerp(A.L, LU.backLen * (A.g3 ? 1.25 : 1) * Math.sqrt(this.nika.G), damp(7, dt)); const side = i ? 1 : -1, T = _a.copy(h.p).addScaledVector(this.bk, A.L).addScaledVector(this.rt, side * A.L * .13); T.y = Math.max(.35 + (A.g3 ? .55 : 0), h.p.y + .12 - A.L * .04 + Math.sin(this.time * 5 + i * 2) * .05);
        A.V.addScaledVector(_b.copy(T).sub(A.F), 210 * dt).multiplyScalar(Math.exp(-11 * dt)); A.F.addScaledVector(A.V, dt); if (A.F.distanceTo(h.p) > 8) A.F.copy(T); f = _b.copy(A.F).sub(h.p).normalize().clone(); f.y *= .4; f.normalize(); up.set(0, 1, 0); sag = Math.min(.5, A.L * .10); if (A.twist) { A.spin = Math.sin(this.time * 22) * .10; } if (A.g3) goal = LU.g3Size * 1.9; if (this.nika.on) { goal = 1.4 + A.charge * 2.2; if (P.beat && Math.random() < A.charge * .5) arcs.black(A.F, randDir(), rand(.3, .9) * A.k * .5, .012, .15); } h.pose = A.g3 ? 'fist' : h.raw === 'open' ? 'open' : 'fist'; h.charge = .4;
        if (this.g2 && P.beat) this.steam(A.F, 1, .5);
      } else if (A.s === 'snap') { const k = clamp(A.t * fast / (A.g3 ? .13 : .085)); A.F.lerpVectors(A.from, h.p, k * k); f = A.dir.clone(); up.set(0, 1, 0); flying = true; wave = .12 * (1 - k); if (k >= 1) { A.s = 'out'; A.t = 0; A.F.copy(h.p); } goal = A.g3 ? LU.g3Size * 1.2 : 1;
      } else if (A.s === 'out') {
        const R = LU.reach[A.kind] + (A.g3 ? 2 : 0) + (A.wp ? 14 : 0), v = A.v; flying = true; const turn = A.wp && A.turns[A.wp.length]; if (turn) A.dir.copy(turn).sub(A.F).normalize(); else if (A.D && !A.D.gone && !A.hits.length) { const to = _a.copy(A.D.center); if (A.off) to.addScaledVector(A.off, .6); A.dir.copy(to.sub(A.F).normalize()); } f = A.dir.clone(); up.set(0, 1, 0);
        if (A.kind !== 'punch' && !A.wp && A.gone > 1 && blocked(A.F)) { A.s = 'hold'; A.t = 0; P.say('hit-wall'); this.impact(A.F.clone(), A.dir, A.big || A.bound || A.g5 ? 1.6 : .9, P.ce, false); }
        for (let n = 0; n < STEPS && A.s === 'out'; n++) { const T = A.wp && A.turns[A.wp.length]; if (T && A.F.distanceTo(T) < v * dt / STEPS * 1.5 + .05) { A.wp.push(T.clone()); const N = A.turns[A.wp.length] || (A.D && A.D.center); if (N) A.dir.copy(N).sub(A.F).normalize(); this.fx.shocks.add('ring', A.F, WIND, .1, 1.3, .25, A.dir); this.fx.sound.play('whip', { p: A.F, vol: .9, rate: 1.2, gap: .03 }); } A.F.addScaledVector(A.dir, v * dt / STEPS); A.gone += v * dt / STEPS; A.F.y = Math.max(.08 * A.k, A.F.y); for (const D of P.foes) { if (D.gone || A.g5 && A.wp && A.wp.length < A.turns.length && D !== A.D || A.hits.includes(D) || D.near(A.F).d > (.07 + .055 * A.k) * this.nika.G) continue; this.land(A, D); break; } if (A.s !== 'out') break; }
        goal = A.g5 ? A.kind === 'punch' ? 1.8 : lerp(3, 8 + 5 * A.c, smooth(.2, 2.4, A.gone)) : A.bound ? A.kind === 'punch' ? 1.5 : lerp(2.2, A.big ? LU.kingSize : LU.kongSize * (this.g2 ? .6 : 1) * (.8 + .2 * A.c), smooth(.2, 2.4, A.gone)) : A.g3 ? lerp(LU.g3Size, LU.g3Hit, smooth(.3, 3, A.gone)) : A.kind === 'punch' ? 1.12 : A.kind === 'hawk' ? 1.5 : 1.35; if (A.kind === 'rifle') A.spin += dt * 46 * fast; if (A.s === 'out' && A.gone > R) { A.s = 'hold'; A.t = .06; if (A.kind === 'hawk') this.boom(A.F.clone(), A.dir, A); }
        if (P.beat) { P.streaks(A.F, A.dir.clone().negate(), WIND, A.g3 ? 4 : 2, 1, 6, .35); if (this.g2) this.steam(A.F, 2, .8); addEnergy(new V3(A.F.x, Math.max(.2, A.F.y * .4), A.F.z), WHITE, 0, 1, -2.2 - (A.g3 ? 3 : 0)); }
      } else if (A.s === 'drill') this.drill(dt, A, fast), f = A.dir.clone(), up.set(0, 1, 0), flying = true, goal = A.g3 ? LU.g3Hit * .8 : 1.35;
      else if (A.s === 'hold') { f = A.dir.clone(); up.set(0, 1, 0); flying = true; goal = A.k; if (A.t > (A.g3 ? .26 : .12) / fast + .02) { A.s = 'ret'; A.t = 0; A.from = A.F.clone(); }
      } else if (A.s === 'ret') { const T = (A.kind === 'punch' ? .13 : .24) / fast, k = clamp(A.t / T); A.F.lerpVectors(A.from, h.p, 1 - (1 - k) ** 2 * (1 + k)); f = A.dir.clone().lerp(f0, k * k).normalize(); flying = k < .7; wave = Math.sin(k * Math.PI) * (A.kind === 'punch' ? .05 : .16); A.fire = false; if (A.twist) A.spin *= Math.exp(-9 * dt); if (k >= 1) { A.s = 'idle'; A.twist = false; A.spin = 0; A.kind = null; A.back = 0; A.last = null; sound.play('snap', { p: h.p, vol: .35, rate: 1.7, gap: .08 }); P.haptic(i, .5, 50); } }
      if (this.gat && A.s === 'idle') { const G = this.gat, q = (this.time * (this.g2 ? 9 : 6) + i * .5) % 1, e = q < .45 ? q / .45 : Math.max(0, 1 - (q - .45) / .4); A.F.copy(h.p).addScaledVector(G.dir, G.dist * e); f = G.dir.clone(); up.set(0, 1, 0); h.pose = 'fist'; flying = true; goal = 1.15; }
      const gat = this.gat && A.s === 'idle'; A.k = lerp(A.k, goal, damp(A.s === 'out' ? 30 : A.s === 'nika' ? A.kr || 9 : 9, dt));
      if (flying) h.pose = A.kind === 'bazooka' ? 'palm' : 'fist';
      // place the fist and draw the rubber between it and the arm
      const show = A.s !== 'idle' || gat || A.k > 1.02 || A.wind > 0, U = av.uni.uRub.value[i]; U.set(show ? 1 : 0, this.g4 ? 0 : this.haki, 0, 0); if (!show) { A.tube.hide(); return; }
      const far = A.far; far.k = A.k; const palm = A.kind === 'bazooka' && flying; if (A.s === 'idle' && !gat) { A.F.copy(h.p); const d = _a.copy(h.p).sub(P.headP), l = d.length(); if (l < .55) A.F.addScaledVector(d, (A.k - 1) * .085 * smooth(.55, .3, l) / (l || 1)); far.q = null; } // a big fist grows away from your face
      const c = .085 * s * A.k; if (palm) { const o = _b.set(0, 1, 0); f = o.clone().addScaledVector(A.dir, -.25).normalize(); up = A.dir.clone().cross(o).multiplyScalar(i ? 1 : -1); far.p.copy(A.F).addScaledVector(A.off || _c.set(0, 0, 0), A.s === 'ret' ? 0 : smooth(0, 2, A.gone) * (A.big ? 1.2 : .8)).addScaledVector(f, -c); } else far.p.copy(A.F).addScaledVector(f, -c);
      if (A.s !== 'idle' || gat) { if (Math.abs(f.y) > .95) up.set(1, 0, 0); far.q = basis(f, up); if (A.spin) far.q.premultiply(new Q4().setFromAxisAngle(f, A.spin)); } h.far = far; A.f = palm ? A.dir.clone() : f; A.draw = { sag, wave, bends: A.wp && (A.s === 'out' || A.s === 'hold') ? A.wp : null, twist: A.twist || A.wind > 0 ? (A.s === 'idle' ? 2.5 : 16) * (A.s === 'ret' ? clamp(1 - A.t * 6) : 1) : 0 };
      if (A.fire && P.beat) { fireAt = A.F; const pts = A.tube.path || []; for (let n = 0; n < 5; n++) parts.flame(A.F.clone().addScaledVector(randDir(), .08 * A.k), new V3(0, rand(.7, 1.6), 0).addScaledVector(A.dir, A.s === 'out' ? -5 : 0).add(randDir().multiplyScalar(.4)), rand(.10, .19) * Math.sqrt(A.k), .34, FIRE, 1, .15); for (let n = 0; n < 4; n++) { const q = pts[(Math.random() * pts.length) | 0]; if (q && q.distanceTo(P.headP) > .6) parts.flame(q.clone(), new V3(rand(-.2, .2), rand(.5, 1.2), rand(-.2, .2)), rand(.05, .10), .32, FIRE, .95, .4); } }
      if (A.fire) { fireAt = A.F; addEnergy(A.F, FIRE, 2.6, 4.5, 0); }
      if (P.ce && P.beat && Math.random() < .10) arcs.add(A.F, A.F.clone().addScaledVector(randDir(), rand(.12, .3) * A.k), WHITE, .006, .12, .35, true);
    });
    sound.loop('hawk_loop', fireAt ? .8 : 0, fireAt || P.headP, 1.1); this.volleyT = 0;
    sound.loop('squeeze_loop', this.sq || 0, this.sq ? this.sqP : P.headP, .8 + (this.sq || 0) * .7); this.sq = 0; this.kicking(dt);
    if (this.gat) this.flurry(dt, hands); this.drawGhosts(dt); this.gears(dt);
    // Observation
    this.seeK = lerp(this.seeK, this.see > 0 ? 1 : 0, damp(5, dt)); const on = this.seeK > .02; this.su.uK.value = this.seeK; this.dim.visible = on; if (on) { this.dim.position.copy(P.headP); this.dim.material.uniforms.uF.value.copy(P.fwd); } this.kingT += dt; if (this.kingT < 1.3 && P.beat) this.storm();
  }
  // after the body has been posed: join the arm to the fist
  draw(camPos) {
    const av = this.av; this.arms.forEach((A, i) => { const h = this.hands?.[i]; if (!h?.far) { A.tube.hide(); return; } const S = i ? 'Right' : 'Left', s = av.scale, el = av.bones[`bone_${S}ForeArm`].getWorldPosition(new V3()), w = av.wrist[i], d = w.clone().sub(el).normalize(), c = el.clone().addScaledVector(d, (av.rest[`bone_${S}ForeArm`].p.distanceTo(av.rest[`bone_${S}Hand`].p) - (.518 - CUFF + .01) * this.len) * s), D = A.draw || {}, L = c.distanceTo(h.far.p);
      A.tube.u.uHk.value = this.haki; A.tube.u.uFire.value = A.fire ? 1 : 0; A.tube.set(c, d, this.r0 * s * 1.03, h.far.p, A.s === 'idle' && !this.gat ? this.P.fingers(h.q).clone() : A.f || d, this.r1 * s * A.k * 1.05, { ...D, time: this.time, thin: clamp(1.05 - L * .03, .72, 1) }); });
    for (const s of this.shells) { const D = s.userData.D; s.visible = this.seeK > .02 && !D.gone && (!s.userData.of || s.userData.of.visible); if (s.visible && s.userData.of) { s.matrix.copy(s.userData.of.matrixWorld); s.matrixWorld.copy(s.matrix); } }
    if (this.dim.visible) this.dim.position.copy(camPos);
  }

  // ---- landing -------------------------------------------------------------------------------------------
  land(A, D) {
    const P = this.P, { parts, arcs, shocks, sound } = this.fx, kind = A.kind, big = A.big, hk = P.ce, p = A.F.clone().addScaledVector(A.dir, .05 * A.k), M = A.g5 ? (kind === 'punch' ? 1.8 : 2 + 1.6 * A.c) * (this.nika.G > 2 ? 2 : 1) : A.bound ? (kind === 'punch' ? 1.8 : 1.3 + 1.7 * A.c) * (big ? 1.9 : 1) : (hk ? LU.haki : 1) * (big ? LU.g3 : 1) * (this.g2 ? 1.2 : 1) * (1 + .5 * A.c); A.hits.push(D); P.say(kind + '-hit');
    if (kind === 'bazooka') { if (this.volley.D.includes(D)) { A.s = 'hold'; A.t = 0; return; } this.volley.D.push(D); }
    if (kind === 'rifle' && !A.bound && !A.g5) { A.s = 'drill'; A.t = 0; A.D = D; A.C = D.center.clone(); A.C.y = Math.max(A.C.y, 1); D.knock(); sound.play('drill', { p, vol: 1.5, rate: this.g2 ? 1.25 : 1 }); this.impact(p, A.dir, .8, hk, big); return; }
    A.s = 'hold'; A.t = 0; const W = kind === 'punch' ? .55 : kind === 'pistol' ? 1 : 1.5; this.impact(p, A.dir, W * (big ? 2 : 1), hk, big);
    if (A.bound && big) this.king4 = A; const word = kind === 'punch' ? null : A.g5 ? kind === 'rifle' ? 'STAR GUN' : 'DAWN PISTOL' : A.bound ? this.title(A) : kind === 'hawk' ? 'RED HAWK' : (big ? 'GIGANT ' : this.g2 ? 'JET ' : 'GUM GUM ') + NAME[kind]; P.each((X) => { if (X !== D) return; X.launch(A.dir.clone().setY(A.dir.y * .5 + (kind === 'punch' ? .12 : .24)).normalize(), LU.push[kind] * (hk ? 1.2 : 1) * (big ? 1.45 : 1) * (A.bound ? 1 + .5 * A.c : 1)); P.hit(LU.hurt[kind] * M, kind === 'hawk' ? '#ffb45e' : hk ? '#c9a6ff' : '#ffffff', word); X.flash(kind === 'hawk' ? FIRE : hk ? HAKI : WHITE, 1); if (A.g5) X.squash(A.dir, kind === 'punch' ? .4 : .65); });
    if (A.g5) { const N = this.nika; N.burst(p, kind === 'punch' ? 5 : kind === 'rifle' ? 34 : 14, kind === 'punch' ? 4 : 8, kind === 'rifle' ? .16 : .10); sound.play('boing', { p, vol: kind === 'punch' ? .7 : 1.4, rate: rand(.85, 1.25), gap: .06 }); if (kind !== 'punch') { P.boomRing(p, PALE, 1 + A.c * .8, 22); shocks.add('shell', p, WHITE, .3, 4 + 3 * A.c, .6); for (let n = 0; n < 6; n++) arcs.black(p, randDir().add(A.dir).normalize(), rand(1, 3), .03, .35); parts.rocks(p, 1.2, 12, 6); sound.play('giant_hit', { p, vol: 1.7, rate: 1.1 }); if (kind === 'rifle') sound.play('star', { p, vol: 1.4 }); P.both(1, 350); } }
    if (kind === 'hawk') this.boom(p, A.dir, A, D); if (big || A.bound && kind !== 'punch') { if (A.bound) { shocks.add('shell', p, RED, .3, 4 + 4 * A.c, .6); shocks.add('disc', p, WHITE, .3, 7 + 5 * A.c, .8); for (let n = 0; n < 6; n++) arcs.black(p, randDir().add(A.dir).normalize(), rand(1.2, 3), .03, .35); this.steam(p, 16, 4); P.both(1, 400); A.g3 = false; } P.boomRing(p, PALE, 1.6, 22); parts.rocks(p, 1.6, 16, 6); parts.smoke(new V3(p.x, .3, p.z), .6, 12, DUST, 6, 1); sound.play('giant_hit', { p, vol: 1.9 }); }
  }
  title(A) { const two = A.kind === 'bazooka'; return two ? A.big ? 'LEO REX BAZOOKA' : 'LEO BAZOOKA' : A.big ? 'KING KONG GUN' : this.g2 ? A.c >= 1 ? 'KING COBRA' : 'JET CULVERIN' : A.kind === 'rifle' ? 'CULVERIN' : 'KONG GUN'; }
  // Rhino Schneider: both feet at once
  schneider() {
    const P = this.P; if (!this.g4 || this.kick || this.gat) return; const from = this.av.hips.clone(), T = this.aim(null, { v: P.fwd }, P.headP); this.kick = { t: 0, D: T.D, dir: T.D ? T.D.center.clone().sub(from).normalize() : P.flat.clone(), from, l: T.D ? Math.min(14, T.D.center.distanceTo(from)) : 7, hit: false }; P.say('schneider'); this.fx.sound.play('squeeze', { p: from, vol: 1.2, rate: 1.3 });
  }
  kicking(dt) {
    const K = this.kick, av = this.av, P = this.P; if (!K) { av.kick = null; return; } if (K.whip) { this.nika.whipping(dt, K); return; } K.t += dt; const { shocks, sound } = this.fx, a = .22, b = .10 + K.l * .008, c = .28, t = K.t, h = av.hips, side = new V3(1, 0, 0).applyAxisAngle(_up, av.yaw), e = t < a ? -.25 * (t / a) : t < a + b ? (t - a) / b * K.l : t < a + b + .1 ? K.l : K.l * Math.max(0, 1 - (t - a - b - .1) / c); if (K.D && !K.hit) K.dir.copy(K.D.center).sub(h).normalize();
    if (t > a && !K.snap) { K.snap = true; sound.play('kong', { p: h, vol: 1.4, rate: 1.25 }); shocks.add('ring', h.clone().addScaledVector(K.dir, .6), WIND, .2, 2.6, .35, K.dir); this.steam(h, 12, 2.5); P.both(.9, 200); }
    const k = t < a ? 1.2 : lerp(1.2, 4.2, smooth(.5, 3, e)), Q = new Q4().setFromAxisAngle(_up, Math.atan2(-K.dir.x, -K.dir.z)).multiply(new Q4().setFromAxisAngle(_x1, Math.PI / 2 * .92)); av.kick = [0, 1].map((i) => ({ p: h.clone().addScaledVector(K.dir, .42 + e - .12 * k).addScaledVector(side, (i ? 1 : -1) * (.10 + .045 * k)).add(_a.set(0, -.12 - .05 * k + (t < a ? .1 : 0), 0)), q: Q, k }));
    if (!K.hit && t > a + b * .85) { K.hit = true; const D = K.D; if (D && !D.gone && D.center.distanceTo(h) < 15) { const p = D.center.clone().addScaledVector(K.dir, -.2); P.say('schneider-hit'); this.impact(p, K.dir, 2, true, true); P.boomRing(p, PALE, 1.4, 21); shocks.add('shell', p, RED, .3, 4, .5); sound.play('giant_hit', { p, vol: 1.6, rate: 1.15 }); P.each((X) => { if (X !== D) return; X.launch(K.dir.clone().setY(.3).normalize(), 34); P.hit(420, '#c9a6ff', 'RHINO SCHNEIDER'); X.flash(WHITE, 1); }); } }
    if (t > a + b + .1 + c) { this.kick = null; av.kick = null; }
  }
  // Boundman bounces on the air itself
  jump() {
    if (!this.g4 && !this.nika.on || this.nika.rock) return; const P = this.P, up = this.up; this.vy.copy(P.fwd).multiplyScalar(LU.dash); this.vy.y = LU.jump + Math.max(0, P.fwd.y) * 5; this.up = true; P.say(up ? 'air-bounce' : 'bounce'); const p = P.headP.clone().setY(this.rig.position.y + .1), { shocks, sound, parts } = this.fx; sound.play('bounce', { p, vol: 1.5, rate: rand(.92, 1.1) }); shocks.add(up ? 'ring' : 'disc', p, WIND, .2, up ? 2 : 4, .4, _up); this.steam(p, 10, 2); if (!up) { parts.chips(p, .8, 26, 4, 3); P.boomRing(p, PALE, .4, 14); } P.both(.7, 120);
  }
  fly(dt) {
    const R = this.rig.position, P = this.P; const H = this.P.headP, g = floorAt(H.x, H.z, R.y); this.av.air = this.up; if (!this.up) { if (R.y > g + .5) { this.up = true; this.vy.set(0, 0, 0); } else { this.av.floor = R.y = g; return; } } this.vy.y -= (this.nika.on ? 5.5 : 9.8) * dt; this.vy.x *= Math.exp(-.35 * dt); this.vy.z *= Math.exp(-.35 * dt); R.addScaledVector(this.vy, dt); if (R.y > LU.ceiling) { R.y = LU.ceiling; this.vy.y = Math.min(0, this.vy.y); } P.out.flutter = 1;
    if (R.y <= g && this.vy.y <= 0) { const v = -this.vy.y; R.y = g; this.up = false; const p = P.headP.clone().setY(g + .1); if (v > 5) { P.boomRing(p, PALE, clamp(v / 14, .4, 1.4), 18); this.fx.parts.rocks(p, .9, 8, 4); this.fx.parts.smoke(p, .4, 8, DUST, 4, .7); P.both(.8, 160); } this.fx.sound.play('dummy_land', { p, vol: 1 }); } this.av.floor = R.y;
  }
  impact(p, dir, w, hk, big) {
    const { parts, arcs, shocks, sound } = this.fx, P = this.P, c = hk ? HAKI : WIND; shocks.add('flash', p, WHITE, .2, 1.3 * w + .3, .2); shocks.add('ring', p, WIND, .08, 1.7 * w, .32, dir); shocks.add('shell', p, c, .06, 1.1 * w, .3); P.streaks(p, dir, WIND, 14 + 22 * w, 6, 14 + 10 * w, .55); parts.smoke(p, .1, 3 + 4 * w, DUST, 3, .35); this.fx.freeze = Math.max(this.fx.freeze, .035 + .05 * w); P.both(.4 + w * .3, 80 + 90 * w);
    sound.play(w > .7 ? 'rubber_hit' : 'palm_hit', { p, vol: .9 + w * .4, rate: big ? .7 : 1 }); if (w > .9) { sound.play('thump', { p, vol: 1.2 }); shocks.add('disc', p, WIND, .2, 4 * w, .5); parts.chips(p, 1.1, 26 * w, 5, 4); if (!big) P.boomRing(p, PALE, .4 * w, 17); }
    if (hk) { shocks.add('ink', p, INKRED, .5, .8, .22); for (let n = 0; n < 5; n++) arcs.black(p, randDir().add(dir).normalize(), rand(.5, 1.2) * w, .015, .2); }
  }
  // Red Hawk: the punch goes off
  boom(p, dir, A, D) {
    const { parts, shocks, sound } = this.fx, P = this.P; sound.play('fire_boom', { p, vol: 1.8, rate: 1.15 }); shocks.add('flash', p, FIRE, .5, 4, .4); shocks.add('shell', p, FIRE, .1, 3, .5); shocks.add('disc', p, FIRE, .3, 7, .7); P.boomRing(p, FIRE, 1.1, 18); parts.rocks(p, .9, 10, 5);
    for (let n = 0; n < 60; n++) { const v = randDir().multiplyScalar(.8).add(dir).multiplyScalar(rand(1.5, 9)); parts.flame(p.clone(), v, rand(.12, .34), rand(.35, .7), FIRE, 1, 0); } P.streaks(p, dir, FIRE, 50, 8, 24, .5); parts.smoke(p, .3, 8, new THREE.Color(.10, .07, .06), 4, 1); this.fx.freeze = Math.max(this.fx.freeze, .1);
    if (D) for (let n = 1; n < 26; n++) P.later(n * .1, () => { if (D.gone) return; for (let m = 0; m < 3; m++) parts.flame(D.p[(Math.random() * D.p.length) | 0].clone().addScaledVector(randDir(), .08), new V3(0, rand(.6, 1.4), 0), rand(.06, .13), .35, FIRE, 1, .2); if (n % 5 === 0 && !D.dead) P.each((X) => { if (X === D) P.hit(12, '#ffb45e'); }); });
  }
  // Rifle: the target turns with the fist until it lets go
  drill(dt, A, fast) {
    const D = A.D, P = this.P, { parts, shocks } = this.fx, w = 30 * fast, T = .55 / fast; A.spin += w * dt; A.C.addScaledVector(A.dir, 1.6 * dt); D.knock(); const q = new Q4().setFromAxisAngle(A.dir, w * dt), off = _a.copy(A.C).sub(D.center).multiplyScalar(damp(16, dt)); D.p.forEach((v, n) => { v.sub(D.center).applyQuaternion(q).add(D.center).add(off); D.o[n].copy(v); }); A.F.copy(D.center).addScaledVector(A.dir, -(.12 + .05 * A.k)); P.haptic(A.i, .9, 30);
    if (P.beat) { const a = new V3().crossVectors(A.dir, _up).normalize(), b = new V3().crossVectors(A.dir, a); for (let n = 0; n < 6; n++) { const t = A.spin * 1.3 + n * 1.05, r = a.clone().multiplyScalar(Math.cos(t)).addScaledVector(b, Math.sin(t)), v = b.clone().multiplyScalar(Math.cos(t)).addScaledVector(a, -Math.sin(t)); parts.add({ p: A.F.clone().addScaledVector(r, .35 + n * .06), v: v.multiplyScalar(7).addScaledVector(A.dir, 2), c: WIND, s: .013, life: .26, a: .8, drag: 2, st: .07 }); } if ((A.n++ % 5) === 0) { shocks.add('ring', A.F, WIND, .15, 1.1 * Math.sqrt(A.k), .25, A.dir); P.each((X) => { if (X === D) P.bleed(90, .4, '#fff'); }); } if (this.g2) this.steam(A.F, 2, 1); }
    if (A.t < T) return; A.s = 'hold'; A.t = 0; const M = (P.ce ? LU.haki : 1) * (A.big ? LU.g3 : 1) * (this.g2 ? 1.2 : 1), p = A.F.clone(); this.impact(p, A.dir, A.big ? 2.4 : 1.3, P.ce, A.big); P.each((X) => { if (X !== D) return; X.launch(A.dir.clone().setY(.24).normalize(), LU.push.rifle * (A.big ? 1.4 : 1)); P.hit(LU.hurt.rifle * M, P.ce ? '#c9a6ff' : '#fff', (A.big ? 'GIGANT ' : this.g2 ? 'JET ' : 'GUM GUM ') + 'RIFLE'); X.flash(WHITE, 1); }); D.p.forEach((v, n) => { const r = _b.copy(v).sub(D.center), k = _c.crossVectors(A.dir, r).multiplyScalar(22 / 120); D.o[n].sub(k); }); P.say('rifle-launch'); if (A.big) P.boomRing(p, PALE, 1.6, 22);
  }

  // ---- Gatling -------------------------------------------------------------------------------------------
  gatling() {
    const P = this.P; if (this.gat) return; if (this.arms.some((A) => A.g3)) { P.hud.hint('Gatling needs normal fists: blow again'); return; } this.arms.forEach((A) => { A.wind = 0; }); if (this.arms.some((A) => A.s === 'back')) return;
    const i = this.hands[1].raw === 'fist' ? 1 : 0, T = this.aim(this.hands[i], { v: P.fwd }, P.headP); this.gat = { t: 0, D: T.D && T.D.center.distanceTo(P.headP) < LU.gatReach ? T.D : null, dir: P.fwd.clone(), dist: 3.5, acc: 0, n: 0, no: 0, hold: T.D && T.D.center.clone().setY(Math.max(1.15, T.D.center.y)) }; P.say('gatling'); this.fx.sound.play('snap', { p: P.headP, vol: 1.2, rate: 1.2 });
  }
  flurry(dt, hands) {
    const G = this.gat, P = this.P, { parts, shocks, sound } = this.fx; G.t += dt; const fast = this.g2 ? 1.7 : 1, D = G.D && !G.D.gone ? G.D : null, from = _d.copy(P.headP).addScaledVector(this.bk, -.1).clone(); from.y -= .32 * this.av.scale;
    if (!hands.some((h) => h.raw === 'fist')) G.no += dt; else G.no = 0; const aim = D ? _a.copy(D.center).sub(from) : _a.copy(P.fwd).multiplyScalar(4); G.dist = lerp(G.dist, clamp(aim.length() - .25, .6, LU.gatReach), damp(12, dt)); G.dir.copy(aim).normalize(); sound.loop('gatling_loop', 1.1, from.clone().addScaledVector(G.dir, .8), this.g2 ? 1.35 : 1); P.both(.55, 25);
    if (D) { P.each((X) => { if (X === D) D.carry(_b.copy(G.hold).add(_c.set(rand(-.05, .05), rand(-.04, .06), rand(-.05, .05))), _c.set(0, 0, 0), 5, dt); }); }
    G.acc += dt * LU.gatRate * fast; while (G.acc > 1) { G.acc--; const i = G.n++ % 2, sd = i ? 1 : -1, a = from.clone().addScaledVector(this.rt, sd * rand(.15, .26)).addScaledVector(this.bk, .06); a.y += rand(-.12, .06); const e = from.clone().addScaledVector(G.dir, G.dist + rand(-.1, .2)).addScaledVector(this.rt, rand(-.32, .32)); e.y += rand(-.45, .45); this.list.push({ a, e, t: 0, T: .17 / fast, hit: false, roll: rand(-.6, .6) }); if (this.list.length > GHOSTS) this.list.shift(); if (this.g2 && Math.random() < .5) this.steam(e, 1, .6); }
    if (G.t > LU.gatFor || G.no > .3) { this.gat = null; this.gatD = null; sound.loop('gatling_loop', 0, P.headP); P.say('gatling-end'); if (D) { const p = D.center.clone().addScaledVector(G.dir, -.2); this.impact(p, G.dir, 1.6, P.ce); P.each((X) => { if (X !== D) return; X.launch(G.dir.clone().setY(.22).normalize(), 23); if (this.nika.on) { X.squash(G.dir, .6); this.nika.burst(p, 20, 8); } P.hit(130 * (this.g4 || this.nika.on ? 2.4 : P.ce ? LU.haki : 1), '#fff', this.nika.on ? 'DAWN GATLING' : this.g4 ? this.g2 ? 'BLACK MAMBA' : 'KONG GATLING' : (this.g2 ? 'JET ' : 'GUM GUM ') + 'GATLING'); }); } }
  }
  drawGhosts(dt) {
    const L = this.list, { shocks, sound } = this.fx, P = this.P; let n = 0; for (let k = L.length; k--;) { L[k].t += dt / L[k].T; if (L[k].t >= 1) L.splice(k, 1); }
    for (const g of L) { const e = g.t < .5 ? 1 - (1 - g.t * 2) ** 2 : 1 - (g.t * 2 - 1) ** 2, p = _a.lerpVectors(g.a, g.e, e), d = _b.copy(g.e).sub(g.a), l = d.length(); d.divideScalar(l); const q = basis(d, _c.set(g.roll, 1, 0)), s = this.av.scale * 1.12 * (this.nika.on ? 2.2 : this.g4 ? this.g2 ? 1.7 : 2.6 : 1);
      if (!g.hit && g.t > .42) { g.hit = true; const D = P.foes.find((D) => !D.gone && D.center.distanceTo(g.e) < 1); if (D) { this.dmg = (this.dmg || 0) + LU.gatHit * (this.g4 || this.nika.on ? 2.4 : P.ce ? LU.haki : 1); this.dn = (this.dn || 0) + 1; shocks.add('flash', g.e, P.ce ? HAKI : WHITE, .08, rand(.35, .6), .12); if (this.dn % 2) sound.play('palm_hit', { p: g.e.clone(), rate: rand(1.05, 1.5), vol: .55, gap: .05 }); if (this.dn >= 5) { const v = this.dmg; this.dmg = this.dn = 0; P.each((X) => { if (X === D) { P.hit(v, '#fff'); D.flash(WHITE, .6); } }); P.say('gatling-hit'); } } }
      const w = p.clone().addScaledVector(d, -.085 * s); for (const m of this.gm) { const fist = m === this.gm[0] || m === this.gm[2]; _m.compose(fist ? w : g.a, q, fist ? _d.setScalar(s) : _d.set(Math.max(.01, w.distanceTo(g.a)), this.r1 * s, this.r1 * s)); m.setMatrixAt(n, _m); } n++; }
    for (const m of this.gm) { m.count = n; m.visible = n > 0; if (n) m.instanceMatrix.needsUpdate = true; } this.gu.uHk.value = this.haki;
  }

  // ---- Gear 2 ---------------------------------------------------------------------------------------------
  gear2(on, A) {
    const P = this.P, { shocks, parts, sound } = this.fx, p = this.hands[A.i].p.clone(); this.g2 = on; P.say(on ? 'gear2' : 'gear2-off'); P.both(1, 400); P.hud.hint(this.g4 ? on ? 'Gear 4: Snakeman' : 'Gear 4: Boundman' : on ? 'Gear 2' : 'Gear 2 off'); sound.play(on ? 'gear2' : 'deflate', { vol: on ? 1.7 : .8 }); this.steam(P.headP.clone().setY(.7), on ? 40 : 16, 3); if (!on) return;
    shocks.add('disc', p, WIND, .2, 5, .7); parts.chips(p, .8, 40, 4, 3); P.boomRing(p, PALE, .5, 14); for (let n = 0; n < 4; n++) P.later(n * .24, () => { shocks.add('shell', P.headP.clone().setY(P.headP.y * .55), new THREE.Color(1, .35, .4), .3, 1.6, .35); this.pump = 1; P.both(.8, 90); });
  }
  steam(p, n, out) { for (let i = 0; i < n; i++) { const d = randDir(); this.fx.parts.add({ p: p.clone().addScaledVector(d, .12), v: d.multiplyScalar(out * rand(.4, 1)).add(_c.set(0, .8, 0)), c: STEAM, s: rand(.05, .11), s1: rand(.2, .42), life: rand(.5, 1.1), kind: 1, a: .30, drag: 1.8, st: 0 }); } }
  gears(dt) {
    const P = this.P, av = this.av, on = this.g2; this.pump = (this.pump || 0) * Math.exp(-6 * dt); this.pink = lerp(this.pink, on ? 1 : 0, damp(on ? 2.6 : 4, dt)); av.uni.uPink.value = this.g4 ? 0 : clamp(this.pink + this.pump * .4, 0, 1.3); this.fx.sound.loop('steam_loop', on ? .4 : 0, P.headP); if (this.g4 && P.beat && Math.random() < .5) { const b = av.bones[STEAMY[(Math.random() * STEAMY.length) | 0]].getWorldPosition(new V3()); if (b.distanceTo(P.headP) > .5) this.fx.parts.add({ p: b, v: new V3(rand(-.3, .3), rand(.5, 1.3), rand(-.3, .3)), c: STEAM, s: rand(.05, .09), s1: rand(.2, .4), life: rand(.7, 1.3), kind: 1, a: .34, drag: .9, st: 0 }); } if (!on) return; P.out.flutter = Math.max(P.out.flutter, .5); P.out.lift = Math.max(P.out.lift, .15); P.out.aura.add(_a.set(.22, .05, .06).multiplyScalar(this.pink));
    if (P.beat) for (let n = 0; n < 3; n++) { const b = av.bones[STEAMY[(Math.random() * STEAMY.length) | 0]].getWorldPosition(new V3()); if (b.distanceTo(P.headP) < .42) continue; const d = randDir().setY(0).multiplyScalar(.09); this.fx.parts.add({ p: b.add(d), v: new V3(d.x * 3, rand(.7, 1.7), d.z * 3), c: STEAM, s: rand(.03, .06), s1: rand(.16, .32), life: rand(.6, 1.2), kind: 1, a: .42, drag: .9, st: 0 }); }
  }

  // ---- Conqueror's Haki --------------------------------------------------------------------------------------
  conquer() {
    const P = this.P, { shocks, arcs, parts, sound, shade } = this.fx, p = P.headP.clone().setY(P.headP.y * .62); this.king = LU.kingWait; this.kingT = 0; this.kingP = p; P.say('conqueror'); sound.play('conqueror', { vol: 2 }); P.both(1, 900); this.fx.freeze = .16;
    shade.hit(p.clone().addScaledVector(P.flat, 3)); shocks.add('shell', p, INKRED, .3, 9, .9); shocks.add('shell', p, HAKI, .2, 16, 1.3); shocks.add('disc', p, INKRED, .3, 14, 1.1); shocks.add('disc', p, WHITE, .2, 8, .6); P.boomRing(p, INKRED, 1.7, 26); parts.rocks(p, 2.2, 22, 5); parts.chips(p, 2.6, 80, 6, 6); parts.smoke(new V3(p.x, .2, p.z), .8, 12, DUST, 7, 1); for (let n = 1; n < 4; n++) P.later(n * .16, () => shocks.add('disc', p, INKRED, .4, 10 + n * 4, .9));
    P.each((D) => { if (D.gone) return; const d = D.center.clone().sub(p).setY(0), l = d.length(); P.later(l / 30, () => { D.stun = LU.stun; D.launch(d.normalize().setY(.12), 4.2); D.flash(RED, 1); P.each((X) => { if (X === D) P.hit(LU.kingHurt, '#ff3344', 'KNOCKED OUT'); }); for (let n = 0; n < 5; n++) arcs.black(D.center.clone(), randDir(), rand(.5, 1.2), .016, .3); }); });
  }
  storm() { // black lightning with a red edge cracks out of him
    const { arcs, parts } = this.fx, k = 1 - this.kingT / 1.3, p = this.kingP, n = Math.random() < k ? 2 : 1; for (let i = 0; i < n; i++) { const a = rand(6.28), d = new V3(Math.cos(a), rand(-.1, .75), Math.sin(a)).normalize(); arcs.black(p.clone().addScaledVector(d, rand(.5, 1.2)), d, rand(2, 6) * (.5 + k * .5), rand(.02, .05), .22); } parts.sparks(p.clone().addScaledVector(randDir(), 1.2), 3, 2, 7, .014, .5);
  }
}
const _x1 = new V3(1, 0, 0), _up = new V3(0, 1, 0), STEAMY = ['bone_Hips', 'bone_Spine1', 'bone_LeftArm', 'bone_RightArm', 'bone_LeftForeArm', 'bone_RightForeArm', 'bone_LeftHand', 'bone_RightHand', 'bone_LeftClav', 'bone_RightClav', 'bone_LeftLeg', 'bone_RightLeg', 'bone_LeftLegUpper', 'bone_RightLegUpper'];
