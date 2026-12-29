import * as THREE from 'three';
import { world, addEnergy, NOISE_GLSL, V3, Q4, clamp, lerp, rand, randDir, smooth } from './shared.js';
import { BLUE, WHITE } from './vfx.js';

// Domain expansion, Infinite Void: the hand sign, a black sphere that swallows the field, open space, and glass breaking at the end.
export const DT = { wait: .25, sign: 1.0, grow: 1.5, hold: 20, shatter: 1.9, rest: 1.5, size: 70 };
const PALE = new THREE.Color(.72, .84, 1), VIOLET = new THREE.Color(.5, .3, 1);

const VOID = `
uniform float uTime,uR,uOpen,uBreak; uniform vec3 uC,uH,uX,uY; varying vec3 vW; ${NOISE_GLSL}
// What an endless sky looks like in one direction.
vec3 space(vec3 d){
  float c=dot(d,uH), a=acos(clamp(c,-1.,1.)); vec2 p=vec2(dot(d,uX),dot(d,uY)); float t=atan(p.y,p.x);
  // clouds of colour winding slowly round the hole
  float w=t+1.6*log(a+.12)-uTime*.05; vec3 q=vec3(cos(w)*a*1.7,sin(w)*a*1.7,a*1.1+uTime*.012);
  float n=n3(q*1.7+7.)*.6+n3(q*4.3)*.4, m=n3(q*2.3+31.), k=smoothstep(.42,.78,n);
  vec3 col=vec3(.004,.006,.02)+mix(vec3(.03,.10,.42),vec3(.26,.07,.46),smoothstep(.3,.7,m))*k*.8+vec3(.45,.62,1.)*pow(k,5.)*.35;
  // stars
  vec3 g=d*46., id=floor(g), f=fract(g)-.5; float h=h3(id); vec3 o=vec3(h3(id+3.1),h3(id+5.7),h3(id+9.2))*.6-.3;
  col+=mix(vec3(.6,.75,1.),vec3(1.),h)*smoothstep(.13,.0,length(f-o))*step(.80,h)*(.55+.45*sin(uTime*(1.+h*3.)+h*60.))*1.5;
  // the hole: dead black, a hard white ring, and light smeared across the front of it
  float R0=.27, ring=exp(-abs(a-R0)*85.)*1.8+exp(-max(a-R0,0.)*9.)*.42*(.65+.5*n3(vec3(cos(w*2.)*2.,sin(w*2.)*2.,a*16.-uTime*.35)));
  col=mix(vec3(0.),col,smoothstep(R0-.012,R0+.012,a)); col+=vec3(.80,.90,1.)*ring*step(R0-.03,a)*step(0.,c);
  vec2 e=vec2(p.x,p.y*7.5+p.x*.55); float el=length(e); float band=smoothstep(.24,.34,el)*smoothstep(1.05,.4,el)*step(0.,c)*(.35+.8*n3(vec3(el*17.,cos(t-uTime*.4)*1.5,sin(t-uTime*.4)*1.5+4.)));
  col+=mix(vec3(.45,.6,1.),vec3(1.),band)*band*1.15;
  // lines of light racing outward: hard as it opens, faint afterwards
  float s=t*32., si=floor(s), sh=h3(vec3(si,4.,1.)), z=fract(sh*7.+uTime*(.16+sh*.35)), rr=.35+z*z*2.6, L=.05+z*(.3+uOpen*.9);
  col+=vec3(.8,.9,1.)*step(.62-uOpen*.4,sh)*smoothstep(.5,.1,abs(fract(s)-.5))*smoothstep(rr-L,rr,a)*step(a,rr)*(.10+uOpen*1.1)*sin(z*3.14159);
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
    // Under your feet, still black water that mirrors the sky
    this.floor = new THREE.Mesh(new THREE.CircleGeometry(1, 96).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: { ...u, uLP: world.uLP, uLC: world.uLC }, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6, vertexShader: V, fragmentShader: `uniform vec3 uP,uQ; uniform vec4 uLP[4]; uniform vec3 uLC[4]; ${VOID}
      float rip(vec3 c,float s){ float r=length(vW.xz-c.xz); return sin(r*9.-uTime*3.2+s)*exp(-r*.55)*smoothstep(.0,.35,r); }
      void main(){ vec3 v=normalize(vW-cameraPosition); float a=rip(uP,0.),b=rip(uQ,2.); vec3 r=normalize(vec3(v.x,-v.y,v.z)+vec3(normalize(vW.xz-uP.xz+.001)*a+normalize(vW.xz-uQ.xz+.001)*b,0.).xzy*.07);
        float fr=pow(1.-abs(v.y),3.); vec3 col=space(r)*(.16+.84*fr); col+=vec3(.35,.55,1.)*(smoothstep(.72,1.,a*2.2)+smoothstep(.72,1.,b*2.2))*.22;
        for(int i=0;i<4;i++){ float q=clamp(1.-length(uLP[i].xyz-vW)/max(uLP[i].w,.001),0.,1.); col+=uLC[i]*q*q*.35; }
        float edge=uR-length(vW-uC); if(edge<0.) discard; col+=vec3(.7,.88,1.)*exp(-edge*5.); vec3 d=normalize(vec3(v.x,-abs(v.y)-.02,v.z)); ${BREAK}
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }` }));
    this.floor.position.y = .008; this.dome.renderOrder = -9; for (const m of [this.dome, this.floor]) { m.visible = false; m.frustumCulled = false; scene.add(m); }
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
  stop() { if (!this.on) return; this.state = null; this.R = 0; this.dome.visible = this.floor.visible = false; this.P.dummy.frozen = false; world.uVoid.value.set(0, 0, 0, 0); this.show(true); }
  show(v) { if (this.shown === v) return; this.shown = v; for (const g of this.hide) g.visible = v; }

  update(dt) {
    const P = this.P, { parts, arcs, shocks, sound } = P.fx, D = P.dummy, u = this.u; let loop = 0; if (!this.on) { sound.loop('void_loop', 0, P.headP); return; } this.t += dt; const t = this.t, tip = P.avatar.tip[1];
    if (!P.ce) { if (this.state === 'sign') { this.state = null; if (this.snd) this.snd.stop(.2); P.say('domain-cancelled'); return; } if (this.state !== 'break') { this.close(); return; } }
    if (this.state === 'sign') { // the world leans in toward two crossed fingers
      const k = clamp(t / DT.sign); addEnergy(tip, PALE, .12 + k * .3, 1.5 + k * 3, k * 2.4); P.out.lift = Math.max(P.out.lift, k); P.out.flutter = 1; P.both(.1 + k * .5, 20);
      if (P.beat) { parts.inflow(tip, .3, 1 + k * 2.5, Math.random() < .5 ? PALE : VIOLET, 2 + Math.floor(k * 6), 14, .006); if (Math.random() < k * .5) arcs.add(tip, tip.clone().addScaledVector(randDir(), rand(.1, .35)), PALE, .004, .1, .3); }
      if (k >= 1) { this.state = 'grow'; this.t = 0; this.R = .05; this.center.copy(P.headP).setY(P.headP.y * .75); const f = P.flat; u.uH.value.set(f.x, .42, f.z).normalize(); u.uX.value.set(-f.z, 0, f.x); u.uY.value.crossVectors(u.uX.value, u.uH.value).normalize(); u.uBreak.value = 0; this.caught = false; this.dome.visible = this.floor.visible = true; shocks.add('flash', tip, WHITE, .1, .7, .3); P.both(1, 500); P.say('domain-grows'); P.hud.hint('Infinite Void'); }
    }
    if (this.state === 'grow') { const k = clamp(t / DT.grow); this.R = .15 + DT.size * k ** 3.4; u.uOpen.value = 1; P.out.flutter = 1; if (k >= 1) { this.state = 'open'; this.t = 0; this.show(false); P.say('domain-open'); } }
    if (this.state === 'open') { loop = .75; this.R = DT.size; u.uOpen.value = Math.exp(-t * .9); if (t > DT.hold) { this.close(); return; } }
    if (this.state === 'break') { const k = clamp(t / DT.shatter); u.uBreak.value = Math.max(.001, k); loop = .5 * (1 - k); if (D.frozen && k > .45) this.free(); if (k >= 1) { this.stop(); this.cool = DT.rest; P.say('domain-over'); return; } }
    u.uR.value = this.R; this.dome.position.copy(this.center); this.dome.scale.setScalar(Math.max(.001, this.R)); this.floor.position.x = this.center.x; this.floor.position.z = this.center.z; this.floor.scale.set(Math.max(.001, this.R), 1, Math.max(.001, this.R)); u.uP.value.copy(P.avatar.hips); u.uQ.value.copy(D.center);
    const br = this.state === 'break' ? smooth(.35, 1, t / DT.shatter) : 0; if (this.state === 'grow' || this.state === 'open' || this.state === 'break') world.uVoid.value.set(this.center.x, this.center.z, this.R, 1 - br);
    // Whoever is inside knows everything at once and cannot move.
    if (!this.caught && this.R > 0 && this.state !== 'sign' && D.center.distanceTo(this.center) < this.R) { this.caught = true; D.frozen = true; D.flash(WHITE, 1); P.say('dummy-frozen'); }
    if (D.frozen && !D.gone && P.beat) { const h = D.p[0]; if (Math.random() < .55) { const a = randDir().multiplyScalar(rand(1.2, 3.2)).add(h); if (a.y < .1) a.y = .1; parts.add({ p: a, v: h.clone().sub(a).multiplyScalar(1.7), c: Math.random() < .6 ? WHITE : PALE, s: rand(.004, .009), life: .55, st: .13, a: .8 }); } if (Math.random() < .05) arcs.add(h, h.clone().addScaledVector(randDir(), rand(.2, .4)), PALE, .004, .12, .35); D.flash(PALE, .22 + .12 * Math.sin(world.uTime.value * 5)); }
    sound.loop('void_loop', loop, P.headP);
  }
  free() { const D = this.P.dummy; D.frozen = false; if (!D.gone && !D.dead) D.knock(); this.P.say('dummy-free'); }
}
