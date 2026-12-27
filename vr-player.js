// First-person VR: headset + two tracked controllers -> ArmLocomotion -> camera rig and gorilla body.
// To reuse it in another scene: new VRPlayer({renderer, scene, camera, loco, avatar, spawn}), call enter() from a click,
// and call update(frame, dt) in the render loop while player.active is true. The map only has to supply loco.probe.
import * as T from 'three';
import { EYES } from './gorilla-avatar.js';
const V = (x, y, z) => new T.Vector3(x, y, z), UP = V(0, 1, 0);
export class VRPlayer {
  constructor(o) {
    Object.assign(this, { spawn: { pos: [0, 0, 0], yaw: 0 }, snapTurn: Math.PI / 4, size: 1, arm: 1, busy: [false, false], poke: [false, false], onTouch() {}, onStart() {}, onEnd() {} }, o);
    this.rig = new T.Group(); this.scene.add(this.rig); this.active = false;
    this.renderer.xr.enabled = true; this.renderer.xr.setReferenceSpaceType('local-floor');
  }
  static async supported() { try { return !!await navigator.xr?.isSessionSupported('immersive-vr'); } catch { return false; } }
  async enter() {
    const s = await navigator.xr.requestSession('immersive-vr', { requiredFeatures: ['local-floor'] });
    s.addEventListener('end', () => { this.active = false; this.scene.add(this.camera); this.rig.position.set(0, 0, 0); this.rig.rotation.y = 0; this.rig.scale.setScalar(1); this.loco.body = null; this.loco.reach = this.oldReach; this.loco.memory = this.oldMemory; this.onEnd(); });
    this.oldReach = this.loco.reach; this.loco.reach = 1.15 * this.size * this.arm; this.oldMemory = this.loco.memory; this.loco.memory = .07;
    this.rig.add(this.camera); this.camera.position.set(0, 0, 0); this.camera.quaternion.identity();
    this.yaw = this.spawn.yaw + Math.PI; this.placed = false; this.last = null; this.was = [false, false]; this.turned = false; this.reset = false;
    this.ctl = [0, 1].map(i => ({ p: V(i ? .25 : -.25, .9, -.25).multiplyScalar(this.size), q: new T.Quaternion(), pad: null }));
    await this.renderer.xr.setSession(s); this.renderer.xr.setFoveation(1); this.active = true; this.onStart();
  }
  // Puts the player's real head above the spawn point, wherever they are standing in their room.
  place() { const h = this.head.p.clone().applyAxisAngle(UP, this.yaw), c = this.spawn.pos, off = this.offsets(), low = Math.min(...off.map(o => o[1]));
    const up = Math.max(h.y - low + .12 * this.size, .62 * this.size);            // high enough that both hands start above the ground
    this.loco.teleport([c[0] - h.x, c[1] + up - h.y, c[2] - h.z]); this.loco.release(off); this.last = null; this.placed = true; }
  rotate(a) { const h = this.head.p, b = h.clone().applyAxisAngle(UP, this.yaw); this.yaw += a; const n = h.clone().applyAxisAngle(UP, this.yaw), p = this.loco.pos; p[0] += b.x - n.x; p[2] += b.z - n.z; this.last = null; this.loco.release(this.offsets()); this.bodyYaw += a; }
  // Makes the player bigger or smaller where they stand. 1 is normal.
  setSize(k) { const f = k / this.size; if (f === 1) return; if (!this.active || !this.head) { this.size = k; return; }
    const low = () => Math.min(...this.offsets().map(o => o[1])), a = this.head.p.clone().applyAxisAngle(UP, this.yaw), l = low(); this.size = k; this.head.p.multiplyScalar(f); this.ctl.forEach(c => c.p.multiplyScalar(f)); const b = this.head.p.clone().applyAxisAngle(UP, this.yaw), p = this.loco.pos;
    p[0] += a.x - b.x; p[1] += l - low() + .03; p[2] += a.z - b.z; this.loco.release(this.offsets()); this.last = null; }
  offsets() { // hands relative to the rig, in world directions, kept within arm's reach of the shoulders
    return this.ctl.map((c, i) => { const o = c.p.clone().applyAxisAngle(UP, this.yaw), s = V(...this.shoulders()[i]), d = o.clone().sub(s).multiplyScalar(this.arm), max = 1.05 * this.size * this.arm; if (d.length() > max) d.setLength(max); o.copy(s).add(d); return o.toArray(); }); }
  shoulders() { const h = this.head.p.clone().applyAxisAngle(UP, this.yaw), r = V(.14 * this.size, 0, 0).applyAxisAngle(UP, this.headYaw); return [1, -1].map(s => [h.x + r.x * s, h.y - .24 * this.size, h.z + r.z * s]); }
  // Fingers follow the controller: the trigger is the pointing finger, the grip the others, and resting a thumb on top folds the thumb.
  // The stick then moves them by hand: down curls, up bends back and fans out, sideways swings. While pointing it steers only that finger.
  // busy: the hand holds something. poke: the hand is over a screen. The game sets both.
  pointing(i) { const b = this.ctl[i].pad?.buttons; return !!b && !this.busy[i] && (b[1]?.value || 0) > .5 && (b[0]?.value || 0) < .1 && !b[0]?.touched; }
  fingers(i, onGround) {
    const pad = this.ctl[i].pad, b = pad?.buttons; if (!b) return undefined; if (this.busy[i]) return { index: .72, middle: .76, ring: .8, thumb: .75, swing: 0, steer: 0, spread: 0 };
    const v = k => b[k]?.value || 0, dead = a => Math.abs(a) < .15 ? 0 : (a - Math.sign(a) * .15) / .85, x = dead(pad.axes[2] || 0), y = dead(pad.axes[3] || 0), poke = this.poke[i] && v(0) < .1, point = this.pointing(i) || poke;
    const f = { index: b[0]?.touched || v(0) > .02 ? .28 + .72 * v(0) : .04, middle: .16 + .84 * v(1), ring: .2 + .8 * v(1), thumb: [2, 3, 4, 5].some(k => b[k]?.touched || v(k) > .1) ? .55 : .02, swing: 0, steer: 0, spread: 0 };
    if (onGround && v(1) < .5) for (const k of ['index', 'middle', 'ring']) f[k] *= .3;
    if (poke) { f.index = 0; f.middle = Math.max(f.middle, .85); f.ring = Math.max(f.ring, .9); f.thumb = .6; }
    if (point) { f.index += y > 0 ? y * .85 : y * .4; f.steer = i && !this.steering ? 0 : x * .6; }
    else { for (const k of ['index', 'middle', 'ring']) f[k] += y > 0 ? y * (1 - f[k]) : y * (f[k] + .32); f.thumb += y > 0 ? y * (.9 - f.thumb) : 0; f.spread = Math.max(0, -y) * .22; f.swing = i ? 0 : x * .42; }
    return f;
  }
  // how the head is turned compared with the body, for mirrors and for friends
  gaze() { const q = new T.Quaternion().setFromAxisAngle(UP, this.yaw - this.bodyYaw).multiply(this.head.q).multiply(new T.Quaternion().setFromAxisAngle(UP, Math.PI)); return new T.Euler().setFromQuaternion(q, 'YXZ'); }
  update(frame, dt) {
    const ref = this.renderer.xr.getReferenceSpace(), vp = frame && ref && frame.getViewerPose(ref); if (!vp) return;
    const hp = vp.transform; const Z = this.size; this.head = { p: V(hp.position.x, hp.position.y, hp.position.z).multiplyScalar(Z), q: new T.Quaternion(hp.orientation.x, hp.orientation.y, hp.orientation.z, hp.orientation.w) };
    const look = V(0, 0, -1).applyQuaternion(this.head.q), top = V(0, 1, 0).applyQuaternion(this.head.q);
    if (Math.abs(look.y) > .8) look.addScaledVector(top, look.y < 0 ? 1 : -1);      // looking straight up or down
    look.applyAxisAngle(UP, this.yaw); this.headYaw = Math.atan2(look.x, look.z);
    for (const s of frame.session.inputSources) { const i = { left: 0, right: 1 }[s.handedness]; if (i === undefined || !s.gripSpace) continue;
      const g = frame.getPose(s.gripSpace, ref), c = this.ctl[i]; c.pad = s.gamepad; if (g) { const a = g.transform.position, q = g.transform.orientation; c.p.set(a.x, a.y, a.z).multiplyScalar(Z); c.q.set(q.x, q.y, q.z, q.w); } }
    if (!this.placed) { this.bodyYaw = this.headYaw; this.place(); }
    const x = this.ctl[1].pad?.axes[2] || 0; this.steering = this.pointing(1) || !!this.steering && !this.busy[1] && Math.abs(x) > .3;      // the right stick turns, unless the right hand is pointing
    if (this.steering) this.turned = true; else if (!this.snapTurn) { if (Math.abs(x) > .25) this.rotate(-x * 2.4 * dt); } else if (Math.abs(x) > .7 && !this.turned) { this.turned = true; this.rotate(-Math.sign(x) * this.snapTurn); } else if (Math.abs(x) < .3) this.turned = false;
    const b = this.ctl.some(c => c.pad?.buttons[5]?.pressed); if (b && !this.reset) this.place(); this.reset = b;
    // physics in small even steps, with the hands moved smoothly between frames
    const now = this.offsets(), old = this.last || now, L = this.loco, n = Math.max(1, Math.ceil(dt * 120)), h = this.head.p.clone().applyAxisAngle(UP, this.yaw);
    L.body = { spheres: [[h.x, h.y - .38 * Z, h.z, .16 * Z], [h.x, h.y, h.z, .11 * Z]], shoulders: this.shoulders() };
    for (let k = 1; k <= n; k++) { const vy = L.vel[1], before = L.hands.map(a => a.touch); L.step(dt / n, now.map((o, i) => o.map((v, j) => old[i][j] + (v - old[i][j]) * k / n)), this.yaw);
      L.hands.forEach((a, i) => { if (a.touch && !before[i] && !this.was[i]) { const f = Math.min(1, .25 + Math.abs(vy) * .15); this.ctl[i].pad?.hapticActuators?.[0]?.pulse?.(f, 35); this.onTouch(i, f); } }); }
    L.hands.forEach((a, i) => this.was[i] = a.touch); this.last = now;
    this.rig.position.set(...L.pos); this.rig.rotation.y = this.yaw; this.rig.scale.setScalar(Z); this.rig.updateMatrixWorld(true);
    let d = this.headYaw - this.bodyYaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.bodyYaw += d * (1 - Math.exp(-8 * dt));
    this.eye = h.add(V(...L.pos));
    const root = this.eye.clone().sub(V(EYES[0], EYES[1], EYES[2]).multiplyScalar(Z).applyAxisAngle(UP, this.bodyYaw));
    this.avatar.pose({ pos: root.toArray(), yaw: this.bodyYaw, firstPerson: true, scale: Z, dt, look: this.gaze(), hands: L.hands.map((a, i) => {
      const s = i ? -1 : 1, q = new T.Quaternion().setFromAxisAngle(UP, this.yaw).multiply(this.ctl[i].q);
      // grip space: -Z runs forward along the fist, and X points sideways out of the palm or the back of the hand
      let fwd = V(0, -.7, -1).normalize().applyQuaternion(q), back = V(-s, 0, 0).applyQuaternion(q);
      if (a.touch) { back = V(...a.n); fwd.addScaledVector(back, -fwd.dot(back)); if (fwd.length() < .3) fwd = Math.abs(a.n[1]) > .5 ? V(Math.sin(this.headYaw), 0, Math.cos(this.headYaw)) : V(0, 1, 0); }
      return { p: a.p, back, fwd, rate: 30, palm: true, fingers: this.fingers(i, a.touch) }; }) });
  }
}
