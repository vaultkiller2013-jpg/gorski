import * as THREE from 'three';
import { bump, keep, near } from './place.js';
import { world, GLOW_GLSL, SUN, V3, clamp, rand, smooth, Q4 } from './shared.js';

// Straw training dummy: a small ragdoll that stands itself back up.
const P = { head: [0, 1.66, 0], neck: [0, 1.43, 0], pel: [0, .93, 0], shL: [-.21, 1.38, 0], shR: [.21, 1.38, 0], elL: [-.46, 1.30, .02], elR: [.46, 1.30, .02],
  haL: [-.70, 1.24, .05], haR: [.70, 1.24, .05], hiL: [-.12, .90, 0], hiR: [.12, .90, 0], knL: [-.15, .5, .03], knR: [.15, .5, .03], ftL: [-.17, .08, 0], ftR: [.17, .08, 0], bk: [0, 1.15, -.13] };
const RAD = { head: .15, neck: .1, pel: .14, bk: .06, shL: .1, shR: .1, hiL: .1, hiR: .1 };
const STICKS = `head-neck head-shL head-shR neck-shL neck-shR shL-shR neck-pel shL-hiL shR-hiR shL-hiR shR-hiL shL-pel shR-pel hiL-hiR hiL-pel hiR-pel
 bk-neck bk-pel bk-shL bk-shR bk-hiL bk-hiR head-bk shL-elL elL-haL shR-elR elR-haR hiL-knL knL-ftL hiR-knR knR-ftR`.split(/\s+/);
const LIMITS = [['head', 'pel', .55], ['hiL', 'ftL', .45], ['hiR', 'ftR', .45], ['shL', 'haL', .25], ['shR', 'haR', .25], ['knL', 'knR', .16], ['ftL', 'ftR', .18]];
const names = Object.keys(P), at = Object.fromEntries(names.map((n, i) => [n, i]));

function burlap(target) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#c9a66b'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 4) { g.fillStyle = `rgba(90,60,25,${rand(.05, .22)})`; g.fillRect(0, i, 256, 1.5); g.fillStyle = `rgba(255,235,180,${rand(.03, .16)})`; g.fillRect(i, 0, 1.5, 256); }
  if (target) { for (const [r, col] of [[60, '#b8322a'], [43, '#efe3c8'], [27, '#b8322a'], [11, '#efe3c8']]) { g.fillStyle = col; for (const x of [0, 256]) { g.beginPath(); g.ellipse(x, 112, r * .6, r * .42, 0, 0, 7); g.fill(); } } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export class Dummy {
  constructor(scene, home, opt = {}) {
    this.scene = scene; this.name = opt.name || 'Practice Dummy'; this.P = opt.points || P; this.side = opt.side || 0; this.mend = 0; this.lame = false; this.headless = false; this.tug = null; const PP = this.P;
    this.home = home.clone(); this.face = 0; this.hit = { value: 0 }; this.hitC = { value: new V3(1, 1, 1) };
    this.p = names.map((n) => new V3(...PP[n]).add(home)); this.o = this.p.map((v) => v.clone()); this.f = this.p.map(() => new V3());
    this.r = names.map((n) => RAD[n] || .065);
    this.s = STICKS.filter(Boolean).map((k) => { const [a, b] = k.split('-').map((n) => at[n]); return [a, b, this.p[a].distanceTo(this.p[b])]; });
    this.max = 1000; this.hp = 1000; this.dead = false; this.gone = false; this.deadT = 0; this.wait = false; this.state = 'stand'; this.stiff = 1; this.rest = 0; this.acc = 0; this.base = home.clone(); this.center = new V3(); this.onLand = null; this.parts = []; this.build(scene, opt);
  }
  build(scene) { const G = this.grp = new THREE.Group(); G.matrixAutoUpdate = false; scene.add(G); scene = G;
    const mat = (map, col = 0xffffff) => new THREE.ShaderMaterial({
      uniforms: { ...world, map: { value: map }, uCol: { value: new THREE.Color(col) }, uHit: this.hit, uHitC: this.hitC, uSun: { value: SUN } },
      vertexShader: `varying vec2 vUv; varying vec3 vN,vW; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
      fragmentShader: `varying vec2 vUv; varying vec3 vN,vW; uniform sampler2D map; uniform vec3 uCol,uSun,uHitC; uniform float uHit,uVT; uniform vec4 uVoid; ${GLOW_GLSL}
      void main(){ vec3 n=normalize(vN); float l=smoothstep(-.02,.1,dot(n,uSun)); vec3 c=texture2D(map,vUv).rgb*uCol*mix(vec3(.45,.48,.62),vec3(1.05),l);
        float rim=pow(1.-max(dot(n,normalize(cameraPosition-vW)),0.),2.5);
        float vd=uVoid.w*step(length(vW.xz-uVoid.xy),uVoid.z); c*=mix(vec3(1.),mix(vec3(.6,.64,.95),vec3(.86,.60,.58),uVT),vd); c+=mix(vec3(.45,.6,1.),vec3(1.4,.22,.16),uVT)*rim*vd*.6;
        c+=(c*1.8+.08)*energyLight(vW,n); c=mix(c,uHitC*1.3,clamp(uHit*(.25+rim),0.,1.)); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }` });
    const cloth = mat(burlap(false)), chest = mat(burlap(true)), rope = mat(burlap(false), 0x6e4a28);
    const cap = (a, b, r0, r1, m = cloth, flat = 1) => {
      const L = this.p[at[a]].distanceTo(this.p[at[b]]), pts = [new THREE.Vector2(0, -L / 2 - r0)];
      for (let i = 1; i <= 5; i++) { const t = i / 5 * Math.PI / 2; pts.push(new THREE.Vector2(Math.sin(t) * r0, -L / 2 - Math.cos(t) * r0)); }
      for (let i = 0; i <= 5; i++) { const t = i / 5 * Math.PI / 2; pts.push(new THREE.Vector2(Math.cos(t) * r1, L / 2 + Math.sin(t) * r1)); }
      const g = new THREE.Mesh(new THREE.LatheGeometry(pts, 16), m); g.scale.z = flat; g.frustumCulled = false; scene.add(g); this.parts.push([g, at[a], at[b]]);
      for (const e of [-.5, .5]) if (r0 < .1) { const k = new THREE.Mesh(new THREE.TorusGeometry((e < 0 ? r0 : r1) * 1.02, .012, 5, 14).rotateX(Math.PI / 2), rope); k.position.y = e * L * .82; g.add(k); }
      return g;
    };
    const torso = cap('pel', 'neck', .16, .19, chest, .72);
    for (const y of [-.2, -.05]) { const k = new THREE.Mesh(new THREE.TorusGeometry(.178, .014, 6, 24).rotateX(Math.PI / 2), rope); k.position.y = y; torso.add(k); }
    cap('shL', 'elL', .075, .065); cap('elL', 'haL', .065, .075); cap('shR', 'elR', .075, .065); cap('elR', 'haR', .065, .075);
    cap('hiL', 'knL', .095, .075); cap('knL', 'ftL', .075, .085); cap('hiR', 'knR', .095, .075); cap('knR', 'ftR', .075, .085);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.15, 20, 16), cloth); head.scale.y = 1.12; head.frustumCulled = false; scene.add(head); this.head = head;
    const dark = new THREE.MeshBasicMaterial({ color: 0x2b1b10 });
    for (const x of [-.055, .055]) for (const a of [-.78, .78]) { const e = new THREE.Mesh(new THREE.BoxGeometry(.058, .012, .012), dark); e.position.set(x, .02, .137); e.rotation.z = a; head.add(e); }
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(.075, .01, .012), dark); mouth.position.set(0, -.055, .14); head.add(mouth);
    const band = new THREE.Mesh(new THREE.TorusGeometry(.105, .016, 6, 20).rotateX(Math.PI / 2), rope); band.position.y = -.125; head.add(band);
  }

  // Continuous pull (+) or push (-), metres per second squared.
  attract(pos, strength, reach, core = .5) {
    if (this.gone) return 0;
    const d = new V3(); let most = 0;
    this.p.forEach((p, i) => {
      d.copy(pos).sub(p); const l = d.length(); if (l > reach) return;
      const a = strength * (1 - l / reach) ** .6; most = Math.max(most, Math.abs(a));
      d.divideScalar(Math.max(l, .05));
      if (strength > 0 && l < core) { // caught: swirl around the core
        const v = _v.copy(p).sub(this.o[i]).multiplyScalar(120);
        this.f[i].addScaledVector(d, a * l / core).addScaledVector(v, -5).add(_w.set(-d.z, .15, d.x).multiplyScalar(a * .5));
      } else this.f[i].addScaledVector(d, a);
      if (strength > 0) this.f[i].y += 6 * (1 - l / reach);
    });
    if (most > 7) this.knock();
    return most;
  }
  // One-off velocity change from an explosion.
  blast(pos, power, reach, aim) {
    if (this.gone) return 0;
    const d = new V3().copy(this.center).sub(pos), l = d.length(); if (l > reach) return 0;
    d.normalize(); const cone = aim ? .65 + .75 * Math.max(0, d.dot(aim)) : 1, J = power * cone * (1 - l / reach) ** .7;
    if (J < 1.2) return 0; this.knock();
    this.p.forEach((p, i) => { const k = _v.copy(p).sub(pos).normalize().lerp(d, .6).multiplyScalar(J * rand(.82, 1.18)); k.y += J * .38; this.o[i].addScaledVector(k, -1 / 120); });
    return J;
  }
  flash(color, v = 1) { this.hitC.value.set(color.r ** 2, color.g ** 2, color.b ** 2); this.hit.value = Math.max(this.hit.value, v); }
  // Cartoon squash and stretch: springs along n, or lies flat as a plate for a while.
  squash(n, amt) { if (this.toon?.hold > 0) return; this.toon = { n: n.clone().normalize(), a: amt, t: 0, hold: 0 }; }
  flat(n, secs) { this.toon = { n: n.clone().normalize(), a: .93, t: 0, hold: secs }; }
  wobble(dt) {
    const T = this.toon, M = this.avatar ? this.avatar.uni.uSq.value : this.grp.matrix; if (!T) return; T.t += dt; const q = T.t - T.hold; if (q > .9 || this.gone) { this.toon = null; M.identity(); if (this.grp) this.grp.updateMatrixWorld(true); return; }
    const k = Math.max(.06, 1 - T.a * (q < 0 ? 1 : Math.exp(-5 * q) * Math.cos(20 * q))), b = 1 / Math.sqrt(Math.max(.25, k)), d = k - b, { x, y, z } = T.n, c = T.n.y > .8 ? this.p[at.pel].clone().setY(0) : this.center; M.set(b + d * x * x, d * x * y, d * x * z, 0, d * x * y, b + d * y * y, d * y * z, 0, d * x * z, d * y * z, b + d * z * z, 0, 0, 0, 0, 1);
    const o = c.clone().applyMatrix4(M); M.setPosition(c.x - o.x, c.y - o.y, c.z - o.z); if (this.grp) this.grp.updateMatrixWorld(true);
  }
  knock() { this.state = 'down'; this.stiff = 0; this.rest = 0; this.pin = null; }

  // Distance from a hand to the body, and the joint it would take hold of.
  near(pos) {
    if (this.gone) return { d: 9, k: 0 };
    let d = 9, k = 0;
    for (const [a, b] of this.s) { const A = this.p[a]; _w.copy(this.p[b]).sub(A); const t = clamp(_v.copy(pos).sub(A).dot(_w) / (_w.lengthSq() || 1)), l = _v.copy(A).addScaledVector(_w, t).distanceTo(pos) - Math.max(this.r[a], this.r[b]) * .6; if (l < d) { d = l; k = t < .5 ? a : b; } }
    return { d: Math.max(0, d), k };
  }
  grab(k, pos) { this.state = 'held'; this.stiff = .3; this.pin = { k, p: pos.clone() }; }
  release() { if (this.pin) this.knock(); }
  // Takes health off. Returns true on the hit that finishes it.
  hurt(n) { if (this.dead) return false; this.hp = Math.max(0, this.hp - n); if (this.hp > 0) return false; this.dead = true; this.deadT = 0; this.knock(); return true; }
  show(v) { this.gone = !v; for (const q of this.parts) q[0].visible = v && !q.off; this.head.visible = v && !this.headless; }
  // ---- coming apart. limbs() says where the limbs are, lop() takes one off at t along it.
  feet() { return [this.p[at.ftL], this.p[at.ftR]]; }
  limbs() { const o = []; for (const s of ['L', 'R']) o.push({ key: 'sh' + s, a: this.p[at['sh' + s]], b: this.p[at['el' + s]], w: 0 }, { key: 'el' + s, a: this.p[at['el' + s]], b: this.p[at['ha' + s]], w: 0 }, { key: 'hi' + s, a: this.p[at['hi' + s]], b: this.p[at['kn' + s]], w: .15 }, { key: 'kn' + s, a: this.p[at['kn' + s]], b: this.p[at['ft' + s]], w: .15 }); o.push({ key: 'neck', a: this.p[at.neck], b: this.p[at.head], w: .1 }); return o.filter((l) => !this.missing(l.key)); }
  missing(key) { return key === 'neck' ? this.headless : !!this.parts.find((q) => q[1] === at[key])?.off; }
  lop(key, t, gore, dir) {
    if (key === 'neck') return this.behead(gore, dir); const low = { sh: 'el', hi: 'kn' }[key.slice(0, 2)], take = low ? t < .65 ? [key, low + key[2]] : [low + key[2]] : [key], got = this.parts.filter((q) => !q.off && take.some((k) => at[k] === q[1])); if (!got.length) return null;
    const ms = got.map((q) => q[0].clone()); got.forEach((q) => { q.off = true; q[0].visible = false; }); this.mend = 7; if (/hi|kn/.test(key)) { this.lame = true; this.knock(); } return gore.straw(ms, this.p[at[take[0]]], dir);
  }
  behead(gore, dir) { if (this.headless) return null; this.headless = true; this.head.visible = false; const h = this.head.clone(); h.visible = true; return gore.straw([h], this.p[at.neck], dir); }
  whole() { this.split = false; this.mend = 0; this.lame = this.headless = false; for (const q of this.parts) q.off = false; this.show(!this.gone); }
  cut(p, ax, dir, fx) { for (let i = 0; i < 7; i++) fx.parts.add({ p, v: new V3(rand(-1, 1), rand(0, 2), rand(-1, 1)).addScaledVector(dir, rand(1, 4)), c: STRAW, s: rand(.006, .014), s1: .004, kind: 2, g: 7, life: rand(.5, 1.1), drag: .8, st: .03 }); }
  shove(pos, dir, v) { this.p.forEach((p, i) => { this.o[i].addScaledVector(dir, -v * clamp(1.2 - p.distanceTo(pos)) / 120); }); }
  launch(dir, v) { this.knock(); this.p.forEach((p, i) => { this.o[i].copy(p).addScaledVector(dir, -v * rand(.88, 1.12) / 120); }); }
  // Swept along with something heavy that is moving at vel.
  carry(pos, vel, reach, dt) {
    if (this.center.distanceTo(pos) > reach) return; this.knock(); const k = 1 - Math.exp(-14 * dt);
    this.p.forEach((p, i) => { _v.copy(p).sub(this.o[i]).multiplyScalar(120).lerp(_w.copy(pos).sub(p).multiplyScalar(5).add(vel), k); this.o[i].copy(p).addScaledVector(_v, -1 / 120); });
  }

  step(h) {
    const { p, o, f } = this, ragdoll = this.state === 'down';
    let move = 0;
    for (let i = 0; i < p.length; i++) {
      const v = _v.copy(p[i]).sub(o[i]).multiplyScalar(.9985); if (v.length() > .5) v.setLength(.5);
      o[i].copy(p[i]); p[i].add(v).addScaledVector(f[i], h * h); if (this.stiff < .5) p[i].y -= 9.8 * h * h;
      if (this.close) { const x = p[i].x, y = p[i].y, z = p[i].z, hit = bump(p[i], this.close, this.r[i] * .7); if (hit) { const ax = hit.toLowerCase(), was = { x, y, z }[ax], u = (was - o[i][ax]) * 120; o[i][ax] = p[i][ax] + u * .3 / 120; if (ax === 'y') { o[i].x += (p[i].x - o[i].x) * .22; o[i].z += (p[i].z - o[i].z) * .22; if (u < -4 && this.onLand) this.onLand(p[i], -u); } else if (Math.abs(u) > 7 && this.onWall) this.onWall(p[i], ax, Math.abs(u), hit !== ax); } }
      move += v.length();
    }
    if (this.stiff > 0) {
      const c = Math.cos(this.face), s = Math.sin(this.face), k = this.state === 'stand' ? .09 : this.stiff * .06;
      names.forEach((n, i) => { const [x, y, z] = this.P[n]; _w.set(x * c + z * s, y, -x * s + z * c).add(this.base).sub(p[i]); p[i].addScaledVector(_w, k); o[i].addScaledVector(_w, k * .82); });
    }
    const pin = this.pin; if (pin) o[pin.k].copy(p[pin.k]); if (this.tug) p[0].lerp(this.tug, .3); // someone has it by the head
    for (let it = 0; it < 7; it++) {
      if (pin) p[pin.k].lerp(pin.p, it ? .5 : clamp(18 * h * 2)); if (this.hobble) { p[at.ftL].lerp(this.hobble[0], .7); p[at.ftR].lerp(this.hobble[1], .7); } // chained by the feet
      for (const [a, b, L] of this.s) { _w.copy(p[b]).sub(p[a]); const l = _w.length() || .001, e = (l - L) / l * .5; p[a].addScaledVector(_w, e); p[b].addScaledVector(_w, -e); }
      for (const [a, b, L] of LIMITS) { const A = p[at[a]], B = p[at[b]]; _w.copy(B).sub(A); const l = _w.length() || .001; if (l < L) { const e = (l - L) / l * .5; A.addScaledVector(_w, e); B.addScaledVector(_w, -e); } }
      for (let i = 0; i < p.length; i++) {
        const r = this.r[i]; if (p[i].y < r && p[i].y > -.5) {
          const vy = o[i].y - p[i].y; if (it === 0 && vy > .03 && this.onLand) this.onLand(p[i], vy * 120);
          p[i].y = r; if (it === 0) { o[i].y = r - Math.min(0, -vy) * -.25; o[i].x += (p[i].x - o[i].x) * .22; o[i].z += (p[i].z - o[i].z) * .22; }
        }
      }
    }
    return move / p.length / h;
  }

  update(dt, playerPos) {
    this.acc = this.frozen ? 0 : Math.min(this.acc + dt, .05); let sp = 0; // frozen: held mid-moment, and any blow it takes lands when it is let go
    this.close = near(this.center.x, this.center.z, 5); while (this.acc >= 1 / 120) { sp = this.step(1 / 120); this.acc -= 1 / 120; this._sp = sp; }
    this.f.forEach((f) => f.set(0, 0, 0));
    if (this.pin) { // hangs upright from the hand that holds it
      const [x, y, z] = this.P[names[this.pin.k]], t = Math.atan2(playerPos.x - this.p[at.pel].x, playerPos.z - this.p[at.pel].z); this.face += Math.atan2(Math.sin(t - this.face), Math.cos(t - this.face)) * Math.min(1, dt * 6);
      const c = Math.cos(this.face), s = Math.sin(this.face); this.base.set(this.pin.p.x - x * c - z * s, Math.max(0, this.pin.p.y - y), this.pin.p.z + x * s - z * c);
    }
    this.center.set(0, 0, 0); this.p.forEach((q) => this.center.add(q)); this.center.divideScalar(this.p.length);
    this.hit.value *= Math.exp(-4.5 * dt);
    if (this.dead) { this.deadT += dt; if (this.wait) this.deadT = Math.min(this.deadT, 2);
      if (!this.gone && this.deadT > 2.8) { this.show(false); if (this.onGone) this.onGone(); } if (this.deadT > (this.split ? 8 : 5.5)) { this.dead = false; this.hp = this.max; this.gone = false; this.whole(); if (this.onReturn) this.onReturn(); } }
    else if (this.frozen) this.rest = 0; else if (this.state === 'down') {
      this.rest = (this._sp || 0) < .5 ? this.rest + dt : 0;
      if (this.lame) this.rest = Math.min(this.rest, 1); if (this.stun > 0) { this.stun -= dt; this.rest = 0; }
      if (this.rest > 1.1 && !this.dead && (this.p[at.pel].y > 1.4 || Math.hypot(this.center.x - playerPos.x, this.center.z - playerPos.z) > 9) && this.onReturn) this.onReturn();
      else if (this.rest > 1.3) { const q = this.p[at.pel]; this.state = 'rise'; this.stiff = .01;
        this.base.set(q.x, 0, q.z); keep(this.base, .6); this.face = Math.atan2(playerPos.x - this.base.x, playerPos.z - this.base.z); }
    } else if (this.state === 'rise') { this.stiff = Math.min(1, this.stiff + dt * .75); if (this.stiff >= 1) this.state = 'stand'; }
    if (this.center.y < -9 || !isFinite(this.center.y)) this.reset();
    if (this.mend > 0 && (this.mend -= dt) <= 0 && !this.dead) this.whole();
    this.draw(dt); this.wobble(dt);
  }
  draw() {
    const X = new V3(), Y = new V3(), Z = new V3(), M = new THREE.Matrix4(), side = X.copy(this.p[at.shR]).sub(this.p[at.shL]).normalize().clone();
    for (const [m, a, b] of this.parts) {
      Y.copy(this.p[b]).sub(this.p[a]).normalize(); Z.crossVectors(side, Y); if (Z.lengthSq() < .01) Z.copy(this.p[at.neck]).sub(this.p[at.bk]);
      Z.addScaledVector(Y, -Z.dot(Y)).normalize(); X.crossVectors(Y, Z); m.quaternion.setFromRotationMatrix(M.makeBasis(X, Y, Z)); m.position.copy(this.p[a]).add(this.p[b]).multiplyScalar(.5);
    }
    Y.copy(this.p[at.head]).sub(this.p[at.neck]).normalize(); Z.crossVectors(side, Y).normalize(); X.crossVectors(Y, Z);
    this.head.quaternion.setFromRotationMatrix(M.makeBasis(X, Y, Z)); this.head.position.copy(this.p[at.head]);
  }
  // Puts it back on its feet at a spot, facing the player.
  place(x, z, face) { const hp = this.hp; this.reset(); this.hp = hp; this.base.set(x, 0, z); this.face = face; const c = Math.cos(face), s = Math.sin(face); names.forEach((n, i) => { const [a, y, b] = this.P[n]; this.p[i].set(a * c + b * s + x, y, -a * s + b * c + z); this.o[i].copy(this.p[i]); }); }
  reset() { this.dead = false; this.hobble = null; this.stun = 0; this.hp = this.max; this.gone = false; this.whole(); this.tug = null; this.base.copy(this.home); this.face = 0; names.forEach((n, i) => { this.p[i].set(...this.P[n]).add(this.home); this.o[i].copy(this.p[i]); }); this.state = 'stand'; this.stiff = 1; this.pin = null; }
}
const _v = new V3(), _w = new V3(), STRAW = new THREE.Color(.62, .46, .18);
export { names as JOINT, at as AT };
