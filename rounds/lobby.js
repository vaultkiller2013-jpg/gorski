// The Be the Monster lobby: where everybody votes, picks a monster and watches the hunt. It stands far off to the other side of the hub
// from the Backrooms, and is fetched on the first visit. Its light is painted in, and it borrows the hub's pictures by material name.
//   const lobby = new Lobby({ scene, materials: map.scene });  await lobby.load();  lobby.probe(p, r)  lobby.spawn  lobby.matrix(x, y, z, face)
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createProbe } from '../map-collision.js';
export const SIDE = -400;                                   // the lobby's own zero is this far along x
/** Which of the three maps a place belongs to. */
export const areaOf = x => x > 200 ? 'den' : x < -200 ? 'lobby' : 'hub';
const here = f => new URL(f, import.meta.url).href;
// where the monsters stand in the red room: x, y (towards the left when facing the voting wall) and the heading they look along, in degrees
export const STANDS = [[4.35, 12.6, 322], [7.1, 13.55, 270], [9.85, 12.6, 218]];
export class Lobby {
  constructor(o) { Object.assign(this, o); this.group = new T.Group(); this.group.position.x = SIDE; this.group.visible = false; this.scene.add(this.group); this.ready = false; this.spawn = { pos: [SIDE - 4.9, 0, -4.65], yaw: Math.PI / 2 }; }
  load() { return this.loading ??= this.build().catch(e => { this.loading = null; throw e; }); }
  async build() {
    const [g, solid] = await Promise.all([new GLTFLoader().loadAsync(here('lobby.glb')), fetch(here('solid.json')).then(r => { if (!r.ok) throw Error(r.url + ' ' + r.status); return r.json(); })]), M = {};
    this.materials.traverse(o => { if (o.isMesh) M[o.material.name] ??= o.material; });
    g.scene.traverse(o => { if (!o.isMesh) return; o.material = M[o.material.name] || o.material; o.matrixAutoUpdate = false; }); this.group.add(g.scene); this.group.updateMatrixWorld(true); this.touch = createProbe(solid); this.ready = true; return this;
  }
  probe(p, r) { return this.touch ? this.touch([p[0] - SIDE, p[1], p[2]], r) : null; }
  /** The builder measures x, y to the left and z up. This gives the same spot in the game, as something flat that looks along the heading `face`. */
  matrix(x, y, z, face, tilt = 0) { return new T.Matrix4().makeRotationY((face + 90) * Math.PI / 180).multiply(new T.Matrix4().makeRotationX(-tilt)).setPosition(x + SIDE, z, -y); }
  /** Colour and strength of the light on gorillas standing at a place. */
  light(p) { const x = p[0] - SIDE, z = p[2]; return z < -8.8 ? [0xff6a58, 1.15] : x < 0 ? [0xffe6c4, 1.75] : [0xf2ece4, 1.45]; }
}
