import * as THREE from 'three';
import { V3, clamp } from './shared.js';

export const WHO = [{ id: 'gojo', name: 'Gojo', line: 'Blue, Red, Purple, Infinite Void', col: '#58b4ff' }, { id: 'sukuna', name: 'Sukuna', line: 'Dismantle, Cleave, Flame Arrow', col: '#ff4a3c' }, { id: 'luffy', name: 'Luffy', line: 'Gum-Gum, Haki, Gears 2 to 5', col: '#ffb02e' }, { id: 'teach', name: 'Blackbeard', line: 'Darkness, Quakes, Haki', col: '#8f5cff' }];
const W = 2.4, H = 1.0, PX = 1900;
// The character screen inside VR: point at a card and pull the trigger, or touch it.
export class Menu {
  constructor(scene, pick) {
    this.pick = pick; this.on = false; this.over = -1; this.now = 'gojo'; this.block = [false, false]; const c = this.c = document.createElement('canvas'); c.width = PX; c.height = Math.round(PX * H / W); this.g = c.getContext('2d'); this.t = new THREE.CanvasTexture(c); this.t.colorSpace = THREE.SRGBColorSpace; this.t.anisotropy = 4;
    this.m = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: this.t, transparent: true, depthTest: false, side: THREE.DoubleSide })); this.m.renderOrder = 40; this.m.visible = false; scene.add(this.m); this.dot = new THREE.Mesh(new THREE.CircleGeometry(.014, 20), new THREE.MeshBasicMaterial({ color: 0xffd479, depthTest: false, transparent: true })); this.dot.renderOrder = 41; this.dot.visible = false; scene.add(this.dot);
    this.pics = WHO.map((w) => { const i = new Image(); i.onload = () => this.draw(); i.src = `assets/pic_${w.id}.jpg`; return i; });
  }
  draw() {
    const { g, c } = this, X = c.width, Y = c.height; g.clearRect(0, 0, X, Y); g.fillStyle = '#17202bf2'; g.beginPath(); g.roundRect(0, 0, X, Y, 44); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f3f7fb'; g.font = 'bold 58px sans-serif'; g.fillText('Choose your character', X / 2, 66);
    WHO.forEach((w, i) => { const n = WHO.length, cw = (X - 80 - 30 * (n - 1)) / n, x = 40 + i * (cw + 30), y = 126, ch = Y - 166, sel = this.now === w.id; g.save(); g.beginPath(); g.roundRect(x, y, cw, ch, 28); g.clip(); g.fillStyle = '#0c131c'; g.fillRect(x, y, cw, ch); const im = this.pics[i]; if (im.complete && im.naturalWidth) { const s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight), iw = im.naturalWidth * s; g.drawImage(im, x + (cw - iw) / 2, y, iw, im.naturalHeight * s); } g.fillStyle = '#0c131cd9'; g.fillRect(x, y + ch - 142, cw, 142); g.restore();
      g.lineWidth = this.over === i ? 12 : 6; g.strokeStyle = this.over === i ? '#ffd479' : w.col; g.beginPath(); g.roundRect(x, y, cw, ch, 28); g.stroke(); g.fillStyle = '#fff'; g.font = 'bold 60px sans-serif'; g.fillText(w.name + (sel ? ' (you)' : ''), x + cw / 2, y + ch - 94, cw - 30); g.font = '28px sans-serif'; g.fillStyle = '#d5dfe8'; g.fillText(w.line, x + cw / 2, y + ch - 38); }); this.t.needsUpdate = true;
  }
  show(v, head, flat, k = 1) { this.on = v; this.m.visible = v; this.dot.visible = false; this.over = -1; this.block = [true, true]; this.touching = true; if (!v) return; this.m.position.copy(head).addScaledVector(flat, 1.25 * k); this.m.position.y = head.y - .08 * k; this.m.scale.setScalar(k); this.dot.scale.setScalar(k); this.m.rotation.set(0, Math.atan2(head.x - this.m.position.x, head.z - this.m.position.z), 0); this.m.updateMatrixWorld(true); this.draw(); }
  // Takes the triggers while it is open, and until they are let go after.
  input(hands, tips) {
    if (this.on) { let over = -1, at = null, go = false; hands.forEach((h, i) => { const inv = this.m.matrixWorld.clone().invert(), o = tips[i].clone().applyMatrix4(inv), d = new V3(0, -1, 0).applyQuaternion(h.q).transformDirection(inv); let p = null, touch = false; if (Math.abs(o.z) < .05) { p = o; touch = true; } else if (d.z * o.z < 0) p = o.clone().addScaledVector(d, -o.z / d.z); if (!p || Math.abs(p.x) > W / 2 || Math.abs(p.y) > H / 2) return; const k = p.y < H / 2 - .15 ? clamp(Math.floor((p.x / W + .5) * WHO.length), 0, WHO.length - 1) : -1; if (!go) { over = k; at = p; } if (k >= 0 && (h.trigger > .5 && !this.block[i] || touch && !this.touching)) { go = true; over = k; } this.touching = touch; });
      if (over !== this.over) { this.over = over; this.draw(); } this.dot.visible = !!at; if (at) { this.dot.position.copy(at).setZ(.004).applyMatrix4(this.m.matrixWorld); this.dot.quaternion.copy(this.m.quaternion); } hands.forEach((h, i) => { this.block[i] = h.trigger > .3 || h.grip > .3; }); if (go && over >= 0) { this.show(false); this.block = [true, true]; this.pick(WHO[over].id); } hands.forEach((h) => { h.trigger = h.grip = 0; }); return; }
    hands.forEach((h, i) => { if (this.block[i]) { if (h.trigger < .3 && h.grip < .3) this.block[i] = false; h.trigger = h.grip = 0; } });
  }
}
