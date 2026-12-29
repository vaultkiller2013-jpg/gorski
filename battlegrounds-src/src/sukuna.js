import * as THREE from 'three';
import { world, addEnergy, NOISE_GLSL, V3, Q4, clamp, lerp, rand, randDir, smooth, damp, HALF } from './shared.js';
import { RED, WHITE, FIRE } from './vfx.js';
import { halve } from './split.js';

export const ST = {
  aimWait: .22, rate: 15, speed: 46, barrage: 13,   // dismantle: seconds of pointing before it starts, slashes a second, metres a second, damage each
  flick: 7.5, cleave: 230, cleaveSpeed: 30,         // how fast the fingers must turn (radians a second)
  cross: 210,                                       // each half of the X
  world: 900, swing: 2.3, sweep: .34,               // World Cutting Slash: damage, hand speed, and how far the flat hand must travel
  rip: .24,                                         // metres to pull before the head comes off
  touch: .17, apart: .25, clap: .19, pull: .36,     // flame arrow: grab, hands apart, hands together, draw length
  arrow: 950, arrowSpeed: 36, fireLife: 16,
};
const EMBER = new THREE.Color(1, .55, .08), LAVA = new THREE.Color(1, .16, .02), SMOKE = new THREE.Color(.09, .04, .035), DUST = new THREE.Color(.62, .55, .42);
const STRAWC = new THREE.Color(.62, .46, .18), _v = new V3(), _w = new V3(), _m = new THREE.Matrix4(), _q = new Q4(), UP = new V3(0, 1, 0);

// ---- the slashes: flat black slivers with a pale edge, pointed at both ends --------------------------------
const MAXS = 150;
class Slashes {
  constructor(scene) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.g = g; this.list = [];
    const at = (n) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(MAXS * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; }; this.aP = at('iP'); this.aA = at('iA'); this.aS = at('iS');
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      // tone: 0 black, 1 white hot
      // iP: centre + half length, iA: long axis + half width, iS: bulge, bend, age 0..1, seed
      vertexShader: `attribute vec4 iP,iA,iS; varying vec2 vQ; varying vec4 vS; void main(){ vQ=position.xy; vS=iS; vec3 v=normalize(cameraPosition-iP.xyz), s=normalize(cross(iA.xyz,v)+vec3(0.,.0001,0.)); vec3 w=iP.xyz+iA.xyz*position.x*iP.w+s*position.y*iA.w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
      fragmentShader: `varying vec2 vQ; varying vec4 vS; float prof(float x){ float a=1.-abs(x); return max(0.,.26*pow(max(a,0.),1.35)+vS.x*max(0.,1.-abs(x)*4.5)*.5); }
      void main(){ float k=vS.z, open=smoothstep(0.,.18,k), thin=1.-smoothstep(.45,1.,k); float x=vQ.x/max(open,.05); if(abs(x)>1.) discard; float y=vQ.y-vS.y*(1.-x*x)+vS.y*.5;
        float h=prof(x)*thin, h2=prof(x-.018)*thin+.02*thin; float ink=smoothstep(.012,-.012,abs(y)-h), pale=smoothstep(.014,-.014,abs(y-.055)-h2); float a=max(ink,pale*.92); if(a<.02) discard; float w=vS.w; vec3 core=mix(vec3(.012,.008,.012),vec3(1.,.95,.93),smoothstep(.55,.95,w)), rimc=mix(vec3(.80,.80,.84),vec3(1.,.16,.12),smoothstep(.2,.5,w)); vec3 c=mix(rimc,core,ink); gl_FragColor=vec4(c*a,a); }` }));
    this.m.frustumCulled = false; this.m.renderOrder = 23; scene.add(this.m);
  }
  add(p, ax, L, W, life, o = {}) { if (this.list.length >= MAXS) this.list.shift(); const s = { p: p.clone(), ax: ax.clone().normalize(), L, W, life, t: 0, v: null, bulge: Math.random() < .3 ? rand(.5, 1) : 0, bend: Math.random() < .22 ? rand(-.5, .5) : 0, tone: 0, delay: 0, ...o }; this.list.push(s); return s; }
  update(dt) { let n = 0, d = 0; const L = this.list; for (const s of L) { if (s.delay > 0) { s.delay -= dt; L[n++] = s; continue; } s.t += dt; if (s.t >= s.life || s.off) continue; if (s.v) s.p.addScaledVector(s.v, dt); this.aP.setXYZW(d, s.p.x, s.p.y, s.p.z, s.L); this.aA.setXYZW(d, s.ax.x, s.ax.y, s.ax.z, s.W); this.aS.setXYZW(d, s.bulge, s.bend, s.v ? clamp(.12 + s.t * 4, 0, .42) : s.t / s.life, s.tone); L[n++] = s; d++; } L.length = n; this.g.instanceCount = d; for (const a of [this.aP, this.aA, this.aS]) a.needsUpdate = true; this.m.visible = d > 0; }
}

// ---- the flame arrow: a solid bow of molten fire. Built pointing down +X with its limbs up and down Y ----------
class FireBow {
  constructor(scene) {
    const P = [], K = [], X = []; // K: heat along the middle, how far out toward a loose tip, seed
    const spike = (pts, flat, seed) => { const N = 14, d = new V3(), side = new V3(), z = new V3(), b0 = P.length / 3; pts.forEach(([x, y, r, tipK, zz = 0], i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; d.set(b[0] - a[0], b[1] - a[1], (b[4] || 0) - (a[4] || 0)).normalize(); side.set(-d.y, d.x, 0).normalize(); z.crossVectors(d, side); for (let s = 0; s < N; s++) { const t = s / N * 6.28318, c = Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** .8, q = Math.sin(t); P.push(x + side.x * c * r + z.x * q * r * flat, y + side.y * c * r + z.y * q * r * flat, zz + side.z * c * r + z.z * q * r * flat); K.push(Math.abs(c), tipK, seed + i * .13); } });
      for (let i = 0; i < pts.length - 1; i++) for (let s = 0; s < N; s++) { const a = b0 + i * N + s, b = b0 + i * N + (s + 1) % N; X.push(a, a + N, b, b, a + N, b + N); } };
    const fine = (pts, n) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new V3(x, y, 0)), false, 'centripetal'), o = []; for (let k = 0; k <= n; k++) { const t = k / n, q = t * (pts.length - 1), a = Math.min(pts.length - 2, Math.floor(q)), f = q - a, p = c.getPoint(t); o.push([p.x, p.y, lerp(pts[a][2], pts[a + 1][2], f), lerp(pts[a][3], pts[a + 1][3], f)]); } return o; };
    // shaft and long blade of a head, then two broad limbs that sweep back
    spike(fine([[-.66, 0, .003, 1], [-.45, 0, .022, .4], [0, 0, .034, .05], [.30, 0, .05, 0]], 12), .8, 1); spike(fine([[.22, 0, .05, 0], [.34, 0, .15, .05], [.50, 0, .115, .0], [.80, .004, .062, .1], [1.28, 0, .001, .5]], 20), .34, 2);
    for (const s of [1, -1]) { spike(fine([[.34, s * .0, .07, 0], [.38, s * .16, .115, 0], [.33, s * .34, .125, .05], [.20, s * .52, .105, .15], [.0, s * .68, .07, .3], [-.24, s * .80, .035, .55], [-.52, s * .88, .001, 1]], 34), .3, 3 + s); spike(fine([[.50, s * .10, .04, 0], [.70, s * .20, .045, .2], [.86, s * .27, .001, .8]], 10), .4, 7 + s); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('heat', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(X); g.computeVertexNormals();
    this.u = { uTime: world.uTime, uK: { value: 0 }, uHot: { value: 0 } };
    const V = (grow) => `attribute vec3 heat; varying vec3 vO,vN,vH,vW; uniform float uTime,uK; ${NOISE_GLSL} void main(){ vO=position; vH=heat; float w=heat.y; vec3 p=position; vec3 q=vec3(p.xy*5.,heat.z*9.); p+=normal*(${grow}+(n3(vec3(p.x*13.+uTime*7.,p.y*13.,heat.z*7.))-.35)*.045*(.4+w)*uK); float back=max(0.,-normal.x*1.1)+abs(normal.y)*.25; float sp=pow(n3(vec3(p.y*17.+p.x*6.,heat.z,uTime*3.4)),2.2)*1.5+pow(n3(vec3(p.y*41.,p.x*9.,uTime*6.)),2.)*.35; p.x-=back*sp*.34*(1.-smoothstep(.45,.9,p.x)); p.x-=w*(.05+.10*n3(q+vec3(uTime*6.,0.,0.))); p.y+=w*(n3(q+vec3(uTime*5.,7.,2.))-.5)*.16; p*=mix(.25,1.,uK); vN=normalize(mat3(modelMatrix)*normal); vec4 c=modelMatrix*vec4(p,1.); vW=c.xyz; gl_Position=projectionMatrix*viewMatrix*c; }`;
    const mk = (grow, frag, o) => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: V(grow), fragmentShader: `varying vec3 vO,vN,vH,vW; uniform float uTime,uK,uHot; ${NOISE_GLSL} ${frag}`, ...o })); m.frustumCulled = false; return m; };
    // Molten inside: dark crust splitting open over orange, yellow-white along the middle.
    this.core = mk('0.', `void main(){ vec3 v=normalize(cameraPosition-vW); float f=abs(dot(normalize(vN),v)); vec3 q=vO*vec3(9.,9.,14.)-vec3(uTime*-2.4,0.,0.); float n=n3(q)*.6+n3(q*2.7+3.)*.4; float vein=1.-smoothstep(.0,.055,abs(n3(vO*vec3(4.,7.,9.)+vec3(uTime*-1.2,0.,n))-.5)); float heart=smoothstep(.80,1.02,f+(n-.5)*.5)*(1.-vH.y);
      vec3 c=mix(vec3(.16,.008,.004),vec3(.86,.10,.01),smoothstep(.34,.47,n+f*.10)); c=mix(c,vec3(1.,.36,.03),smoothstep(.50,.60,n+f*.10)); c=mix(c,vec3(1.,.72,.18),smoothstep(.63,.72,n+f*.08)); c=mix(c,vec3(1.,.93,.55),max(heart*.9,vein*smoothstep(.3,.6,f)*(1.-vH.y*.7))); c=mix(c,vec3(1.),smoothstep(.7,1.,heart)*.6+uHot*.08); c=mix(c,vec3(.13,.006,.003),smoothstep(.40,.16,f)*.9); if(vH.y>.35&&n<(vH.y-.35)*.62) discard; gl_FragColor=vec4(c,1.); }`, { side: THREE.DoubleSide });
    this.halo = mk('.03', `void main(){ vec3 v=normalize(cameraPosition-vW); float f=abs(dot(normalize(vN),v)); float n=n3(vO*8.-vec3(uTime*-5.,uTime*2.,0.)); float a=pow(f,1.6)*(.25+.6*n)*uK; vec3 c=vec3(1.,.28,.03)*a; gl_FragColor=vec4(c,a*.35); }`, { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }); this.halo.renderOrder = 15;
    this.g = new THREE.Group(); this.g.add(this.core, this.halo); this.g.visible = false; scene.add(this.g); this.g.matrixAutoUpdate = false;
  }
  // grip at p, pointing along d, limbs standing as upright as they can
  set(p, d, k, size, hot = 0) { this.g.visible = k > .01; this.u.uK.value = k; this.u.uHot.value = hot; if (!this.g.visible) return; _v.copy(d).normalize(); _w.copy(UP).addScaledVector(_v, -_v.y); if (_w.lengthSq() < .01) _w.set(0, 0, 1); _w.normalize(); const z = new V3().crossVectors(_v, _w); this.g.matrix.makeBasis(_v, _w, z).scale(new V3(size, size, size)).setPosition(p); this.g.matrixWorldNeedsUpdate = true; }
}

export class Sukuna {
  constructor(scene, P) { Object.assign(this, { scene, P }); this.sl = new Slashes(scene); this.bow = new FireBow(scene); this.flights = []; this.arrows = []; this.head = null; this.fin = [0, 1].map(() => ({ last: null, w: 0, turn: new V3(), aim: 0, cool: 0, shot: 0, trail: [] })); this.x = { ready: true, t: 0 }; this.fire = null; this.lit = 0; this.dir = new V3(); }
  clear() { this.fire = null; if (this.head) this.drop(); this.bow.set(_v, UP, 0, 1); for (const f of this.fin) { f.aim = 0; f.last = null; } }
  // Which limb a flat cut through p, spread along ax and moving along dir, goes through.
  through(D, p, ax, dir, half, most = 2) {
    const N = new V3().crossVectors(ax, dir).normalize(), hits = [], near = []; for (const l of D.limbs()) { const a = _v.copy(l.a).sub(p).dot(N), b = _w.copy(l.b).sub(p).dot(N), t = a * b < 0 ? a / (a - b) : Math.abs(a) < Math.abs(b) ? .12 : .88, x = l.a.clone().lerp(l.b, t), side = Math.abs(x.clone().sub(p).dot(ax)), off = Math.abs(x.sub(p).dot(N)); if (side > half + .12) continue; if (a * b < 0) hits.push({ l, t, s: side * .3 + l.w }); else if (off < .34 && l.key !== 'neck') near.push({ l, t, s: off + side * .3 + l.w }); }
    const by = (q) => q.sort((a, b) => a.s - b.s); return hits.length ? by(hits).slice(0, most) : by(near).slice(0, 1);
  }
  // hand poses for this character, and what they take hold of
  pose(dt, hands, head) {
    const P = this.P, { sound } = P.fx; const busy = !!this.fire;
    hands.forEach((h, i) => { // grip by someone's head takes the head
      if (h.grip <= .5 || P.prevGrip[i] || h.gone) return; const K = P.kin[i]; if (busy || h.trigger > .5) { P.prevGrip[i] = true; return; } if (P.hold || this.head) { if (!P.hold || P.hold.i === i) return; }
      for (const D of P.foes) { if (D.dead || D.gone || D.headless) continue; const d = K.palm.distanceTo(D.p[0]); if (d > (D === P.hold?.D ? .4 : .32)) continue; this.head = { i, D, from: K.palm.clone(), rel: D.p[0].clone().sub(K.palm).multiplyScalar(.6), t: 0 }; P.prevGrip[i] = true; sound.play('dummy_grab', { p: K.palm, rate: .8 }); P.haptic(i, .8, 90); P.say('head-grabbed'); break; } });
    const twoNow = hands.map((h) => h.trigger > .5 && h.grip <= .5); if (this.near(hands)) hands.forEach((h, i) => { if (!twoNow[i]) P.prevGrip[i] = true; });
    P.poses(dt, hands, 0); if (P.hold) P.hold.D ??= P.dummy;
    hands.forEach((h, i) => { if (h.raw === 'point') h.pose = 'flat'; if (this.head?.i === i) h.pose = 'grab'; if (this.fire) { h.pose = this.fire.nock ? (i === this.fire.rear ? 'grab' : 'two') : h.raw === 'two' ? 'two' : h.raw === 'open' ? 'cup' : 'grab'; h.charge = .3; } });
  }
  near(hands) { // one hand around the other's two fingers
    if (hands.some((h) => h.gone) || this.P.heart?.busy) return false; const P = this.P, A = P.avatar; for (const i of [0, 1]) if (hands[i].trigger > .5 && hands[i].grip <= .5) { const k = P.kin[1 - i].palm, base = _v.copy(A.tip[i]).addScaledVector(A.fdir[i], -.07); if (Math.min(k.distanceTo(A.tip[i]), k.distanceTo(base)) < ST.touch) return i + 1; } return false;
  }
  update(dt, hands, head, mine) {
    this.sl.update(dt); this.fly(dt); this.burn(dt); if (!mine) { this.P.fx.sound.loop('fire_loop', this.arrows.length ? .7 : 0, this.arrows[0]?.p || this.P.headP); this.bow.set(_v, UP, this.arrows.length ? 1 : 0, 1); if (!this.arrows.length) this.bow.g.visible = false; return; }
    const P = this.P; this.pull(dt, hands); this.flame(dt, hands); const free = !this.fire && !P.hold && !this.head && !P.shrine?.joined && !P.shrine?.casting && !P.heart?.busy;
    hands.forEach((h, i) => this.fingers(dt, h, i, free, hands)); this.crossed(dt, hands, free); hands.forEach((h, i) => this.swing(dt, h, i, free, hands));
  }

  // ---- two fingers: point them for the barrage, flick them for a cleave ------------------------------------------
  fingers(dt, h, i, free, hands) {
    const P = this.P, { parts } = P.fx, F = this.fin[i], K = P.kin[i], A = P.avatar, d = P.fingers(h.q).clone().applyQuaternion(_q.copy(P.rq).invert()); F.cool -= dt; // measured inside the play space, so turning on the spot is not a flick
    F.trail.push({ d, t: P.clock }); while (F.trail.length > 2 && P.clock - F.trail[0].t > .09) F.trail.shift(); const o = F.trail[0], span = P.clock - o.t, ang = Math.acos(clamp(o.d.dot(d), -1, 1)), w = span > .02 ? ang / span : 0;
    if (h.trigger < .3) F.mute = false; const two = h.raw === 'two' && free && !F.mute; if (!two) { F.aim = 0; F.held = 0; F.live = false; return; } F.held = (F.held || 0) + dt; h.charge = .15;
    if (!P.ce) { if (F.held > .5) P.needCE(); return; }
    if (F.held > .12 && F.cool <= 0 && w > ST.flick && ang > .42) { F.cool = .5; F.aim = -.25; const turn = d.clone().sub(o.d).applyQuaternion(P.rq); this.cleave(i, turn); return; }
    const dir = P.fingers(h.q).clone(), ahead = dir.dot(P.fwd) > .55, still = w < (F.live ? 5.5 : 2.6), apart = K.palm.distanceTo(P.kin[1 - i].palm) > .27 || hands[1 - i].grip < .3 && hands[1 - i].trigger < .3; F.aim = ahead && still && apart ? F.aim + dt : Math.min(F.aim, 0); F.live = F.aim > ST.aimWait; if (!F.live) return;
    F.shot -= dt; P.haptic(i, .35, 20); addEnergy(A.tip[i], RED, .7, 1.2, -.4); while (F.shot <= 0) { F.shot += 1 / ST.rate; this.dismantle(A.tip[i], dir.clone().addScaledVector(P.fwd, .15).normalize()); }
    if (P.beat && Math.random() < .5) parts.flame(A.tip[i].clone(), dir.clone().multiplyScalar(1.5), .03, .2, RED, 1, .5);
  }
  slant(dir) { const a = new V3().crossVectors(dir, UP); if (a.lengthSq() < .01) a.set(1, 0, 0); a.normalize(); const b = new V3().crossVectors(a, dir).normalize(), t = rand(6.283); return a.multiplyScalar(Math.cos(t)).addScaledVector(b, Math.sin(t)); }
  dismantle(tip, dir) {
    const P = this.P, d = dir.clone().addScaledVector(randDir(), .055).normalize(), ax = this.slant(d), p = tip.clone().addScaledVector(d, .3).addScaledVector(ax, rand(-.08, .08)), L = rand(.26, .5); P.fx.sound.play(['slash', 'slash2', 'slash'][(Math.random() * 3) | 0], { p: tip, vol: .75, rate: rand(.85, 1.3), gap: .05 }); if (P.log.at(-1)?.e !== 'dismantle') P.say('dismantle');
    const s = this.sl.add(p, ax, L, L * .2, .8, { v: d.clone().multiplyScalar(ST.speed) }); this.flights.push({ s, d, ax, half: L, hit: null, kind: 0, t: 0 });
  }
  cleave(i, turn) {
    const P = this.P, { shocks, parts, sound } = P.fx, A = P.avatar, D = P.dummy, from = A.tip[i].clone(), to = D.center.clone().sub(from), dir = P.fwd.clone(); if (!D.dead && !D.gone && to.clone().normalize().dot(P.flat) > .75) { to.y += .28; dir.lerp(to.normalize(), .8).normalize(); } // a flick has no aim of its own: it goes where you look, and leans toward who is there
    const ax = turn.addScaledVector(dir, -turn.dot(dir)); if (ax.lengthSq() < 1e-4) ax.copy(UP); ax.normalize(); P.say('cleave'); sound.play('cleave', { p: from, vol: 1.5 }); P.haptic(i, 1, 160); this.wave(from.addScaledVector(dir, .35), dir, ax, 1.15, ST.cleave, 1); shocks.add('ring', from, RED, .1, 1.2, .25, dir); parts.outflow(from, .05, RED, 26, 5, .008, .3);
  }
  wave(p, d, ax, half, dmg, kind) { const s = this.sl.add(p, ax, half, half * .2, 1.4, { v: d.clone().multiplyScalar(ST.cleaveSpeed), bulge: .5, bend: 0 }); this.flights.push({ s, d: d.clone(), ax: ax.clone(), half, dmg, hit: [], kind, t: 0, puff: 0 }); }

  // ---- both hands flat and crossed: two slashes in an X --------------------------------------------------------------
  crossed(dt, hands, free) {
    const P = this.P, X = this.x, [L, R] = P.kin.map((k) => k.palm), right = _v.set(-P.flat.z, 0, P.flat.x), flat = hands.every((h) => h.raw === 'point' && !h.gone), over = L.clone().sub(R).dot(right), close = L.distanceTo(R) < .55; X.cool = (X.cool || 0) - dt;
    if (over < 0) X.ready = true; if (!(flat && free && over > .05 && close)) { X.t = 0; return; } if (!P.ce) { P.needCE(); return; } X.t += dt; if (!X.ready || X.t < .07 || X.cool > 0) return;
    X.ready = false; X.cool = .6; const dir = P.fwd.clone(), D = P.dummy, p = L.clone().add(R).multiplyScalar(.5), to = D.center.clone().setY(D.center.y + .25).sub(p).normalize(); if (!D.dead && !D.gone && to.dot(dir) > .85) dir.lerp(to, .7).normalize(); const r = new V3().crossVectors(dir, UP).normalize(), u = new V3().crossVectors(r, dir); p.addScaledVector(dir, .4);
    this.wave(p, dir, r.clone().add(u).normalize(), 1.5, ST.cross, 2); this.wave(p.clone().addScaledVector(dir, .05), dir, r.clone().sub(u).normalize(), 1.5, ST.cross, 2); const { shocks, sound, parts } = P.fx; sound.play('cleave', { p, vol: 1.6, rate: .82 }); P.later(.07, () => sound.play('cleave', { p, vol: 1.3, rate: 1.05 })); shocks.add('flash', p, RED, .3, 2, .25); shocks.add('ring', p, RED, .2, 1.3, .25, dir); parts.outflow(p, .1, RED, 50, 7, .01, .4); P.both(1, 260); P.say('x-slash');
  }

  // ---- one flat hand, swung: the World Cutting Slash ----------------------------------------------------------------
  swing(dt, h, i, free, hands) {
    const P = this.P, F = this.fin[i], K = P.kin[i]; F.wcool = (F.wcool || 0) - dt; const flat = h.raw === 'point' && !h.gone && free && hands[1 - i].raw !== 'point'; F.flat = flat ? (F.flat || 0) + dt : 0;
    if (K.sp < 1) F.set = true; if (!flat || F.flat < .12 || F.wcool > 0 || !F.set || K.sp < ST.swing) return;
    const T = K.trail.filter((q) => P.clock - q.t < F.flat), a = T[0]; if (!a) return; const go = T.at(-1).p.clone().sub(a.p), far = go.length(); if (far < ST.sweep) return; let path = 0; for (let n = 1; n < T.length; n++) path += T[n].p.distanceTo(T[n - 1].p); if (far / path < .8) return;
    go.divideScalar(far).applyQuaternion(P.rq); const dir = P.fwd.clone(), along = go.dot(dir); if (Math.abs(along) > .75) return; // a push or a pull is not a swing
    F.set = false; if (!P.ce) { P.needCE(); return; } this.fin.forEach((q) => { q.wcool = 1; }); this.world(i, go, dir);
  }
  world(i, ax, dir) {
    const P = this.P, { shocks, sound, parts, shade, scars, arcs } = P.fx, D = P.dummy, p = P.headP.clone().setY(P.headP.y - .28), to = D.center.clone().setY(D.center.y + .2).sub(p).normalize(); if (!D.dead && !D.gone && to.dot(dir) > .8) dir.lerp(to, .75).normalize(); ax.addScaledVector(dir, -ax.dot(dir)).normalize(); P.say('world-slash');
    sound.play('world_cut', { vol: 1.9 }); P.both(1, 500); shade.hit(p); P.fx.freeze = Math.max(P.fx.freeze, .14); p.addScaledVector(dir, .7);
    const s = this.sl.add(p, ax, 10, .55, 1.2, { v: dir.clone().multiplyScalar(ST.speed), bulge: 0, bend: 0, tone: 1 }); this.flights.push({ s, d: dir.clone(), ax: ax.clone(), half: 10, dmg: ST.world, hit: [], kind: 3, t: 0 });
    // the line it leaves: across the field, then across the sky, hanging open for a moment
    const cut = (q, L, W, life, delay, tone) => this.sl.add(p.clone().addScaledVector(dir, q), ax, L, W, life, { delay, tone, bulge: 0, bend: 0 }); cut(58, 95, 2.6, 1.9, .16, 0); cut(57, 95, 1.1, .5, .14, 1); cut(13, 17, .5, 1.5, .1, 0); cut(12.8, 17, .26, .4, .08, 1); cut(2.5, 4, .07, .5, 0, 1);
    const N = new V3().crossVectors(ax, dir).normalize(); for (let k = 0; k < 34; k++) { const q = p.clone().addScaledVector(dir, rand(3, 15)).addScaledVector(ax, rand(-9, 9)); if (q.y < .1) continue; this.sl.add(q, ax.clone().addScaledVector(randDir(), .35), rand(.3, 1.3), rand(.02, .07), rand(.25, .8), { delay: rand(.05, .5), tone: Math.random() < .4 ? 1 : 0 }); if (k % 2) parts.add({ p: q, v: N.clone().multiplyScalar(rand(-2.5, 2.5)).add(randDir().multiplyScalar(.6)), c: k % 4 > 1 ? RED : WHITE, s: rand(.012, .03), life: rand(.5, 1.3), drag: 1.5, st: .05 }); }
    for (let k = 0; k < 7; k++) { const q = p.clone().addScaledVector(dir, rand(3, 13)).addScaledVector(ax, rand(-6, 6)); arcs.black(q, ax.clone().addScaledVector(randDir(), .5).normalize(), rand(.6, 1.6), .02, rand(.25, .45)); }
    if (Math.abs(ax.y) > .2) { const f = _v.set(dir.x, 0, dir.z).normalize().clone(), off = -p.y / ax.y; for (const [q, L] of [[5, 5], [12, 5]]) { const c = p.clone().addScaledVector(f, q).addScaledVector(ax, off); scars.slash(c, f, L, RED); P.later(q / ST.speed, () => { parts.chips(c, 2.4, 60, 5, 5); parts.smoke(c.clone().setY(.2), .6, 9, DUST, 3, .8); parts.rocks(c, 1.6, 10, 5); }); } }
    const o = p.clone().addScaledVector(dir, 2.2); shocks.add('flash', o, WHITE, .3, 2.2, .22); shocks.add('ring', o, RED, .2, 1.8, .3, dir); addEnergy(p, RED, 3, 8, 0); P.boomRing(p.clone().setY(3.4), RED, .9, 24);
  }

  // Everything that has been sent flying.
  fly(dt) {
    const P = this.P, { parts, shocks, sound } = P.fx; this.flights = this.flights.filter((f) => {
      f.t += dt; const p = f.s.p, big = f.kind > 0, L = HALF + 4; if (f.t > .75 || Math.abs(p.x) > L || Math.abs(p.z) > L) { f.s.off = true; return false; }
      if (p.y - Math.abs(f.ax.y) * f.half < .15 && Math.abs(p.x) < HALF && Math.abs(p.z) < HALF) { if (big ? P.beat : Math.random() < .5) { parts.chips(p, big ? .4 : .15, big ? 5 : 2, 2.6, 1.2); if (big && Math.random() < .5) parts.smoke(_v.set(p.x, .15, p.z), .15, 1, DUST, 1, .3); } if (p.y < .02 && !big) { f.s.off = true; return false; } }
      if (big && f.kind < 3 && P.beat) { addEnergy(p, RED, .6, 2, -1); this.sl.add(p.clone().addScaledVector(f.d, -.25), f.ax, f.half * rand(.7, .95), f.half * .06, .16, { tone: .5, bulge: 0, bend: 0 }); parts.sparks(_v.copy(p).addScaledVector(f.ax, rand(-1, 1) * f.half * .8), 1, 1, 4, .007, .3); if (!f.scar || f.t - f.scar > .055) { const low = p.y - Math.abs(f.ax.y) * f.half; if (low < .5) { f.scar = f.t; P.fx.scars.slash(p, f.d, f.half * .55, RED); } } }
      let stop = false; P.each((D) => { if (stop || D.gone || f.hit?.includes(D)) return;
        if (!big) { if (D.near(p).d > .2 && D.near(_v.copy(p).addScaledVector(f.d, -ST.speed * dt * .5)).d > .2) return; stop = true; this.marks(p, f.d, 1 + (Math.random() < .5)); if (D.dead) return; D.dot = (D.dot || 0) + ST.barrage; if (P.clock - (D.dotAt || 0) > .26) { D.dotAt = P.clock; P.hit(D.dot); D.dot = 0; } D.cut(p.clone(), f.ax, f.d, P.fx); D.flash(RED, .22); D.shove(p, f.d, .7); sound.play('flesh_cut', { p, vol: .35, rate: rand(1.3, 1.8), gap: .09 }); if (P.log.at(-1)?.e !== 'dismantle-hit') P.say('dismantle-hit'); return; }
        const c = _w.copy(D.center).sub(p), fwd = c.dot(f.d); if (fwd > .12 || fwd < -1.2) return; c.addScaledVector(f.d, -fwd); const N = new V3().crossVectors(f.ax, f.d).normalize(); if (Math.abs(c.dot(N)) > (f.kind === 3 ? 1.3 : .95) || Math.abs(c.dot(f.ax)) > f.half + .35) return; f.hit.push(D); if (f.kind === 3) this.part(D, f, N); else this.slice(D, f, p); });
      if (stop) { f.s.off = true; return false; } return true; });
  }
  // The World Cutting Slash: whoever it meets is cut in two. Nothing heals that.
  part(D, f, N) {
    const P = this.P, { shocks, sound, parts } = P.fx, off = clamp(_v.copy(f.s.p).sub(D.center).dot(N), -.22, .22), at = D.center.clone().addScaledVector(N, off), was = D.dead; if (N.y < 0) N.negate().normalize(); if (N.dot(_v.copy(at).sub(D.center)) !== 0) at.copy(D.center).addScaledVector(N, clamp(_v.copy(at).sub(D.center).dot(N), -.22, .22));
    D.tug = null; if (P.hold && P.dummy === D) { D.release(); P.hold = null; } let H = null; try { H = halve(D, P.gore, at, N, f.ax, f.d); } catch (e) { console.error('split', e); } if (!was) { P.hit(9999, '#ff4a3c'); } if (!H) { this.slice(D, f, f.s.p); return; } P.say('halved');
    for (const l of H.loops) { this.sl.add(l.p, f.ax, l.size * 2.4, .035, .5, { tone: 1, bulge: 0, bend: 0 }); if (D.avatar) { P.gore.spray(l.p, f.d, 26, 1, 5, .6, .012); P.gore.spray(l.p, UP, 16, .8, 3.4, .9, .010); P.gore.mist(l.p, 2.2); } else for (let k = 0; k < 24; k++) parts.add({ p: l.p, v: randDir().multiplyScalar(rand(.5, 3)), c: STRAWC, s: rand(.006, .016), s1: .004, kind: 2, g: 7, life: rand(.6, 1.5), drag: .8, st: .035 }); }
    sound.play('rip', { p: at, vol: 1.5, rate: .8 }); sound.play('flesh_cut', { p: at, vol: 1.3 }); sound.play('thump', { p: at, vol: 1.3 }); P.both(1, 260); P.fx.freeze = Math.max(P.fx.freeze, .12); shocks.add('flash', at, RED, .2, 1.8, .25);
  }
  slice(D, f, p) {
    const P = this.P, { shocks, sound, parts } = P.fx, at = D.center.clone().setY(D.center.y + .2), was = D.dead; let off = 0; for (const { l, t } of this.through(D, p, f.ax, f.d, f.half, f.kind === 3 ? 6 : 2)) if (D.lop(l.key, t, P.gore, f.d)) { off++; P.say('lopped-' + l.key.slice(0, 2)); if (l.key === 'neck') P.later(.01, () => P.each((q) => { if (q === D) P.hit(9999, '#ff4a3c'); })); }
    for (let k = 0; k < 4; k++) D.cut(at.clone().addScaledVector(f.ax, rand(-.3, .3)), f.ax, f.d, P.fx, true); if (!was) P.hit(f.dmg, '#ff6a5c'); D.launch(f.d.clone().setY(.16).normalize(), off ? 4.5 : 7); D.flash(RED, .7); sound.play('flesh_cut', { p: at, vol: 1.2 }); sound.play('thump', { p: at, vol: 1.1 }); P.fx.freeze = Math.max(P.fx.freeze, off ? .10 : .06); if (D !== P.foes[0]) P.gore.mist(at, 2.4); P.both(.7, 120); P.say('sliced'); this.marks(at, f.d, 7, f.ax);
    shocks.add('flash', at, RED, .2, 1.6, .22); parts.sparks(at, 12, 2, 6, .008, .35);
  }
  // slivers left hanging in the air for a moment, at every angle
  marks(p, d, n, ax) { for (let k = 0; k < n; k++) { const L = rand(.12, .5) * (ax && k === 0 ? 2.4 : 1); this.sl.add(p.clone().addScaledVector(randDir(), ax ? rand(.1, .55) : rand(.05, .3)), ax && k < 2 ? ax : this.slant(d), L, L * rand(.12, .26), rand(.14, .3), { delay: k * .018 }); } }

  // ---- take hold of a head and pull ---------------------------------------------------------------------------------
  pull(dt, hands) {
    const H = this.head; if (!H) return; const P = this.P, h = hands[H.i], K = P.kin[H.i], D = H.D; H.t += dt;
    if (H.piece) { if (h.grip < .35 || h.gone || H.piece.gone) this.drop(); return; } if (h.grip < .35 || h.gone || D.dead || D.gone || D.headless) { D.tug = null; this.head = null; P.say('head-let-go'); return; }
    const d = K.palm.distanceTo(H.from), k = clamp(d / ST.rip); (D.tug ||= new V3()).copy(H.from).add(H.rel).addScaledVector(_v.copy(K.palm).sub(H.from), .45); P.haptic(H.i, .2 + k * .7, 20); if (k > .35 && Math.random() < dt * 30) D.cut(D.p[1].clone(), UP, P.flat, P.fx); if (k < 1) return;
    const o = D.behead(P.gore, K.v.clone().normalize().multiplyScalar(.3)); D.tug = null; if (!o) { this.head = null; return; } const inv = h.q.clone().invert(), at = o.g.position.clone().sub(K.palm).clampLength(0, .12).applyQuaternion(inv), q0 = inv.clone().multiply(o.g.quaternion); H.piece = o; o.held = (x) => { x.g.position.copy(at).applyQuaternion(h.q).add(K.palm); x.g.quaternion.copy(h.q).multiply(q0); };
    P.fx.sound.play('rip', { p: K.palm, vol: 1.6 }); P.both(1, 350); P.say('head-ripped'); P.each((q) => { if (q === D) P.hit(9999, '#ff4a3c'); }); P.fx.shocks.add('flash', K.palm, RED, .2, 1.4, .25);
  }
  drop() { const H = this.head, o = H.piece; this.head = null; H.D.tug = null; if (!o) return; o.held = null; o.still = false; o.rest = 0; o.thud = false; o.v.copy(this.P.kin[H.i].v).multiplyScalar(1.3); o.w.copy(randDir()).multiplyScalar(5); this.P.say('head-dropped'); }

  // ---- the flame arrow ---------------------------------------------------------------------------------------------------
  flame(dt, hands) {
    const P = this.P, { parts, shocks, sound } = P.fx, [L, R] = P.kin.map((k) => k.palm), D = L.distanceTo(R), mid = L.clone().add(R).multiplyScalar(.5); let F = this.fire;
    if (!F) { this.lit = lerp(this.lit, 0, damp(8, dt)); const n = this.near(hands), j = n ? 2 - n : 0; if (n && hands[j].grip > .5 && !P.hold && !this.head) { if (!P.ce) P.needCE(); else { this.fire = F = { t: 0, claps: 0, far: false, nock: false, was: D, rear: j, draw: 0, armed: false }; sound.play('fire_lit', { p: mid, vol: 1.3 }); shocks.add('flash', mid, FIRE, .2, 1.6, .35); parts.outflow(mid, .05, EMBER, 40, 3, .009, .7); P.both(.8, 200); P.say('fire-lit'); } } if (!F) { sound.loop('fire_loop', this.arrows.length ? .7 : 0, this.arrows[0]?.p || mid); if (!this.arrows.length) this.bow.set(mid, P.fwd, 0, 1); return; } }
    F.t += dt; if (!P.ce || F.t > ST.fireLife || hands.some((h) => h.gone)) { this.fire = null; sound.play('red_fizzle', { p: mid }); parts.smoke(mid, .1, 6, SMOKE, 1, .3); P.say('fire-out'); return; }
    this.lit = lerp(this.lit, 1, damp(6, dt)); P.out.aura.add(_v.set(.22, .07, .01)); P.out.flutter = 1; P.out.lift = Math.max(P.out.lift, .3 + F.claps * .25); const heat = .5 + F.claps * .3;
    if (P.beat) { for (const p of [L, R]) for (let n = 0; n < 1 + F.claps; n++) parts.flame(p.clone().addScaledVector(randDir(), .04), new V3(rand(-.2, .2), rand(.7, 1.5), rand(-.2, .2)), rand(.035, .06) * (1 + F.claps * .25), .3, Math.random() < .3 ? LAVA : FIRE, 1, .25); if (Math.random() < .5) parts.add({ p: mid.clone().addScaledVector(randDir(), rand(.1, .5)), v: new V3(rand(-.3, .3), rand(.3, 1.2), rand(-.3, .3)), c: EMBER, s: rand(.004, .01), life: rand(.7, 1.6), drag: .5, st: .03 }); }
    addEnergy(mid, FIRE, 1.6 * heat, 2.6 + F.claps, -.8);
    if (!F.nock) { // smash the fire together, twice
      if (D > ST.apart) F.far = true; if (F.far && D < ST.clap) { F.far = false; F.claps++; const k = F.claps; sound.play('fire_smash', { p: mid, vol: 1.2 + k * .2, rate: k === 1 ? 1.1 : .85 }); shocks.add('flash', mid, FIRE, .3, 1.8 + k, .35); shocks.add('shell', mid, FIRE, .05, .9 + k * .7, .4); shocks.add('disc', P.headP, FIRE, .3, 3 + k * 2, .6); parts.outflow(mid, .05, EMBER, 60 * k, 5 + k * 2, .012, .7); for (let n = 0; n < 14 * k; n++) parts.flame(mid.clone(), randDir().multiplyScalar(rand(1, 3.5)), rand(.05, .11), .4, Math.random() < .4 ? LAVA : FIRE, 1, .2); parts.chips(P.headP, 1.5, 24 * k, 3, 2.5); P.both(1, 200 + k * 80); P.say('fire-smash-' + k); if (k >= 2) { F.nock = true; F.t = Math.min(F.t, 4); F.rear = -1; } }
    } else { // pull back
      const f = [L, R].map((p) => p.dot(P.fwd)); if (F.rear < 0 || D < .2) F.rear = f[0] < f[1] ? 0 : 1; const rear = P.kin[F.rear].palm, front = P.kin[1 - F.rear].palm, held = hands[F.rear].grip > .45 || hands[F.rear].trigger > .45; F.draw = lerp(F.draw, clamp((D - .14) / ST.pull), damp(18, dt)); this.dir.copy(front).sub(rear); if (this.dir.length() < .12) this.dir.copy(P.fwd); this.dir.normalize().lerp(P.fwd, .25 + .75 * (1 - F.draw)).normalize();
      if (F.draw > .55 && held && !F.armed) { F.armed = true; P.say('arrow-drawn'); P.haptic(F.rear, .8, 100); } if (F.draw > .8 && !held && !F.armed) P.hud.hint('Hold grip, pull back, let go'); P.haptic(F.rear, .15 + F.draw * .5, 20); P.haptic(1 - F.rear, .15 + F.draw * .3, 20);
      if (P.beat && F.draw > .15) { const q = Math.random(); parts.flame(rear.clone().lerp(front, q), this.dir.clone().multiplyScalar(-.6).add(_v.set(0, .5, 0)), rand(.03, .05), .25, FIRE, 1, .3); parts.inflow(front, .4, 1.3, EMBER, 2, 9, .006); }
      if (F.armed && !held) { if (F.draw > .3) return this.shoot(front, F.draw); F.armed = false; }
      this.bow.set(front.clone().addScaledVector(this.dir, -.32), this.dir, this.lit * (.45 + F.draw * .55), .8 + F.draw * .25, F.draw * .3);
    }
    if (!F.nock && !this.arrows.length) this.bow.set(mid, P.fwd, 0, 1); sound.loop('fire_loop', .45 + F.claps * .15 + F.draw * .2, mid, .9 + F.draw * .25);
  }
  shoot(p, draw) {
    const P = this.P, { parts, shocks, sound } = P.fx, D = P.dummy, dir = this.dir.clone(), to = D.center.clone().sub(p); if (!D.dead && !D.gone && to.normalize().dot(dir) > .93) dir.lerp(to, .6).normalize(); this.fire = null; this.fin.forEach((q) => { q.mute = true; }); this.arrows.push({ p: p.clone(), d: dir, t: 0, ring: 0, k: .6 + draw * .4 }); P.say('arrow-shot'); sound.play('fire_shot', { p, vol: 1.7 }); P.both(1, 400);
    shocks.add('flash', p, FIRE, .4, 3, .3); shocks.add('ring', p, FIRE, .2, 1.8, .3, dir); P.streaks(p, dir, EMBER, 40, 8, 22, .4); parts.chips(p, 1.8, 40, 4, 4);
  }
  burn(dt) {
    const P = this.P, { parts, shocks, sound } = P.fx; this.arrows = this.arrows.filter((a) => { a.t += dt; a.p.addScaledVector(a.d, ST.arrowSpeed * dt); this.bow.set(a.p, a.d, 1, 1.3 + a.t, .3); addEnergy(a.p, FIRE, 4, 9, -2.4); P.out.flutter = 1;
      if (P.beat) { for (let n = 0; n < 7; n++) parts.flame(a.p.clone().addScaledVector(randDir(), .35).addScaledVector(a.d, rand(-1.4, .2)), a.d.clone().multiplyScalar(-rand(1, 4)).add(_v.set(0, rand(.4, 1.6), 0)), rand(.12, .28), .42, Math.random() < .4 ? LAVA : FIRE, 1, .15); P.streaks(a.p, a.d.clone().negate(), EMBER, 5, 3, 14, .5); parts.smoke(a.p, .2, 1, SMOKE, .8, .7); if (a.p.y < 2.6) parts.chips(a.p, .9, 5, 4, 2.5); } if ((a.ring -= dt) < 0) { a.ring = .06; shocks.add('ring', a.p, FIRE, .3, 2, .35, a.d); }
      let hit = a.p.y < .15 || a.t > 1.1 || Math.max(Math.abs(a.p.x), Math.abs(a.p.z)) > HALF - .5; for (const D of P.foes) if (!D.gone && !D.dead && D.center.distanceTo(a.p) < 1.1) hit = true; if (!hit) return true; this.blaze(a.p.clone(), a.k); return false; });
  }
  blaze(p, k) { // where the arrow lands: a pillar of fire
    const P = this.P, { parts, shocks, sound } = P.fx; p.y = Math.max(p.y, .6); P.say('arrow-boom'); sound.play('fire_boom', { vol: 1.9 }); P.both(1, 600); P.boomRing(p, FIRE, 1.7, 20); shocks.add('flash', p, EMBER, 1, 8, .5); shocks.add('shell', p, FIRE, .2, 6, .6); shocks.add('shell', p, LAVA, .2, 11, 1); shocks.add('disc', p, FIRE, .4, 16, 1.1); parts.outflow(p, .3, EMBER, 220, 17, .026, 1); parts.chips(p, 4, 120, 9, 7); parts.rocks(p, 2, 24, 8); for (let n = 0; n < 90; n++) parts.flame(p.clone().addScaledVector(randDir(), .4), randDir().multiplyScalar(rand(2, 9)).add(_v.set(0, 2, 0)), rand(.25, .6), .7, Math.random() < .4 ? LAVA : FIRE, 1, .1);
    for (let i = 0; i < 26; i++) P.later(.05 + i * .055, () => { for (let n = 0; n < 6; n++) { const a = rand(6.28), r = rand(.2, 1.3) * (1 - i / 40); parts.flame(new V3(p.x + Math.cos(a) * r, rand(.1, 1.2), p.z + Math.sin(a) * r), new V3(-Math.sin(a) * 1.6, rand(3, 8.5), Math.cos(a) * 1.6), rand(.2, .5), .65, Math.random() < .4 ? LAVA : FIRE, 1, .1); } addEnergy(p, FIRE, 3, 9, 0); if (i % 3 === 0) parts.smoke(new V3(p.x, rand(1, 4), p.z), .6, 2, SMOKE, 2, 1.6); for (let n = 0; n < 5; n++) parts.add({ p: p.clone().addScaledVector(randDir(), rand(.5, 3)), v: new V3(rand(-.6, .6), rand(1, 3), rand(-.6, .6)), c: EMBER, s: rand(.006, .015), life: rand(.8, 2), drag: .5, st: .02 }); });
    P.each((D) => { const d = D.center.clone().sub(p), l = d.length(); if (D.gone || l > 6) return; D.launch(d.setY(Math.abs(d.y) + 1.2).normalize(), 21 * (1 - l / 9)); D.flash(FIRE, 1); if (!D.dead) P.hit(ST.arrow * k * (1 - smooth(1.5, 6, l) * .8), '#ffb03a'); P.say('dummy-burned'); });
  }
}
