import * as THREE from 'three';
import { world, addEnergy, NOISE_GLSL, V3, Q4, clamp, lerp, rand, randDir, smooth } from './shared.js';
import { BLUE, WHITE } from './vfx.js';

// Domain expansion, Infinite Void: the hand sign, a black sphere that swallows the field, open space, and glass breaking at the end.
export const DT = { wait: .25, sign: 1.0, grow: 1.5, hold: 20, shatter: 1.9, rest: 1.5, size: 70 };
const PALE = new THREE.Color(.72, .84, 1), VIOLET = new THREE.Color(.5, .3, 1);

const VOID = `
uniform float uTime,uR,uOpen,uBreak; uniform vec3 uC,uH,uX,uY; varying vec3 vW; ${NOISE_GLSL}
// Near-black space, one band of dark smoke, and a black hole seen face on inside its rings.
vec3 space(vec3 d){
  float c=dot(d,uH), a=acos(clamp(c,-1.,1.)); vec2 p=vec2(dot(d,uX),dot(d,uY)); float t=atan(p.y,p.x); const float R=.185;
  float fog=n3(d*2.1+vec3(uTime*.01,0.,3.)), wisp=n3(d*vec3(5.,8.,5.)+fog*2.+vec3(uTime*.02,0.,0.))*.6+n3(d*17.+fog*3.)*.4;
  float belt=exp(-pow(p.y*4.6+(fog-.5)*.7,2.)); vec3 col=vec3(.0008,.002,.006)+vec3(.002,.006,.014)*fog+vec3(.035,.085,.14)*belt*smoothstep(.3,.8,wisp)*(.35+.9*wisp);
  vec3 g=d*40., id=floor(g), f=fract(g)-.5; float h=h3(id); vec3 o=vec3(h3(id+3.1),h3(id+5.7),h3(id+9.2))*.6-.3; col+=vec3(.7,.85,1.)*smoothstep(.09,.0,length(f-o))*step(.9,h)*(.4+.3*sin(uTime+h*60.));
  if(c>0.&&a<R*4.6){ float r=a/R, w=t+1.9*log(r+.2)-uTime*.16; // r = 1 at the edge of the hole
    vec2 q=vec2(cos(w),sin(w)); float n=n3(vec3(q*2.1,r*1.5))*.55+n3(vec3(q*5.5,r*5.+3.))*.45, hair=n3(vec3(q*3.,r*15.));
    float disc=smoothstep(1.02,1.22,r)*smoothstep(2.12,1.98,r); vec3 dc=mix(vec3(.018,.06,.115),vec3(.20,.42,.60),smoothstep(.22,.55,n)); dc=mix(dc,vec3(.86,.95,1.),smoothstep(.5,.78,n*.86+hair*.2)*(.55+.45*smoothstep(1.,1.6,r))); dc*=.8+.35*sin(t*1.+2.2);
    col=mix(col,dc,disc); col+=vec3(.42,.70,.92)*(exp(-abs(r-1.05)*13.)*.75+exp(-abs(r-2.04)*24.)*.55);
    float gap=smoothstep(2.05,2.14,r)*smoothstep(2.62,2.5,r); col=mix(col,vec3(.006,.020,.045)+vec3(.05,.12,.19)*smoothstep(.45,.8,hair),gap*.85);
    col+=vec3(.30,.60,.88)*(exp(-abs(r-2.56)*22.)*.95+exp(-max(r-2.56,0.)*3.2)*step(2.56,r)*.26)*(.65+.35*sin(t*2.-uTime*.2)); col*=smoothstep(.93,1.03,r); }
  // as it opens, everything rushes outward
  if(uOpen>.03){ float s=t*32., si=floor(s), sh=h3(vec3(mod(si,201.),4.,1.)), z=fract(sh*7.+uTime*(.16+sh*.35)), rr=.55+z*z*2.6, L=.05+z*.9; col+=vec3(.85,.93,1.)*step(.5,sh)*smoothstep(.5,.1,abs(fract(s)-.5))*smoothstep(rr-L,rr,a)*step(a,rr)*uOpen*.8*sin(z*3.14159); }
  return col;
}
// Shards for when the barrier breaks: x = this piece's turn to fall, y = distance to its edge.
vec2 shard(vec3 d){ vec3 q=vec3(dot(d,vec3(.8,.36,.48)),dot(d,vec3(-.42,.9,.1)),dot(d,vec3(.3,-.24,.92)))*5.5+d.zxy*.9; vec3 f=abs(fract(q)-.5); return vec2(h3(floor(q)+2.),.5-max(f.x,max(f.y,f.z))); }`;

export class Domain {
  constructor(scene, P, hide) {
    Object.assign(this, { scene, P, hide }); this.state = null; this.t = 0; this.wait = 0; this.cool = 0; this.pressed = [false, false]; this.nope = false; this.center = new V3(); this.R = 0;
    const u = this.u = { uTime: world.uTime, uR: { value: 0 }, uOpen: { value: 0 }, uBreak: { value: 0 }, uC: { value: this.center }, uH: { value: new V3(0, .3, -1) }, uX: { value: new V3(1, 0, 0) }, uY: { value: new V3(0, 1, 0) }, uP: { value: new V3() }, uQ: { value: new V3() } };
    const V = `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
    const BREAK = `if(uBreak>0.){ vec2 s=shard(d); float k=uBreak*1.35-s.x; if(k>.12) discard; col+=vec3(.75,.88,1.)*(smoothstep(.045,.0,s.y)*smoothstep(0.,.12,uBreak)*1.3+smoothstep(-.08,.12,k)*.8); }`;
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40), new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: u, vertexShader: V, fragmentShader: `${VOID} void main(){ vec3 d=normalize(vW-cameraPosition), col;
      if(gl_FrontFacing){ vec3 n=normalize(vW-uC); float r=1.-abs(dot(n,d)); col=space(d)*.25+vec3(.6,.8,1.)*(pow(r,5.)*1.6+smoothstep(.72,.8,n3(n*7.+vec3(0.,uTime*2.,0.)))*.25); } // from outside: a black ball with a bright rim
      else { col=space(d); col+=vec3(.7,.85,1.)*exp(-uR*.35)*.22; } ${BREAK}
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }` }));
    // Under your feet
    this.floor = new THREE.Mesh(new THREE.CircleGeometry(1, 96).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: { ...u, uLP: world.uLP, uLC: world.uLC }, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6, vertexShader: V, fragmentShader: `uniform vec3 uP,uQ; uniform vec4 uLP[4]; uniform vec3 uLC[4]; ${VOID}
      float rip(vec3 c,float s){ float r=length(vW.xz-c.xz); return sin(r*9.-uTime*3.2+s)*exp(-r*.55)*smoothstep(.0,.35,r); }
      void main(){ vec3 v=normalize(vW-cameraPosition); float a=rip(uP,0.),b=rip(uQ,2.); // no ground to see, only faint ripples where someone stands
        vec3 col=space(v); col+=vec3(.25,.5,.75)*(smoothstep(.6,1.,a*2.4)+smoothstep(.6,1.,b*2.4))*.16;
        for(int i=0;i<4;i++){ float q=clamp(1.-length(uLP[i].xyz-vW)/max(uLP[i].w,.001),0.,1.); col+=uLC[i]*q*q*.35; }
        float edge=uR-length(vW-uC); if(edge<0.) discard; col+=vec3(.7,.88,1.)*exp(-edge*5.)*smoothstep(66.,50.,uR); vec3 d=normalize(vec3(v.x,-abs(v.y)-.02,v.z)); ${BREAK}
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }` }));
    this.ink(); this.floor.position.y = .008; this.dome.renderOrder = -9; this.floor.renderOrder = -8; for (const m of [this.dome, this.floor]) { m.visible = false; m.frustumCulled = false; scene.add(m); }
  }
  // Ink thrown across space: white all around, black over the ring. Flat blobs that run into each other, streaked away from the hole.
  ink() {
    let seed = 11; const rn = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const v = seed / 2147483647; return b === undefined ? v * a : a + v * (b - a); };
    const pos = [], at = [], kind = [], idx = [], glow = [], gat = [], guv = [], gi = [];
    const blob = (O, X, Y, x, y, r, k, late) => { const N = r > .3 ? 30 : 13, b = pos.length / 3, p1 = rn(6.28), p2 = rn(6.28), rough = r > .3 ? .035 : 0, put = (px, py) => { const q = O.p.clone().addScaledVector(X, px).addScaledVector(Y, py); pos.push(q.x, q.y, q.z); at.push(O.p.x, O.p.y, O.p.z, late); kind.push(k); }; put(x, y); for (let n = 0; n < N; n++) { const a = n / N * 6.28318, q = r * (1 + rough * Math.sin(a * 5 + p1) + rough * .8 * Math.sin(a * 9 + p2)); put(x + Math.cos(a) * q, y + Math.sin(a) * q); } for (let n = 0; n < N; n++) idx.push(b, b + 1 + n, b + 1 + (n + 1) % N); };
    // th = angle round the hole, off = angle away from it, size in metres at the distance it hangs
    const splat = (th, off, dist, size, long, k, late, shine) => { const sz = size, z = new V3(0, 0, 1), dir = new V3(Math.sin(off) * Math.cos(th), Math.sin(off) * Math.sin(th), Math.cos(off)), X = new V3(Math.cos(off) * Math.cos(th), Math.cos(off) * Math.sin(th), -Math.sin(off)), Y = new V3().crossVectors(dir, X), O = { p: dir.clone().multiplyScalar(dist) };
      const spin = rn(-.5, .5), ca = Math.cos(spin), sa = Math.sin(spin), X1 = X.clone().multiplyScalar(ca).addScaledVector(Y, sa), Y1 = Y.clone().multiplyScalar(ca).addScaledVector(X, -sa); X.copy(X1); Y.copy(Y1); const n = 13 + Math.round(long * 9);
      for (let i = 0; i < n; i++) { const u = i / (n - 1) - .5; blob(O, X, Y, u * long * sz * 2.4 + rn(-.25, .25) * sz, rn(-.62, .62) * sz * (1.15 - Math.abs(u)), sz * (i % 3 ? rn(.13, .34) : rn(.36, .56)) * (1.15 - Math.abs(u) * .7), k, late); }
      for (let i = 0; i < 6; i++) blob(O, X, Y, rn(-.6, .6) * (long + .6) * sz * 2, rn(-.95, .95) * sz, sz * rn(.09, .2), k, late); // big stray drops
      for (let i = 0; i < 30; i++) { const a = rn(6.28), q = sz * (long + .5) * rn(.9, 2.1), x = Math.cos(a) * q, y = Math.sin(a) * q * .75, r = sz * rn(.015, .055); blob(O, X, Y, x, y, r, k, late); if (rn() < .55) { const l = Math.hypot(x, y); for (let m = 1; m < 5; m++) blob(O, X, Y, x + x / l * r * m * .9, y + y / l * r * m * .9, r * (1 - m * .17), k, late); } }
      for (let i = 0; i < shine; i++) { const x = rn(-.5, .5) * long * sz * 2.2, y = rn(-.3, .3) * sz, r = sz * rn(1.2, 1.9), b = glow.length / 3; for (const [a, c] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const q = O.p.clone().multiplyScalar(.985).addScaledVector(X, x + a * r).addScaledVector(Y, y + c * r); glow.push(q.x, q.y, q.z); gat.push(O.p.x, O.p.y, O.p.z, late); guv.push(a, c); } gi.push(b, b + 1, b + 2, b, b + 2, b + 3); } };
    // framing the view, like the picture: heavy on the left, a long streak from upper right, one low on the right
    splat(2.75, .98, 24, 3.6, .7, 0, .05, 1); splat(3.35, .93, 23, 3.4, .75, 0, .16, 2); splat(3.95, 1.0, 22, 2.2, .7, 0, .3, 0); splat(.42, .92, 24, 3.1, 1.7, 0, .0, 2); splat(.3, 1.22, 25, 3.6, .8, 0, .1, 1); splat(5.55, .8, 21, 2.5, 1.4, 0, .22, 2); splat(2.35, 1.12, 24, 1.5, .4, 0, .34, 0); splat(4.9, .95, 22, 2.2, 1.0, 0, .4, 1);
    for (let i = 0; i < 17; i++) splat(rn(6.28), rn(1.35, 2.95), rn(20, 30), rn(1.4, 3.6), rn(.3, 1.5), 0, rn(.6), rn() < .5 ? 1 : 0); // and all around
    splat(2.7, .31, 30, 1.5, .55, 1, .35, 0); splat(5.7, .335, 30, 1.6, .6, 1, .45, 0); splat(3.35, .33, 30, .7, .3, 1, .5, 0); splat(5.2, .44, 30, .65, .3, 1, .55, 0);
    const V = (x) => `attribute vec4 at; uniform float uInk,uTime; varying float vK; ${x} float g_=clamp((uInk-at.w)/.16,0.,1.); g_=g_*(2.-g_)*(1.+.12*sin(min(1.,(uInk-at.w)/.4)*3.14159)*step(at.w,uInk)); vec3 p=at.xyz+(position-at.xyz)*g_; p*=1.+.012*sin(uTime*.35+at.x*3.); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`, F = (n, a, k) => new THREE.Float32BufferAttribute(a, k), u = { uInk: { value: 0 }, uTime: world.uTime }; this.uInk = u.uInk; this.inkG = new THREE.Group(); this.inkG.visible = false; this.scene.add(this.inkG);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', F(0, pos, 3)); g.setAttribute('at', F(0, at, 4)); g.setAttribute('kind', F(0, kind, 1)); g.setIndex(idx); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: u, vertexShader: V('attribute float kind; void main(){ vK=kind;'), fragmentShader: `varying float vK; void main(){ gl_FragColor=vec4(vK>.5?vec3(.003,.005,.01):vec3(.90,.905,.915),1.); }` })); m.renderOrder = -7;
    const gg = new THREE.BufferGeometry(); gg.setAttribute('position', F(0, glow, 3)); gg.setAttribute('at', F(0, gat, 4)); gg.setAttribute('q', F(0, guv, 2)); gg.setIndex(gi); const h = new THREE.Mesh(gg, new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: u, vertexShader: V('attribute vec2 q; varying vec2 vQ; void main(){ vK=0.; vQ=q;'), fragmentShader: `varying vec2 vQ; void main(){ float r=length(vQ); gl_FragColor=vec4(vec3(.82,.93,1.),pow(max(0.,1.-r),2.2)*.9); }` })); h.renderOrder = -6; for (const x of [m, h]) { x.frustumCulled = false; this.inkG.add(x); }
  }
  get on() { return this.state !== null; }
  get inside() { return this.state === 'open'; }

  // B on its own. With Y it means regrowth, so B waits a moment to see whether Y follows.
  input(dt, hands) {
    const y = hands[0].face2 > .5, b = hands[1].face2 > .5, new_ = b && !this.pressed[1]; this.cool -= dt; this.pressed = [y, b];
    if (!b && !y) this.nope = false; if (y) { this.nope = true; this.wait = 0; }
    if (new_ && !this.nope) this.wait = DT.wait; if (this.wait > 0 && (this.wait -= dt) <= 0) { this.wait = 0; this.press(hands); }
  }
  press(hands) {
    const P = this.P; if (this.state === 'open' && this.t > .6) { this.close(); return; } if (this.on || this.cool > 0) return;
    if (!P.ce) { P.needCE(); return; } if (hands[1].gone) { P.hud.hint('Heal your hand first: B + Y'); return; } if (P.purple.busy) return;
    const { sound } = P.fx; this.state = 'sign'; this.t = 0; this.snd = sound.play('void_cast', { vol: 1.7 }); P.say('domain-sign'); P.hud.hint('Domain Expansion');
  }
  // Runs after the normal hand poses are chosen.
  pose(hands) { if (this.state === 'sign' || (this.state === 'grow' && this.t < .8)) { if (!hands[1].gone) { hands[1].pose = 'cross'; hands[1].charge = this.state === 'sign' ? clamp(this.t / DT.sign) * .5 : 0; } } }
  get casting() { return this.state === 'sign' || this.state === 'grow'; }
  close() { const P = this.P; if (this.state !== 'open' && this.state !== 'grow') return; this.state = 'break'; this.t = 0; this.show(true); P.fx.sound.play('void_break', { vol: 1.7 }); P.both(.8, 400); P.say('domain-breaks'); }
  stop() { if (!this.on) return; this.P.fx.sound.space(0); this.state = null; this.R = 0; this.dome.visible = this.floor.visible = this.inkG.visible = false; this.floor.material.depthWrite = true; for (const q of this.P.foes) q.frozen = false; world.uVoid.value.set(0, 0, 0, 0); this.show(true); }
  show(v) { if (this.shown === v) return; this.shown = v; for (const g of this.hide) g.visible = v; }

  update(dt) {
    const P = this.P, { parts, arcs, shocks, sound } = P.fx, D = P.dummy, u = this.u; let loop = 0; if (!this.on) { sound.loop('void_loop', 0, P.headP); return; } this.t += dt; const t = this.t, tip = P.avatar.tip[1];
    if (!P.ce) { if (this.state === 'sign') { this.state = null; if (this.snd) this.snd.stop(.2); P.say('domain-cancelled'); return; } if (this.state !== 'break') { this.close(); return; } }
    if (this.state === 'sign') { // the world leans in toward two crossed fingers
      const k = clamp(t / DT.sign); addEnergy(tip, PALE, .12 + k * .3, 1.5 + k * 3, k * 2.4); P.out.lift = Math.max(P.out.lift, k); P.out.flutter = 1; P.both(.1 + k * .5, 20);
      if (P.beat) { parts.inflow(tip, .3, 1 + k * 2.5, Math.random() < .5 ? PALE : VIOLET, 2 + Math.floor(k * 6), 14, .006); if (Math.random() < k * .5) arcs.add(tip, tip.clone().addScaledVector(randDir(), rand(.1, .35)), PALE, .004, .1, .3); }
      if (k >= 1) { this.P.fx.sound.space(1); this.state = 'grow'; this.t = 0; this.R = .05; this.center.copy(P.headP).setY(P.headP.y * .75); const f = P.flat; u.uH.value.set(f.x, .3, f.z).normalize(); u.uX.value.set(-f.z, 0, f.x); u.uY.value.crossVectors(u.uX.value, u.uH.value).normalize(); u.uBreak.value = 0; this.caught = false; this.dome.visible = this.floor.visible = true; shocks.add('flash', tip, WHITE, .1, .7, .3); P.both(1, 500); P.say('domain-grows'); P.hud.hint('Infinite Void'); }
    }
    if (this.state === 'grow') { const k = clamp(t / DT.grow); this.R = .15 + DT.size * k ** 3.4; u.uOpen.value = 1; P.out.flutter = 1; if (k >= 1) { this.state = 'open'; this.t = 0; this.show(false); this.floor.material.depthWrite = false; this.inkG.visible = true; this.inkG.matrixAutoUpdate = false; this.inkG.matrix.makeBasis(u.uX.value, u.uY.value, u.uH.value).setPosition(this.center); P.say('domain-open'); } }
    if (this.state === 'open') { loop = .75; this.R = DT.size; this.uInk.value = t * .85; u.uOpen.value = Math.exp(-t * .9); if (t > DT.hold) { this.close(); return; } }
    if (this.state === 'break') { const k = clamp(t / DT.shatter); u.uBreak.value = Math.max(.001, k); this.floor.material.depthWrite = true; this.uInk.value = Math.min(this.uInk.value, Math.max(0, .75 * (1 - k * 3.5))); this.inkG.visible = this.uInk.value > 0; loop = .5 * (1 - k); if (k > .45 && P.foes.some((q) => q.frozen)) this.free(); if (k >= 1) { this.stop(); this.cool = DT.rest; P.say('domain-over'); return; } }
    u.uR.value = this.R; this.dome.position.copy(this.center); this.dome.scale.setScalar(Math.max(.001, this.R)); this.floor.position.x = this.center.x; this.floor.position.z = this.center.z; this.floor.scale.set(Math.max(.001, this.R), 1, Math.max(.001, this.R)); u.uP.value.copy(P.avatar.hips); u.uQ.value.copy(D.center);
    const br = this.state === 'break' ? smooth(.35, 1, t / DT.shatter) : 0; if (this.state === 'grow' || this.state === 'open' || this.state === 'break') world.uVoid.value.set(this.center.x, this.center.z, this.R, 1 - br);
    // Whoever is inside knows everything at once and cannot move.
    P.each((D) => { if (!D.frozen && !D.gone && this.R > 0 && (this.state === 'grow' || this.state === 'open') && D.center.distanceTo(this.center) < this.R) { this.caught = true; D.frozen = true; D.flash(WHITE, 1); P.say('dummy-frozen'); }
    if (D.frozen && !D.gone && P.beat) { const h = D.p[0]; if (Math.random() < .55) { const a = randDir().multiplyScalar(rand(1.2, 3.2)).add(h); if (a.y < .1) a.y = .1; parts.add({ p: a, v: h.clone().sub(a).multiplyScalar(1.7), c: Math.random() < .6 ? WHITE : PALE, s: rand(.004, .009), life: .55, st: .13, a: .8 }); } if (Math.random() < .05) arcs.add(h, h.clone().addScaledVector(randDir(), rand(.2, .4)), PALE, .004, .12, .35); D.flash(PALE, .22 + .12 * Math.sin(world.uTime.value * 5)); } });
    sound.loop('void_loop', loop, P.headP);
  }
  free() { for (const D of this.P.foes) { if (!D.frozen) continue; D.frozen = false; if (!D.gone && !D.dead) D.knock(); } this.P.say('dummy-free'); }
}
