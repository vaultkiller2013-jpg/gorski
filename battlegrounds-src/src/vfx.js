import * as THREE from 'three';
import { world, NOISE_GLSL, V3, clamp, rand, randDir, smooth } from './shared.js';

export const BLUE = new THREE.Color(.10, .42, 1), RED = new THREE.Color(1, .07, .05), WHITE = new THREE.Color(1, 1, 1), FIRE = new THREE.Color(1, .33, .03);
// Glow that keeps its colour against a bright sky: bright parts also cover what is behind them.
const ADD = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
const glow = (f) => { const i = f.lastIndexOf('}'); return f.slice(0, i) + ' vec3 g_=min(gl_FragColor.rgb,vec3(1.)); gl_FragColor=vec4(g_,clamp(max(g_.r,max(g_.g,g_.b))*.88,0.,1.)); }'; };

// ---- particles: camera-facing quads that stretch along their motion --------------------------
const MAX = 1900;
const SAND = new THREE.Color(.62, .53, .37);
export class Particles {
  constructor(scene) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const at = (n, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * s), s); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; };
    this.aP = at('iP', 4); this.aV = at('iV', 4); this.aC = at('iC', 4); this.aS = at('iS', 2); this.g = g; this.list = [];
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 iP,iV,iC; attribute vec2 iS; varying vec2 vQ,vS; varying vec4 vC; varying float vK;
      void main(){ vQ=position.xy; vS=iS; vC=iC; vK=iV.w; vec4 c=viewMatrix*vec4(iP.xyz,1.); if(vK>2.5&&vK<3.48&&iP.w>.05) vC.a*=smoothstep(.25,1.3,-c.z); /* big flames thin out up close */ vec3 v=(viewMatrix*vec4(iV.xyz,0.)).xyz;
        float l=length(v.xy); vec2 ax=l>.0001?v.xy/l:vec2(1.,0.); float st=min(length(v),1.2);
        c.xy+=ax*position.x*(iP.w+st)+vec2(-ax.y,ax.x)*position.y*iP.w; gl_Position=projectionMatrix*c; }`.replaceAll('iP.w', 'W').replace('vQ=position.xy;', 'vQ=position.xy; float Z=length(viewMatrix[0].xyz), W=iP.w*Z;').replace('min(length(v),1.2)', 'min(length(v),1.2*Z)'),
      // vK: 0 = glowing spark, 1 = soft smoke, 2 = solid chip (torn grass, dirt)
      fragmentShader: `varying vec2 vQ,vS; varying vec4 vC; varying float vK; ${NOISE_GLSL}
      void main(){ float r=length(vQ); float a;
        if(vK<.5){ a=pow(max(0.,1.-r),1.6); vec3 c=min(vC.rgb*a*1.3+vec3(1.)*pow(a,5.)*.7,vec3(1.)); gl_FragColor=vec4(c*vC.a,a*vC.a*.9); }
        else if(vK<1.5){ a=smoothstep(1.,0.,r)*vC.a; gl_FragColor=vec4(vC.rgb*a,a); }
        else if(vK>3.5){ float e=1.-r; if(e<=0.) discard; float ink=smoothstep(.3,.42,e); vec3 c=vec3(1.,.04,.05)*smoothstep(0.,.3,e)*(1.-ink); gl_FragColor=vec4(c,max(c.r,ink))*vC.a; } // black spark, red edge
        else if(vK>2.5){ // drawn flame: dark outline, flat blue, pale heart, eaten away from the tip as it dies
          float x=vQ.x*.5+.5, w=pow(1.-x,.75)*smoothstep(0.,.22,x)*1.15; float wob=(n3(vec3(vQ.x*2.2-vS.y*3.,vS.x*40.,vS.y*2.))-.5)*.9*x;
          float d=w-abs(vQ.y+wob)-(1.-vC.a)*.55-(n3(vec3(vQ.x*2.6-vS.y*5.,vQ.y*4.5,vS.x*70.))-.5)*.75; if(d<.02) discard;
          float b=smoothstep(.15,.2,d), h=smoothstep(.5,.72,d); vec3 c=mix(mix(vC.rgb*.16,vC.rgb*1.05,b),vC.b>.5?vec3(.45,.8,1.):vC.g>.2?vec3(1.,.93,.5):vec3(1.,.42,.34),h); a=mix(.5,.74,b)*(1.-clamp((vK-3.)/.45,0.,1.)); gl_FragColor=vec4(min(c,vec3(1.))*a,a); }
        else { if(abs(vQ.x)+abs(vQ.y)>1.||vC.a<.05) discard; gl_FragColor=vec4(pow(vC.rgb,vec3(.4545)),1.); }
      }` }));
    m.frustumCulled = false; m.renderOrder = 20; scene.add(m);
  }
  add(o) { if (this.list.length >= MAX) return; this.list.push({ p: o.p.clone(), v: o.v ? o.v.clone() : new V3(), c: o.c || WHITE, s: o.s || .02, s1: o.s1 ?? 0, life: o.life || 1, t: 0, a: o.a ?? 1, kind: o.kind || 0, g: o.g || 0, drag: o.drag || 0, to: o.to || null, pull: o.pull || 0, swirl: o.swirl || 0, st: o.st ?? .03, seed: Math.random() }); }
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
      const k = q.t / q.life, fade = q.kind === 2 ? (k > .85 ? 0 : 1) : q.kind >= 3 && q.kind < 3.5 ? Math.min(1, k * 10) * (1 - k * k) : q.kind === 4 ? 1 - k ** 4 : Math.min(1, k * 8) * (1 - k);
      this.aP.setXYZW(n, q.p.x, q.p.y, q.p.z, q.s + (q.s1 - q.s) * k * (q.s1 > q.s ? 1 : .7));
      this.aV.setXYZW(n, q.v.x * q.st, q.v.y * q.st, q.v.z * q.st, q.kind); this.aC.setXYZW(n, q.c.r, q.c.g, q.c.b, q.a * fade); this.aS.setXY(n, q.seed, q.t);
      L[n++] = q;
    }
    L.length = n; this.g.instanceCount = n; for (const a of [this.aP, this.aV, this.aC]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * 4); a.needsUpdate = true; } this.aS.clearUpdateRanges(); this.aS.addUpdateRange(0, n * 2); this.aS.needsUpdate = true;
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
    for (let i = 0; i < count; i++) { const a = rand(6.28), q = Math.sqrt(Math.random()) * r, p = new V3(p0.x + Math.cos(a) * q, .06, p0.z + Math.sin(a) * q), kind = this.kind ? this.kind(p.x, p.z) : 'grass', grass = kind === 'grass' && Math.random() < .72;
      this.add({ p, v: new V3(Math.cos(a) * out * rand(.4, 1.2), up * rand(.4, 1.3), Math.sin(a) * out * rand(.4, 1.2)), c: grass ? CH[(Math.random() * 3) | 0] : kind === 'sand' ? SAND : kind === 'stone' ? ROCK : DIRT, s: grass ? rand(.007, .013) : rand(.01, .024), s1: .006, kind: 2, g: to ? 0 : 7, life: to ? rand(.8, 1.5) : rand(1.2, 2.4), to, pull: 11, swirl: 6, drag: .7, st: grass ? .02 : .004 }); }
  }
  // one tongue of cursed energy
  flame(p, v, size, life = .32, c = BLUE, a = 1, thin = 0) { this.add({ p, v, c, s: size * rand(.75, 1.25), s1: size * .5, life: life * rand(.7, 1.3), a, kind: 3 + thin * .45, drag: .8, st: size * 1.3 / Math.max(.3, v.length()) }); }
  sparks(p, n, v0, v1, size, life) { for (let i = 0; i < n; i++) this.add({ p, v: randDir().multiplyScalar(rand(v0, v1)), s: size * rand(.5, 1.4), life: life * rand(.5, 1.3), kind: 4, drag: 2.4, g: 1.5, st: .035 }); }
  // broken earth, bigger than the grass chips
  rocks(p0, r, count, up, to = null) { for (let i = 0; i < count; i++) { const a = rand(6.28), q = Math.sqrt(Math.random()) * r; this.add({ p: new V3(p0.x + Math.cos(a) * q, .08, p0.z + Math.sin(a) * q), v: new V3(rand(-1, 1), up * rand(.5, 1.3), rand(-1, 1)), c: Math.random() < .5 ? DIRT : ROCK, s: rand(.035, .1), s1: .03, kind: 2, g: to ? 0 : 7, life: rand(1, 2), to, pull: 8, swirl: 9, drag: .8, st: .003 }); } }
  smoke(p0, r, count, c, out, size = .4) {
    for (let i = 0; i < count; i++) { const d = randDir(); d.y = Math.abs(d.y) * .5; this.add({ p: d.clone().multiplyScalar(r).add(p0), v: d.multiplyScalar(out * rand(.4, 1)), c, s: size * .4, s1: size * rand(.8, 1.6), life: rand(.7, 1.7), kind: 1, a: .3, drag: 2.4, st: 0 }); }
  }
}
const CH = [new THREE.Color(.12, .38, .05), new THREE.Color(.2, .5, .08), new THREE.Color(.07, .26, .04)], DIRT = new THREE.Color(.16, .085, .04), ROCK = new THREE.Color(.2, .17, .15);
const _a = new V3(), _b = new V3(), _c = new V3(), _d = new V3();

// ---- lightning arcs --------------------------------------------------------------------------
const BOLTS = 54, SEG = 9;
export class Arcs {
  constructor(scene) {
    this.b = Array.from({ length: BOLTS }, () => ({ t: 1, life: 1 })); this.i = 0;
    const n = BOLTS * (SEG + 1) * 2; this.pos = new THREE.BufferAttribute(new Float32Array(n * 3), 3); this.col = new THREE.BufferAttribute(new Float32Array(n * 4), 4);
    const g = new THREE.BufferGeometry(), idx = [], side = new Float32Array(n); for (let i = 0; i < n; i++) side[i] = i % 2 ? 1 : -1;
    for (let b = 0; b < BOLTS; b++) for (let s = 0; s < SEG; s++) { const q = (b * (SEG + 1) + s) * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
    g.setIndex(idx); g.setAttribute('position', this.pos); g.setAttribute('col', this.col); g.setAttribute('side', new THREE.BufferAttribute(side, 1));
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...ADD, side: THREE.DoubleSide,
      vertexShader: `attribute vec4 col; attribute float side; varying vec4 vC; varying float vS; void main(){ vC=col; vS=side; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec4 vC; varying float vS; void main(){ float a=1.-abs(vS); vec3 c; float al; if(vC.a<0.){ float ink=smoothstep(.34,.42,a); c=vec3(1.,.03,.06)*smoothstep(0.,.3,a)*(1.-ink); al=max(c.r,ink)*min(1.,-vC.a*2.5); c*=min(1.,-vC.a*2.5); } else { c=min((vC.rgb*smoothstep(0.,.5,a)+vec3(1.)*smoothstep(.55,.7,a))*vC.a,vec3(1.)); al=max(c.r,max(c.g,c.b))*.9; } gl_FragColor=vec4(c,al); }` }));
    m.frustumCulled = false; m.renderOrder = 22; scene.add(m);
  }
  add(a, b, color, width = .008, life = .12, jag = .22, black = false) {
    const k = this.b[this.i = (this.i + 1) % BOLTS], L = a.distanceTo(b); k.t = 0; k.life = life * rand(.7, 1.3); k.c = color; k.w = width; k.black = black; k.pts = [];
    for (let s = 0; s <= SEG; s++) { const u = s / SEG; k.pts.push(a.clone().lerp(b, u).addScaledVector(randDir(_a), L * jag * Math.sin(u * Math.PI) * rand(.3, 1))); }
  }
  // Black Flash lightning: ink black with a red edge, long straight breaks and forks
  black(a, dir, len, width, life) {
    const end = a.clone().addScaledVector(dir, len); this.add(a, end, WHITE, width, life, .3, true); const P = this.b[this.i].pts;
    for (let n = 0; n < 2; n++) { const s = 3 + ((Math.random() * 4) | 0); this.add(P[s].clone(), P[s].clone().addScaledVector(randDir().multiplyScalar(.7).add(dir).normalize(), len * rand(.25, .5)), WHITE, width * .55, life * .8, .32, true); }
  }
  update(dt, cam) {
    this.b.forEach((k, bi) => {
      k.t += dt; const on = k.pts && k.t < k.life, f = (on ? 1 - k.t / k.life : 0) * (k.black ? -1 : 1);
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
const BB = `varying vec2 vQ; varying float vG; void main(){ vQ=position.xy; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); float s=length(modelViewMatrix[0].xyz); c.xy+=position.xy*s; vG=((transpose(mat3(viewMatrix))*(c.xyz-viewMatrix[3].xyz)).y-.05)/(.25+s*.3); gl_Position=projectionMatrix*c; }`;
export class Orb3D {
  constructor(scene, color, dir, kind = dir > 0 ? 0 : 1) { // kind: 0 Blue, 1 Red, 2 Purple
    this.g = new THREE.Group(); this.g.visible = false; scene.add(this.g);
    const u = this.u = { uTime: world.uTime, uC: { value: color }, uDir: { value: dir }, uPow: { value: 1 }, uKind: { value: kind } };
    const add = (geo, scale, order, { ink, ...mat }) => { if (ink) Object.assign(mat, ADD); else if (mat.blending) mat.fragmentShader = glow(mat.fragmentShader); const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, ...mat, uniforms: u })); m.scale.setScalar(scale); m.renderOrder = order; m.frustumCulled = false; this.g.add(m); return m; };
    const SV = `varying vec3 vO,vN,vV; void main(){ vO=position; vec4 v=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-v.xyz); gl_Position=projectionMatrix*v; }`;
    // Drawn the way animation draws it: flat bands of colour with hard edges and dark ink between them.
    const P = `uniform float uTime,uPow,uDir,uKind; uniform vec3 uC; ${NOISE_GLSL} float cut(float e,float x){ return smoothstep(e-.025,e+.025,x); }`;
    // the void around it: light is pulled out of the air
    add(quad, 3.9, 9, { ink: 1, vertexShader: BB, fragmentShader: `varying vec2 vQ; varying float vG; ${P} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x)+log(r+.05)*1.6*uDir+uTime*1.5*uDir; float n=n3(vec3(cos(t)*2.6,sin(t)*2.6,r*5.+uTime*uDir*2.));
      float k=uKind<.5?.88:uKind<1.5?.5:.8; float a=(smoothstep(.95,.3,r+n*.35)*.55+cut(.5,1.-r-n*.45)*.45)*k*min(uPow,1.)*clamp(vG,0.,1.); gl_FragColor=vec4(uC*uC*.05*a,a); }` });
    // light: Blue draws rings in, Red throws needles out, Purple does both
    add(quad, 6.5, 12, { ...ADD, vertexShader: BB, fragmentShader: `varying vec2 vQ; varying float vG; ${P} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x),k=floor(uTime*18.);
      float g=exp(-r*6.5)*1.5+exp(-r*2.6)*.26; float blue=uKind<.5?1.:uKind>1.5?.6:0., red=uKind<.5?0.:uKind<1.5?1.:.55;
      float gap=n3(vec3(cos(t)*2.2,sin(t)*2.2,floor((log(r+.02)*8.+uTime*11.)/6.283)*3.7)); g+=blue*cut(.82,.5+.5*sin(log(r+.02)*8.+uTime*11.))*cut(.52,gap)*.6*smoothstep(1.,.35,r);
      float q=t*3.5, id=floor(q), nd=h3(vec3(id,k,3.)), w=abs(fract(q)-.5); g+=red*cut(0.,.16*(1.-r/(.35+nd*.6))-w)*.75*step(.35,nd);
      g*=smoothstep(1.,.55,r)*clamp(vG,0.,1.); gl_FragColor=vec4(uC*g*uPow+vec3(1.)*exp(-r*15.)*uPow*.8,1.); }` });
    // sweeping strokes: they wind in on Blue and tear away on Red
    this.disks = [0, 1, 2].map((i) => { const d = add(quad, 2.05 - i * .25, 13, { ink: 1, side: THREE.DoubleSide,
      vertexShader: `varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec2 vQ; ${P} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float ph=t*3.+log(r+.02)*11.*uDir+uTime*10.;
        float x=(sin(ph)*.5+.5)*(.45+.75*n3(vec3(cos(t-uTime*3.)*2.,sin(t-uTime*3.)*2.,r*9.+${i}.)))*smoothstep(1.,.7,r)*smoothstep(.36,.5,r);
        x-=uKind>1.5?.16:.06; float ink=cut(.5,x),lit=cut(.55,x),hot=cut(.86,x); vec3 c=mix(uC*uC*.06,uC*1.05,lit); c=mix(c,vec3(1.),hot*.85); float a=ink*min(1.,uPow)*mix(.65,.95,lit); gl_FragColor=vec4(min(c,vec3(1.))*a,a); }` }); d.rotation.set(1.2 + i * .9, i * 1.1, 0); return d; });
    // skin: a bright rim, and dark cracks that crawl over it
    this.shell = add(sphere, 1.1, 14, { ink: 1, vertexShader: SV, fragmentShader: `varying vec3 vO,vN,vV; ${P} void main(){ float f=1.-max(dot(vN,vV),0.);
      float a=uTime*2.6*uDir+vO.y*3.5; mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a)); vec3 q=vO; q.xz=m*q.xz; float n=n3(q*vec3(2.6,5.,2.6)+uTime*.7)*.65+n3(q*8.-uTime)*.35;
      float rim=cut(.72,f+n*.18),line=cut(.63,n),dark=cut(.55,n)*(1.-line); vec3 c=uC*1.1*max(rim,line)+vec3(1.)*(cut(.7,n)+cut(.93,f)*.55); float al=max(max(rim,line),dark*(uKind<.5?.62:.4)); c=min(c,vec3(1.)); gl_FragColor=vec4(c*max(rim,line),1.)*vec4(vec3(1.),al)*min(1.,uPow); }` });
    // heart: white hot, stepping down to a deep edge
    this.core = add(sphere, .84, 11, { vertexShader: SV, fragmentShader: `varying vec3 vO,vN,vV; ${P} void main(){ float d=max(dot(vN,vV),0.)+(n3(vO*4.+vec3(0.,uTime*2.5,uTime))-.5)*.3;
      float w=uKind<.5?.84:uKind<1.5?.66:.7; vec3 c=mix(uC*uC*.22,uC*.75,cut(.32,d)); c=mix(c,min(uC*1.3+.12,vec3(1.)),cut((w+.32)*.5,d)); c=mix(c,vec3(1.),cut(w,d)); gl_FragColor=vec4(c,min(1.,uPow));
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
    this.pool = Array.from({ length: 34 }, () => { const u = { uC: { value: new THREE.Color() }, uK: { value: 0 }, uS: { value: 0 }, uTime: world.uTime };
      const mk = (geo, v, f, o = {}) => { const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ ...ADD, side: THREE.DoubleSide, uniforms: u, vertexShader: v, fragmentShader: glow(f), ...o })); m.visible = false; m.frustumCulled = false; m.renderOrder = 18; scene.add(m); return m; };
      return { t: 9, life: 1, u,
        shell: mk(sphere, `varying vec3 vN,vV,vO; void main(){ vO=position; vec4 v=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-v.xyz); gl_Position=projectionMatrix*v; }`,
          `varying vec3 vN,vV,vO; uniform vec3 uC; uniform float uK,uTime; ${NOISE_GLSL} void main(){ float f=1.-abs(dot(vN,vV)); float n=n3(vO*6.+uTime*3.); float a=(pow(f,3.5)*1.3+pow(f,1.5)*.25*smoothstep(.4,.7,n))*(1.-uK)*(1.-uK); gl_FragColor=vec4(uC*a+vec3(1.)*pow(f,14.)*(1.-uK)*.6,1.); }`),
        disc: mk(ring, `varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
          `varying vec2 vQ; uniform vec3 uC; uniform float uK,uTime; ${NOISE_GLSL} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float n=n3(vec3(cos(t)*5.,sin(t)*5.,r*4.-uTime*3.)); float a=smoothstep(.45,.92,r+n*.12)*smoothstep(1.,.93,r)*(1.-uK)*(.15+n*.75); gl_FragColor=vec4(uC*a+vec3(1.)*pow(a,5.)*.3,1.); }`),
        flash: mk(quad, BB, `varying vec2 vQ; varying float vG; uniform vec3 uC; uniform float uK; void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float s=pow(abs(sin(t*5.+1.)),14.)*.5+pow(abs(sin(t*3.)),22.)*.6; float g=exp(-r*6.)*2.+s*exp(-r*3.2)*.9; g*=smoothstep(1.,.5,r)*(1.-uK)*(1.-uK)*clamp(vG,0.,1.); gl_FragColor=vec4(uC*g+vec3(1.)*g*g*.16,1.); }`, { depthTest: true }),
        ink: mk(quad, BB, '', { fragmentShader: `varying vec2 vQ; uniform float uK; ${NOISE_GLSL} void main(){ float r=length(vQ),t=atan(vQ.y,vQ.x); float q=t*3.183,id=floor(q),w=1.-abs(fract(q)-.5)*2.,h=h3(vec3(id,uS,1.)); float e=mix(.12,.3+h*.68,w*w)*(1.-uK*uK)-r;
          float ink=smoothstep(.02,.03,e),red=smoothstep(-.035,.0,e)*(1.-ink); float a=max(ink,red)*(1.-smoothstep(.7,1.,uK)); gl_FragColor=vec4(vec3(1.,.04,.07)*red*a,a); }`.replace('uniform float uK;', 'uniform float uK,uS;') }) }; });
    this.i = 0;
  }
  // kind: 'ink' (black starburst) | 'shell' | 'disc' (on the ground) | 'ring' (faces dir) | 'flash'. Grows from r0 to r1 (r1 < r0 collapses inward).
  add(kind, pos, color, r0, r1, life, dir) {
    const s = this.pool[this.i = (this.i + 1) % this.pool.length]; for (const k of ['shell', 'disc', 'flash', 'ink']) s[k].visible = false;
    s.m = s[kind === 'ring' ? 'disc' : kind]; s.m.visible = true; s.m.position.copy(pos); s.t = 0; s.life = life; s.r0 = r0; s.r1 = r1; s.u.uC.value.copy(color); s.u.uS.value = Math.random() * 90; if (kind === 'disc') { s.m.position.y = .13; s.m.rotation.set(-Math.PI / 2, 0, 0); } else if (kind === 'ring') s.m.quaternion.setFromUnitVectors(_a.set(0, 0, 1), dir); return s;
  }
  update(dt) { for (const s of this.pool) { if (!s.m || !s.m.visible) continue; s.t += dt; const k = s.t / s.life; if (k >= 1) { s.m.visible = false; continue; } s.u.uK.value = k; s.m.scale.setScalar(s.r0 + (s.r1 - s.r0) * (s.r1 > s.r0 ? 1 - (1 - k) ** 2.6 : k * k)); } }
}

// Marks left in the ground: long gashes from slashes, and cracked, glowing craters from the big hits. They cool, then fade.
const MARKS = 48;
export class Scars {
  constructor(scene) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); g.setIndex([0, 2, 1, 0, 3, 2]); this.g = g; this.i = 0; this.list = Array.from({ length: MARKS }, () => ({ t: 1e3 }));
    const at = (n) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(MARKS * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; }; this.aP = at('iP'); this.aD = at('iD'); this.aC = at('iC');
    // iP: x, z, half length, half width. iD: direction, age, kind. iC: glow colour, seed
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -8, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 iP,iD,iC; varying vec2 vQ; varying vec4 vD,vC; varying float vL; void main(){ vQ=position.xz; vD=iD; vC=iC; vL=iP.z/iP.w; vec2 d=iD.xy, s=vec2(-d.y,d.x), w=iP.xy+d*position.x*iP.z+s*position.z*iP.w; gl_Position=projectionMatrix*viewMatrix*vec4(w.x,.055,w.y,1.); }`,
      fragmentShader: `varying vec2 vQ; varying vec4 vD,vC; varying float vL; ${NOISE_GLSL} void main(){ float t=vD.z, fade=1.-smoothstep(11.,15.,t), hot=exp(-t*.55), a=0., g=0.; float s=vC.w;
        if(vD.w<.5){ float n=n3(vec3(vQ.x*vL*2.,s,1.))-.5, w=(1.-vQ.x*vQ.x)*(.55+.5*n), y=abs(vQ.y+n*.35); a=smoothstep(w,w*.55,y)*.92; float soil=smoothstep(w*1.9,w*.8,y)*.55*n3(vec3(vQ*vec2(vL*6.,5.),s)); g=smoothstep(w*.62,w*.0,y)*hot*1.4; a=max(a,soil); if(w<=0.) discard; }
        else { float r=length(vQ); if(r>1.) discard; // straight breaks between broken plates, thinner the further they run
          vec2 q=vQ*(2.6+vL*0.)+s, ip=floor(q), fp=fract(q), mg, mr; float md=8.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 g=vec2(float(i),float(j)), o=vec2(h3(vec3(ip+g,1.)),h3(vec3(ip+g,7.))), rr=g+o-fp; float d=dot(rr,rr); if(d<md){ md=d; mr=rr; mg=g; } }
          float e=8.; for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++){ vec2 g=mg+vec2(float(i),float(j)), o=vec2(h3(vec3(ip+g,1.)),h3(vec3(ip+g,7.))), rr=g+o-fp; if(dot(mr-rr,mr-rr)>1e-5) e=min(e,dot(.5*(mr+rr),normalize(rr-mr))); }
          float run=1.-r-.22*h3(vec3(ip+mg,3.)), wd=.045*max(run,0.); float line=run<=0.?0.:smoothstep(wd,wd*.35,e+(n3(vec3(q*9.,s))-.5)*.02); float burnt=smoothstep(.34,.0,r+(n3(vec3(vQ*6.,s))-.5)*.25); a=max(line*.85,burnt*.45); g=line*hot*1.5*smoothstep(1.,.2,r)+burnt*exp(-t*2.2)*.5; fade=1.-smoothstep(4.,7.,t); }
        a*=fade; vec3 col=vec3(.030,.018,.014)*a+(vC.rgb+vec3(.35)*g*g*.5)*g*fade; if(a+g<.01) discard; gl_FragColor=vec4(col,a);
        #include <colorspace_fragment>
      }` })); this.m.frustumCulled = false; this.m.renderOrder = 1; this.m.visible = false; scene.add(this.m); }
  put(x, z, L, W, dx, dz, kind, c) { const i = this.i = (this.i + 1) % MARKS; this.list[i].t = 0; this.aP.setXYZW(i, x, z, L, W); this.aD.setXYZW(i, dx, dz, 0, kind); this.aC.setXYZW(i, c.r, c.g, c.b, Math.random() * 40); this.aP.needsUpdate = this.aC.needsUpdate = true; }
  slash(p, d, L, c) { const l = Math.hypot(d.x, d.z); if (l < .2) return; this.put(p.x, p.z, L, .05 + L * .05, d.x / l, d.z / l, 0, c); }
  crack(p, c, r) { const a = Math.random() * 6.28; this.put(p.x, p.z, r, r, Math.cos(a), Math.sin(a), 1, c); }
  update(dt) { let on = false; this.list.forEach((s, i) => { if (s.t > 15) { this.aP.setZ(i, 0); this.aP.setW(i, .0001); return; } s.t += dt; on = true; this.aD.setZ(i, s.t); }); this.m.visible = on; if (on) this.aD.needsUpdate = this.aP.needsUpdate = true; }
}

// The world goes dark for a moment around a Black Flash. One soft pulse, never a strobe.
export class Shade {
  constructor(scene) { this.k = 0; this.u = { uK: { value: 0 }, uP: { value: new V3() } };
    this.m = new THREE.Mesh(new THREE.SphereGeometry(5, 24, 16), new THREE.ShaderMaterial({ ...ADD, side: THREE.BackSide, depthTest: false, uniforms: this.u, vertexShader: `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `varying vec3 vW; uniform float uK; uniform vec3 uP; void main(){ float d=max(dot(normalize(vW-cameraPosition),normalize(uP-cameraPosition)),0.); float a=uK*.86; gl_FragColor=vec4(vec3(.5,.0,.015)*pow(d,14.)*a,a); }` })); this.m.renderOrder = 8; this.m.visible = false; this.m.frustumCulled = false; scene.add(this.m); }
  hit(p) { this.k = 1; this.u.uP.value.copy(p); }
  update(dt, cam) { this.k = Math.max(0, this.k - dt / .55); const k = this.k; this.m.visible = k > 0; this.u.uK.value = k * k * (3 - 2 * k); this.m.position.copy(cam); }
}

// ---- sound: files made by make_sfx.py, placed where they happen --------------------------------------
const ONE = ['blue_form', 'blue_grab', 'blue_throw', 'blue_end', 'red_charge', 'red_burst', 'red_fizzle', 'clash', 'dummy_hit', 'dummy_land',
  'punch_wind', 'dummy_grab', 'palm_hit', 'palm_launch', 'max_ready', 'max_push', 'max_sweep', 'max_end', 'maxred_charge', 'maxred_burst',
  'ce_on', 'ce_off', 'purple_charge', 'flick', 'purple_shot', 'purple_nuke', 'ko', 'black_flash', 'saw_cut', 'heal_bone', 'heal_flesh', 'heal_cloth', 'void_cast', 'void_break', 'slash', 'cleave', 'flesh_cut', 'rip', 'fire_lit', 'fire_smash', 'fire_shot', 'fire_boom', 'slash2', 'slash3', 'thump', 'heal_fast', 'shrine_cast', 'shrine_rise', 'heart_rip', 'world_cut', 'stretch', 'whip', 'snap', 'rubber_hit', 'giant_hit', 'drill', 'inflate', 'deflate', 'gear2', 'haki_on', 'conqueror', 'observe', 'gear4', 'squeeze', 'kong', 'bounce', 'gear5', 'chest', 'laugh', 'boing', 'star', 'cymbal', 'zap', 'thunder', 'grow', 'bajrang', 'chain', 'dark_on', 'dark_grab', 'dark_hole', 'dark_free', 'quake_on', 'quake_hit', 'quake_slam', 'wave'], LOOPS = ['dark_loop', 'quake_loop', 'drums_loop', 'squeeze_loop', 'steam_loop', 'gatling_loop', 'hawk_loop', 'shrine_loop', 'heart_beat', 'fire_loop', 'blue_gather', 'blue_pull', 'max_blue', 'ce_loop', 'purple_loop', 'saw_loop', 'void_loop'];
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
    // the space you are in: a breath of open air outside, a vast hall inside a domain
    const hall = (sec, tone, pre) => { const n = Math.floor(c.sampleRate * sec), b = c.createBuffer(2, n, c.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let y = 0; for (let i = Math.floor(pre * c.sampleRate); i < n; i++) { const t = i / n; y += (Math.random() * 2 - 1 - y) * tone * (1 - t * .7); d[i] = y * (1 - t) ** 3.2; } } return b; };
    this.wet = [[.9, .5, .012, .16], [3.2, .22, .03, 0]].map(([sec, tone, pre, v]) => { const r = c.createConvolver(), g = c.createGain(); r.buffer = hall(sec, tone, pre); g.gain.value = v; this.vol.connect(r); r.connect(g); g.connect(lim); return g; }); this.space(this.big || 0);
    for (const [n, p] of this.raw) p.then((b) => b && c.decodeAudioData(b)).then((b) => { if (b) this.buf[n] = b; }).catch((e) => console.error('sound', n, e));
  }
  space(k) { this.big = k; if (!this.wet) return; const t = this.ctx.currentTime; this.wet[0].gain.setTargetAtTime(k ? .05 : .16, t, .3); this.wet[1].gain.setTargetAtTime(k * .55, t, .3); }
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
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = rate * (gap || p ? 1 + (Math.random() - .5) * .09 : 1); g.gain.value = vol; s.connect(g); const pan = p && this._at(p); g.connect(pan || this.vol); s.start(0, from);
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
