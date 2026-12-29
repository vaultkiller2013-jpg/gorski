import * as THREE from 'three';
import { world, beginEnergy, V3, Q4, clamp, damp, lerp, smooth, HALF } from './shared.js';
import { buildWorld, buildSign } from './world.js';
import { Avatar } from './avatar.js';
import { Dummy } from './dummy.js';
import { Particles, Arcs, Shocks, Sound, RED } from './vfx.js';
import { Powers, TUNE } from './powers.js';

const $ = (id) => document.getElementById(id);
const renderer = new THREE.WebGLRenderer({ antialias: true, stencil: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(innerWidth, innerHeight);
renderer.xr.enabled = true; renderer.xr.setReferenceSpaceType('local-floor'); renderer.xr.setFoveation(.6);
$('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, .04, 900);
const rig = new THREE.Group(); scene.add(rig); rig.position.set(0, 0, 4.2);
addEventListener('resize', () => { if (renderer.xr.isPresenting) return; camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });

const land = buildWorld(scene); buildSign(scene);
const fx = { parts: new Particles(scene), arcs: new Arcs(scene), shocks: new Shocks(scene), sound: new Sound() };
const dummy = new Dummy(scene, new V3(0, 0, -.8));
dummy.onLand = (p, v) => { if (v > 4) { fx.parts.smoke(p, .1, 2, new THREE.Color(.6, .53, .4), 1.2, .3); fx.parts.chips(p, .3, 4, 2, 1.2); fx.sound.play('dummy_land', { p, vol: clamp(v / 12, .2, .9), rate: .85 + Math.random() * .35, gap: .09 }); } };

// ---- controllers -----------------------------------------------------------------------------
const src = [null, null], grips = [null, null];
for (let i = 0; i < 2; i++) {
  const g = renderer.xr.getControllerGrip(i); rig.add(g);
  g.addEventListener('connected', (e) => { const h = e.data.handedness === 'left' ? 0 : 1; if (e.data.gripSpace) { src[h] = e.data; grips[h] = g; } });
  g.addEventListener('disconnected', () => { const h = grips.indexOf(g); if (h >= 0) { src[h] = null; grips[h] = null; } });
}
const mk = () => ({ p: new V3(), q: new Q4(), local: new V3(), grip: 0, trigger: 0, pose: 'open', charge: 0 });
const pose = { head: { p: new V3(), q: new Q4() }, hands: [mk(), mk()] };
let turned = false, fitT = -1, fitMax = 0;

function readXR(dt) {
  const cam = renderer.xr.getCamera(); // drives the head; three applies the rig transform
  rig.updateMatrixWorld(true); camera.getWorldPosition(pose.head.p); camera.getWorldQuaternion(pose.head.q);
  pose.hands.forEach((h, i) => {
    const s = src[i], g = grips[i];
    if (s && g && g.visible) {
      g.matrixWorld.decompose(h.p, h.q, _s); h.q.multiply(WRIST); h.local.copy(rig.worldToLocal(_v.copy(h.p)));
      const b = s.gamepad ? s.gamepad.buttons : []; h.trigger = b[0] ? b[0].value : 0; h.grip = b[1] ? b[1].value : 0;
    } else { h.trigger = h.grip = 0; restHand(h, i, dt); }
  });
  // Left stick moves where you look, right stick snap-turns around your head.
  const ax = (i) => { const a = src[i]?.gamepad?.axes; return a ? (a.length > 3 ? [a[2], a[3]] : [a[0] || 0, a[1] || 0]) : [0, 0]; };
  const [mx, my] = ax(0), [tx] = ax(1), mag = Math.hypot(mx, my);
  if (mag > .15) { _v.set(0, 0, -1).applyQuaternion(pose.head.q); const y = Math.atan2(-_v.x, -_v.z), sp = 3.4 * smooth(.15, 1, mag) / mag * dt; rig.position.x += (mx * Math.cos(y) + my * Math.sin(y)) * sp; rig.position.z += (-mx * Math.sin(y) + my * Math.cos(y)) * sp; }
  if (Math.abs(tx) > .65 && !turned) { turned = true; const a = -Math.sign(tx) * Math.PI / 6; rig.position.sub(pose.head.p).applyAxisAngle(_up, a).add(pose.head.p); rig.position.y = 0; rig.rotation.y += a; } else if (Math.abs(tx) < .35) turned = false;
  const L = HALF - .4, hp = pose.head.p; rig.position.x += clamp(hp.x, -L, L) - hp.x; rig.position.z += clamp(hp.z, -L, L) - hp.z;
  // Size Gojo to the player once their standing height is known.
  if (fitT >= 0 && fitT < 2.5) { fitT += dt; const y = pose.head.p.y; if (y > .6 && y < 2.4 && y > fitMax) { fitMax = y; avatar.fit(y); } }
}
function restHand(h, i, dt) { // controller asleep: let the arm hang
  _v.set(0, 0, -1).applyQuaternion(pose.head.q); const y = Math.atan2(-_v.x, -_v.z), side = i ? 1 : -1;
  h.p.lerp(_w.set(side * .27, -.82 * avatar.scale, -.05).applyAxisAngle(_up, y).add(pose.head.p), damp(10, dt));
  h.q.slerp(_q.setFromEuler(new THREE.Euler(-.1, y, side * .12, 'YXZ')), damp(10, dt)); h.local.copy(rig.worldToLocal(_x.copy(h.p)));
}
// Fingers lie along a held controller, not square to its handle, so pointing follows your aim.
const WRIST = new Q4().setFromAxisAngle(new V3(1, 0, 0), .75);
const _v = new V3(), _w = new V3(), _x = new V3(), _s = new V3(), _q = new Q4(), _up = new V3(0, 1, 0);

// ---- preview without a headset: the same virtual hands feed the same detectors ----------------------
const sim = { act: null, t: 0, keep: 'open', yaw: 0, orbit: { a: .62, e: .16, d: 4.1 }, keys: {}, look: new V3(0, 1.3, 2.6) };
const aimQ = (f, t) => { // grip orientation from finger and thumb directions: fingers = -Y, thumb = -Z
  const y = f.clone().normalize().negate(), z = t.clone().addScaledVector(y, -t.dot(y)).normalize().negate(), x = new V3().crossVectors(y, z); return new Q4().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };
const SIDE = { rest: (s) => [[s * .30, .86, -.10], [s * .05, -1, -.12], [s * -.1, 0, -1]], show: (s) => [[s * .24, 1.38, -.42], [0, .92, -.4], [s * -1, .1, 0]], aim: (s) => [[s * .16, 1.42, -.52], [s * -.05, .22, -1], [0, 1, .2]], cupL: (s) => [[s * .17, 1.25, -.40], [s * -.25, .1, -1], [0, 1, 0]], wind: (s) => [[s * .34, 1.52, .02], [s * .1, .9, -.2], [s * -1, .2, 0]], thrown: (s) => [[s * .12, 1.42, -.68], [0, .05, -1], [s * -.6, .8, 0]] };
function simulate(dt) {
  const t = sim.t += dt, k = sim.keys; const mv = new V3((k.d ? 1 : 0) - (k.a ? 1 : 0), 0, (k.s ? 1 : 0) - (k.w ? 1 : 0));
  if (mv.lengthSq()) { mv.normalize().applyAxisAngle(_up, sim.orbit.a); rig.position.addScaledVector(mv, 2.6 * dt); const L = HALF - .5; rig.position.x = clamp(rig.position.x, -L, L); rig.position.z = clamp(rig.position.z, -L, L); }
  const td = dummy.center, face = Math.atan2(-(td.x - rig.position.x), -(td.z - rig.position.z)); sim.yaw += Math.atan2(Math.sin(face - sim.yaw), Math.cos(face - sim.yaw)) * damp(5, dt);
  rig.rotation.y = sim.yaw; rig.updateMatrixWorld(true);
  pose.head.p.set(Math.sin(t * .8) * .008, 1.735 + Math.sin(t * 1.6) * .005, 0).applyMatrix4(rig.matrixWorld);
  pose.head.q.setFromEuler(new THREE.Euler(-.03 + Math.sin(t * .6) * .02, sim.yaw, 0, 'YXZ'));
  const goal = ['rest', 'rest'], btn = [[0, 0], [0, 0]]; let speed = 9, circ = 0;
  if (sim.act === 'blue') {
    if (t < 2.6 && !powers.blues.some((b) => b.on)) { goal[0] = goal[1] = 'cupL'; circ = smooth(.3, .6, t); sim.mark = t; }
    else { const u = t - sim.mark; goal[0] = u < .5 ? 'cupL' : 'rest'; goal[1] = u < .75 ? 'cupL' : u < 1.25 ? 'wind' : u < 1.75 ? 'thrown' : 'rest'; btn[1] = u > .45 && u < 1.36 ? [1, 0] : [0, 0]; speed = u > .3 && u < .6 ? 20 : u > 1.25 && u < 1.7 ? 17 : 9; if (u > .3 && u < .75) sim.reach = powers.blues.find((b) => b.on && b.state !== 'fly'); else sim.reach = null; if (u > 2.4) sim.act = null; }
  } else if (sim.act === 'red') { goal[1] = 'aim'; btn[1] = [0, 1]; if (t > TUNE.redWait + TUNE.redCharge + .8) sim.act = null; }
  else if (sim.keep !== 'open') { goal[0] = goal[1] = 'show'; btn[0] = btn[1] = { point: [1, 0], two: [0, 1], fist: [1, 1] }[sim.keep]; }
  pose.hands.forEach((h, i) => {
    const s = i ? 1 : -1, [p, f, th] = SIDE[goal[i]](s); _v.set(...p);
    if (circ) { const a = t * 9.5 + (i ? 0 : Math.PI); _v.set(Math.cos(a) * .13 * circ + s * .13 * (1 - circ), 1.25 + Math.sin(a) * .13 * circ, -.42 + s * .02); }
    if (i === 1 && sim.act === 'blue' && sim.reach && goal[1] === 'cupL') { rig.worldToLocal(_v.copy(sim.reach.p)); _v.x += .05; _v.z += .03; }
    h.local.lerp(_v, circ ? damp(30, dt) : damp(speed, dt)); h.p.copy(h.local).applyMatrix4(rig.matrixWorld);
    _q.copy(rig.quaternion).multiply(aimQ(new V3(...f), new V3(...th))); h.q.slerp(_q, damp(speed * 1.2, dt)); [h.grip, h.trigger] = btn[i];
  });
  const o = sim.orbit; sim.look.lerp(_v.set(rig.position.x, 1.25, rig.position.z).add(_w.copy(dummy.center).setY(1.1).sub(_v).multiplyScalar(.4).clampLength(0, 2)), damp(4, dt));
  const wide = Math.max(1, 1.25 / camera.aspect); camera.position.set(Math.sin(o.a) * Math.cos(o.e), Math.sin(o.e), Math.cos(o.a) * Math.cos(o.e)).multiplyScalar(o.d * wide).add(sim.look); camera.position.y = Math.max(.25, camera.position.y); camera.lookAt(sim.look);
}

// ---- loop ----------------------------------------------------------------------------------------------
let avatar, powers, last = 0; const camP = new V3();
function frame(now) {
  const dt = clamp((now - last) / 1000, .001, .05); last = now; world.uTime.value += dt; beginEnergy();
  const xr = renderer.xr.isPresenting; if (xr) readXR(dt); else simulate(dt);
  camera.getWorldPosition(camP); if (xr) camP.copy(pose.head.p);
  if (xr) fx.sound.listen(pose.head.p, pose.head.q); else fx.sound.listen(camera.getWorldPosition(_x), camera.getWorldQuaternion(_q)); powers.update(dt, pose.hands, pose.head.p); avatar.update(dt, pose, powers.out, camP);
  dummy.update(dt, pose.head.p); fx.parts.update(dt); fx.arcs.update(dt, camP); fx.shocks.update(dt);
  land.blobs[0].set(avatar.hips.x, avatar.hips.z, .55, .5); const c = dummy.center; land.blobs[1].set(c.x, c.z, .5 + c.y * .22, clamp(.62 - c.y * .16, 0, .6));
  renderer.render(scene, camera);
}

function present(on) {
  avatar.showHead(!on); document.body.classList.toggle('xr', on);
  if (on) { rig.add(camera); rig.rotation.set(0, 0, 0); rig.position.set(0, 0, 4.2); camera.position.set(0, 0, 0); camera.quaternion.identity(); fitT = 0; fitMax = 0; }
  else { scene.add(camera); avatar.fit(1.735); camera.fov = 55; camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); }
  dummy.reset();
}
let session = null;
async function enterVR() {
  fx.sound.start(); if (session) { session.end(); return; }
  try {
    const s = await navigator.xr.requestSession('immersive-vr', { requiredFeatures: ['local-floor'], optionalFeatures: ['bounded-floor'] });
    session = s; s.addEventListener('end', () => { session = null; src.fill(null); grips.fill(null); present(false); });
    await renderer.xr.setSession(s); present(true);
  } catch (e) { console.error(e); if (session) session.end(); $('note').textContent = 'VR did not start. Check that the headset is awake and VR is allowed for this site, then press Enter VR again.'; }
}
async function setupXR() {
  const b = $('vr'), ok = navigator.xr && await navigator.xr.isSessionSupported('immersive-vr').catch(() => false);
  if (ok) { b.disabled = false; b.onclick = enterVR; } else { b.textContent = 'No headset here'; $('note').textContent = 'Open this page in your headset’s browser to play in VR. You can try the powers here first.'; }
}
function act(n) { fx.sound.start(); if (n === 'blue' || n === 'red') { if (sim.act) return; sim.keep = 'open'; sim.act = n; sim.t = 0; } else sim.keep = sim.keep === n ? 'open' : n; document.querySelectorAll('[data-act]').forEach((b) => b.setAttribute('aria-pressed', String(sim.keep === b.dataset.act))); }
document.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => act(b.dataset.act)));
addEventListener('keydown', (e) => { const k = e.key.toLowerCase(); sim.keys[k] = true; if (!e.repeat && { q: 1, e: 1 }[k]) act(k === 'q' ? 'blue' : 'red'); }); addEventListener('keyup', (e) => { sim.keys[e.key.toLowerCase()] = false; });
const el = renderer.domElement, ptr = new Map(); let pinch = 0;
el.addEventListener('pointerdown', (e) => { ptr.set(e.pointerId, [e.clientX, e.clientY]); el.setPointerCapture(e.pointerId); pinch = 0; });
el.addEventListener('pointermove', (e) => { const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; const o = sim.orbit;
  if (ptr.size === 1) { o.a -= dx * .006; o.e = clamp(o.e + dy * .005, -.1, 1.2); } else { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) o.d = clamp(o.d * pinch / d, 1.2, 9); pinch = d; } });
for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, (e) => { ptr.delete(e.pointerId); pinch = 0; });
el.addEventListener('wheel', (e) => { e.preventDefault(); sim.orbit.d = clamp(sim.orbit.d * Math.exp(e.deltaY * .001), 1.2, 9); }, { passive: false });

Avatar.load(scene).then((a) => {
  avatar = a; powers = new Powers(scene, fx, dummy, avatar);
  powers.haptic = (i, v, ms) => { const g = src[i]?.gamepad, h = g?.hapticActuators?.[0]; try { if (h?.pulse) h.pulse(clamp(v), ms); } catch { /* optional */ } };
  scene.add(camera); pose.hands.forEach((h, i) => h.local.set(i ? .3 : -.3, .9, -.1)); $('load').remove(); renderer.setAnimationLoop(frame); setupXR();
  let clock = 0; window.game = { step: (n = 1, dt = 1 / 60) => { renderer.setAnimationLoop(null); while (n--) { clock ||= last; clock += dt * 1000; frame(clock); } }, avatar, powers, dummy, pose, rig, sim, camera, renderer, scene, fx, act, enterVR, TUNE, RED };
}).catch((e) => { console.error(e); $('load').textContent = 'The game files did not load. Refresh the page to try again.'; });
