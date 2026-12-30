import * as THREE from 'three';
import { V3, clamp } from './shared.js';

// A flat label drawn on a canvas that always turns to face the player.
class Label {
  constructor(scene, w, h, px) { this.c = document.createElement('canvas'); this.c.width = px; this.c.height = Math.round(px * h / w); this.g = this.c.getContext('2d'); this.t = new THREE.CanvasTexture(this.c); this.t.colorSpace = THREE.SRGBColorSpace;
    this.m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: this.t, transparent: true, depthWrite: false, side: THREE.DoubleSide })); this.m.renderOrder = 25; this.m.visible = false; this.m.frustumCulled = false; scene.add(this.m); }
  face(cam) { const p = this.m.position; this.m.rotation.set(0, Math.atan2(cam.x - p.x, cam.z - p.z), 0); }
}
export class Hud {
  constructor(scene, foes) {
    this.bars = foes.map((D) => ({ D, l: new Label(scene, 1.15, .3, 512), shown: -1, slow: 1 }));
    this.nums = Array.from({ length: 10 }, () => ({ l: new Label(scene, .9, .34, 256), t: 9, v: new V3() })); this.i = 0;
    this.tip = new Label(scene, 1.0, .2, 768); this.tipT = 0; this.tipText = '';
  }
  damage(n, p, color = '#fff') {
    const q = this.nums[this.i = (this.i + 1) % this.nums.length], { g, c, t } = q.l; g.clearRect(0, 0, c.width, c.height); g.textAlign = 'center'; g.textBaseline = 'middle';
    const word = typeof n === 'string', s = word ? n : n >= 9999 ? 'MAX' : String(Math.round(n)); g.font = `italic 900 ${word ? 33 : n >= 300 ? 84 : 64}px sans-serif`; if (word) { const tw = g.measureText(s).width; if (tw > c.width - 26) g.font = `italic 900 ${Math.floor(33 * (c.width - 26) / tw)}px sans-serif`; } g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#101820'; g.strokeText(s, c.width / 2, c.height / 2); g.fillStyle = color; g.fillText(s, c.width / 2, c.height / 2); t.needsUpdate = true;
    q.t = 0; q.l.m.visible = true; q.l.m.position.copy(p); q.l.m.position.x += Math.random() * .5 - .25; q.l.m.position.y += .45; q.big = word ? 1.7 : n >= 300 ? 1.5 : 1; q.l.m.position.y += word ? .4 : 0; q.slow = word ? .6 : 1;
  }
  hint(text) { this.tipT = 1.6; if (this.tipText === text) return; this.tipText = text; const { g, c, t } = this.tip; g.clearRect(0, 0, c.width, c.height); g.fillStyle = '#17202be6'; g.beginPath(); g.roundRect(4, 4, c.width - 8, c.height - 8, 30); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 54px sans-serif'; g.fillStyle = '#9fd0ff'; g.fillText(text, c.width / 2, c.height / 2 + 3); t.needsUpdate = true; }
  health(Q, dt, cam) {
    const D = Q.D, hp = clamp(D.hp / D.max), B = Q.l; Q.slow += Math.max(hp - Q.slow, Math.min(0, (hp - Q.slow) * Math.min(1, dt * 3)));
    const key = Math.round(hp * 400) + '|' + Math.round(Q.slow * 400) + D.dead;
    if (key !== Q.shown) { Q.shown = key; const { g, c, t } = B, W = c.width, H = c.height; g.clearRect(0, 0, W, H); g.textBaseline = 'middle'; g.font = 'bold 40px sans-serif'; g.lineWidth = 9; g.strokeStyle = '#101820'; g.fillStyle = '#fff';
      g.textAlign = 'left'; const n = D.dead ? 'Defeated' : D.name; g.strokeText(n, 14, 32); g.fillText(n, 14, 32); g.textAlign = 'right'; const v = String(Math.ceil(Math.max(0, D.hp))); g.strokeText(v, W - 14, 32); g.fillText(v, W - 14, 32);
      g.fillStyle = '#101820'; g.beginPath(); g.roundRect(6, 64, W - 12, 56, 14); g.fill(); const bar = (k, col) => { if (k > .002) { g.fillStyle = col; g.beginPath(); g.roundRect(14, 72, (W - 28) * k, 40, 8); g.fill(); } }; bar(Q.slow, '#f4ead0'); bar(hp, hp > .5 ? '#4fc44a' : hp > .22 ? '#f0ad2c' : '#e2382f'); t.needsUpdate = true; }
    B.m.visible = !D.gone; const top = D.state === 'down' ? D.center.y + .75 : D.p[0].y + .42; B.m.position.lerp(_v.set(D.center.x, Math.max(.8, top), D.center.z), Math.min(1, dt * 14)); B.face(cam); B.m.scale.setScalar(clamp(B.m.position.distanceTo(cam) / 5, 1, 2.6));
  }
  update(dt, cam, flat, k = 1) {
    for (const Q of this.bars) this.health(Q, dt, cam);
    for (const q of this.nums) { if (q.t > 1) { q.l.m.visible = false; continue; } q.t += dt * q.slow; q.l.m.position.y += dt * (1.1 - q.t * .8); q.l.face(cam); q.l.m.scale.setScalar(q.big * (1 + .6 * Math.max(0, 1 - q.t * 9)) * clamp(q.l.m.position.distanceTo(cam) / 5, 1, 2.6)); q.l.m.material.opacity = clamp((1 - q.t) * 3); }
    this.tipT -= dt; const T = this.tip; T.m.visible = this.tipT > 0; if (T.m.visible) { T.m.position.copy(cam).addScaledVector(flat, 1.5 * k); T.m.position.y = cam.y - .28 * k; T.m.scale.setScalar(k); T.face(cam); T.m.material.opacity = clamp(this.tipT * 2.5); }
  }
}
const _v = new V3();
