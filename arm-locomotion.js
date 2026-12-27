// Two-arm push-off movement. No engine code in here, so it ports directly to Unity, Unreal or Godot.
// Each step you pass where the hands are relative to the body (in VR: the controllers relative to the headset rig).
// A hand that meets a surface sticks to it, and the body moves by however far the real hand went past it.
// When the last hand lets go, the body keeps the speed it was pushed at.
export class ArmLocomotion {
  constructor(probe, opts = {}) {
    this.probe = probe;                 // probe(point, radius) -> null | {depth, n:[x,y,z]}
    Object.assign(this, { gravity: 9.8, handRadius: .056, reach: .70, push: 1.2, maxSpeed: 6.5, memory: .045,
      bodyRadius: .16, bodyHeight: .36, shoulder: [.125, .5] }, opts);
    this.pos = [0, 0, 0]; this.vel = [0, 0, 0];
    this.hands = [0, 1].map(() => ({ p: [0, 1, 0], n: [0, 1, 0], touch: false }));
  }
  // Use this to respawn or teleport, so that the hands do not sweep across the map.
  teleport(to) {
    this.pos = [...to]; this.vel = [0, 0, 0];
    this.hands.forEach(h => { h.touch = false; h.p = [to[0], to[1] + 1, to[2]]; });
  }
  // Lets go with both hands and puts them at new offsets, for snap turns.
  release(offsets) { this.hands.forEach((h, i) => { h.touch = false; h.p = offsets[i].map((o, k) => this.pos[k] + o); }); }
  // Optional: set this.body = { spheres: [[x,y,z,radius],...], shoulders: [[x,y,z],[x,y,z]] } relative to pos when the
  // body hangs from a tracked headset. Without it, the body stands upright at pos.
  // Set this.held = [x, y, z] while something else carries the player. The arms then only wave about.
  step(dt, offsets, yaw = 0) {
    if (this.held) { this.pos = [...this.held]; this.vel = [0, 0, 0]; this.touching = 0; this.hands.forEach((h, i) => { h.touch = false; h.p = offsets[i].map((o, k) => this.pos[k] + o); }); return; }
    const { pos, vel } = this, wasTouching = this.hands.some(h => h.touch);
    vel[1] -= this.gravity * dt;
    const move = vel.map(v => v * dt), fix = [0, 0, 0]; let touching = 0;
    this.hands.forEach((h, i) => {
      const T = offsets[i].map((o, k) => pos[k] + move[k] + o);
      if (h.touch) {
        const lift = T.reduce((s, t, k) => s + (t - h.p[k]) * h.n[k], 0);
        const s = i ? -1 : 1, sx = this.shoulder[0] * s;
        const S = this.body ? this.body.shoulders[i].map((v, k) => pos[k] + v) : [pos[0] + Math.cos(yaw) * sx, pos[1] + this.shoulder[1], pos[2] - Math.sin(yaw) * sx];
        if (lift > .012 || Math.hypot(...S.map((v, k) => v - h.p[k])) > this.reach + .05) h.touch = false;
      }
      if (!h.touch) {                                  // sweep the hand so that it cannot skip through a surface
        const from = h.p.slice(), d = T.map((t, k) => t - from[k]), n = Math.max(1, Math.ceil(Math.hypot(...d) / .03));
        for (let j = 1; j <= n; j++) {
          h.p = from.map((f, k) => f + d[k] * j / n);
          const hit = this.probe(h.p, this.handRadius);
          if (hit) { h.p = h.p.map((v, k) => v + hit.n[k] * hit.depth); h.n = hit.n; h.touch = true; break; }
        }
      }
      if (h.touch) {
        const c = h.p.map((v, k) => v - T[k]), along = c.reduce((s, v, k) => s + v * h.n[k], 0);
        c.forEach((v, k) => fix[k] += along < 0 ? v - along * h.n[k] : v);   // surfaces push, they never pull
        touching++;
      }
    });
    if (touching) for (let k = 0; k < 3; k++) move[k] += fix[k] / touching;
    for (let k = 0; k < 3; k++) pos[k] += move[k];
    for (const [bx, by, bz, br] of this.body?.spheres || [[0, this.bodyHeight, 0, this.bodyRadius]]) {
      const hit = this.probe([pos[0] + bx, pos[1] + by, pos[2] + bz], br); if (!hit) continue;
      for (let k = 0; k < 3; k++) pos[k] += hit.n[k] * hit.depth;
      const into = vel.reduce((s, v, k) => s + v * hit.n[k], 0);
      if (into < 0) for (let k = 0; k < 3; k++) vel[k] -= into * hit.n[k];
      if (hit.n[1] > .5) { const f = Math.exp(-5 * dt); vel[0] *= f; vel[2] *= f; }
    }
    if (touching) { const a = 1 - Math.exp(-dt / this.memory); for (let k = 0; k < 3; k++) vel[k] += (move[k] / dt - vel[k]) * a; }
    else if (wasTouching) for (let k = 0; k < 3; k++) vel[k] *= this.push;
    const sp = Math.hypot(...vel); if (sp > this.maxSpeed) for (let k = 0; k < 3; k++) vel[k] *= this.maxSpeed / sp;
    this.touching = touching;
  }
}
