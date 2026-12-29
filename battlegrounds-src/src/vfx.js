import * as THREE from 'three';
import { world, NOISE_GLSL, V3, clamp, rand, randDir, smooth } from './shared.js';

export const BLUE = new THREE.Color(.10, .42, 1), RED = new THREE.Color(1, .07, .05), WHITE = new THREE.Color(1, 1, 1);
// Glow that keeps its colour against a bright sky: bright parts also cover what is behind them.
const ADD = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
const glow = (f) => { const i = f.lastIndexOf('}'); return f.slice(0, i) + ' vec3 g_=min(gl_FragColor.rgb,vec3(1.)); gl_FragColor=vec4(g_,clamp(max(g_.r,max(g_.g,g_.b))*.88,0.,1.)); }'; };

// ---- particles: camera-facing quads that stretch along their motion --------------------------
const MAX = 1900;
export class Particles {
  constructor(scene) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const at = (n, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * s), s); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; };
    this.aP = at('iP', 4); this.aV = at('iV', 4); this.aC = at('iC', 4); this.g = g; this.list = [];
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 iP,iV,iC; varying vec2 vQ; varying vec4 vC; varying float vK;
      void main(){ vQ=position.xy; vC=iC; vK=iV.w; vec4 c=viewMatrix*vec4(iP.xyz,1.); vec3 v=(viewMatrix*vec4(iV.xyz,0.)).xyz;
        float l=length(v.xy); vec2 ax=l>.0001?v.xy/l:vec2(1.,0.); float st=min(length(v),1.2);
        c.xy+=ax*position.x*(iP.w+st)+vec2(-ax.y,ax.x)*position.y*iP.w; gl_Position=projectionMatrix*c; }`,
      // vK: 0 = glowing spark, 1 = soft smoke, 2 = solid chip (torn grass, dirt)
      fragmentShader: `varying vec2 vQ; varying vec4 vC; varying float vK;
      void main(){ float r=length(vQ); float a;
        if(vK<.5){ a=pow(max(0.,1.-r),1.6); vec3 c=min(vC.rgb*a*1.3+vec3(1.)*pow(a,5.)*.7,vec3(1.)); gl_FragColor=vec4(c*vC.a,a*vC.a*.9); }
        else if(vK<1.5){ a=smoothstep(1.,0.,r)*vC.a; gl_FragColor=vec4(vC.rgb*a,a); }
        else { if(abs(vQ.x)+abs(vQ.y)>1.||vC.a<.05) discard; gl_FragColor=vec4(pow(vC.rgb,vec3(.4545)),1.); }
      }` }));
    m.frustumCulled = false; m.renderOrder = 20; scene.add(m);
  }
  add(o) { if (this.list.length >= MAX) return; this.list.push({ p: o.p.clone(), v: o.v ? o.v.clone() : new V3(), c: o.c || WHITE, s: o.s || .02, s1: o.s1 ?? 0, life: o.life || 1, t: 0, a: o.a ?? 1, kind: o.kind || 0, g: o.g || 0, drag: o.drag || 0, to: o.to || null, pull: o.pull || 0, swirl: o.swirl || 0, st: o.st ?? .03 }); }
  update(dt) {
    const L = this.list, d = _a; let n = 0;
    for (let i = 0; i < L.length; i++) {
      const q = L[i]; q.t += dt; if (q.t >= q.life) continue;
      if (q.to) { // spiral into a moving target
        d.copy(q.to).sub(q.p); const l = d.length(); if (l < .06) continue; d.divideScalar(l);
        q.v.addScaledVector(d, q.pull * dt * (1 + 1.2 / (l + .25))); q.v.x += -d.z * q.swirl * dt; q.v.z += d.x * q.swirl * dt;
        if (l < .8) q.v.lerp(_b.copy(d).multiplyScalar(q.v.length()), clamp(dt * 9));
      }
      q.v.y -= q.g * dt; q.v.multiplyScalar(Math.exp(-q.drag * dt)); q.p.addScaledVector(q.v, dt);
      if (q.kind === 2 && q.p.y < .02) { q.p.y = .02; q.v.set(0, 0, 0); }
      const k = q.t / q.life, fade = q.kind === 2 ? (k > .85 ? 0 : 1) : Math.min(1, k * 8) * (1 - k);
      this.aP.setXYZW(n, q.p.x, q.p.y, q.p.z, q.s + (q.s1 - q.s) * k * (q.s1 > q.s ? 1 : .7));
      this.aV.setXYZW(n, q.v.x * q.st, q.v.y * q.st, q.v.z * q.st, q.kind); this.aC.setXYZW(n, q.c.r, q.c.g, q.c.b, q.a * fade);
      L[n++] = q;
    }
    L.length = n; this.g.instanceCount = n; for (const a of [this.aP, this.aV, this.aC]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * 4); a.needsUpdate = true; }
  }
  // ready-made emitters
  inflow(target, r0, r1, c, count, pull = 14, size = .014) {
    for (let i = 0; i < count; i++) { const d = randDir(), p = d.clone().multiplyScalar(rand(r0, r1)).add(target); if (p.y < .05) p.y = rand(.05, .4);
      this.add({ p, v: new V3(-d.z, rand(-.2, .4), d.x).multiplyScalar(rand(.6, 2) * r0), c: Math.random() < .25 ? WHITE : c, s: size * rand(.6, 1.5), life: rand(.5, 1.1), to: target, pull, swirl: pull * .45, drag: .8, st: .045 }); }
  }
  outflow(p0, r, c, count, speed, size = .012, life = .5) {
    for (let i = 0; i < count; i++) { const d = randDir(); this.add({ p: d.clone().multiplyScalar(r).add(p0), v: d.multiplyScalar(speed * rand(.5, 1.4)), c: Math.random() < .2 ? WHITE : c, s: size * rand(.5, 1.5), life: life * rand(.6, 1.3), drag: 2.2, st: .05 }); }
  }
  chips(p0, r, count, up, out, to = null) {
    for (let i = 0; i < count; i++) { const a = rand(6.28), q = Math.sqrt(Math.random()) * r, p = new V3(p0.x + Math.cos(a) * q, .06, p0.z + Math.sin(a) * q), grass = Math.random() < .72;
      this.add({ p, v: new V3(Math.cos(a) * out * rand(.4, 1.2), up * rand(.4, 1.3), Math.sin(a) * out * rand(.4, 1.2)), c: grass ? CH[(Math.random() * 3) | 0] : DIRT, s: grass ? rand(.007, .013) : rand(.01, .024), s1: .006, kind: 2, g: to ? 0 : 7, life: to ? rand(.8, 1.5) : rand(1.2, 2.4), to, pull: 11, swirl: 6, drag: .7, st: grass ? .02 : .004 }); }
  }
  smoke(p0, r, count, c, out, size = .4) {
    for (let i = 0; i < count; i++) { const d = randDir(); d.y = Math.abs(d.y) * .5; this.add({ p: d.clone().multiplyScalar(r).add(p0), v: d.multiplyScalar(out * rand(.4, 1)), c, s: size * .4, s1: size * rand(.8, 1.6), life: rand(.7, 1.7), kind: 1, a: .3, drag: 2.4, st: 0 }); }
  }
}
const CH = [new THREE.Color(.12, .38, .05), new THREE.Color(.2, .5, .08), new THREE.Color(.07, .26, .04)], DIRT = new THREE.Color(.16, .085, .04);
const _a = new V3(), _b = new V3(), _c = new V3(), _d = new V3();

// ---- lightning arcs --------------------------------------------------------------------------
const BOLTS = 26, SEG = 9;
export class Arcs {
  constructor(scene) {
    this.b = Array.from({ length: BOLTS }, () => ({ t: 1, life: 1 })); this.i = 0;
    const n = BOLTS * (SEG + 1) * 2; this.pos = new THREE.BufferAttribute(new Float32Array(n * 3), 3); this.col = new THREE.BufferAttribute(new Float32Array(n * 4), 4);
    const g = new THREE.BufferGeometry(), idx = [], side = new Float32Array(n); for (let i = 0; i < n; i++) side[i] = i % 2 ? 1 : -1;
    for (let b = 0; b < BOLTS; b++) for (let s = 0; s < SEG; s++) { const q = (b * (SEG + 1) + s) * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
    g.setIndex(idx); g.setAttribute('position', this.pos); g.setAttribute('col', this.col); g.setAttribute('side', new THREE.BufferAttribute(side, 1));
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...ADD, side: THREE.DoubleSide,
      vertexShader: `attribute vec4 col; attribute float side; varying vec4 vC; varying float vS; void main(){ vC=col; vS=side; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
      fragmentShader: glow(`varying vec4 vC; varying float vS; void main(){ float a=1.-abs(vS); gl_FragColor=vec4((vC.rgb*a+vec3(1.)*pow(a,4.))*vC.a,1.); }`) }));
    m.frustumCulled = false; m.renderOrder = 22; scene.add(m);
  }
  add(a, b, color, width = .008, life = .12, jag = .22) {
    const k = this.b[this.i = (this.i + 1) % BOLTS], L = a.distanceTo(b); k.t = 0; k.life = life * rand(.7, 1.3); k.c = color; k.w = width; k.pts = [];
    for (let s = 0; s <= SEG; s++) { const u = s / SEG; k.pts.push(a.clone().lerp(b, u).addScaledVector(randDir(_a), L * jag * Math.sin(u * Math.PI) * rand(.3, 1))); }
  }
  update(dt, cam) {
    this.b.forEach((k, bi) => {
      k.t += dt; const on = k.pts && k.t < k.life, f = on ? 1 - k.t / k.life : 0;
      for (let s = 0; s <= SEG; s++) { const v = (bi * (SEG + 1) + s) * 2;
        if (!on) { this.pos.setXYZ(v, 0, -99, 0); this.pos.setXYZ(v + 1, 0, -99, 0); continue; }
        const p = k.pts[s]; if (Math.random() < .3) p.addScaledVector(randDir(_b), k.w * .8);
        _c.copy(k.pts[Math.min(s + 1, SEG)]).sub(k.pts[Math.max(s - 1, 0)]); _d.copy(cam).sub(p); _c.cross(_d).setLength(k.w * (1 - Math.abs(s / SEG * 2 - 1) * .6));
        this.pos.setXYZ(v, p.x - _c.x, p.y - _c.y, p.z - _c.z); this.pos.setXYZ(v + 1, p.x + _c.x, p.y + _c.y, p.z + _c.z);
        this.col.setXYZW(v, k.c.r, k.c.g, k.c.b, f); this.col.setXYZW(v + 1, k.c.r, k.c.g, k.c.b, f); }
    }); this.pos.needsUpdate = this.col.needsUpdate = true;
  }
}

// ---- the energy sphere shared by Blue (spin inward) and Red (burst outward) --------------------
const sphere = new THREE.SphereGeometry(1, 40, 28), quad = new THREE.PlaneGeometry(2, 2), ring = new THREE.RingGeometry(.02, 1, 72, 1);
// vG fades a glow out as it nears the ground, so it never shows a cut line
const BB = `varying vec2 vQ; varying float vG; void main(){ vQ=position.xy; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); float s=length(modelMatrix[0].xyz); c.xy+=position.xy*s; vG=((transpose(mat3(viewMatrix))*(c.xyz-viewMatrix[3].xyz)).y-.05)/(.25+s*.3); gl_Position=projectionMatrix*c; }`;
export class Orb3D {
  constructor(scene, color, dir) {
    this.g = new THREE.Group(); this.g.visible = false; scene.add(this.g);
    const u = this.u = { uTime: world.uTime, uC: { value: color }, uDir: { value: dir }, uPow: { value: 1 } };
    const add = (geo, scale, order, mat) => { if (mat.blending) mat.fragmentShader = glow(mat.fragmentShader); const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, ...mat, uniforms: u })); m.scale.setScalar(scale); m.renderOrder = order; m.frustumCulled = false; this.g.add(m); return m; };
    const SV = `varying vec3 vO,vN,vV; void main(){ vO=position; vec4 v=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-v.xyz); gl_Position=projectionMatrix*v; }`;
    // space darkens around it
    add(quad, 3.6, 9, { vertexShader: BB, fragmentShader: `varying vec2 vQ; varying float vG; uniform float uPow; uniform vec3 uC; void main(){ float r=length(vQ); float a=smoothstep(1.,.15,r); gl_FragColor=vec4(uC*.03,a*a*.55*min(uPow,1.)*clamp(vG,0.,1.)); }` });
    // halo with rays
    add(quad, 6.5, 12, { ...ADD, vertexShader: BB, fragmentShader: `varying vec2 vQ; varying float vG; uniform float uTime,uPow,uDir; uniform vec3 uC; void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x);
      float ray=.75+.25*sin(t*7.+uTime*3.*uDir)*sin(t*13.-uTime*5.); float g=exp(-r*5.2)*1.5+exp(-r*2.6)*.35*ray; g*=smoothstep(1.,.55,r)*clamp(vG,0.,1.);
      gl_FragColor=vec4(uC*g*uPow+vec3(1.)*exp(-r*14.)*uPow*.7,1.); }` });
    // spiral arms: Blue winds in, Red flings out
    this.disks = [0, 1, 2].map((i) => { const d = add(quad, 2.5 - i * .3, 13, { ...ADD, side: THREE.DoubleSide,
      vertexShader: `varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec2 vQ; uniform float uTime,uPow,uDir; uniform vec3 uC; ${NOISE_GLSL} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x);
        float s=sin(t*3.+log(r+.02)*7.*uDir+uTime*9.); float n=n3(vec3(vQ*7.,uTime*1.6)); float a=smoothstep(.35,1.,s*.6+n*.7)*smoothstep(1.,.6,r)*smoothstep(.22,.42,r);
        gl_FragColor=vec4((uC+vec3(.25)*a)*a*1.1*uPow,1.); }` }); d.rotation.set(1.2 + i * .9, i * 1.1, 0); return d; });
    // skin
    this.shell = add(sphere, 1.12, 14, { ...ADD, vertexShader: SV, fragmentShader: `varying vec3 vO,vN,vV; uniform float uTime,uPow,uDir; uniform vec3 uC; ${NOISE_GLSL} void main(){ float f=1.-max(dot(vN,vV),0.);
      float a=uTime*2.2*uDir+vO.y*3.; mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a)); vec3 q=vO; q.xz=m*q.xz; float n=n3(q*4.+uTime*.6)*.6+n3(q*9.-uTime)*.4;
      gl_FragColor=vec4((uC*(pow(f,2.)*1.6+smoothstep(.5,.75,n)*1.1)+vec3(1.)*smoothstep(.68,.82,n)*.8)*uPow,1.); }` });
    // heart
    this.core = add(sphere, .8, 11, { vertexShader: SV, fragmentShader: `varying vec3 vO,vN,vV; uniform float uTime,uPow; uniform vec3 uC; ${NOISE_GLSL} void main(){ float d=max(dot(vN,vV),0.); float n=n3(vO*5.+vec3(0.,uTime*2.,uTime));
      vec3 c=mix(uC*.35,uC*1.5,smoothstep(0.,.6,d+n*.3)); c=mix(c,vec3(1.),smoothstep(.62,1.05,d+n*.22)); gl_FragColor=vec4(c,min(1.,uPow));
      #include <colorspace_fragment>
    }` });
  }
  set(pos, r, power, dt) {
    this.g.visible = r > .001; if (!this.g.visible) return; this.g.position.copy(pos); const t = world.uTime.value;
    this.g.scale.setScalar(r * (1 + Math.sin(t * 23) * .025 + Math.sin(t * 37) * .02)); this.u.uPow.value = power;
    this.disks.forEach((d, i) => { d.rotation.x += dt * (.7 + i * .5); d.rotation.y += dt * (1.1 - i * .7); });
  }
}

// ---- expanding shells, ground rings, flashes ----------------------------------------------------
export class Shocks {
  constructor(scene) {
    this.pool = Array.from({ length: 34 }, () => { const u = { uC: { value: new THREE.Color() }, uK: { value: 0 }, uTime: world.uTime };
      const mk = (geo, v, f, o = {}) => { const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ ...ADD, side: THREE.DoubleSide, uniforms: u, vertexShader: v, fragmentShader: glow(f), ...o })); m.visible = false; m.frustumCulled = false; m.renderOrder = 18; scene.add(m); return m; };
      return { t: 9, life: 1, u,
        shell: mk(sphere, `varying vec3 vN,vV,vO; void main(){ vO=position; vec4 v=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-v.xyz); gl_Position=projectionMatrix*v; }`,
          `varying vec3 vN,vV,vO; uniform vec3 uC; uniform float uK,uTime; ${NOISE_GLSL} void main(){ float f=1.-abs(dot(vN,vV)); float n=n3(vO*6.+uTime*3.); float a=(pow(f,3.5)*1.3+pow(f,1.5)*.25*smoothstep(.4,.7,n))*(1.-uK)*(1.-uK); gl_FragColor=vec4(uC*a+vec3(1.)*pow(f,14.)*(1.-uK)*.6,1.); }`),
        disc: mk(ring, `varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
          `varying vec2 vQ; uniform vec3 uC; uniform float uK,uTime; ${NOISE_GLSL} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float n=n3(vec3(cos(t)*5.,sin(t)*5.,r*4.-uTime*3.)); float a=smoothstep(.45,.92,r+n*.12)*smoothstep(1.,.93,r)*(1.-uK)*(.15+n*.75); gl_FragColor=vec4(uC*a+vec3(1.)*pow(a,5.)*.3,1.); }`),
        flash: mk(quad, BB, `varying vec2 vQ; varying float vG; uniform vec3 uC; uniform float uK; void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float s=pow(abs(sin(t*5.+1.)),14.)*.5+pow(abs(sin(t*3.)),22.)*.6; float g=exp(-r*6.)*2.+s*exp(-r*3.2)*.9; g*=smoothstep(1.,.5,r)*(1.-uK)*(1.-uK)*clamp(vG,0.,1.); gl_FragColor=vec4(uC*g+vec3(1.)*g*g*.16,1.); }`, { depthTest: true }) }; });
    this.i = 0;
  }
  // kind: 'shell' | 'disc' (on the ground) | 'ring' (faces dir) | 'flash'. Grows from r0 to r1 (r1 < r0 collapses inward).
  add(kind, pos, color, r0, r1, life, dir) {
    const s = this.pool[this.i = (this.i + 1) % this.pool.length]; for (const k of ['shell', 'disc', 'flash']) s[k].visible = false;
    s.m = s[kind === 'ring' ? 'disc' : kind]; s.m.visible = true; s.m.position.copy(pos); s.t = 0; s.life = life; s.r0 = r0; s.r1 = r1; s.u.uC.value.copy(color); if (kind === 'disc') { s.m.position.y = .13; s.m.rotation.set(-Math.PI / 2, 0, 0); } else if (kind === 'ring') s.m.quaternion.setFromUnitVectors(_a.set(0, 0, 1), dir); return s;
  }
  update(dt) { for (const s of this.pool) { if (!s.m || !s.m.visible) continue; s.t += dt; const k = s.t / s.life; if (k >= 1) { s.m.visible = false; continue; } s.u.uK.value = k; s.m.scale.setScalar(s.r0 + (s.r1 - s.r0) * (s.r1 > s.r0 ? 1 - (1 - k) ** 2.6 : k * k)); } }
}

// ---- sound: files made by make_sfx.py, placed where they happen --------------------------------------
const ONE = ['blue_form', 'blue_grab', 'blue_throw', 'blue_end', 'red_charge', 'red_burst', 'red_fizzle', 'clash', 'dummy_hit', 'dummy_land',
  'punch_wind', 'dummy_grab', 'palm_hit', 'palm_launch', 'max_ready', 'max_push', 'max_sweep', 'max_end', 'maxred_charge', 'maxred_burst',
  'ce_on', 'ce_off', 'purple_charge', 'flick', 'purple_shot', 'purple_nuke', 'ko'], LOOPS = ['blue_gather', 'blue_pull', 'max_blue', 'ce_loop', 'purple_loop'];
export class Sound {
  constructor() {
    this.buf = {}; this.loops = {}; this.last = {}; this.log = [];
    this.raw = [...ONE.map((n) => [n, `assets/sfx/${n}.mp3`]), ...LOOPS.map((n) => [n, `assets/sfx/${n}.wav`])]
      .map(([n, u]) => [n, fetch(u).then((r) => { if (!r.ok) throw new Error(u); return r.arrayBuffer(); }).catch((e) => { console.error('sound', e); return null; })]);
  }
  start() { // browsers only allow audio after a press
    if (this.ctx) { this.ctx.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.ctx = new C();
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 6; lim.attack.value = .002; lim.release.value = .18;
    this.vol = c.createGain(); this.vol.gain.value = .9; this.vol.connect(lim); lim.connect(c.destination);
    for (const [n, p] of this.raw) p.then((b) => b && c.decodeAudioData(b)).then((b) => { if (b) this.buf[n] = b; }).catch((e) => console.error('sound', n, e));
  }
  _at(p) { const n = this.ctx.createPanner(); n.panningModel = 'HRTF'; n.distanceModel = 'inverse'; n.refDistance = 1.4; n.rolloffFactor = .75; this._move(n, p); n.connect(this.vol); return n; }
  _move(n, p) { if (n.positionX) { n.positionX.value = p.x; n.positionY.value = p.y; n.positionZ.value = p.z; } else n.setPosition(p.x, p.y, p.z); }
  listen(p, q) {
    if (!this.ctx) return; const l = this.ctx.listener, f = _a.set(0, 0, -1).applyQuaternion(q), u = _b.set(0, 1, 0).applyQuaternion(q);
    if (l.positionX) { l.positionX.value = p.x; l.positionY.value = p.y; l.positionZ.value = p.z; l.forwardX.value = f.x; l.forwardY.value = f.y; l.forwardZ.value = f.z; l.upX.value = u.x; l.upY.value = u.y; l.upZ.value = u.z; }
    else { l.setPosition(p.x, p.y, p.z); l.setOrientation(f.x, f.y, f.z, u.x, u.y, u.z); }
  }
  // p: where it happens (leave out to fill the whole space). Returns a handle that can move and stop it.
  play(name, { p = null, vol = 1, rate = 1, from = 0, gap = 0 } = {}) {
    const c = this.ctx, b = this.buf[name]; if (!c || !b || c.currentTime - (this.last[name] ?? -9) < gap) return null; this.last[name] = c.currentTime;
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g); const pan = p && this._at(p); g.connect(pan || this.vol); s.start(0, from);
    s.onended = () => { g.disconnect(); if (pan) pan.disconnect(); }; this.log.push(name); if (this.log.length > 60) this.log.shift();
    return { move: (q) => pan && this._move(pan, q), stop: (t = .06) => { g.gain.setTargetAtTime(0, c.currentTime, t / 3); s.stop(c.currentTime + t * 2); } };
  }
  // Keeps a loop running at this loudness and place; 0 fades it out.
  loop(name, vol, p, rate = 1) {
    const c = this.ctx, b = this.buf[name]; if (!c || !b) return; let l = this.loops[name];
    if (!l) { if (vol <= 0) return; const s = c.createBufferSource(), g = c.createGain(), pan = this._at(p); s.buffer = b; s.loop = true; g.gain.value = 0; s.connect(g); g.connect(pan); s.start(); l = this.loops[name] = { s, g, pan, v: 0 }; }
    if (vol > 0) this._move(l.pan, p); if (vol !== l.v) { l.g.gain.setTargetAtTime(vol, c.currentTime, vol > l.v ? .05 : .09); l.v = vol; } if (vol > 0) l.s.playbackRate.setTargetAtTime(rate, c.currentTime, .08);
  }
}
