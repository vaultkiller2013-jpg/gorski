// The hum of the Backrooms lights, made on the spot: mains buzz at 120 Hz and its overtones over a low rush of air.
// The strength of every overtone was measured from a recording of the map, so no sound file is needed.
const TONES = [[60, -70], [120, -55], [180, -74], [240, -53], [360, -71], [419, -68.6], [480, -71], [600, -66], [720, -72], [838, -68], [960, -76], [1078, -70], [1163, -69], [1318, -65], [1438, -69], [1558, -78], [1679, -64], [1799, -80], [1919, -80], [2159, -81], [2276, -74], [2757, -79], [3715, -76], [3955, -81], [4556, -87]];
const SECONDS = 4, LOUD = .05;
/** One loop without a seam: every tone fits a whole number of waves, and the air runs round the end. */
export function makeHum(ac) {
  const rate = ac.sampleRate, n = SECONDS * rate, buf = ac.createBuffer(2, n, rate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (const [f, db] of TONES) { const w = 2 * Math.PI * Math.round(f * SECONDS) / SECONDS / rate, a = 10 ** (db / 20), ph = Math.random() * 6.28, sw = 2 * Math.PI * (1 + Math.floor(Math.random() * 3)) / n, sp = Math.random() * 6.28, c = 2 * Math.cos(w); let y1 = Math.sin(ph - w), y2 = Math.sin(ph - 2 * w);
      for (let i = 0; i < n; i++) { const y = c * y1 - y2; y2 = y1; y1 = y; d[i] += a * y * (1 + .16 * Math.sin(sw * i + sp)); } }
    const air = new Float32Array(n); for (let i = 0; i < n; i++) air[i] = Math.random() * 2 - 1;
    const k1 = 1 - Math.exp(-2 * Math.PI * 70 / rate), k2 = 1 - Math.exp(-2 * Math.PI * 420 / rate); let a = 0, b = 0, c = 0;
    for (let r = 0; r < 2; r++) for (let i = 0; i < n; i++) { a += (air[i] - a) * k1; b += (a - b) * k2; c += (air[i] - c) * k2; if (r) d[i] += b * .021 + c * .0022; }
    let s = 0; for (let i = 0; i < n; i++) s += d[i] * d[i]; s = LOUD / Math.sqrt(s / n); for (let i = 0; i < n; i++) d[i] *= s;
  }
  return buf;
}
export class Hum {
  /** Makes the loop ahead of time, so that nothing stutters on the way in. */
  prepare(ac) { if (ac) this.loop ??= makeHum(ac); }
  /** Call every frame. on: is the player inside, volume: 0 to 1, ac: the running AudioContext, if there is one yet. */
  update(ac, on, volume) {
    if (!ac || ac.state !== 'running' || (!on && !this.gain)) return;
    if (!this.gain) { this.gain = ac.createGain(); this.gain.gain.value = 0; this.gain.connect(ac.destination); const s = ac.createBufferSource(); this.prepare(ac); s.buffer = this.loop; s.loop = true; s.connect(this.gain); s.start(); }
    const v = on ? volume : 0; if (v !== this.v) { this.v = v; this.gain.gain.setTargetAtTime(v, ac.currentTime, .5); }
  }
}
