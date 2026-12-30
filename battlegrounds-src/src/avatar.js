import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { world, GLOW_GLSL, NOISE_GLSL, SUN, V3, Q4, clamp, lerp, smooth, damp } from './shared.js';

const PALM = 0.085;                            // wrist to palm centre, metres
const MIRROR_X = -4.5;                         // mirror plane, along the left of the field

// ---- materials -------------------------------------------------------------
const VERT = /* glsl */`
#include <common>
#include <skinning_pars_vertex>
uniform mat4 uSq; uniform float uFl, uTime,uMirrorX,uFlutter,uLift; uniform vec3 uSwing; uniform vec4 uF[4];
attribute float cloth,arm,skinp;
#ifdef BIG
uniform vec4 uRub[2];
#endif
 attribute vec3 soft; uniform vec4 uArm[2]; varying vec2 vUv; varying vec3 vN,vW,vP; varying vec2 vA;
void main(){ vA=vec2(arm,skinp); vP=position;
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  vec3 n=normalize(objectNormal);
  mat4 sm=boneMatX*skinWeight.x+boneMatY*skinWeight.y+boneMatZ*skinWeight.z+boneMatW*skinWeight.w;
  vec3 sn=(sm*bindMatrix*vec4(soft,0.)).xyz; // shared across seams so cloth never tears
  vec4 sv=bindMatrix*vec4(position,1.);
  vec3 w=(boneMatX*sv*skinWeight.x+boneMatY*sv*skinWeight.y+boneMatZ*sv*skinWeight.z+boneMatW*sv*skinWeight.w).xyz;
  // Cloth: folds ripple, the hem lags behind the body, energy blows it about.
  float k=cloth; float ta=abs(arm); if(ta>.001){ vec4 A=arm>0.?uArm[1]:uArm[0]; if(A.w>.5&&A.y<8.) k*=smoothstep(.0,.16,abs(ta-A.y)); } // the edge of a wound stays put
  float r=sin(position.y*24.+position.x*17.+uTime*3.1)*.5+sin(position.z*31.-position.y*13.-uTime*(4.3+uFlutter*16.))*.5;
  w+=sn*r*k*(.007+uFlutter*.022)+uSwing*k;
  w.y+=uLift*k*(.05+.035*sin(uTime*21.+position.x*25.+position.z*19.));
  w+=sn*k*uLift*.05;
  for(int i=0;i<4;i++){ vec3 d=uF[i].xyz-w; float l=length(d);
    w+=d/max(l,.05)*clamp(uF[i].w*exp(-l*.9)*.09,-.09,.09)*k*(.75+.25*sin(uTime*24.+l*20.)); }
  #ifdef BIG
  { float g=arm>0.?uRub[1].w:uRub[0].w; w+=normalize(sn+vec3(1e-5))*(g+.012*sin(uTime*31.+position.y*20.)*step(.001,g)); } // swells as it is squeezed
  #endif
  #ifdef COAT
  w.y=max(w.y,uFl+.02+.05*sin(position.x*9.)*sin(position.z*7.)*step(w.y,uFl)); // the hem lies on the ground when he crouches
  #endif
  w=(uSq*vec4(w,1.)).xyz; vW=w; vN=n; vUv=uv;
  if(uMirrorX>-90.){ w.x=2.*uMirrorX-w.x; }
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`;
const LOOSE = `uniform float uMirrorX; attribute float arm,skinp; varying vec2 vUv; varying vec3 vN,vW,vP; varying vec2 vA; void main(){ vA=vec2(arm,skinp); vP=position; vUv=uv; vN=mat3(modelMatrix)*normal; vec3 w=(modelMatrix*vec4(position,1.)).xyz; vW=w; if(uMirrorX>-90.) w.x=2.*uMirrorX-w.x; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`;
// Luffy's skin: Gear 2 turns it pink and wet, Haki turns it to black steel.
export const RUBBER_GLSL = /* glsl */`
uniform vec4 uRub[2]; uniform float uPink;
float hakiAt(float t,float k,vec3 p){ return k<=0.?0.:smoothstep(-.012,.012,t-(.76-k*.62)+(n3(p*38.)-.5)*.07); }
vec3 rubber(vec3 c,float skin,float hk,vec3 n,vec3 v,float rim){
  float s=max(dot(reflect(-uSun,n),v),0.), up=max(dot(reflect(-normalize(vec3(-.5,.6,-.3)),n),v),0.);
  if(uPink>.001){ float k=uPink*skin; c=mix(c,c*vec3(1.06,.60,.62)+vec3(.085,.0,.012),k); c+=(vec3(1.,.72,.72)*smoothstep(.86,.97,s)*.38+vec3(1.,.35,.38)*rim*.45)*k; }
  if(hk>.001){ vec3 b=vec3(.004,.004,.007)+vec3(.010,.008,.017)*smoothstep(.0,.5,dot(n,uSun)); b+=vec3(.55,.52,.66)*smoothstep(.90,.975,s)+vec3(.035,.030,.055)*smoothstep(.80,.95,up)+vec3(.06,.025,.10)*rim*1.3; c=mix(c,b,hk*skin); }
  return c; }`;
const FRAG = /* glsl */`
uniform sampler2D map,shade; uniform vec3 uSun,uCam,uAura,uTone; uniform float uMirrorX,uKeep,uVT,uHoleG,uNika; uniform vec4 uHole; uniform vec4 uArm[2],uVoid,uWound[16],uWoundD[16]; varying vec2 vUv; varying vec3 vN,vW,vP; varying vec2 vA; ${GLOW_GLSL} ${NOISE_GLSL}
#if defined(RUBBER) || defined(SKIN) || defined(BIG)
${RUBBER_GLSL}
#endif
void main(){
  // arms can be missing past a point: uArm = skin edge, cloth edge, glow of regrowth, on + bloodstain
  float ta=abs(vA.x),grow=0.,wet=0.;
  if(uKeep>0.){ if(ta<uKeep) discard; wet=exp(-(ta-uKeep)*30.); }
  else if(ta>.001){ vec4 A=vA.x>0.?uArm[1]:uArm[0]; if(A.w>.5){ float e=(vA.y>.5?A.x:A.y)+(n3(vP*150.)-.5)*(.003+A.z*.02)-ta; if(e<0.) discard; grow=exp(-e*42.)*A.z; wet=exp(-e*26.)*(A.w-1.); } }
  #ifdef BIG
  if((vA.x>0.?uRub[1].z:uRub[0].z)<.5) discard;
  #endif
  #if defined(RUBBER) && defined(BOUND)
  if(vA.y>.5&&(vA.x>0.?uRub[1].z:uRub[0].z)>.5) discard; // the squeezed arm takes its place
  #endif
  #ifdef RUBBER
  if(ta>.41&&ta<.519&&(vA.x>0.?uRub[1].x:uRub[0].x)>.5) discard; // the stretched part is drawn by luffy.js
  #endif
  vec3 n=normalize(vN); vec3 cam=uCam; if(uMirrorX>-90.) cam.x=2.*uMirrorX-cam.x;
  vec3 v=normalize(cam-vW); if(dot(n,v)<0.) n=-n;
  float l=smoothstep(.02,.12,dot(n,uSun));
  vec3 c=mix(texture2D(shade,vUv).rgb*vec3(.86,.9,1.05),texture2D(map,vUv).rgb,l);
  #ifdef NIKA
  if(uNika>.5&&vA.y<.5){ float g=dot(texture2D(map,vUv).rgb,vec3(.33)); c=NIKA>1?mix(vec3(.10,.03,.20),vec3(.24,.08,.42),l)*(.6+g):vec3(.93,.92,.97)*mix(.62,1.,l)*(.72+.28*smoothstep(.0,.18,g)); }
  #endif
  #ifdef CUT
  { vec3 q=texture2D(map,vUv).rgb; if(max(q.r,max(q.g,q.b))<.008) discard; } // torn edges and gaps in the straw
  #endif
  #ifdef HOLE
  if(uHole.w>.001&&vP.z<uHole.z){ vec2 h=vP.xy-uHole.xy; float t=atan(h.y,h.x), q=length(h)-uHole.w*(1.+.10*sin(t*5.+3.1)+.07*sin(t*9.+1.)+.05*sin(t*17.)); if(q<0.) discard; wet=max(wet,exp(-q*38.)*.75); wet=max(wet,exp(-abs(h.x+.006*sin(vP.y*60.))*70.)*smoothstep(0.,-.02,h.y)*smoothstep(-.30,-.05,h.y)*.62*smoothstep(.02,.05,uHole.w)); grow+=exp(-q*60.)*uHoleG; }
  #endif
  #ifdef WOUNDS
  // slashes: a dark red slit with a raw edge, closing under blue light as it heals
  for(int i=0;i<16;i++){ float w=uWoundD[i].w; if(w<=0.) continue; vec3 q=vP-uWound[i].xyz; if(dot(q,q)>.05) continue; vec3 d=uWoundD[i].xyz; float x=dot(q,d); vec3 s=q-d*x; float y=length(s)*(1.+.25*sin(x*140.)), L=uWound[i].w, k=1.-abs(x)/L; if(k<=0.) continue; float e=.0088*sqrt(k)*min(w,1.)-y;
    c=mix(c,vec3(.85,.62,.55),smoothstep(-.0028,-.0012,e)*.6); c=mix(c,vec3(.50,.004,.014)*(.6+.4*l),smoothstep(-.0015,.0005,e)); c=mix(c,vec3(.13,.0,.006),smoothstep(.003,.006,e)); grow+=(1.-min(w,1.))*smoothstep(-.02,.0,e)*.9*step(.02,w); }
  #endif
  if(wet>.01) c=mix(c,vec3(.30,.004,.012)*(.6+.4*l),smoothstep(.3,.5,wet+(n3(vP*70.)-.5)*.5));
  float rim=pow(1.-max(dot(n,v),0.),3.); float vd=uVoid.w*step(length(vW.xz-uVoid.xy),uVoid.z); c*=mix(vec3(1.),mix(vec3(.62,.66,1.),vec3(.86,.60,.58),uVT),vd); c+=mix(vec3(.45,.6,1.),vec3(1.4,.22,.16),uVT)*rim*vd*.55;
  c+=vec3(.55,.7,.9)*rim*.16*(.4+l);
  vec3 e=energyLight(vW,n); c+=(c*1.6+.09)*e+e*rim*.5+uAura*rim+(uTone*1.5+vec3(.7)*grow)*grow;
  #ifdef CLOUD
  c=mix(vec3(.60,.66,.80),vec3(1.),smoothstep(-.25,.35,dot(n,uSun)));
  #endif
  #ifdef BOUND
  { vec3 q=texture2D(map,vUv).rgb; float k=1.-smoothstep(.03,.12,q.r), s=max(dot(reflect(-uSun,n),v),0.); c+=(vec3(.85,.80,.92)*smoothstep(.90,.975,s)*.42+vec3(.30,.03,.07)*rim)*k; } // blackened muscle shines
  #endif
  #if defined(RUBBER) || defined(SKIN) || defined(BIG)
  #ifdef SKIN
  c=rubber(c,1.,0.,n,v,rim);
  #else
  vec3 mq=texture2D(map,vUv).rgb; c=rubber(c,max(vA.y,step(mq.r*.30,mq.g)*step(mq.g*.38,mq.b)),hakiAt(ta,vA.x>0.?uRub[1].y:uRub[0].y,vP),n,v,rim);
  #endif
  #endif
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`;

// Cloth looseness from where a vertex sits on the unposed body.
function clothWeight(name, x, y, z) {
  const ax = Math.abs(x);
  if (/Top/.test(name)) {
    const hem = ax < .3 ? smooth(1.16, .92, y) * .95 : 0;
    const arm = ax > .2 && ax < .55 ? Math.sin(clamp((ax - .2) / .32) * Math.PI) * .4 : 0;
    const body = ax < .25 && y > 1.1 && y < 1.42 ? .2 : 0;
    return Math.max(hem, arm, body);
  }
  if (/Bottom/.test(name)) return .75 * smooth(.95, .5, y) * smooth(.03, .2, y);
  if (/Hat/.test(name)) return 0;
  if (/Hair/.test(name)) return .55 * smooth(.09, .2, Math.hypot(x, y - 1.72, z));
  return 0;
}

function softNormals(g) {
  const p = g.attributes.position, n = g.attributes.normal, sum = new Map(), out = new Float32Array(p.count * 3);
  const key = (i) => `${Math.round(p.getX(i) * 2e3)},${Math.round(p.getY(i) * 2e3)},${Math.round(p.getZ(i) * 2e3)}`;
  for (let i = 0; i < p.count; i++) { const k = key(i), v = sum.get(k) || new V3(); v.x += n.getX(i); v.y += n.getY(i); v.z += n.getZ(i); sum.set(k, v); }
  for (let i = 0; i < p.count; i++) { const v = sum.get(key(i)), l = v.length() || 1; out.set(l < .05 ? [0, 0, 0] : [v.x / l, v.y / l, v.z / l], i * 3); }
  return new THREE.BufferAttribute(out, 3);
}

// ---- finger poses: [base curl, tip curl, spread] per finger, thumb = [fold, bend] --------------
const POSES = {
  open:  { t: [.05, .1], f: [[.12, .16, .05], [.16, .19, 0], [.20, .23, -.04], [.24, .28, -.10]] },
  point: { t: [.28, .95], f: [[-.13, -.12, 0], [1.42, 1.65, 0], [1.46, 1.65, 0], [1.46, 1.6, 0]] },
  cross: { t: [.42, 1.0], f: [[.06, .10, -.20], [-.16, -.02, .20], [1.46, 1.65, 0], [1.46, 1.6, 0]] },
  two:   { t: [.28, 1.0], f: [[-.13, -.13, -.03], [-.14, -.13, .03], [1.46, 1.65, 0], [1.46, 1.6, 0]] },
  thumb: { t: [-.55, -.25], f: [[1.36, 1.7, 0], [1.42, 1.7, 0], [1.46, 1.65, 0], [1.46, 1.6, 0]] },
  fist:  { t: [.3, .9], f: [[1.36, 1.7, 0], [1.42, 1.7, 0], [1.46, 1.65, 0], [1.46, 1.6, 0]] },
  grab:  { t: [-.1, .25], f: [[.42, .55, .12], [.46, .6, .02], [.5, .62, -.08], [.55, .66, -.18]] },
  qfist: { t: [.3, .9], f: [[1.36, 1.7, 0], [1.42, 1.7, 0], [1.46, 1.65, 0], [1.46, 1.6, 0]] },
  palm:  { t: [-.35, -.1], f: [[-.16, -.12, .16], [-.16, -.12, .04], [-.14, -.10, -.08], [-.12, -.08, -.2]] },
  flat:  { t: [.32, .35], f: [[-.13, -.12, -.03], [-.14, -.12, 0], [-.13, -.1, .02], [-.12, -.08, .05]] },
  pray:  { t: [.05, .05], f: [[-.14, -.12, 0], [-.15, -.12, 0], [-.14, -.1, 0], [-.12, -.08, 0]] },
  flick: { t: [.42, .55], f: [[.3, .45, .06], [1.02, 1.42, 0], [.5, .6, -.05], [.36, .45, -.14]] },
  flicked: { t: [-.05, .1], f: [[.12, .2, .1], [-.24, -.16, 0], [.3, .4, -.06], [.24, .3, -.16]] },
  cup:   { t: [-.05, .2], f: [[.18, .3, .12], [.22, .34, .03], [.28, .38, -.07], [.34, .42, -.18]] },
};

const _m = new THREE.Matrix4(), _m2 = new THREE.Matrix4();
const _a = new V3(), _b = new V3(), _c = new V3(), _d = new V3(), _e = new V3(), _q = new Q4(), _q2 = new Q4();
// Rotation whose X axis is `dir` and whose Y axis leans toward `hint`.
function basis(dir, hint, out) {
  _a.copy(dir).normalize(); _c.crossVectors(_a, hint).normalize(); _b.crossVectors(_c, _a);
  return out.setFromRotationMatrix(_m2.makeBasis(_a, _b, _c));
}

// eye: between the eyes, in model space (faces -Z). curl: how bent the model's own fingers already are.
export const LOOKS = {
  gojo: { file: 'gojo', eye: new V3(0, 1.735, -0.125), curl: 0, name: 'gojo', heal: 1, bare: false, shade: (k) => k, energy: [.015, .07, .2], tone: [.12, .5, 1] },
  sukuna: { file: 'sukuna', eye: new V3(0, 1.735, -0.062), curl: .22, name: 'sukuna', heal: 1.5, bare: true, shade: (k) => 'S' + k, energy: [.17, .008, .012], tone: [1, .12, .07] },
  luffy: { file: 'luffy', eye: new V3(0, 1.735, -0.085), curl: 0, bent: [[.24, .44], [.21, .44], [.36, .38], [.60, .33]], name: 'luffy', heal: 1.6, bare: false, rubber: true, shade: () => 'luffy', energy: [.05, .012, .07], tone: [1, .3, .3] },
  gear4: { file: 'gear4', eye: new V3(0, 1.735, -0.075), curl: 0, name: 'gear4', heal: 1.6, bare: true, rubber: true, bound: true, shade: () => 'gear4', energy: [.05, .012, .03], tone: [1, .3, .3] },
  teach: { file: 'blackbeard', eye: new V3(0, 1.735, -0.09), curl: 0, name: 'teach', heal: 1.6, bare: false, rubber: true, baked: true, shade: () => 'blackbeard', energy: [.035, .008, .06], tone: [.6, .3, 1] },
};
export class Avatar {
  static async load(scene, name = 'gojo', opt = {}) {
    const look = LOOKS[name];
    const tl = new THREE.TextureLoader();
    const shadeTex = (k) => tl.loadAsync(`assets/shade_${look.shade(k)}.png`).then((t) => { t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; return t; });
    const [gltf, A, B, H, T] = await Promise.all([new GLTFLoader().loadAsync(`assets/${look.file}.glb`), ...(look.rubber ? [shadeTex('')] : ['Accessory', 'Bottom', 'Hair', 'Top'].map(shadeTex))]);
    return new Avatar(scene, gltf.scene, look.rubber ? { Accessory: A, Bottom: A, Hair: A, Top: A, Shoe: A, Big: A } : { Accessory: A, Bottom: B, Hair: H, Top: T, Shoe: B }, look, opt);
  }

  constructor(scene, root, shades, look, opt) {
    this.look = look; this.eye = look.eye; this.opt = opt; this.scene = scene;
    this.root = root; scene.add(root); root.updateMatrixWorld(true);
    this.bones = {}; this.rest = {}; this.head = []; this.mirror = [];
    this.uni = opt.uni || { uSwing: { value: new V3() }, uFlutter: { value: 0 }, uLift: { value: 0 }, uCam: { value: new V3() }, uAura: { value: new V3() }, uTone: { value: new V3(...look.tone) }, uSun: { value: SUN }, uArm: { value: [new THREE.Vector4(9, 9, 0, 0), new THREE.Vector4(9, 9, 0, 0)] }, uLeg: { value: [new THREE.Vector4(9, 9, 0, 0), new THREE.Vector4(9, 9, 0, 0)] }, uNeck: { value: [new THREE.Vector4(9, 9, 0, 0), new THREE.Vector4(9, 9, 0, 0)] }, uKeep: { value: 0 }, uRub: { value: [new THREE.Vector4(), new THREE.Vector4()] }, uPink: { value: 0 }, uFl: { value: 0 }, uNika: { value: 0 }, uSq: { value: new THREE.Matrix4() }, uHole: { value: new THREE.Vector4() }, uHoleG: { value: 0 }, uWound: { value: Array.from({ length: 16 }, () => new THREE.Vector4(0, -9, 0, 0)) }, uWoundD: { value: Array.from({ length: 16 }, () => new THREE.Vector4(1, 0, 0, 0)) } }; this.mirrorX = MIRROR_X;
    const meshes = [];
    root.traverse((o) => {
      if (o.isBone) { this.bones[o.name] = o; this.rest[o.name] = { p: o.getWorldPosition(new V3()), q: o.getWorldQuaternion(new Q4()), l: o.quaternion.clone() }; }
      if (o.isSkinnedMesh) meshes.push(o);
    });
    for (const m of meshes) {
      const src = m.material, kind = Object.keys(shades).find((k) => src.name.includes(k)), shoe = /Shoe/.test(m.name + m.parent.name + src.name), leg = shoe || /Bottom/.test(src.name), face = /Accessory|Hair/.test(src.name);
      const p = m.geometry.attributes.position, w = new Float32Array(p.count);
      for (let i = 0; i < p.count; i++) w[i] = look.baked ? m.geometry.attributes.uv1.getX(i) : shoe || /Suk_Top|G4_/.test(src.name) ? 0 : clothWeight(src.name, p.getX(i), p.getY(i), p.getZ(i));
      m.geometry.setAttribute('cloth', new THREE.BufferAttribute(w, 1));
      m.geometry.setAttribute('soft', softNormals(m.geometry));
      if (/Top|Big/.test(src.name)) this._arms(m, src); if (/Big/.test(src.name)) this.big = m; if (leg) { this._legs(m); (this.legs ||= []).push(m); } if (face) this._neck(m);
      const make = (mirrorX, extra) => new THREE.ShaderMaterial({ defines: { ...(opt.wounds ? { WOUNDS: 1 } : {}), ...(/Suk_Top/.test(src.name) ? { HOLE: 1 } : {}), ...(/Luf_Top|G4_Top|BB_Top/.test(src.name) ? { RUBBER: 1, ...(/BB_/.test(src.name) ? { COAT: 1 } : {}) } : /Luf_Skin/.test(src.name) ? { SKIN: 1 } : {}), ...(/Luf_(Top|Hat)/.test(src.name) ? { CUT: 1 } : {}), ...(/Luf_(Top|Hair|Bottom)/.test(src.name) ? { NIKA: 1 } : /Luf_Sash/.test(src.name) ? { NIKA: 2 } : {}), ...(/G4_Cloud/.test(src.name) ? { CLOUD: 1 } : /G4_Big/.test(src.name) ? { BIG: 1, BOUND: 1 } : /G4_(Top|Leg)/.test(src.name) ? { BOUND: 1 } : {}) },
        vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, ...extra,
        uniforms: { ...world, ...this.uni, map: { value: src.map }, shade: { value: /Eye/.test(src.name) ? src.map : shades[kind] }, uArm: leg ? this.uni.uLeg : face ? this.uni.uNeck : this.uni.uArm, uMirrorX: { value: mirrorX } },
      });
      m.userData.kind = src.name; m.userData.loose = (keep, mir) => { const q = make(mir ? MIRROR_X : -100, mir ? { stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc } : {}); q.vertexShader = LOOSE; q.uniforms.uKeep = { value: keep }; return q; }; // a part that has come off
      m.material = make(-100); m.frustumCulled = false;
      if (/Accessory|Hair/.test(src.name)) this.head.push(m);
      if (opt.plain) continue;
      const r = new THREE.SkinnedMesh(m.geometry, make(MIRROR_X, { stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc }));
      r.bind(m.skeleton, m.bindMatrix); r.frustumCulled = false; r.renderOrder = 6; r.matrixAutoUpdate = false;
      scene.add(r); this.mirror.push(r);
    }
    if (opt.frame) this._buildMirror(scene);
    this.wrist = [new V3(), new V3()]; this.scale = 1; this.yaw = 0; this.hips = new V3(); this.lastHips = null; this.vel = new V3();
    this.swing = new V3(); this.swingV = new V3(); this.time = 0;
    this.feet = ['Left', 'Right'].map((s) => ({ pos: this.rest[`bone_${s}Ankle`].p.clone(), yaw: 0, t: 1, from: new V3(), fromYaw: 0, dur: .22 }));
    this.fingers = [0, 1].map(() => Array.from({ length: 14 }, () => ({ x: 0, v: 0 })));
    this.palm = [new V3(), new V3()]; this.tip = [new V3(), new V3()]; this.fdir = [new V3(), new V3()];
    this._handBasis();
  }

  // Marks how far down an arm each point is (right +, left -), and which points are bare hand.
  _arms(m, src) {
    if (!/Big/.test(src.name)) this.top = m; const g = m.geometry, p = g.attributes.position, N = p.count, arm = new Float32Array(N), bare = new Float32Array(N), names = m.skeleton.bones.map((b) => b.name), si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
    ['Left', 'Right'].forEach((s, i) => { const S = this.rest[`bone_${s}Arm`].p, u = this.rest[`bone_${s}Hand`].p.clone().sub(S), len = u.length() / .518, on = names.map((n) => new RegExp(`^bone_${s}(Arm|ForeArm|Hand|_Finger|_Weapon)`).test(n)), hand = names.map((n) => new RegExp(`^bone_${s}(Hand|_Finger|_Weapon)`).test(n));
      u.normalize(); for (let k = 0; k < N; k++) { let w = 0; for (let q = 0; q < 4; q++) if (on[si.getComponent(k, q)]) w += sw.getComponent(k, q); if (w > .3) arm[k] = (i ? 1 : -1) * Math.max(.0011, _d.fromBufferAttribute(p, k).sub(S).dot(u) / len) * smooth(.3, .6, w); } });
    if (this.look.rubber && !/Big/.test(src.name)) for (let k = 0; k < N; k++) if (Math.abs(arm[k]) > .5) { const s = arm[k] < 0 ? 'Left' : 'Right', to = names.indexOf(`bone_${s}Hand`); for (let q = 0; q < 4; q++) if (/Arm$/.test(names[si.getComponent(k, q)])) si.setComponent(k, q, to); } // the fist comes away clean when the arm stretches
    // hands are separate shells from the jacket: follow the triangles from a fingertip
    const par = Int32Array.from({ length: N }, (_, i) => i), f = (i) => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; }, seen = new Map(), ix = g.index;
    for (let i = 0; i < N; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map((v) => Math.round(v * 5e3)).join(); if (seen.has(k)) par[f(i)] = f(seen.get(k)); else seen.set(k, i); }
    for (let i = 0; i < ix.count; i += 3) { const a = f(ix.getX(i)); par[f(ix.getX(i + 1))] = a; par[f(ix.getX(i + 2))] = a; }
    let lo = 0, hi = 0; for (let i = 0; i < N; i++) { if (arm[i] < arm[lo]) lo = i; if (arm[i] > arm[hi]) hi = i; } const L = f(lo), H = f(hi), tone = [0, 0, 0]; let n = 0;
    const im = src.map.image, c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, 128, 128); const px = x.getImageData(0, 0, 128, 128).data, uv = g.attributes.uv;
    for (let i = 0; i < N; i++) if (this.look.bound ? uv.getX(i) > .5 : f(i) === L || f(i) === H) { bare[i] = 1; if (Math.abs(arm[i]) < .3) continue; const q = (clamp(Math.floor(uv.getY(i) * 128), 0, 127) * 128 + clamp(Math.floor(uv.getX(i) * 128), 0, 127)) * 4; for (let k = 0; k < 3; k++) tone[k] += px[q + k]; n++; }
    this.skinTone = new THREE.Color().setRGB(...tone.map((v) => v / n / 255), THREE.SRGBColorSpace); g.setAttribute('arm', new THREE.BufferAttribute(arm, 1)); g.setAttribute('skinp', new THREE.BufferAttribute(bare, 1));
  }

  // The same along the legs, hip to ankle.
  _legs(m) {
    const g = m.geometry, p = g.attributes.position, N = p.count, leg = new Float32Array(N), names = m.skeleton.bones.map((b) => b.name), si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
    ['Left', 'Right'].forEach((s, i) => { const S = this.rest[`bone_${s}LegUpper`].p, u = this.rest[`bone_${s}Ankle`].p.clone().sub(S), len = u.length() / .518, on = names.map((n) => new RegExp(`^bone_${s}(LegUpper|Leg|Ankle|Toe)`).test(n)); u.normalize();
      for (let k = 0; k < N; k++) { let w = 0; for (let q = 0; q < 4; q++) if (on[si.getComponent(k, q)]) w += sw.getComponent(k, q); if (w > .3) leg[k] = (i ? 1 : -1) * Math.max(.0011, _d.fromBufferAttribute(p, k).sub(S).dot(u) / len) * smooth(.3, .6, w); } });
    g.setAttribute('arm', new THREE.BufferAttribute(leg, 1));
  }
  _neck(m) { m.geometry.setAttribute('arm', new THREE.BufferAttribute(new Float32Array(m.geometry.attributes.position.count).fill(1), 1)); } // a head comes off whole
  visible(v) { this.root.visible = v; for (const m of this.mirror) m.visible = v; }

  _buildMirror(scene) {
    const w = 2.4, h = 2.5, g = new THREE.Group(); g.position.set(MIRROR_X, h / 2 + .05, 2.2); g.rotation.y = Math.PI / 2;
    const mask = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilZPass: THREE.ReplaceStencilOp }));
    mask.renderOrder = 5;
    const sheen = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: 0xbfe4ff, transparent: true, opacity: .1, depthWrite: false }));
    sheen.renderOrder = 8; sheen.position.z = .005; g.add(mask, sheen);
    const mat = new THREE.MeshBasicMaterial({ color: 0xc9a25a });
    for (const [sx, sy, x, y] of [[w + .2, .1, 0, h / 2 + .05], [w + .2, .1, 0, -h / 2 - .05], [.1, h, -w / 2 - .05, 0], [.1, h, w / 2 + .05, 0]]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, .08), mat); b.position.set(x, y, 0); g.add(b);
    }
    scene.add(g); this.mirrorG = g;
  }

  _handBasis() {
    this.hand = ['Left', 'Right'].map((s, i) => {
      const R = (n) => this.rest[`bone_${s}${n}`].p, F = (n) => this.rest[`bone_${s}_Finger${n}`];
      const f = F('21').p.clone().sub(R('Hand')).normalize();
      const t = F('11').p.clone().sub(F('41').p).normalize();          // little -> index = thumb side
      t.addScaledVector(f, -t.dot(f)).normalize();
      const palm = i === 0 ? new V3().crossVectors(f, t) : new V3().crossVectors(t, f); // out of the palm
      const inv = basis(f, t, new Q4()).invert();
      const curl = new V3().crossVectors(f, palm).normalize();         // + folds fingers into the palm
      const local = (n, ax) => ax.clone().applyQuaternion(F(n).q.clone().invert()).normalize();
      const tdir = F('02').p.clone().sub(F('01').p).normalize();
      const fold = new V3().crossVectors(tdir, palm.clone().addScaledVector(t, -.75).addScaledVector(f, .35).normalize()).normalize();
      const fr = [1, 2, 3, 4].map((k) => ({ a: `bone_${s}_Finger${k}1`, b: `bone_${s}_Finger${k}2`, ca: local(k + '1', curl), cb: local(k + '2', curl), sp: local(k + '1', palm.clone().multiplyScalar(i === 0 ? 1 : -1)) }));
      return { s, f, t, palm, inv, fr, th: { a: `bone_${s}_Finger01`, b: `bone_${s}_Finger02`, ca: local('01', fold), cb: local('02', new V3().crossVectors(palm, t.clone().negate()).addScaledVector(fold, .45).normalize()) } };
    });
  }

  // Fit Gojo's height to the player's real eye height.
  fit(eyeHeight) { this.eyeH = eyeHeight; this.scale = clamp(eyeHeight / this.eye.y, .62, 1.2) * (this.grow || 1); this.root.scale.setScalar(this.scale); }

  setWorld(name, q, p) {
    const b = this.bones[name];
    if (p) b.position.copy(b.parent.worldToLocal(_e.copy(p)));
    b.quaternion.copy(b.parent.getWorldQuaternion(_q2).invert().multiply(q)); b.updateMatrixWorld(true);
  }

  limb(upper, lower, end, target, hint, restHint, bodyQ, twistQ) {
    const R = this.rest, s = this.scale, U = R[upper].p, L = R[lower].p, E = R[end].p;
    const from = this.bones[upper].getWorldPosition(new V3());
    const l1 = U.distanceTo(L) * s, l2 = L.distanceTo(E) * s;
    const dir = target.clone().sub(from), dist = dir.length() || .001; dir.divideScalar(dist);
    const d = clamp(dist, Math.abs(l1 - l2) + .01, (l1 + l2) * .999);
    const cos = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1);
    const side = hint.clone().addScaledVector(dir, -hint.dot(dir)).normalize();
    const elbow = from.clone().addScaledVector(dir, cos * l1).addScaledVector(side, Math.sqrt(1 - cos * cos) * l1);
    const reach = from.clone().addScaledVector(dir, d);
    const d1 = elbow.clone().sub(from), d2 = reach.sub(elbow);
    // Both segments bend in one plane, so share its normal instead of the hint.
    const nrm = new V3().crossVectors(dir, side), restDir = E.clone().sub(U).normalize();
    const restN = new V3().crossVectors(restDir, restHint).normalize();
    const turn = (rd, cd) => basis(cd, new V3().crossVectors(nrm, cd), new Q4()).multiply(basis(rd, new V3().crossVectors(restN, rd), new Q4()).invert());
    const q1 = turn(L.clone().sub(U), d1), rd2 = E.clone().sub(L), q2 = turn(rd2, d2);
    this.setWorld(upper, q1.clone().multiply(R[upper].q));
    if (twistQ) { // let the forearm share half the wrist's roll so the sleeve doesn't wring
      const rel = twistQ.clone().multiply(q2.clone().invert()); if (rel.w < 0) rel.set(-rel.x, -rel.y, -rel.z, -rel.w);
      const ax = d2.clone().normalize(), ang = 2 * Math.atan2(rel.x * ax.x + rel.y * ax.y + rel.z * ax.z, rel.w);
      q2.premultiply(_q.setFromAxisAngle(ax, clamp(ang, -2.4, 2.4) * .5));
    }
    this.setWorld(lower, q2.clone().multiply(R[lower].q));
  }

  poseFingers(i, h, dt) {
    const P = POSES[h.pose] || POSES.open, H = this.hand[i], S = this.fingers[i], charge = h.charge || 0;
    const T = [...P.t, ...P.f.flat()];
    for (let k = 0; k < 14; k++) {
      const s = S[k], finger = k < 2 ? 0 : 1 + Math.floor((k - 2) / 3);
      let goal = T[k]; if (k > 1 && (k - 2) % 3 < 2) goal -= this.look.bent ? this.look.bent[finger - 1][(k - 2) % 3] : this.look.curl * ((k - 2) % 3 ? .6 : 1) * (T[k] > 1 ? .3 : 1);
      goal += Math.sin(this.time * 1.3 + k * 1.9 + i * 2) * .022;                              // living hand
      if (charge > 0) goal += Math.sin(this.time * 47 + k * 2.3) * .035 * charge * charge;     // strain
      if (h.pose === 'cup') goal += Math.sin(this.time * 7 - finger * .9) * .10 * (k % 3 === 2 ? 1 : .4); // rolling fingers
      const freq = 26 - finger * 3.2, st = Math.min(dt, 1 / 45);                               // little finger trails the index
      s.v += ((goal - s.x) * freq * freq - s.v * 1.5 * freq) * st; s.x += s.v * st;
    }
    const set = (n, q) => this.bones[n].quaternion.copy(this.rest[n].l).multiply(q);
    set(H.th.a, _q.setFromAxisAngle(H.th.ca, S[0].x)); set(H.th.b, _q.setFromAxisAngle(H.th.cb, S[1].x));
    H.fr.forEach((f, k) => {
      const o = 2 + k * 3;
      set(f.a, _q.setFromAxisAngle(f.sp, S[o + 2].x).multiply(_q2.setFromAxisAngle(f.ca, S[o].x)));
      set(f.b, _q.setFromAxisAngle(f.cb, S[o + 1].x));
    });
    this.bones[`bone_${H.s}Hand`].updateMatrixWorld(true);
  }

  // pose: { head:{p,q}, hands:[{p,q,pose,charge}], } in world space; fx: { lift, flutter, aura }
  update(dt, pose, fx, camPos) {
    this.time += dt; const s = this.scale, { head } = pose;
    const fwd = new V3(0, 0, -1).applyQuaternion(head.q), pitch = Math.asin(clamp(fwd.y, -1, 1));
    if (Math.abs(fwd.y) > .9) fwd.set(0, Math.sign(fwd.y) * -1, 0).applyQuaternion(head.q).setY(0);
    const hy = Math.atan2(-fwd.x, -fwd.z), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
    const diff = wrap(hy - this.yaw); if (Math.abs(diff) > 1.6) this.yaw += diff - Math.sign(diff) * 1.6;
    this.yaw += wrap(hy - this.yaw) * damp(3 + Math.abs(diff) * 5, dt);
    const Qb = new Q4().setFromAxisAngle(new V3(0, 1, 0), this.yaw);

    // Spine hangs from the neck, so the body always lines up with the headset.
    const neckR = this.rest.bone_Neck.p, hipR = this.rest.bone_Hips.p;
    const headQ = head.q.clone();
    const neck = neckR.clone().sub(this.eye).multiplyScalar(s).applyQuaternion(headQ).add(head.p);
    const crouch = clamp(1 - neck.y / (neckR.y * s), 0, .8);
    const lean = clamp(crouch * 1.5 + Math.max(0, -pitch - .5) * .25, 0, 1.1) + Math.sin(this.time * 1.7) * .006;
    const Qs = Qb.clone().multiply(new Q4().setFromAxisAngle(new V3(1, 0, 0), -lean));
    const Qc = Qs.clone().multiply(new Q4().setFromAxisAngle(new V3(0, 1, 0), clamp(wrap(hy - this.yaw), -.6, .6) * .4));
    this.hips.copy(neck).sub(neckR.clone().sub(hipR).multiplyScalar(s).applyQuaternion(Qs));
    if (this.lastHips) this.vel.lerp(_d.copy(this.hips).sub(this.lastHips).divideScalar(Math.max(dt, .001)).clampLength(0, 8), damp(12, dt)); else this.lastHips = new V3();
    if (this.lastHips.distanceTo(this.hips) > 1.2) { this.feet.forEach((f) => { f.t = 1; f.pos.copy(this.hips); }); this.vel.set(0, 0, 0); }
    this.lastHips.copy(this.hips);
    this.setWorld('bone_Hips', Qb.clone().multiply(new Q4().setFromAxisAngle(new V3(1, 0, 0), -lean * .5)).multiply(this.rest.bone_Hips.q), this.hips);
    const spineP = this.rest.bone_Spine.p.clone().sub(hipR).multiplyScalar(s).applyQuaternion(Qs).add(this.hips);
    this.setWorld('bone_Spine', Qs.clone().multiply(this.rest.bone_Spine.q), spineP);
    this.setWorld('bone_Spine1', Qc.clone().multiply(this.rest.bone_Spine1.q));
    this.setWorld('bone_Neck', Qc.clone().slerp(headQ, .5).multiply(this.rest.bone_Neck.q), neck);
    this.setWorld('bone_Head', headQ.clone().multiply(this.rest.bone_Head.q));

    // Arms: hands land exactly on the controllers.
    pose.hands.forEach((h, i) => {
      const H = this.hand[i], side = i === 0 ? -1 : 1;
      const f = new V3(0, -1, 0).applyQuaternion(h.q), t = new V3(0, 0, -1).applyQuaternion(h.q);
      const shake = (h.charge || 0) ** 2 * .0035;
      const grip = h.p.clone().add(_d.set(Math.sin(this.time * 71), Math.sin(this.time * 83), Math.sin(this.time * 67)).multiplyScalar(shake));
      const wrist = grip.addScaledVector(f, -PALM * s), Qh = basis(f, t, new Q4()).multiply(H.inv);
      // Raise the shoulder a little when reaching up.
      const sh = this.rest[`bone_${H.s}Arm`].p.clone().sub(neckR).multiplyScalar(s).applyQuaternion(Qc).add(neck);
      const up = clamp((wrist.y - sh.y) / (.5 * s) + .2, 0, 1), roll = new Q4().setFromAxisAngle(new V3(0, 0, 1), side * up * .32);
      this.setWorld(`bone_${H.s}Clav`, Qc.clone().multiply(roll).multiply(this.rest[`bone_${H.s}Clav`].q));
      const hint = new V3(side * .45, -.75, .55).applyQuaternion(Qc);
      this.limb(`bone_${H.s}Arm`, `bone_${H.s}ForeArm`, `bone_${H.s}Hand`, wrist, hint, new V3(0, 0, 1), Qc, Qh);
      const hb = this.bones[`bone_${H.s}Hand`]; if (this.look.rubber) hb.scale.setScalar(h.far ? h.far.k : 1); // a stretched arm: the hand is far from where the arm ends
      if (h.far) { this.wrist[i].copy(wrist); this.setWorld(`bone_${H.s}Hand`, (h.far.q ? h.far.q.clone().multiply(H.inv) : Qh.clone()).multiply(this.rest[`bone_${H.s}Hand`].q), h.far.p); } else this.setWorld(`bone_${H.s}Hand`, Qh.clone().multiply(this.rest[`bone_${H.s}Hand`].q), wrist);
      this.poseFingers(i, h, dt);
      const palm = i === 0 ? 1 : -1;
      this.palm[i].set(palm * .075, -.02, 0).multiplyScalar(s).applyQuaternion(h.q).add(h.p);
      this.fdir[i].copy(f);
      // between the index and middle fingertips
      const B = (n) => this.bones[`bone_${H.s}_Finger${n}`], base = B('11').getWorldPosition(_d).add(B('21').getWorldPosition(_e)).multiplyScalar(.5).clone();
      this.tip[i].copy(B('12').getWorldPosition(_d)).add(B('22').getWorldPosition(_e)).multiplyScalar(.5); this.tip[i].addScaledVector(base.sub(this.tip[i]), -1.15);
    });

    // Legs: planted feet that take real steps.
    const speed = Math.hypot(this.vel.x, this.vel.z), fl = this.floor || 0;
    this.feet.forEach((ft, i) => {
      const S = i === 0 ? 'Left' : 'Right', side = i === 0 ? -1 : 1, ankR = this.rest[`bone_${S}Ankle`].p;
      const home = new V3(ankR.x * .92, 0, ankR.z * .5).multiplyScalar(s).applyQuaternion(Qb).add(_d.set(this.hips.x, 0, this.hips.z));
      home.x += this.vel.x * .13; home.z += this.vel.z * .13;
      if (this.air) { ft.pos.copy(home); ft.yaw = this.yaw; ft.t = 1; } // in the air: legs hang
      const other = this.feet[1 - i], far = Math.hypot(home.x - ft.pos.x, home.z - ft.pos.z), twist = Math.abs(wrap(this.yaw - ft.yaw));
      if (ft.t >= 1 && other.t >= .5 && (far > lerp(.16, .3, clamp(speed / 3)) || twist > .6)) { ft.t = 0; ft.from.copy(ft.pos); ft.fromYaw = ft.yaw; ft.dur = lerp(.3, .17, clamp(speed / 3)); }
      let arc = 0;
      if (ft.t < 1) {
        ft.t = Math.min(1, ft.t + dt / ft.dur); const e = smooth(0, 1, ft.t);
        ft.pos.lerpVectors(ft.from, home, e); ft.yaw = ft.fromYaw + wrap(this.yaw - ft.fromYaw) * e; arc = Math.sin(ft.t * Math.PI);
      }
      const Qf = new Q4().setFromAxisAngle(new V3(0, 1, 0), ft.yaw - side * .12);
      const Qa = Qf.clone().multiply(new Q4().setFromAxisAngle(new V3(1, 0, 0), -arc * .35));
      const ank = new V3(ft.pos.x, (ankR.y + arc * .11) * s + fl, ft.pos.z); const K = this.kick?.[i]; if (K) ank.copy(K.p); if (this.look.rubber) this.bones[`bone_${S}Ankle`].scale.setScalar(K ? K.k : 1);
      this.limb(`bone_${S}LegUpper`, `bone_${S}Leg`, `bone_${S}Ankle`, ank, new V3(side * .18, 0, -1).applyQuaternion(Qb), new V3(0, 0, -1), Qb);
      this.setWorld(`bone_${S}Ankle`, (K ? K.q.clone() : Qa).multiply(this.rest[`bone_${S}Ankle`].q), ank);
    });

    // Cloth follows on a spring.
    const goal = _d.copy(this.vel).multiplyScalar(-.035).clampLength(0, .1); goal.y *= .5;
    const st = Math.min(dt, 1 / 45);
    this.swingV.addScaledVector(_c.copy(goal).sub(this.swing), 130 * st).multiplyScalar(Math.exp(-7 * st)); this.swing.addScaledVector(this.swingV, st);
    this.uni.uSwing.value.copy(this.swing); this.uni.uFl.value = this.floor || 0;
    this.uni.uFlutter.value = lerp(this.uni.uFlutter.value, clamp(fx.flutter + speed * .18), damp(6, dt));
    this.uni.uLift.value = lerp(this.uni.uLift.value, fx.lift, damp(5, dt));
    this.uni.uAura.value.lerp(fx.aura, damp(8, dt)); this.uni.uCam.value.copy(camPos);
    this.root.updateMatrixWorld(true);
  }
  showHead(v) { for (const m of this.head) m.visible = v; }
}
