import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { world, addEnergy, NOISE_GLSL, V3, clamp, lerp, rand, randDir, smooth } from './shared.js';
import { RED, WHITE, FIRE } from './vfx.js';

// Domain expansion, Malevolent Shrine: joined hands, a red sky, black water, the shrine rising out of it, and slashes that never stop.
export const SH = { together: .2, settle: .3, sign: 1.3, grow: 1.4, rise: 2.6, hold: 26, end: 2.0, rest: 1.5, size: 70, away: 21, rate: 58, hurt: 24, lop: .8 };
const BLOOD = new THREE.Color(1, .08, .06), TEAL = new THREE.Color(.22, .62, .60), SPRAY = new THREE.Color(.62, .30, .32), RING = 10;
const V = `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
const SKY = `uniform float uTime,uR,uBreak; uniform vec3 uC,uH,uX; varying vec3 vW; ${NOISE_GLSL}
// Heavy red cloud over a black horizon, brightest behind the shrine.
vec3 sky(vec3 d,float q){ float y=max(d.y,0.); float a=dot(d,uH), b=dot(d,uX); vec2 p=vec2(b,a)/(.22+y*.9); vec3 s=vec3(p*1.15,uTime*.035); s.x+=uTime*.05;
  float n=n3(s)*.55; if(q>.5) n+=n3(s*2.3+vec3(4.,uTime*.03,1.))*.26+n3(s*5.1+7.)*.13+(n3(s*13.+2.)-.5)*.13+.03; else n+=.22;
  float front=.5+.5*a, belt=exp(-pow((y-.20-.10*front)*3.4,2.)); vec3 c=mix(vec3(.045,.004,.008),vec3(.38,.020,.032),smoothstep(.38,.64,n)*(.35+.65*belt)); c+=vec3(.66,.13,.14)*smoothstep(.53,.76,n)*belt*(.30+.70*front); c*=mix(.35,1.,smoothstep(.95,.40,y)); c=mix(vec3(.020,.003,.006),c,smoothstep(-.01,.13,y+n*.05));
  return c+vec3(1.,.16,.10)*pow(max(a,0.),18.)*exp(-y*5.)*.16; }
vec2 shard(vec3 d){ vec3 q=vec3(dot(d,vec3(.8,.36,.48)),dot(d,vec3(-.42,.9,.1)),dot(d,vec3(.3,-.24,.92)))*5.5+d.zxy*.9; vec3 f=abs(fract(q)-.5); return vec2(h3(floor(q)+2.),.5-max(f.x,max(f.y,f.z))); }`;
const BREAK = `if(uBreak>0.){ vec2 s=shard(d); float k=uBreak*1.35-s.x; if(k>.12) discard; col+=vec3(1.,.35,.28)*(smoothstep(.045,.0,s.y)*smoothstep(0.,.12,uBreak)*1.3+smoothstep(-.08,.12,k)*.8); }`;

export class Shrine {
  constructor(scene, P, hide) {
    Object.assign(this, { scene, P, hide }); this.state = null; this.t = 0; this.wait = 0; this.cool = 0; this.apart = true; this.R = 0; this.center = new V3(); this.nth = 0; this.big = 0; this.lopT = 0; this.hitT = 0; this.lamps = [];
    const u = this.u = { uTime: world.uTime, uR: { value: 0 }, uBreak: { value: 0 }, uOpen: { value: 0 }, uC: { value: this.center }, uH: { value: new V3(0, 0, -1) }, uX: { value: new V3(1, 0, 0) }, uP: { value: new V3() }, uQ: { value: [new V3(), new V3()] }, uL: { value: [new V3(), new V3()] }, uRing: { value: Array.from({ length: RING }, () => new THREE.Vector4(0, 0, 9, 0)) }, uLit: { value: 0 }, uMir: { value: 0 } };
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40), new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: u, vertexShader: V, fragmentShader: `${SKY} void main(){ vec3 d=normalize(vW-cameraPosition), col;
      if(gl_FrontFacing){ vec3 n=normalize(vW-uC); float r=1.-abs(dot(n,d)); col=sky(n,1.)*.6+vec3(1.,.12,.08)*(pow(r,4.)*1.5+smoothstep(.70,.8,n3(n*vec3(5.,16.,5.)+vec3(0.,uTime*2.,0.)))*.35); }
      else { col=sky(d,1.); col+=vec3(1.,.15,.1)*exp(-uR*.35)*.25; } ${BREAK} gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }` }));
    // black water: ripples, the red sky in it, the lamps in long streaks
    this.water = new THREE.Mesh(new THREE.CircleGeometry(1, 96).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: { ...u, uLP: world.uLP, uLC: world.uLC }, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6, vertexShader: V, fragmentShader: `uniform vec3 uP,uQ[2],uL[2]; uniform vec4 uRing[${RING}],uLP[4]; uniform vec3 uLC[4]; uniform float uOpen,uLit; ${SKY}
      vec2 rip(vec2 c,float f,float sp,float fall){ vec2 e=vW.xz-c; float r=length(e)+.001; return e/r*cos(r*f-uTime*sp)*exp(-r*fall); }
      void main(){ vec3 v=vW-cameraPosition; float far=length(v); v/=far; float edge=uR-length(vW-uC); if(edge<0.) discard; float calm=1./(1.+far*.09);
        vec2 q=vW.xz; float e=.09, a=n3(vec3(q*1.6,uTime*.55)); vec2 g=vec2(n3(vec3(q.x*1.6+e,q.y*1.6,uTime*.55))-a,n3(vec3(q.x*1.6,q.y*1.6+e,uTime*.55))-a)*2.4; if(far<16.){ float b=n3(vec3(q*4.6+3.,uTime*.9)); g+=vec2(n3(vec3(q.x*4.6+3.+e,q.y*4.6+3.,uTime*.9))-b,n3(vec3(q.x*4.6+3.,q.y*4.6+3.+e,uTime*.9))-b)*1.1*calm*smoothstep(16.,11.,far); }
        g+=(rip(uP.xz,11.,4.,1.1)+rip(uQ[0].xz,11.,4.,1.1)+rip(uQ[1].xz,11.,4.,1.1))*.09; float foam=0.;
        for(int i=0;i<${RING};i++){ vec4 k=uRing[i]; if(k.z>1.4) continue; vec2 d=q-k.xy; float r=length(d)+.001, w=r-k.z*3.4*k.w; float s=exp(-w*w*26.)*(1.-k.z/1.4); g+=d/r*s*.5*sign(w); foam+=s*(1.-k.z/1.4)*step(k.z*.3,r); }
        vec3 n=normalize(vec3(-g.x,1.,-g.y)), r=reflect(v,n); r.y=abs(r.y)+.02; float f=.05+.95*pow(1.-max(dot(-v,n),0.),4.); vec3 d=normalize(vec3(v.x,-abs(v.y)-.02,v.z));
        vec3 col=vec3(.006,.002,.004)+sky(r,0.)*(.055+f*.42); for(int i=0;i<2;i++){ vec3 l=normalize(uL[i]-vW), h=normalize(l-v); col+=vec3(1.,.42,.10)*pow(max(dot(n,h),0.),420.)*2.6*uLit; col+=vec3(1.,.32,.08)*uLit*.35/(1.+dot(uL[i]-vW,uL[i]-vW)*.35); }
        col+=vec3(.80,.38,.38)*foam*.55; float ce=length(q-uC.xz); if(ce>8.) col+=vec3(.0,.10,.085)*smoothstep(.6,.85,n3(vec3(q*.35,3.)))*smoothstep(8.,18.,ce)*(1.-f); for(int i=0;i<4;i++){ float k=clamp(1.-length(uLP[i].xyz-vW)/max(uLP[i].w,.001),0.,1.); col+=uLC[i]*k*k*(.25+.8*max(g.x+g.y,0.)); }
        col+=vec3(1.,.2,.12)*exp(-edge*5.)*smoothstep(66.,50.,uR); ${BREAK} gl_FragColor=vec4(col,mix(1.,mix(.55,.93,f),uOpen));
        #include <colorspace_fragment>
      }` })); this.water.position.y = .01; this.water.renderOrder = 2;
    this.dome.renderOrder = -9; this.g = new THREE.Group(); this.mir = new THREE.Group(); for (const m of [this.dome, this.water, this.g, this.mir]) { m.visible = false; m.frustumCulled = false; scene.add(m); }
    this.mats = []; this.rocks(); this.lanterns(); this.load();
  }
  // Everything solid in here shares one wet, red-lit material; a mirrored copy hangs under the water.
  mat(map, gloss, tint = [1, 1, 1], kind = 0) {
    return [0, 1].map((mir) => new THREE.ShaderMaterial({ side: mir || kind === 2 ? THREE.DoubleSide : THREE.FrontSide, defines: { ...(map ? { MAP: 1 } : {}), ...(mir ? { MIR: 1 } : {}) }, uniforms: { ...this.u, map: { value: map }, uTint: { value: new V3(...tint) }, uGloss: { value: gloss }, uLP: world.uLP, uLC: world.uLC },
      vertexShader: `varying vec2 vUv; varying vec3 vN,vP3; varying float vY; uniform float uTime; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vY=w.y;
        #ifdef MIR
        w.x+=sin(w.y*5.+uTime*2.3)*.05*min(2.,-w.y); w.z+=sin(w.y*7.-uTime*1.7)*.04*min(2.,-w.y);
        #endif
        vP3=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `varying vec2 vUv; varying vec3 vN,vP3; varying float vY; uniform sampler2D map; uniform vec3 uTint,uH,uL[2],uLC[4]; uniform vec4 uLP[4]; uniform float uGloss,uLit,uTime; ${NOISE_GLSL} void main(){
        #ifdef MIR
        if(vY>.05) discard;
        #else
        if(vY<-.15) discard;
        #endif
        vec3 n=normalize(vN), v=normalize(cameraPosition-vP3); if(dot(n,v)<0.) n=-n; vec3 c=uTint; float mouth=0.;
        #ifdef MAP
        vec3 tx=texture2D(map,vUv).rgb; c*=tx; mouth=smoothstep(.012,.05,min(tx.g,tx.b)-tx.r)*smoothstep(7.6,7.0,vY); c=mix(c,vec3(.05,.004,.006),mouth);
        #else
        float k=n3(vP3*2.3)*.6+n3(vP3*7.)*.4; c*=.45+k*.9;
        #endif
        c=pow(c,vec3(1.25)); vec3 back=normalize(uH+vec3(0.,.55,0.)), key=normalize(vec3(0.,.75,0.)-uH*.9); float up=.5+.5*n.y;
        vec3 l=vec3(.10,.035,.045)+vec3(.22,.035,.045)*up+vec3(.40,.33,.36)*smoothstep(-.05,.75,dot(n,key)); vec3 o=c*l; o+=c*vec3(1.1,.12,.10)*smoothstep(.1,.9,dot(n,back))*.8;
        for(int i=0;i<2;i++){ vec3 d=uL[i]-vP3; float q=length(d); d/=q; float f=1./(1.+q*q*.22); o+=c*vec3(1.6,.62,.16)*max(dot(n,d)*.7+.3,0.)*f*uLit*1.9; o+=vec3(1.,.5,.16)*pow(max(dot(n,normalize(d+v)),0.),40.)*f*uGloss*uLit*1.6; }
        for(int i=0;i<4;i++){ float q=clamp(1.-length(uLP[i].xyz-vP3)/max(uLP[i].w,.001),0.,1.); o+=(c+.05)*uLC[i]*q*q; }
        o+=vec3(1.,.28,.26)*pow(max(dot(n,normalize(back+v)),0.),26.)*uGloss*.8+vec3(.75,.70,.74)*pow(max(dot(n,normalize(key+v)),0.),60.)*uGloss*.5; float rim=pow(1.-max(dot(n,v),0.),3.); o+=vec3(.75,.08,.08)*rim*.45;
        o+=vec3(1.,.05,.03)*mouth*(.10+.12*sin(uTime*2.1)+.10*n3(vP3*3.+uTime)); float far=length(cameraPosition-vP3); o=mix(o,vec3(.13,.012,.018),smoothstep(18.,62.,far)*.75*smoothstep(9.,0.,vY)); o*=.55+.45*smoothstep(-.1,1.1,vY);
        #ifdef MIR
        o*=.62*exp(vY*.10);
        #endif
        gl_FragColor=vec4(o,1.);
        #include <colorspace_fragment>
      }` }));
  }
  put(geo, mats, parent = null) { const a = new THREE.Mesh(geo, mats[0]), b = new THREE.Mesh(geo, mats[1]); a.frustumCulled = b.frustumCulled = false; (parent ? parent[0] : this.g).add(a); (parent ? parent[1] : this.mir).add(b); return [a, b]; }
  load() { this.tex = [];
    const tl = new THREE.TextureLoader(), tex = (n) => { const t = tl.load(`assets/shr_${n}.jpg`); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.wrapS = t.wrapT = THREE.RepeatWrapping; this.tex.push(t); return t; }, G = { shrine: [.8, [.62, .50, .52]], mouth: [1, [.86, .72, .72]], extra: [.6, [.62, .56, .55]], bull: [.45, [.60, .54, .50]], skull: [.4, [.72, .66, .60]] };
    this.body = [new THREE.Group(), new THREE.Group()]; this.g.add(this.body[0]); this.mir.add(this.body[1]);
    this.ready = new GLTFLoader().loadAsync('assets/shrine.glb').then((o) => { o.scene.updateMatrixWorld(true); o.scene.traverse((m) => { if (!m.isMesh) return; const n = (m.material.name + m.name).match(/Shr_([a-z]+)/)[1]; m.geometry.applyMatrix4(m.matrixWorld); this.put(m.geometry, this.mat(tex(n), ...G[n]), this.body); }); }).catch((e) => console.error('shrine', e));
  }
  rocks() { // two black shores with ribs and horns standing out of them
    let s = 7; const rn = (a, b) => { s = (s * 16807) % 2147483647; return a + s / 2147483647 * (b - a); }, geos = [0, 1, 2].map((k) => { let g = new THREE.IcosahedronGeometry(1, 5); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4); const p = g.attributes.position, v = new V3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const q = v.clone(), f = .72 + .22 * Math.sin(q.x * 3.1 + k * 2) * Math.sin(q.y * 2.7 + k) + .16 * Math.sin(q.z * 5.3 + q.x * 4 + k) + .10 * Math.abs(Math.sin(q.x * 9 + q.y * 7 + k)) + .06 * Math.sin(q.z * 17 + q.y * 13) - .10 * Math.abs(Math.sin(q.y * 6 + q.x * 5 + Math.sin(q.z * 4) * 2)) + .035 * Math.sin(q.x * 31 + q.y * 23) * Math.sin(q.z * 29); v.multiplyScalar(f); p.setXYZ(i, v.x, v.y * .72, v.z); } g.computeVertexNormals(); return g; });
    const n = 64, D = new THREE.Object3D(), mk = (geo, mats, list) => mats.forEach((m, i) => { const im = new THREE.InstancedMesh(geo, m.clone(), list.length); im.material.uniforms = m.uniforms; im.material.vertexShader = m.vertexShader.replaceAll('modelMatrix', '(modelMatrix*instanceMatrix)'); im.frustumCulled = false; list.forEach((x, q) => im.setMatrixAt(q, x)); (i ? this.mir : this.g).add(im); });
    const L = [[], [], []], H = []; for (let i = 0; i < n; i++) { const side = i % 2 ? 1 : -1, near = i < 44, a = near ? side * rn(.42, 1.35) : rn(-3.1, 3.1), r = near ? rn(15, 27) : rn(27, 46), S = rn(.7, near ? 2.6 : 5); D.position.set(Math.sin(a) * r, rn(-.5, .1) * S * .5, SH.away - Math.cos(a) * r - (near ? 0 : 0)); D.position.z = Math.cos(a) * -r + 0; D.rotation.set(rn(-.3, .3), rn(0, 6.3), rn(-.3, .3)); D.scale.set(S * rn(.9, 1.5), S * rn(.6, 1.1), S); D.updateMatrix(); L[i % 3].push(D.matrix.clone()); if (near && i % 2 === 0 || i % 5 === 0) { D.rotation.set(rn(-.5, .5), rn(0, 6.3), rn(-.5, .5)); D.position.y = 0; D.scale.setScalar(rn(.8, 2.2)); D.updateMatrix(); H.push(D.matrix.clone()); } }
    const rock = this.mat(null, 1.1, [.085, .070, .078]); geos.forEach((g, i) => mk(g, rock, L[i])); const c = new THREE.CatmullRomCurve3([new V3(0, -.3, 0), new V3(.12, .5, 0), new V3(.42, 1.1, 0), new V3(.95, 1.5, 0)]), t = new THREE.TubeGeometry(c, 14, .11, 7), p = t.attributes.position; for (let i = 0; i <= 14; i++) { const o = c.getPoint(i / 14), k = Math.max(.02, 1 - (i / 14) ** 1.6); for (let j = 0; j <= 7; j++) { const q = i * 8 + j; p.setXYZ(q, o.x + (p.getX(q) - o.x) * k, o.y + (p.getY(q) - o.y) * k, o.z + (p.getZ(q) - o.z) * k); } } mk(t, this.mat(null, .7, [.62, .55, .48], 2), H);
  }
  lanterns() {
    this.lampG = [new THREE.Group(), new THREE.Group()]; this.g.add(this.lampG[0]); this.mir.add(this.lampG[1]); const dark = this.mat(null, .8, [.16, .11, .09]), glow = [0, 1].map((m) => new THREE.MeshBasicMaterial({ color: m ? 0x9a4310 : 0xffb050 }));
    for (const s of [-1, 1]) { const at = new V3(s * 3.15, 3.0, 6.6); this.lamps.push(at); const box = (w, h, d, x, y, z, m) => this.put(new THREE.BoxGeometry(w, h, d).translate(at.x + x, at.y + y, at.z + z), m, this.lampG); box(.40, .55, .40, 0, 0, 0, glow); box(.62, .07, .62, 0, .32, 0, dark); box(.40, .10, .40, 0, .41, 0, dark); box(.54, .07, .54, 0, -.31, 0, dark); for (const x of [-.22, .22]) for (const z of [-.22, .22]) box(.05, .6, .05, x, 0, z, dark); for (const [x, z] of [[0, .21], [0, -.21], [.21, 0], [-.21, 0]]) box(x ? .02 : .03, .56, z ? .02 : .03, x, 0, z, dark); box(.03, 1.6, .03, 0, 1.2, 0, dark);
      const h = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.u, vertexShader: `varying vec2 vQ; void main(){ vQ=position.xy/2.1; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); c.xy+=position.xy; c.z+=.5; gl_Position=projectionMatrix*c; }`, fragmentShader: `varying vec2 vQ; uniform float uLit; void main(){ float r=length(vQ); gl_FragColor=vec4(vec3(1.,.42,.10)*(pow(max(0.,1.-r),3.)*.55+exp(-r*16.)*.6)*uLit,1.); }` })); h.position.copy(at); h.renderOrder = 7; h.frustumCulled = false; this.lampG[0].add(h); }
  }

  get on() { return this.state !== null; }
  get casting() { return this.state === 'sign' || this.state === 'grow'; }
  // Two fingers up on both hands, pressed together.
  input(dt, hands) {
    const P = this.P, K = P.kin, two = hands.every((h) => h.trigger > .5 && h.grip < .5 && !h.gone), d = K[0].palm.distanceTo(K[1].palm); this.cool -= dt; const b = hands[1].face2 > .5 && hands[0].face2 < .5; this.bT = b ? (this.bT || 0) + dt : 0; if (this.bT > .25 && !this.on) { this.bT = -9; P.hud.hint('Hold both triggers, hands together'); } if (d > .32 || !two) this.apart = true; this.joined = two && d < .32;
    if (two && d < SH.together && this.apart && !P.sukuna.fire && !P.hold && !P.sukuna.head) { this.wait += dt; if (this.wait > SH.settle) { this.wait = 0; this.apart = false; this.press(hands); } } else this.wait = 0;
  }
  press(hands) {
    const P = this.P; if (this.state === 'open' && this.t > 1.5) { this.close(); return; } if (this.on || this.cool > 0) return; if (!P.ce) { P.needCE(); return; } if (hands.some((h) => h.gone)) { P.hud.hint('Heal your hands first: B + Y'); return; }
    this.state = 'sign'; this.t = 0; this.snd = P.fx.sound.play('shrine_cast', { vol: 1.8 }); P.say('shrine-sign'); P.hud.hint('Domain Expansion');
  }
  pose(hands) { if (this.state === 'sign' || this.state === 'grow' && this.t < .8) hands.forEach((h) => { h.pose = 'two'; h.charge = this.state === 'sign' ? clamp(this.t / SH.sign) * .6 : 0; }); }
  close() { const P = this.P; if (this.state !== 'open' && this.state !== 'grow') return; this.state = 'break'; this.t = 0; this.show(true); this.u.uOpen.value = 0; P.fx.sound.play('void_break', { vol: 1.5, rate: .72 }); P.both(.8, 400); P.say('shrine-breaks'); }
  stop() { if (!this.on) return; if (this.snd && this.state === 'sign') this.snd.stop(.2); this.state = null; this.R = 0; for (const m of [this.dome, this.water, this.g, this.mir]) m.visible = false; world.uVoid.value.set(0, 0, 0, 0); world.uVT.value = 0; this.show(true); this.P.fx.sound.space(0); }
  show(v) { if (this.shown === v) return; this.shown = v; for (const g of this.hide) g.visible = v; }
  ring(x, z, k = 1) { this.nr = ((this.nr || 0) + 1) % RING; this.u.uRing.value[this.nr].set(x, z, 0, k); }

  update(dt) {
    const P = this.P, { parts, arcs, shocks, sound } = P.fx, u = this.u; if (!this.on) { sound.loop('shrine_loop', 0, P.headP); return; } this.t += dt; const t = this.t, mid = P.kin[0].palm.clone().add(P.kin[1].palm).multiplyScalar(.5); let loop = 0;
    if (!P.ce) { if (this.state === 'sign') { this.stop(); P.say('shrine-cancelled'); return; } if (this.state !== 'break') { this.close(); return; } }
    if (this.state === 'sign') {
      const k = clamp(t / SH.sign); addEnergy(mid, RED, .4 + k * 2, 1.5 + k * 4, -k * 2.4); P.out.lift = Math.max(P.out.lift, k * 1.2); P.out.flutter = 1; P.out.aura.x += .35 * k; P.both(.1 + k * .6, 20);
      if (P.beat) { parts.inflow(mid, .3, 1 + k * 2.6, Math.random() < .4 ? BLOOD : RED, 2 + Math.floor(k * 6), 14, .006); parts.flame(mid.clone().addScaledVector(randDir(), .05), new V3(rand(-.3, .3), rand(.8, 1.8), rand(-.3, .3)), rand(.03, .06), .3, RED, 1, .4); if (Math.random() < k * .5) arcs.add(mid, mid.clone().addScaledVector(randDir(), rand(.1, .4)), WHITE, .006, .1, .3, true); if (Math.random() < k * .4) P.sukuna.sl.add(mid.clone().addScaledVector(randDir(), rand(.4, 1.4)), randDir(), rand(.15, .6), rand(.02, .07), .2, { tone: .6 }); }
      if (k >= 1) { this.state = 'grow'; this.t = 0; this.R = .05; this.center.copy(P.headP).setY(P.headP.y * .75); const f = P.flat; u.uH.value.set(f.x, 0, f.z).normalize(); u.uX.value.set(-f.z, 0, f.x); u.uBreak.value = 0; u.uOpen.value = 0; u.uLit.value = 0; this.dome.visible = this.water.visible = true; world.uVT.value = 1; this.place(-15);
        shocks.add('flash', mid, RED, .2, 1.6, .4); shocks.add('shell', mid, RED, .1, 4, .5); P.both(1, 600); P.say('shrine-grows'); P.hud.hint('Malevolent Shrine'); sound.space(1); }
    }
    if (this.state === 'grow') { const k = clamp(t / SH.grow); this.R = .15 + SH.size * k ** 3.2; P.out.flutter = 1; if (k >= 1) { this.state = 'open'; this.t = 0; this.burst = false; this.show(false); u.uOpen.value = 1; this.g.visible = this.mir.visible = true; sound.play('shrine_rise', { vol: 1.8 }); P.say('shrine-open'); } }
    if (this.state === 'open') { loop = .8; this.R = SH.size; const k = clamp(t / SH.rise), y = -15 * (1 - k) ** 2.6; this.place(k < 1 ? y : 0); u.uLit.value = smooth(.55, 1, k) * (.92 + .08 * Math.sin(world.uTime.value * 9) * Math.sin(world.uTime.value * 5.3)); if (k < 1) { P.both(.25 + .4 * (1 - k), 20); this.surge(k); } else if (!this.burst) { this.burst = true; P.both(1, 400); sound.play('fire_boom', { vol: .7, rate: .6 }); P.say('shrine-risen'); } this.storm(dt, t); this.mist(); if (t > SH.hold) { this.close(); return; } }
    if (this.state === 'break') { const k = clamp(t / SH.end); u.uBreak.value = Math.max(.001, k); this.place(-16 * k * k); u.uLit.value = 1 - k; if (k > .5) this.mir.visible = this.g.visible = false; loop = .5 * (1 - k); if (k >= 1) { this.stop(); this.cool = SH.rest; P.say('shrine-over'); return; } }
    u.uR.value = this.R; this.dome.position.copy(this.center); this.dome.scale.setScalar(Math.max(.001, this.R)); this.water.position.x = this.center.x; this.water.position.z = this.center.z; this.water.scale.set(Math.max(.001, this.R), 1, Math.max(.001, this.R)); u.uP.value.copy(P.avatar.hips); P.foes.forEach((D, i) => { if (u.uQ.value[i]) u.uQ.value[i].copy(D.center); }); for (const r of u.uRing.value) r.z += dt;
    if (this.state !== 'sign' && this.state) world.uVoid.value.set(this.center.x, this.center.z, this.R, 1 - (this.state === 'break' ? smooth(.35, 1, t / SH.end) : 0)); sound.loop('shrine_loop', loop, P.headP);
  }
  // The shrine stands in front, past whoever you are fighting, and faces you.
  place(y) { const f = this.u.uH.value, a = Math.atan2(-f.x, -f.z); for (const [g, s] of [[this.g, 1], [this.mir, -1]]) { g.position.set(this.center.x, 0, this.center.z); g.rotation.y = a; g.scale.y = s; } for (const b of [...this.body, ...this.lampG]) b.position.set(0, y, -SH.away); for (const b of this.lampG) b.visible = y > -2.4; this.lamps.forEach((l, i) => { this.u.uL.value[i].set(l.x, l.y + y, l.z - SH.away).applyAxisAngle(UP, a).add(_v.set(this.center.x, 0, this.center.z)); }); }
  at(x, z, y = 0) { const f = this.u.uH.value; return new V3(this.center.x + f.x * z - f.z * x, y, this.center.z + f.z * z + f.x * x); }
  surge(k) { const { parts } = this.P.fx; if (!this.P.beat) return; for (let n = 0; n < 5; n++) { const a = rand(6.28), p = this.at(Math.cos(a) * rand(6, 9), SH.away + Math.sin(a) * rand(6, 9), .1); parts.add({ p, v: new V3(rand(-1.5, 1.5), rand(4, 11) * (1 - k * .6), rand(-1.5, 1.5)), c: SPRAY, s: rand(.04, .12), life: rand(.7, 1.5), g: 9, drag: .3, st: .05, a: .8 }); if (n < 2) parts.smoke(p, .8, 1, SPRAY, 2, 2.4); if (Math.random() < .12) this.ring(p.x, p.z, 2); } }
  mist() { const { parts } = this.P.fx; if (!this.P.beat) return; if (Math.random() < .16) { const s = Math.random() < .5 ? -1 : 1; parts.add({ p: this.at(s * rand(4.5, 7), SH.away - rand(3, 6), rand(1.5, 4)), v: new V3(rand(-.3, .3), rand(.5, 1.1), rand(-.3, .3)), c: TEAL, s: .6, s1: rand(1.6, 2.8), life: rand(2, 3.5), kind: 1, a: .16, st: 0 }); } if (Math.random() < .25) parts.add({ p: this.at(rand(-9, 9), rand(1, 18), rand(0, 1)), v: new V3(rand(-.2, .2), rand(.3, 1), rand(-.2, .2)), c: FIRE, s: rand(.008, .02), life: rand(2, 4), drag: .1, st: .02, a: .8 }); if (Math.random() < .10) parts.add({ p: this.at(rand(-14, 14), rand(6, 18), .25), v: new V3(rand(-.4, .4), .05, 0), c: SPRAY, s: 1, s1: 3, life: 3.5, kind: 1, a: .07, st: 0 }); }

  // The sure hit: every bit of space gets cut, and whoever is in it.
  storm(dt, t) {
    if (t < .9) return; const P = this.P, { parts, sound, shocks } = P.fx, S = P.sukuna.sl, hot = smooth(.9, 2.2, t); this.nth += SH.rate * hot * dt;
    while (this.nth > 1) { this.nth--; const a = rand(6.283), r = 1.6 + Math.sqrt(Math.random()) * 13, p = this.at(Math.sin(a) * r, Math.cos(a) * r, rand(.15, 4.2)), L = rand(.35, 1.5) * (.7 + r * .06); S.add(p, randDir(), L, L * rand(.07, .15), rand(.18, .42), { tone: Math.random() < .6 ? 1 : .5 }); if (Math.random() < .2) this.splash(p, L); if (Math.random() < .3) sound.play(['slash', 'slash2', 'slash3'][(Math.random() * 3) | 0], { p, vol: rand(.4, .9), rate: rand(.75, 1.35), gap: .045 }); }
    if ((this.big -= dt) < 0) { this.big = rand(.2, .5); const a = rand(-1.5, 1.5), r = rand(5, 17), p = this.at(Math.sin(a) * r, Math.cos(a) * r, rand(.8, 5)), ax = randDir(); ax.y *= .7; const L = rand(3, 7); S.add(p, ax, L, L * .07, .45, { tone: 1, bulge: .2, bend: rand(-.25, .25) }); S.add(p.clone().addScaledVector(randDir(), .5), ax.addScaledVector(randDir(), .3), L * .7, L * .04, .3, { tone: .5, delay: .04 }); sound.play('cleave', { p, vol: .8, rate: rand(.7, 1.1) }); P.both(.25, 60); for (let q = -2; q <= 2; q++) this.splash(p.clone().addScaledVector(ax, q * L * .2), 1.6); }
    // people
    this.hitT -= dt; this.lopT -= dt; const strike = this.hitT < 0, lop = this.lopT < 0; if (strike) this.hitT = .085; if (lop) this.lopT = SH.lop * rand(.8, 1.4);
    if (strike) P.each((D) => { if (D.gone || D.center.distanceTo(this.center) > SH.size) return; const p = D.p[(Math.random() * 15) | 0].clone().addScaledVector(randDir(), .12), d = randDir(); d.y *= .4; d.normalize(); const ax = P.sukuna.slant(d), L = rand(.3, .8); S.add(p, ax, L, L * .11, .2, { tone: Math.random() < .6 ? 1 : 0 }); D.cut(p.clone(), ax, d, P.fx); D.shove(p, d, .9); if (D.dead) return; D.dot = (D.dot || 0) + SH.hurt; if (P.clock - (D.dotAt || 0) > .26) { D.dotAt = P.clock; const n = D.dot; D.dot = 0; P.hit(n, '#ff6a5c'); sound.play('flesh_cut', { p, vol: .7, rate: rand(.9, 1.5), gap: .06 }); if (P.log.at(-1)?.e !== 'shrine-hit') P.say('shrine-hit'); }
      if (lop && t > 1.8 && !D.dead) { const l = D.limbs().filter((x) => x.key !== 'neck'); if (l.length) { const q = l[(Math.random() * l.length) | 0]; if (D.lop(q.key, rand(.2, .8), P.gore, d)) P.say('shrine-lops'); } } });
  }
  splash(p, L) { const { parts } = this.P.fx; this.ring(p.x, p.z, clamp(L, .4, 1.4)); for (let n = 0; n < 5; n++) parts.add({ p: new V3(p.x + rand(-.2, .2), .05, p.z + rand(-.2, .2)), v: new V3(rand(-1.2, 1.2), rand(1.2, 4.2), rand(-1.2, 1.2)), c: SPRAY, s: rand(.010, .026), life: rand(.35, .8), g: 9, drag: .4, st: .035, a: .9 }); }
}
const UP = new V3(0, 1, 0), _v = new V3();
