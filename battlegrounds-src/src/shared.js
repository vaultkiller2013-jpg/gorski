import * as THREE from 'three';
export const V3 = THREE.Vector3, Q4 = THREE.Quaternion;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const damp = (rate, dt) => 1 - Math.exp(-rate * dt);
export const rand = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const randDir = (v = new V3()) => {
  const z = rand(-1, 1), a = rand(Math.PI * 2), r = Math.sqrt(1 - z * z);
  return v.set(r * Math.cos(a), z, r * Math.sin(a));
};
export const HALF = 15; // half the width of the grass square, metres

// Every lit surface in the game reads these, so one glowing orb lights the
// grass, the clothes and the dummy together, and bends what can bend.
const v4s = (n) => Array.from({ length: n }, () => new THREE.Vector4(0, -100, 0, 0));
export const world = {
  uTime: { value: 0 },
  uLP: { value: v4s(4) },                                   // xyz + reach
  uLC: { value: Array.from({ length: 4 }, () => new V3()) }, // colour * power
  uF: { value: v4s(4) },                                    // xyz + pull(+) / push(-)
  uS: { value: new THREE.Vector4(0, -100, 0, 0) },          // shockwave xyz + radius
  uVoid: { value: new THREE.Vector4(0, 0, 0, 0) },         // Infinite Void: centre xz, radius, how much it hides the field
  uVT: { value: 0 },                                       // 1 = the domain is red, not blue
  uSA: { value: 0 },                                        // shockwave strength
};
let slot = 0;
export function beginEnergy() {
  slot = 0;
  for (let i = 0; i < 4; i++) { world.uLC.value[i].set(0, 0, 0); world.uF.value[i].set(0, -100, 0, 0); }
}
export function addEnergy(pos, color, power, reach, force) {
  if (slot > 3) return;
  world.uLP.value[slot].set(pos.x, pos.y, pos.z, reach);
  world.uLC.value[slot].set(color.r ** 2 * power, color.g ** 2 * power, color.b ** 2 * power); // squared: deeper light, stays blue or red
  world.uF.value[slot].set(pos.x, pos.y, pos.z, force);
  slot++;
}
export const GLOW_GLSL = /* glsl */`
uniform vec4 uLP[4]; uniform vec3 uLC[4];
vec3 energyLight(vec3 wp, vec3 n){
  vec3 c = vec3(0.);
  for(int i=0;i<4;i++){
    vec3 d = uLP[i].xyz - wp; float l = length(d);
    float a = clamp(1. - l / max(uLP[i].w,.001), 0., 1.);
    c += uLC[i] * a * a * (.35 + .65 * max(dot(n, d/max(l,.001)), 0.));
  }
  return c;
}`;
export const NOISE_GLSL = /* glsl */`
float h3(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`;
export const SUN = new V3(0.45, 0.8, 0.4).normalize();
