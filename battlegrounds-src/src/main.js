import * as THREE from 'three';
import { world, beginEnergy, V3, Q4, clamp, damp, lerp, smooth, } from './shared.js';
import { keep, floorAt } from './place.js';
import { buildWorld, buildSign } from './world.js';
import { Avatar } from './avatar.js';
import { Dummy } from './dummy.js';
import { Particles, Arcs, Shocks, Sound, Shade, Scars, RED } from './vfx.js';
import { Powers, TUNE } from './powers.js';
import { Hud } from './hud.js';
import { Gore } from './gore.js';
import { Domain } from './domain.js';
import { Doll } from './doll.js';
import { Sukuna } from './sukuna.js';
import { Shrine } from './shrine.js';
import { Heart } from './heart.js';
import { Luffy } from './luffy.js';
import { Teach, TT } from './teach.js';
import { Menu, WHO } from './menu.js';

const $ = (id) => document.getElementById(id);
const renderer = new THREE.WebGLRenderer({ antialias: true, stencil: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(innerWidth, innerHeight);
renderer.xr.enabled = true; renderer.xr.setReferenceSpaceType('local-floor'); renderer.xr.setFoveation(.6);
$('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, .04, 900);
const rig = new THREE.Group(); scene.add(rig); rig.position.set(0, 0, 4.2);
const low = new THREE.Group(); rig.add(low); // sinks when you crouch, and takes your eyes and hands down with it
addEventListener('resize', () => { if (renderer.xr.isPresenting) return; camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });

const land = buildWorld(scene); land.blobs[2].set(0, 0, 1, 0); const sign = buildSign(scene);
const fx = { parts: new Particles(scene), arcs: new Arcs(scene), shocks: new Shocks(scene), sound: new Sound(), shade: new Shade(scene), scars: new Scars(scene), freeze: 0 };
const dummy = new Dummy(scene, new V3(0, 0, -.8));
let doll; const foes = [dummy];
function wire(dummy) {
dummy.onLand = (p, v) => { if (v > 4) { fx.parts.smoke(p, .1, 2, new THREE.Color(.6, .53, .4), 1.2, .3); fx.parts.chips(p, .3, 4, 2, 1.2); fx.sound.play('dummy_land', { p, vol: clamp(v / 12, .2, .9), rate: .85 + Math.random() * .35, gap: .09 }); } };

dummy.wallT = 0;
dummy.onWall = (p, ax, v, edge) => { if (world.uTime.value - dummy.wallT < .25) return; dummy.wallT = world.uTime.value; const n = new V3(ax === 'x' ? 1 : 0, 0, ax === 'z' ? 1 : 0), c = new THREE.Color(.6, .85, 1); if (!edge) { fx.parts.smoke(p, .2, 6, new THREE.Color(.7, .66, .58), 2.4, .45); fx.parts.sparks(p, 6, 1, 4, .012, .4); fx.shocks.add('ring', p, new THREE.Color(.9, .85, .75), .1, .5 + v * .05, .35, n); fx.sound.play('thump', { p, vol: clamp(v / 16, .4, 1.3), rate: 1.1 }); return; } // the barrier ripples
  fx.shocks.add('ring', p, c, .2, 1 + v * .13, .6, n); fx.shocks.add('ring', p, c, .1, .6 + v * .07, .4, n); fx.sound.play('dummy_hit', { p, vol: clamp(v / 18, .4, 1.3), rate: .75 }); };
dummy.onGone = () => { fx.parts.smoke(dummy.center, .3, 14, new THREE.Color(.8, .84, .9), 2.5, .6); fx.parts.outflow(dummy.center, .3, new THREE.Color(.4, .7, 1), 50, 2.5, .01, 1); };
dummy.onReturn = () => { // too far to practise on: back in front of the player
  const poof = (q) => { fx.parts.smoke(q, .3, 10, new THREE.Color(.85, .87, .9), 2.2, .55); fx.shocks.add('disc', q, new THREE.Color(.7, .85, 1), .2, 1.8, .4); }; poof(dummy.center);
  const f = powers.flat, h = pose.head.p, s = dummy.side, at = new V3(h.x + f.x * 4.8 - f.z * s, 0, h.z + f.z * 4.8 + f.x * s); keep(at, .9); const { x, z } = at; dummy.place(x, z, Math.atan2(h.x - x, h.z - z)); poof(new V3(x, .9, z)); fx.sound.play('dummy_grab', { p: new V3(x, 1, z), rate: .7 }); };
}
wire(dummy);

// ---- controllers -----------------------------------------------------------------------------
const src = [null, null], grips = [null, null];
for (let i = 0; i < 2; i++) {
  const g = renderer.xr.getControllerGrip(i); low.add(g);
  g.addEventListener('connected', (e) => { const h = e.data.handedness === 'left' ? 0 : 1; if (e.data.gripSpace) { src[h] = e.data; grips[h] = g; } });
  g.addEventListener('disconnected', () => { const h = grips.indexOf(g); if (h >= 0) { src[h] = null; grips[h] = null; } });
}
const mk = () => ({ p: new V3(), q: new Q4(), local: new V3(), grip: 0, trigger: 0, face: 0, face2: 0, pose: 'open', charge: 0 });
const pose = { head: { p: new V3(), q: new Q4() }, hands: [mk(), mk()] };
let turned = false, clicked = false, fitT = -1, fitMax = 0;

function readXR(dt) {
  const cam = renderer.xr.getCamera(); // drives the head; three applies the rig transform
  rig.updateMatrixWorld(true); camera.getWorldPosition(pose.head.p); camera.getWorldQuaternion(pose.head.q);
  pose.hands.forEach((h, i) => {
    const s = src[i], g = grips[i];
    if (s && g && g.visible) {
      g.matrixWorld.decompose(h.p, h.q, _s); h.q.multiply(WRIST); h.local.copy(low.worldToLocal(_v.copy(h.p))); if (squat > .05) h.p.y = Math.max(h.p.y, rig.position.y + .05);
      const b = s.gamepad ? s.gamepad.buttons : []; h.trigger = b[0] ? b[0].value : 0; h.grip = b[1] ? b[1].value : 0; h.face = b[4] ? b[4].value : 0; h.face2 = b[5] ? b[5].value : 0; h.stick = b[3] ? b[3].value : 0; // X or A, Y or B, stick click
    } else if (powers.who === 'luffy' && powers.luffy.arms[i].s === 'back') { h.p.copy(h.local).applyMatrix4(low.matrixWorld); } // out of the headset's sight behind your back: the arm stays stretched
    else { h.trigger = h.grip = h.face = h.face2 = h.stick = 0; restHand(h, i, dt); }
  });
  // Either stick clicked opens the menu. The right one held in, or pulled back and held, is a crouch.
  const ax = (i) => { const a = src[i]?.gamepad?.axes; return a ? (a.length > 3 ? [a[2], a[3]] : [a[0] || 0, a[1] || 0]) : [0, 0]; }, [tx, ty] = ax(1), [L, R] = pose.hands.map((h) => h.stick > .5), was = press; press = R ? press + dt : 0;
  if (L && !clicked || !R && was > 0 && was < .28) menu.show(!menu.on, pose.head.p, powers.flat, rig.scale.y); clicked = L; crouch(dt, press >= .28 || ty > (squat > .5 ? .4 : .65) && ty > Math.abs(tx), camera.position.y); menu.input(pose.hands, avatar.tip);
  // Left stick moves where you look, right stick snap-turns around your head.
  const [mx, my] = ax(0), mag = Math.hypot(mx, my);
  going = mag > .92 && squat < .3 ? going + dt : 0; // keep the stick pushed all the way and you break into a run
  if (mag > .15) { _v.set(0, 0, -1).applyQuaternion(pose.head.q); const y = Math.atan2(-_v.x, -_v.z), sp = 3.4 * (1 + .9 * smooth(.5, 1.6, going)) * (powers.who === 'luffy' ? powers.luffy.run : 1) * (1 - .45 * squat) * smooth(.15, 1, mag) / mag * dt; rig.position.x += (mx * Math.cos(y) + my * Math.sin(y)) * sp; rig.position.z += (-mx * Math.sin(y) + my * Math.cos(y)) * sp; }
  if (Math.abs(tx) > .65 && Math.abs(tx) > ty && !turned) { turned = true; const a = -Math.sign(tx) * Math.PI / 6; rig.position.sub(pose.head.p).applyAxisAngle(_up, a).add(pose.head.p); rig.rotation.y += a; } else if (Math.abs(tx) < .35) turned = false;
  hold();
  // Size Gojo to the player once their standing height is known.
  if (fitT >= 0 && fitT < 2.5) { fitT += dt; const y = pose.head.p.y; if (y > .6 && y < 2.4 && y > fitMax) { fitMax = y; avatar.fit(y); } }
}
// Hold to crouch, let go to stand. Someone who is already kneeling for real goes down less.
let squat = 0, press = 0;
function crouch(dt, on, eye) { squat = lerp(squat, on && !avatar.air ? 1 : 0, damp(13, dt)); if (squat < .002) squat = 0; low.position.y = -squat * clamp(eye - .92, 0, .80); }
// Walls stop you, and the ground holds you up.
const _h = new V3(); let drop = 0, going = 0;
function hold(dt = 1 / 72) { const hp = pose.head.p; _h.copy(hp); if (keep(_h, .3, rig.position.y)) { rig.position.x += _h.x - hp.x; rig.position.z += _h.z - hp.z; } stand(dt); }
function stand(dt) { if (powers.who === 'luffy') return; const hp = renderer.xr.isPresenting ? pose.head.p : rig.position, g = floorAt(hp.x, hp.z, rig.position.y); if (rig.position.y > g + .02) { drop += 9.8 * dt; rig.position.y = Math.max(g, rig.position.y - drop * dt); } else { drop = 0; rig.position.y = g; } avatar.floor = rig.position.y; avatar.air = rig.position.y > g + .3; }
function restHand(h, i, dt) { // controller asleep: let the arm hang
  _v.set(0, 0, -1).applyQuaternion(pose.head.q); const y = Math.atan2(-_v.x, -_v.z), side = i ? 1 : -1;
  h.p.lerp(_w.set(side * .27, -.82 * avatar.scale, -.05).applyAxisAngle(_up, y).add(pose.head.p), damp(10, dt));
  h.q.slerp(_q.setFromEuler(new THREE.Euler(-.1, y, side * .12, 'YXZ')), damp(10, dt)); h.local.copy(low.worldToLocal(_x.copy(h.p)));
}
// Fingers lie along a held controller, not square to its handle, so pointing follows your aim.
const WRIST = new Q4().setFromAxisAngle(new V3(1, 0, 0), .75);
const _v = new V3(), _w = new V3(), _x = new V3(), _s = new V3(), _q = new Q4(), _up = new V3(0, 1, 0);

// ---- preview without a headset: the same virtual hands feed the same detectors ----------------------
const sim = { act: null, t: 0, keep: 'open', yaw: 0, orbit: { a: .62, e: .16, d: 4.1 }, keys: {}, look: new V3(0, 1.3, 2.6) };
const aimQ = (f, t) => { // grip orientation from finger and thumb directions: fingers = -Y, thumb = -Z
  const y = f.clone().normalize().negate(), z = t.clone().addScaledVector(y, -t.dot(y)).normalize().negate(), x = new V3().crossVectors(y, z); return new Q4().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };
const SIDE = { tface: (s) => [[s * .06, 1.60, -.62], [0, .2, -1], [s * -1, .1, 0]], tdownA: (s) => [[s * .26, 1.35, -.42], [s * .1, 0, -1], [s * -1, 0, 0]], tdownB: (s) => [[s * .28, .62, -.42], [s * .1, 0, -1], [s * -1, 0, 0]], tupB: (s) => [[s * .30, 1.75, -.40], [0, 1, -.3], [s * 1, 0, 0]], tball: (s) => [[s * .16, 1.22, -.36], [s * -.1, .35, -1], [0, 1, .3]], tballF: (s) => [[s * .16, 1.36, -.72], [s * -.1, .35, -1], [0, 1, .3]], tcock: (s) => [[s * .26, 1.28, -.02], [0, .05, -1], [s * -.3, 1, 0]], tpunch: (s) => [[s * .10, 1.42, -.74], [0, 0, -1], [s * -.3, 1, 0]], tcross: (s) => [[s * -.05, 1.36, -.30 - s * .05], [s * -.8, .3, -.5], [0, 1, .3]], twide: (s) => [[s * .74, 1.42, -.12], [s * 1, 0, -.1], [0, 1, 0]], tslamA: (s) => [[s * .20, 1.65, -.30], [0, 0, -1], [s * -.3, 1, 0]], tslamB: (s) => [[s * .16, .42, -.48], [0, -1, -.2], [s * -.3, 0, -1]], tair: (s) => [[s * .32, 1.62, -.50], [0, .5, -1], [s * -1, .3, 0]], tairB: (s) => [[s * .32 - .5, 1.05, -.30], [0, .1, -1], [s * -1, .3, 0]], tout: (s) => [[s * .16, 1.40, -.60], [0, .1, -1], [s * -1, .25, 0]], nbang: (s) => [[s * .07, 1.33, -.13], [s * -1, .1, -.15], [0, 1, 0]], noff: (s) => [[s * .20, 1.33, -.50], [s * -1, .1, -.2], [0, 1, 0]], nsky: (s) => [[s * .20, 2.12, -.12], [0, 1, -.1], [s * -1, 0, 0]], nwide: (s) => [[s * .55, 1.35, -.35], [0, .3, -1], [0, 1, .3]], nclap: (s) => [[s * .06, 1.35, -.42], [0, .4, -1], [0, 1, .4]], bite: (s) => [[s * -.20, 1.645, -.17], [s * -1, .02, -.12], [0, 1, .1]], cock: (s) => [[s * .33, 1.30, .20], [0, -.05, -1], [s * -.5, .8, 0]], behind: (s) => [[s * .26, 1.18, .36], [s * .1, -.2, 1], [0, 1, .2]], circ: (s) => [[s * .30, 1.32, -.42], [s * -.1, .2, -1], [0, 1, .2]], throwF: (s) => [[s * .10, 1.42, -.68], [0, 0, -1], [s * -.6, .8, 0]], mouth: (s) => [[s * .075, 1.655, -.235], [s * -.75, .5, -.45], [0, -.1, 1]], ground: (s) => [[s * .22, .17, -.46], [0, -1, -.15], [s * -.3, 0, -1]], eyeF: (s) => [[s * .045, 1.60, -.235], [0, 1, -.06], [s * -1, 0, .1]], brace: (s) => [[s * .34, 1.0, -.2], [0, -.2, -1], [s * -.5, .8, 0]], aimF: (s) => [[s * .13, 1.47, -.60], [s * -.03, .02, -1], [s * -.3, 1, 0]], flickA: (s) => [[s * .34, 1.42, -.36], [s * .95, .2, -.5], [s * -.1, 1, 0]], flickB: (s) => [[s * .02, 1.40, -.60], [s * -.55, .02, -1], [s * -.1, 1, 0]], xA: (s) => [[s * .24, 1.42, -.40], [s * .25, 1, -.2], [s * -1, .2, 0]], xB: (s) => [[s * -.10, 1.42, -.46 - s * .03], [s * -.62, .8, -.12], [s * -.8, -.6, 0]], fireF: (s) => [[s * .10, 1.34, -.44], [s * -.15, .1, -1], [s * -.3, 1, 0]], apart: (s) => [[s * .30, 1.32, -.40], [s * -.1, .4, -1], [s * -.2, 1, 0]], clap: (s) => [[s * .075, 1.34, -.46], [0, .4, -1], [s * -.2, 1, 0]], bowF: (s) => [[s * .06, 1.45, -.68], [0, .02, -1], [s * -.3, 1, 0]], bowR: (s) => [[s * .10, 1.45, -.12], [s * -.1, .02, -1], [s * -.3, 1, 0]], yank: (s) => [[s * .30, 1.62, -.16], [s * .1, .5, -1], [s * -.6, .8, 0]], chestA: (s) => [[s * .10, 1.36, -.42], [s * -.35, .02, 1], [s * -.2, 1, 0]], chestB: (s) => [[s * .012, 1.375, -.165], [s * -.35, -.05, 1], [s * -.2, 1, 0]], chestC: (s) => [[s * .10, 1.42, -.50], [s * -.5, .55, -.6], [s * -.8, .1, .3]], shrineF: (s) => [[s * .055, 1.34, -.38], [0, 1, -.18], [s * -.2, .1, 1]], worldA: (s) => [[s * .46, 1.72, -.30], [s * .5, .75, -.5], [s * -.6, .6, 0]], worldB: (s) => [[s * -.26, 1.06, -.50], [s * -.8, -.15, -.6], [s * -.2, .9, -.2]], sign: (s) => [[s * .10, 1.38, -.36], [0, 1, -.12], [s * -.25, .1, 1]], over: (s) => [[s * (sim.job[2] || 0), 1.62 - (sim.lower || 0) * .5, -.62], [0, -.1, -1], [s * -1, .3, 0]], pray: (s) => [[s * .045, 1.30, -.34], [0, 1, -.25], [0, .25, 1]], swipeF: (s) => [[s * .12, 1.55, -.74], [s * .1, .3, -1], [s * -1, .1, 0]], palmUp: (s) => [[s * .15, 1.52, -.60], [0, 1, .12], [s * -1, 0, 0]], palmOut: (s) => [[s * .15, 1.40, -.64], [0, 1, -.15], [s * -1, 0, 0]], pushIn: (s) => [[s * .14, 1.28, -.26], [0, 1, -.2], [s * -1, 0, 0]], palmBack: (s) => [[s * .24, 1.30, -.10], [0, 1, -.15], [s * -1, 0, 0]], gripAt: (s) => [[s * .16, 1.44, -.46], [0, .3, -1], [s * -.6, .8, 0]], guard: (s) => [[s * .17, 1.36, -.20], [0, .1, -1], [s * -.3, 1, 0]], jab: (s) => [[s * .05, 1.42, -.70], [0, 0, -1], [s * -.9, .4, 0]], swipeA: (s) => [[s * -.24, 1.45, -.46], [0, .5, -1], [s * -1, .1, 0]], swipeB: (s) => [[s * .62, 1.5, -.36], [s * .5, .4, -1], [s * -1, .1, 0]], rest: (s) => [[s * .30, .86, -.10], [s * .05, -1, -.12], [s * -.1, 0, -1]], show: (s) => [[s * .24, 1.38, -.42], [0, .92, -.4], [s * -1, .1, 0]], aim: (s) => [[s * .16, 1.42, -.52], [s * -.05, .22, -1], [0, 1, .2]], cupL: (s) => [[s * .17, 1.25, -.40], [s * -.25, .1, -1], [0, 1, 0]], wind: (s) => [[s * .34, 1.52, .02], [s * .1, .9, -.2], [s * -1, .2, 0]], thrown: (s) => [[s * .12, 1.42, -.68], [0, .05, -1], [s * -.6, .8, 0]] };
function simulate(dt) {
  const t = sim.t += dt, k = sim.keys; const mv = new V3((k.d ? 1 : 0) - (k.a ? 1 : 0), 0, (k.s ? 1 : 0) - (k.w ? 1 : 0));
  if (mv.lengthSq()) { mv.normalize().applyAxisAngle(_up, sim.orbit.a); rig.position.addScaledVector(mv, 2.6 * dt); }
  _v.copy(rig.position); if (keep(_v, .35, rig.position.y)) { rig.position.x = _v.x; rig.position.z = _v.z; } stand(dt);
  const foe = SUK.has(sim.act) || LUF.has(sim.act) || BB.has(sim.act) ? doll : dummy; const hang = powers.blues.find((b) => b.on && b.state === 'hang'), td = sim.act === 'saw' ? _w.set(rig.position.x, 0, rig.position.z - 1) : hang && sim.act === 'nuke' ? hang.p : foe.state === 'down' && sim.act !== 'blue' ? _w.set(rig.position.x - Math.sin(sim.yaw), 0, rig.position.z - Math.cos(sim.yaw)) : foe.center, face = Math.atan2(-(td.x - rig.position.x), -(td.z - rig.position.z)); sim.yaw += Math.atan2(Math.sin(face - sim.yaw), Math.cos(face - sim.yaw)) * damp(5, dt);
  crouch(dt, sim.keys.c || sim.low, 1.735); rig.rotation.y = sim.yaw; rig.updateMatrixWorld(true);
  pose.head.p.set(Math.sin(t * .8) * .008, 1.735 + Math.sin(t * 1.6) * .005, 0).applyMatrix4(low.matrixWorld);
  sim.duck = lerp(sim.duck || 0, sim.act === 'gear2' && t < 1.5 || sim.act === 'mole' && t > .2 && t < 1.2 ? 1 : 0, damp(6, dt)); pose.head.p.y -= sim.duck * .72 * rig.scale.y; pose.hands.forEach((h) => { h.face = h.face2 = 0; });
  pose.head.q.setFromEuler(new THREE.Euler(-.03 + Math.sin(t * .6) * .02, sim.yaw, 0, 'YXZ'));
  const goal = ['rest', 'rest'], btn = [[0, 0], [0, 0]], reach = [null, null]; let speed = 9, circ = 0, spin = 0; const u = t - sim.mark, orb = powers.blues.find((b) => b.on), n = (name) => powers.log.some((x) => x.e === name && x.t >= sim.from);
  const next = (p) => { if (sim.phase !== p) { sim.phase = p; sim.mark = t; } };
  if (sim.act === 'blue') {
    if (!n('blue-made')) { goal[0] = goal[1] = 'cupL'; circ = smooth(.3, .6, t); sim.mark = t; if (t > 5) sim.act = null; }
    else { goal[0] = u < .5 ? 'cupL' : 'rest'; goal[1] = u < .75 ? 'cupL' : u < 1.25 ? 'wind' : u < 1.75 ? 'thrown' : 'rest'; btn[1] = u > .45 && u < 1.36 ? [1, 0] : [0, 0]; speed = u > .3 && u < .6 ? 20 : u > 1.25 && u < 1.7 ? 17 : 9; if (u > .3 && u < .75 && orb && orb.state !== 'fly') reach[1] = orb.p; if (u > 2.4) sim.act = null; }
  } else if (sim.act === 'maxblue') {
    if (!n('max-blue-ready')) { goal[0] = goal[1] = 'cupL'; circ = smooth(.3, .6, t); sim.mark = t; if (t > 9) sim.act = null; }
    else if (!n('max-blue-pushed')) { goal[0] = goal[1] = u < .3 ? 'pushIn' : 'palmOut'; speed = u < .3 ? 14 : 13; if (u > 2) sim.act = null; }
    else if (!n('max-blue-armed')) { goal[0] = goal[1] = 'cupL'; circ = 1; next('feed'); sim.mark = t; if (t > 22) sim.act = null; }
    else { const w = u; goal[1] = w < .9 ? 'swipeA' : w < 1.6 ? 'swipeB' : 'rest'; speed = w < .9 ? 3.5 : 10; if (w > 3) sim.act = null; }
  } else if (sim.act === 'red' || sim.act === 'maxred') {
    if (!n('red-burst')) { goal[1] = 'aim'; btn[1] = [0, 1]; sim.mark = t; if (t > 6) sim.act = null; }
    else if (sim.act === 'red') { goal[1] = 'aim'; btn[1] = [0, 1]; if (u > .8) sim.act = null; }
    else { goal[1] = 'palmOut'; btn[1] = u < .25 ? [0, 1] : [0, 0]; if (n('max-red-burst') ? (sim.end ??= t, t - sim.end > .9) : u > 5) sim.act = null; }
  } else if (sim.act === 'purple') {
    if (!n('purple-ready')) { goal[0] = goal[1] = 'pray'; btn[0] = btn[1] = [0, 1]; sim.mark = t; if (t > 8) sim.act = null; }
    else { goal[1] = 'aim'; btn[1] = n('purple-shot') ? [0, 1] : [0, u > 1.8 ? 1 : 0]; if (n('purple-shot') && (sim.end ??= t, t - sim.end > 1.2)) sim.act = null; }
  } else if (sim.act === 'nuke') { // Maximum Blue for the kill, then Maximum Red into it
    if (!n('max-blue-pushed')) { const r = n('max-blue-ready'); goal[0] = goal[1] = !r ? 'cupL' : u < .3 ? 'pushIn' : 'palmOut'; circ = r ? 0 : smooth(.3, .6, t); speed = 13; if (!r) sim.mark = t; if (t > 9) sim.act = null; }
    else if (!n('max-blue-armed')) { goal[0] = goal[1] = 'cupL'; circ = 1; sim.mark = t; if (t > 22) sim.act = null; }
    else if (!n('blue-hangs')) { goal[1] = u < .9 ? 'swipeA' : u < 1.6 ? 'swipeF' : 'rest'; speed = u < .9 ? 3.5 : 10; sim.m2 = t; if (u > 6) sim.act = null; }
    else { const w = t - sim.m2; if (w < 1.2) goal[1] = 'rest'; else if (!n('red-burst')) { goal[1] = 'aim'; btn[1] = [0, 1]; sim.m3 = t; } else { goal[1] = 'palmUp'; btn[1] = t - sim.m3 < .2 ? [0, 1] : [0, 0]; if (n('hollow-purple-nuke') ? (sim.end ??= t, t - sim.end > 2.5) : t - sim.m3 > 6) sim.act = null; } }
  } else if (sim.act === 'punch') {
    const w = t % .8, side = Math.floor(t / .8) % 2 ? 0 : 1; goal[0] = goal[1] = 'guard'; if (w > .35 && w < .62) { goal[side] = 'jab'; speed = 19; } btn[0] = btn[1] = [1, 1]; if (t > 2.4) sim.act = null;
  } else if (sim.act === 'black') { // step in and land one enchanted punch
    const D = dummy.center, away = Math.hypot(D.x - rig.position.x, D.z - rig.position.z); goal[0] = goal[1] = 'guard'; btn[0] = btn[1] = [1, 1];
    if (sim.phase !== 'hit' && away > .74) { rig.position.x += (D.x - rig.position.x) / away * 3 * dt; rig.position.z += (D.z - rig.position.z) / away * 3 * dt; sim.mark = t; if (t > 9) sim.act = null; }
    else { if (sim.phase !== 'hit') sim.phase = 'hit'; powers.sure = true; if (u > .3 && u < .85) { goal[1] = 'jab'; speed = 19; if (u < .5 && !n('ce-punch')) reach[1] = D; } if (u > 1.7) { sim.act = null; powers.sure = false; } }
  } else if (sim.act === 'saw') { // walk to the saw and lower an arm onto it: wrist, then the other elbow, then a shoulder
    const [i, d, x] = sim.job, S = gore.at, s = i ? 1 : -1, gx = S.x - s * x - rig.position.x, gz = S.z + (t < 1 ? 1.25 : d) - rig.position.z, l = Math.hypot(gx, gz), step = Math.min(l, 2.6 * dt); if (l > .001) { rig.position.x += gx / l * step; rig.position.z += gz / l * step; }
    if ((l > .03 || t < 1.05) && !sim.phase) { sim.mark = t; if (!gore.arms[i].cut) goal[i] = 'over'; if (t > 9) sim.act = null; } else { sim.phase = 'in'; if (!gore.arms[i].cut && u < 2.2) { speed = 6; goal[i] = 'over'; sim.lower = clamp((u - .5) / .8); } else if ((sim.end ??= t, t - sim.end > .5)) sim.act = null; }
  } else if (sim.act === 'palm') { // step in, grab, three palms
    const D = dummy.center, away = Math.hypot(D.x - rig.position.x, D.z - rig.position.z); if (sim.phase !== 'hit' && away > .62) { rig.position.x += (D.x - rig.position.x) / away * 2.6 * dt; rig.position.z += (D.z - rig.position.z) / away * 2.6 * dt; sim.mark = t; if (dummy.state !== 'stand' || t > 9) sim.act = null; }
    else if (!n('palm-launch')) { sim.phase = 'hit'; goal[0] = 'palmOut'; reach[0] = dummy.p[4 - 1]; if (dummy.pin) reach[0] = null; if (dummy.pin) goal[0] = 'gripAt'; btn[0] = u > .45 ? [1, 0] : [0, 0]; goal[1] = 'palmBack'; if (u > .8) { const w = (u - .8) % .75; if (w > .4) { reach[1] = dummy.p[15]; goal[1] = 'palmOut'; speed = 16; } } if (u > 6) sim.act = null; }
    else { goal[1] = 'palmOut'; sim.end ??= t; if (t - sim.end > .8) sim.act = null; }
  } else if (sim.act === 'barrage') { goal[1] = 'aimF'; btn[1] = [0, 1]; if (t > 3) sim.act = null;
  } else if (sim.act === 'cleave') { goal[1] = t < .75 ? 'flickA' : 'flickB'; btn[1] = [0, t < 1.05 ? 1 : 0]; speed = t < .75 ? 9 : 26; if (t > 1.5) sim.act = null;
  } else if (sim.act === 'xslash') { goal[0] = goal[1] = t < .6 ? 'xA' : 'xB'; btn[0] = btn[1] = [1, 0]; speed = t < .6 ? 9 : 20; if (t > 1.5) sim.act = null;
  } else if (sim.act === 'rip') { const D = doll.p[0], away = Math.hypot(D.x - rig.position.x, D.z - rig.position.z); if (sim.phase !== 'hit' && away > .55) { rig.position.x += (D.x - rig.position.x) / away * 2.8 * dt; rig.position.z += (D.z - rig.position.z) / away * 2.8 * dt; sim.mark = t; if (doll.state !== 'stand' || t > 9) sim.act = null; }
    else { sim.phase = 'hit'; goal[1] = 'gripAt'; btn[1] = [u > .6 ? 1 : 0, 0]; if (u < .85) reach[1] = D; else { goal[1] = 'yank'; speed = 5; } if (u > 2.6) sim.act = null; }
  } else if (sim.act === 'pistol' || sim.act === 'hawk') { const w = sim.act === 'hawk' ? 1.7 : 1.1; goal[0] = 'brace'; goal[1] = t < w ? 'behind' : t < w + .8 ? 'throwF' : 'rest'; speed = t < w ? 9 : 22; btn[1] = [1, 1]; if (t > w + 1.2) sim.act = null;
  } else if (sim.act === 'bazooka') { goal[0] = goal[1] = t < 1.3 ? 'behind' : t < 2.1 ? 'throwF' : 'rest'; btn[0] = btn[1] = [1, 1]; speed = t < 1.3 ? 9 : 22; if (t > 2.4) sim.act = null;
  } else if (sim.act === 'rifle') { goal[0] = 'brace'; goal[1] = t < 1.2 ? 'circ' : t < 2.2 ? 'behind' : t < 3.2 ? 'throwF' : 'rest'; spin = t < 1.2 ? 1 : 0; speed = t < 2.2 ? 11 : 22; btn[1] = [1, 1]; if (t > 3.7) sim.act = null;
  } else if (sim.act === 'gear5') { goal[0] = 'brace'; goal[1] = t > .4 && t < 2 && (t - .4) % .5 > .25 ? 'nbang' : 'noff'; btn[1] = [1, 1]; speed = 26; if (t > 3.4) sim.act = null;
  } else if (sim.act === 'dawn' || sim.act === 'star') { const q = sim.act === 'star' ? 1.1 : 0; goal[1] = t < q ? 'circ' : t < q + 1.8 ? 'behind' : t < q + 2.7 ? 'throwF' : 'rest'; spin = t < q ? 1 : 0; btn[1] = [1, 1]; speed = t < q + 1.8 ? 9 : 22; if (t > q + 3.2) sim.act = null;
  } else if (sim.act === 'cymbal') { goal[0] = goal[1] = t < .6 ? 'nwide' : t < 1.4 ? 'nclap' : 'rest'; speed = t < .6 ? 9 : 20; if (t > 2.4) sim.act = null;
  } else if (sim.act === 'mole') { goal[1] = t > .4 && t < 1.2 ? 'ground' : 'brace'; btn[1] = [1, 1]; speed = 12; if (t > 2) sim.act = null;
  } else if (sim.act === 'giant') { goal[1] = t < 1.3 ? 'mouth' : 'brace'; btn[1] = [1, 1]; if (t > 3) sim.act = null;
  } else if (sim.act === 'bolt') { goal[1] = t < 1.5 ? 'nsky' : t < 2.2 ? 'throwF' : 'rest'; btn[1] = t < .8 ? [0, 0] : [1, 1]; speed = t < 1.5 ? 9 : 20; if (t > 3) sim.act = null;
  } else if (sim.act === 'bajrang') { goal[1] = t < 5 ? 'nsky' : t < 6.4 ? 'throwF' : 'rest'; btn[1] = [1, 1]; speed = t < 5 ? 9 : 20; if (t > 7) sim.act = null;
  } else if (sim.act === 'whip') { goal[0] = goal[1] = 'brace'; if (t > .3 && t < .4) pose.hands[1].face2 = 1; if (t > 1.6) sim.act = null;
  } else if (sim.act === 'rocket') { goal[0] = goal[1] = t < 1.3 ? 'behind' : t < 2.1 ? 'throwF' : 'rest'; btn[0] = btn[1] = [1, 1]; speed = t < 1.3 ? 9 : 22; if (t > 2.6) sim.act = null;
  } else if (sim.act === 'gear4') { goal[1] = t < 1.3 ? 'bite' : 'brace'; goal[0] = 'brace'; btn[1] = [1, 1]; if (t > 2.6) sim.act = null;
  } else if (sim.act === 'kong' || sim.act === 'culverin' || sim.act === 'king' || sim.act === 'cobra') { const q = sim.act === 'culverin' ? 1.1 : sim.act === 'king' ? 1.3 : 0, w = q + (sim.act === 'kong' ? 1.6 : 3.4); goal[0] = 'brace'; goal[1] = t < q ? q > 1.2 ? 'mouth' : 'circ' : t < w ? 'cock' : t < w + .9 ? 'throwF' : 'rest'; spin = t < q && q < 1.2 ? 1 : 0; speed = t < w ? 10 : 22; btn[1] = [1, 1]; if (t > w + 1.4) sim.act = null;
  } else if (sim.act === 'leo') { goal[0] = goal[1] = t < 2.2 ? 'cock' : t < 3.1 ? 'throwF' : 'rest'; btn[0] = btn[1] = [1, 1]; speed = t < 2.2 ? 9 : 22; if (t > 3.6) sim.act = null;
  } else if (sim.act === 'schneider') { goal[0] = goal[1] = 'brace'; if (t > .3 && t < .4) pose.hands[1].face2 = 1; if (t > 1.6) sim.act = null;
  } else if (sim.act === 'bounce') { goal[0] = goal[1] = 'brace'; if (t > .3 && t < .4 || t > 1 && t < 1.1) pose.hands[1].face = 1; if (t > 3) sim.act = null;
  } else if (sim.act === 'gear2') { goal[1] = t < 1.4 ? 'ground' : 'rest'; goal[0] = 'brace'; btn[1] = [1, 1]; if (t > 2.6) sim.act = null;
  } else if (sim.act === 'gear3') { goal[1] = t < 1.5 ? 'mouth' : 'show'; btn[1] = [1, 1]; speed = 8; if (t > 2.4) sim.act = null;
  } else if (sim.act === 'gatling') { goal[0] = goal[1] = 'guard'; btn[0] = btn[1] = [1, 1]; pose.hands[1].face = t > .5 && t < .6 || t > .72 && t < .82 ? 1 : 0; if (t > 1 && !powers.luffy.gat && !n('gatling') || n('gatling-end') && (sim.end ??= t, t - sim.end > .6)) sim.act = null;
  } else if (sim.act === 'vortex' || sim.act === 'darkquake') { const c = n('vortex-caught'); if (!c) sim.mark = t; goal[1] = t < .4 ? 'rest' : 'tout'; btn[1] = [t > .5 ? 1 : 0, 0]; if (sim.act === 'vortex') { if (c && u > 1.6) sim.act = null; } else if (c) { if (u > .5 && powers.teach.fruit === 'dark') powers.teach.swap(); goal[0] = u < 1.9 ? 'tcock' : 'tpunch'; btn[0] = [1, 1]; speed = u > 1.9 ? 26 : 9; if (u > 3.2) sim.act = null; } if (t > 7) sim.act = null;
  } else if (sim.act === 'darkorb') { goal[0] = goal[1] = t < 3.4 ? 'tball' : 'tballF'; btn[0] = btn[1] = [t < 4 && t > .3 ? 1 : 0, 0]; speed = t > 3.4 ? 16 : 9; if (t > 6) sim.act = null;
  } else if (sim.act === 'hole') { goal[0] = goal[1] = t < .6 ? 'tdownA' : t < 4 ? 'tdownB' : 'tupB'; speed = t < .6 ? 9 : 14; if (t > 5.6) sim.act = null;
  } else if (sim.act === 'quakep') { goal[1] = t < 1.6 ? 'tcock' : 'tpunch'; btn[1] = [1, 1]; speed = t > 1.6 ? 26 : 9; if (t > 2.8) sim.act = null;
  } else if (sim.act === 'skull') { // walk up, take the head, slam it
    const D = foe.center, away = Math.hypot(D.x - rig.position.x, D.z - rig.position.z), g = n('head-grab'); if (!g && away > .72) { rig.position.x += (D.x - rig.position.x) / away * 3 * dt; rig.position.z += (D.z - rig.position.z) / away * 3 * dt; } if (!g) sim.mark = t; goal[1] = !g || u < .5 ? 'tface' : 'tslamB'; btn[1] = [(g || away < .8) && !n('head-slam') ? 1 : 0, 0]; if (g && u > .5) speed = 20; if (u > 3 || t > 9) sim.act = null;
  } else if (sim.act === 'chain') { goal[1] = t < 1.2 ? 'tcock' : t < 3 ? 'tpunch' : 'tcock'; btn[1] = [0, t > .3 && t < 4.2 ? 1 : 0]; speed = t > 1.2 ? 24 : 9; if (t > 5) sim.act = null;
  } else if (sim.act === 'slam') { goal[1] = t < 1.5 ? 'tslamA' : 'tslamB'; btn[1] = [1, 1]; speed = t > 1.5 ? 20 : 9; if (t > 3.2) sim.act = null;
  } else if (sim.act === 'seaquake') { goal[0] = goal[1] = t < 1.4 ? 'tcross' : 'twide'; btn[0] = btn[1] = [1, 1]; speed = t > 1.4 ? 22 : 9; if (t > 4.6) sim.act = null;
  } else if (sim.act === 'island') { goal[0] = goal[1] = t < 1.4 ? 'tair' : 'tairB'; btn[0] = btn[1] = [t < 2 ? 1 : 0, 0]; speed = t > 1.4 ? 14 : 9; if (t > 3.4) sim.act = null;
  } else if (sim.act === 'tconq') { goal[0] = goal[1] = 'brace'; pose.hands[0].face2 = pose.hands[1].face2 = t > .3 && t < .42 || t > .55 && t < .67 ? 1 : 0; if (t > 2.4) sim.act = null;
  } else if (sim.act === 'conq') { goal[0] = goal[1] = 'brace'; if (t > .3 && t < .5) pose.hands[0].face2 = pose.hands[1].face2 = 1; if (t > 2) sim.act = null;
  } else if (sim.act === 'obs') { goal[1] = 'eyeF'; btn[1] = [1, 0]; if (t > 3) sim.act = null;
  } else if (sim.act === 'world') { goal[1] = t < .7 ? 'worldA' : 'worldB'; btn[1] = [t < 1.5 ? 1 : 0, 0]; speed = t < .7 ? 9 : 17; if (t > 1.8) sim.act = null;
  } else if (sim.act === 'shrine') { goal[0] = goal[1] = t < 2.6 ? 'shrineF' : 'rest'; btn[0] = btn[1] = [0, t < 2.6 ? 1 : 0]; speed = 7; if (t > 3) sim.act = null;
  } else if (sim.act === 'heart') { btn[1] = [1, 0]; goal[1] = t < .55 ? 'chestA' : t < 1.25 ? 'chestB' : 'chestC'; speed = t < .55 ? 9 : t < 1.25 ? 12 : 9; if (t > 4.6) btn[1] = [1, 1]; if (t > 5.4) sim.act = null;
  } else if (sim.act === 'arrow') { // grab the fingers, smash twice, pull back, let go
    if (!n('fire-lit')) { goal[1] = 'fireF'; goal[0] = 'clap'; btn[1] = [0, 1]; if (t > .5) reach[0] = avatar.tip[1]; btn[0] = [t > .95 ? 1 : 0, 0]; sim.mark = t; if (t > 4) sim.act = null; }
    else if (!n('fire-smash-2')) { goal[0] = goal[1] = u % .7 < .38 ? 'apart' : 'clap'; speed = 15; btn[1] = [0, 1]; btn[0] = [1, 0]; sim.m2 = t; if (u > 5) sim.act = null; }
    else { const w = t - sim.m2; goal[1] = 'bowF'; goal[0] = w < .35 ? 'clap' : 'bowR'; speed = 7; btn[1] = [0, 1]; btn[0] = [w < 1.5 ? 1 : 0, 0]; if (w > 3.2) sim.act = null; }
  } else if (sim.keep !== 'open') { goal[0] = goal[1] = 'show'; btn[0] = btn[1] = { point: [1, 0], two: [0, 1], fist: [1, 1] }[sim.keep]; }
  if (powers.who === 'gojo' && !sim.act && powers.domain.casting) goal[1] = 'sign';
  pose.hands.forEach((h, i) => {
    const s = i ? 1 : -1, [p, f, th] = SIDE[goal[i]](s); _v.set(...p);
    if (circ) { const a = t * 9.5 + (i ? 0 : Math.PI); _v.set(Math.cos(a) * .13 * circ + s * .13 * (1 - circ), 1.25 + Math.sin(a) * .13 * circ, -.42 + s * .02); }
    if (spin && i) { const a = t * 10; _v.x += Math.cos(a) * .17; _v.y += Math.sin(a) * .17; }
    if (reach[i]) { rig.worldToLocal(_v.copy(reach[i])); if (sim.act === 'blue') { _v.x += .05; _v.z += .03; } else _v.z += .03; }
    h.local.lerp(_v, circ || spin && i ? damp(30, dt) : damp(speed, dt)); h.p.copy(h.local).applyMatrix4(low.matrixWorld); if (squat > .05) h.p.y = Math.max(h.p.y, rig.position.y + .05);
    _q.copy(rig.quaternion).multiply(aimQ(new V3(...f), new V3(...th))); h.q.slerp(_q, damp(speed * 1.2, dt)); [h.grip, h.trigger] = btn[i];
  });
  const o = sim.orbit; sim.look.lerp(_v.set(rig.position.x, 1.25 * (1 + (rig.scale.y - 1) * .6), rig.position.z).add(_w.copy(foe.center).setY(1.1).sub(_v).multiplyScalar(.4).clampLength(0, 2)), damp(4, dt));
  // Step back so the big finishes fit in view.
  const far = powers.purple.nukes[0]?.p || (sim.act === 'nuke' && powers.blues.find((b) => b.on && b.state === 'hang')?.p); sim.wide = lerp(sim.wide || 0, far ? 1 : 0, damp(3, dt)); let ang = o.a; if (far) sim.far = far.clone();
  if (sim.wide > .01 && sim.far) { const q = Math.atan2(rig.position.x - sim.far.x, rig.position.z - sim.far.z) + .42; ang = o.a + Math.atan2(Math.sin(q - o.a), Math.cos(q - o.a)) * sim.wide; }
  const wide = Math.max(1, 1.25 / camera.aspect) * (1 + sim.wide * .75); camera.position.set(Math.sin(ang) * Math.cos(o.e), Math.sin(o.e), Math.cos(ang) * Math.cos(o.e)).multiplyScalar(o.d * wide * (1 + (rig.scale.y - 1) * .75)).add(sim.look); camera.position.y = Math.max(.25, camera.position.y); camera.lookAt(sim.look);
}

// ---- loop ----------------------------------------------------------------------------------------------
const DAWN = ['dawn', 'star', 'cymbal', 'mole', 'giant', 'bolt', 'bajrang', 'whip', 'rocket'], LUF = new Set(['pistol', 'rifle', 'bazooka', 'hawk', 'gear2', 'gear3', 'gatling', 'conq', 'obs', 'gear4', 'kong', 'culverin', 'king', 'cobra', 'leo', 'schneider', 'bounce', 'gear5', ...DAWN]), BB = new Set(['chain', 'skull', 'vortex', 'darkorb', 'hole', 'quakep', 'slam', 'seaquake', 'island', 'darkquake', 'tconq']), SUK = new Set(['barrage', 'cleave', 'xslash', 'rip', 'arrow', 'shrine', 'heart', 'world']), cast = {}; let hud, menu, avatar, powers, gore, last = 0; const camP = new V3();
function frame(now) {
  const dt = clamp((now - last) / 1000, .001, .05); last = now; world.uTime.value += dt; beginEnergy();
  const xr = renderer.xr.isPresenting; if (xr) readXR(dt); else simulate(dt);
  camera.getWorldPosition(camP); if (xr) camP.copy(pose.head.p);
  if (xr) fx.sound.listen(pose.head.p, pose.head.q); else fx.sound.listen(camera.getWorldPosition(_x), camera.getWorldQuaternion(_q)); gore.input(pose.hands, powers.ce); powers.update(dt, pose.hands, pose.head, rig); avatar.update(dt, pose, powers.out, camP); if (powers.who === 'luffy') powers.luffy.draw(camera.getWorldPosition(_x)); gore.update(dt);
  const fdt = dt * (fx.freeze > 0 ? .06 : 1 - powers.luffy.seeK * .7); fx.freeze -= dt; // a Black Flash holds the hit, never the player's own hands
  for (const D of foes) D.update(fdt, pose.head.p); hud.update(dt, camP, powers.flat, rig.scale.y); fx.parts.update(fdt); fx.arcs.update(dt, camP); fx.shocks.update(dt); fx.scars.update(dt); fx.shade.update(dt, camera.getWorldPosition(_x));
  if (xr) { const f = powers.shrine.on || powers.domain.on ? 1 : .6; if (f !== fx.fov) renderer.xr.setFoveation(fx.fov = f); } // a domain fills the whole view, so soften the corners more
  land.blobs[0].set(avatar.hips.x, avatar.hips.z, .55, .5); const c = dummy.center; land.blobs[1].set(c.x, c.z, .5 + c.y * .22, clamp(.62 - c.y * .16, 0, .6)); const e = doll.center; land.blobs[3].set(e.x, e.z, .42 + e.y * .2, doll.gone ? 0 : clamp(.62 - e.y * .16, 0, .6));
  if (!window.game?.blind) draw(xr);
}

// Draw the picture. When Blackbeard shakes the island the world tips, so the eyes and the player's own body lean the other way for this one drawing.
const _tp = new V3(), _tq = new Q4(), _lq = new Q4(), _lp = new V3(), _lr = new THREE.Euler(), _pv = new V3(), _one = new V3(1, 1, 1), _q2 = new Q4();
function draw(xr) {
  const T = powers.teach, on = powers.who === 'teach', a = on ? T.lean : 0, k = on && !xr ? T.kick : 0, M = avatar.uni.uSq.value; if (!a && k < .01) { if (tipped) { cast.teach.avatar.uni.uSq.value.identity(); tipped = false; } renderer.render(scene, camera); return; }
  const O = xr ? rig : camera; _lp.copy(O.position); _lq.copy(O.quaternion); _pv.copy(pose.head.p); _tq.identity(); if (a) _tq.setFromAxisAngle(T.axis, -a * TT.tilt[xr ? 0 : 1] * Math.PI / 180);
  O.position.sub(_pv).applyQuaternion(_tq).add(_pv); O.quaternion.premultiply(_tq);
  if (xr) { _tp.copy(_pv).applyQuaternion(_tq).negate().add(_pv); M.compose(_tp, _tq, _one); tipped = true; } // in a headset your own hands and body stay with you
  else { const t = world.uTime.value * 47, s = k * k * .5; O.position.x += Math.sin(t) * .10 * s; O.position.y += Math.sin(t * 1.31 + 1) * .10 * s; O.quaternion.multiply(_q2.setFromEuler(_lr.set(Math.sin(t * .9) * .012 * s, 0, Math.sin(t * 1.13 + 2) * .03 * s))); }
  renderer.render(scene, camera); O.position.copy(_lp); O.quaternion.copy(_lq); if (xr) rig.updateMatrixWorld(true);
}
let tipped = false;

// Swap who you are playing as.
function become(who) {
  if (who === powers.who) return; const C = cast[who], old = avatar; old.visible(false); avatar = C.avatar; avatar.fit(old.eyeH || 1.735); avatar.lastHips = new V3(0, 99, 0); avatar.yaw = old.yaw; avatar.visible(true); avatar.showHead(!renderer.xr.isPresenting);
  powers.become(who, avatar); gore.use(C.body); gore.common.uTone.value.copy(avatar.uni.uTone.value); window.game.avatar = avatar; sim.act = null; menu.now = who; paint(who);
  const p = avatar.hips.copy(pose.head.p).setY(1); const { shocks, parts } = fx, c = powers.tone; shocks.add('disc', p, c, .3, 4, .6); shocks.add('flash', p, c, .4, 2.4, .4); parts.outflow(p, .4, c, 70, 3, .012, .8); fx.sound.play('ce_on', { p, vol: .8, rate: who === 'gojo' ? 1.1 : who === 'luffy' ? 1.3 : who === 'teach' ? .5 : .7 }); hud.hint('Playing as ' + WHO.find((w) => w.id === who).name);
}
// Gear 4 is another body for the same character.
function form(n) { if (n === true) n = 'gear4'; const C = cast[n] || cast.luffy, old = avatar; sign.who(n || 'luffy'); if (C.avatar === old) return; old.visible(false); avatar = C.avatar; avatar.fit(old.eyeH || 1.735); avatar.lastHips = new V3(0, 99, 0); avatar.yaw = old.yaw; avatar.visible(true); avatar.showHead(!renderer.xr.isPresenting); powers.avatar = avatar; gore.use(C.body); window.game.avatar = avatar; }
function paint(who) { sign.who(who); document.body.dataset.who = who; document.querySelector('[data-act=energy]').textContent = who === 'luffy' || who === 'teach' ? 'Haki' : 'Cursed Energy'; $('who').textContent = 'Character: ' + WHO.find((w) => w.id === who).name; document.querySelectorAll('[data-pick]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.pick === who)); }
function present(on) {
  avatar.showHead(!on); document.body.classList.toggle('xr', on);
  if (on) { low.add(camera); squat = 0; low.position.y = 0; rig.scale.setScalar(1); rig.rotation.set(0, 0, 0); rig.position.set(0, 0, 4.2); camera.position.set(0, 0, 0); camera.quaternion.identity(); fitT = 0; fitMax = 0; }
  else { squat = 0; low.position.y = 0; scene.add(camera); avatar.fit(1.735); camera.fov = 55; camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); }
  menu.show(false); for (const D of foes) D.reset(); gore.whole(); if (on) setTimeout(() => hud.hint('Click a stick to change character'), 1500); powers.domain.stop(); powers.shrine.stop(); powers.heart.clear(); if (powers.who === 'luffy') powers.luffy.calm(); if (powers.who === 'teach') powers.teach.clear(); if (powers.ce) powers.setCE(false);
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
function act(n) { fx.sound.start(); if (n === 'crouch') { sim.low = !sim.low; return; } if (n === 'energy') { powers.setCE(!powers.ce); return; } if (n === 'swap') { if (powers.who === 'teach' && !sim.act) powers.teach.swap(); return; } if (n === 'void') { if (powers.who !== 'gojo') return; if (sim.act) return; powers.setCE(true); powers.domain.press(pose.hands); return; } if (n === 'heal') { if (!powers.ce) powers.setCE(true); gore.arms.forEach((A) => gore.regrow(A)); return; } if (n === 'rapid') { if (!powers.ce) powers.setCE(true); if (!gore.rapid()) hud.hint('Nothing to heal'); return; } if (n === 'saw' && !sim.act) { const k = (sim.nth = (sim.nth || 0) + 1) % 3; sim.job = [[1, .55, .17], [0, .14, .19], [1, -.04, .2]][(k + 2) % 3]; if (gore.arms[sim.job[0]].cut) sim.job[0] = 1 - sim.job[0]; sim.lower = 0; } if (!['point', 'two', 'fist'].includes(n)) { if (sim.act) return; if (SUK.has(n) && powers.who !== 'sukuna' || LUF.has(n) && powers.who !== 'luffy' || BB.has(n) && powers.who !== 'teach') return; if (BB.has(n) && n !== 'tconq') { const T = powers.teach, f = ['vortex', 'darkorb', 'hole', 'darkquake', 'chain'].includes(n) ? 'dark' : 'quake'; if (T.fruit !== f) T.swap(f); if (T.hole) T.free(); if (n === 'chain' && !powers.ce) powers.setCE(true); } if (n === 'rip' && (doll.dead || doll.state !== 'stand')) doll.reset(); sim.keep = 'open'; sim.act = n; sim.t = 0; sim.mark = 0; sim.phase = null; sim.end = undefined; sim.from = powers.clock + .001; if (powers.who === 'luffy') { if (n === 'hawk' || n === 'gear4') powers.setCE(true); const Y = powers.luffy; if (n === 'gear5') powers.setCE(true); if (DAWN.includes(n) && !Y.nika.on) { powers.setCE(true); Y.nika.set(true); } if (Y.nika.on && LUF.has(n) && !['gear5', 'gatling', 'bounce', 'conq', 'obs', ...DAWN].includes(n)) Y.nika.set(false); const F4 = ['kong', 'culverin', 'king', 'cobra', 'leo', 'schneider', 'bounce'].includes(n); if (F4 && !Y.g4 && !Y.nika.on) { powers.setCE(true); Y.g4Wait = 0; Y.gear4(true); } if (n === 'gear4') Y.g4Wait = 0; if (Y.g4 && ['pistol', 'bazooka', 'rifle', 'hawk'].includes(n)) Y.gear4(false); if (F4 && Y.g2 !== (n === 'cobra')) Y.g2 = n === 'cobra'; if (n === 'pistol') powers.setCE(false); } else if (powers.who !== 'teach' && n !== 'palm' && n !== 'saw' && n !== 'rip' && n !== 'heart') powers.setCE(true); } else sim.keep = sim.keep === n ? 'open' : n; document.querySelectorAll('[data-act]').forEach((b) => b.blur()); }
document.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => act(b.dataset.act)));
addEventListener('keydown', (e) => { const k = e.key.toLowerCase(); sim.keys[k] = true; if (!e.repeat && { q: 1, e: 1 }[k]) act(k === 'q' ? 'blue' : 'red'); }); addEventListener('keyup', (e) => { sim.keys[e.key.toLowerCase()] = false; });
const box = $('pick'); $('who').onclick = () => { fx.sound.start(); box.showModal(); }; box.addEventListener('click', (e) => { const b = e.target.closest('[data-pick]'); if (b) become(b.dataset.pick); if (b || e.target === box || e.target.id === 'shut') box.close(); });
const el = renderer.domElement, ptr = new Map(); let pinch = 0;
el.addEventListener('pointerdown', (e) => { ptr.set(e.pointerId, [e.clientX, e.clientY]); el.setPointerCapture(e.pointerId); pinch = 0; });
el.addEventListener('pointermove', (e) => { const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; const o = sim.orbit;
  if (ptr.size === 1) { o.a -= dx * .006; o.e = clamp(o.e + dy * .005, -.1, 1.2); } else { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) o.d = clamp(o.d * pinch / d, 1.2, 9); pinch = d; } });
for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, (e) => { ptr.delete(e.pointerId); pinch = 0; });
el.addEventListener('wheel', (e) => { e.preventDefault(); sim.orbit.d = clamp(sim.orbit.d * Math.exp(e.deltaY * .001), 1.2, 9); }, { passive: false });

land.ready.then((g) => { fx.parts.kind = g.kind; }).catch((e) => console.error('campus', e)).then(() => Promise.all([Avatar.load(scene, 'gojo', { frame: true }), Avatar.load(scene, 'sukuna'), Avatar.load(scene, 'gojo', { wounds: true }), Avatar.load(scene, 'luffy').then((l) => Avatar.load(scene, 'gear4', { uni: l.uni }).then((b) => [l, b])), Avatar.load(scene, 'teach')])).then(([a, s, g, [lu, g4], bb]) => {
  avatar = a; doll = new Doll(scene, new V3(2.4, 0, -.3), g, fx); wire(doll); foes.push(doll); hud = new Hud(scene, foes); menu = new Menu(scene, become); powers = new Powers(scene, fx, foes, avatar, land, hud); powers.sukuna = new Sukuna(scene, powers);
  powers.haptic = (i, v, ms) => { const g = src[i]?.gamepad, h = g?.hapticActuators?.[0]; try { if (h?.pulse) h.pulse(clamp(v), ms); } catch { /* optional */ } };
  gore = new Gore(scene, avatar, fx, powers.haptic, (t) => hud.hint(t)); powers.gore = gore; gore.common.uTone.value.copy(a.uni.uTone.value); doll.attach(gore); cast.gojo = { avatar: a, body: gore.me }; cast.sukuna = { avatar: s, body: gore.body(s) }; cast.luffy = { avatar: lu, body: gore.body(lu) }; s.visible(false); lu.visible(false); cast.gear4 = { avatar: g4, body: gore.body(g4) }; cast.teach = { avatar: bb, body: gore.body(bb) }; bb.visible(false); g4.visible(false); powers.domain = new Domain(scene, powers, [land.out, sign, avatar.mirrorG, gore.sawG, ...gore.splats.map((s) => s.m), fx.scars.g2 = new THREE.Group()]); fx.scars.g2.add(fx.scars.m); scene.add(fx.scars.g2);
  powers.shrine = new Shrine(scene, powers, powers.domain.hide); powers.luffy = new Luffy(scene, powers, lu, g4); powers.luffy.form = form; powers.low = low; powers.teach = new Teach(scene, powers, bb); powers.heart = new Heart(scene, powers, cast.sukuna.body); powers.shrine.ready.then(() => { const warm = () => powers.shrine.tex.forEach((t) => t.image && renderer.initTexture(t)); THREE.DefaultLoadingManager.onLoad = warm; warm(); return renderer.compileAsync(scene, camera); }).catch(() => {}); /* so nothing stutters the first time it opens */
  scene.add(camera); pose.hands.forEach((h, i) => h.local.set(i ? .3 : -.3, .9, -.1)); $('load').remove(); renderer.setAnimationLoop(frame); setupXR(); paint('gojo');
  let clock = 0; window.game = { step: (n = 1, dt = 1 / 60) => { renderer.setAnimationLoop(null); while (n--) { clock ||= last; clock += dt * 1000; frame(clock); } }, avatar, powers, gore, dummy, doll, foes, menu, become, form, cast, pose, rig, sim, camera, renderer, scene, fx, act, enterVR, TUNE, RED };
}).catch((e) => { console.error(e); $('load').textContent = 'The game files did not load. Refresh the page to try again.'; });
