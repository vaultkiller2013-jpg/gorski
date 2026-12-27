// All sound effects and the radio, made on the spot from simple tones and noise. No sound files to download.
export class Sound {
  constructor(store) { this.store = store; this.ac = null; this.track = 0; this.playing = true; this.near = 0; this.step = 0; this.next = 0; }
  wake(ac) { try { this.ac ??= ac || new AudioContext(); this.ac.resume(); if (!this.out) { this.out = this.ac.createGain(); const c = this.ac.createDynamicsCompressor(); this.out.connect(c).connect(this.ac.destination); this.radio = this.ac.createGain(); this.radio.gain.value = 0; this.radio.connect(c); const n = this.noise = this.ac.createBuffer(1, this.ac.sampleRate, this.ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } } catch {} }
  vol(d) { return this.store.me.set.sound * (d === undefined ? 1 : Math.max(0, 1 - d / 12) ** 1.5); }
  tone(f0, f1, len, g = .2, type = 'sine', at = 0, d, dest) { const a = this.ac; if (!a || !this.out) return; const v = dest ? g : g * this.vol(d); if (v < .002) return; const t = Math.max(a.currentTime, at > 1e3 ? 0 : 0) + at, o = a.createOscillator(), k = a.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + len); k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(v, t + .004); k.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(k).connect(dest || this.out); o.start(t); o.stop(t + len + .02); }
  hiss(f, len, g = .2, q = 1, at = 0, d, type = 'bandpass', dest) { const a = this.ac; if (!a || !this.out) return; const v = dest ? g : g * this.vol(d); if (v < .002) return; const t = a.currentTime + at, s = a.createBufferSource(), b = a.createBiquadFilter(), k = a.createGain(); s.buffer = this.noise; b.type = type; b.frequency.value = f; b.Q.value = q; k.gain.setValueAtTime(v, t); k.gain.exponentialRampToValueAtTime(.0008, t + len); s.connect(b).connect(k).connect(dest || this.out); s.start(t, Math.random() * .5); s.stop(t + len + .02); }
  click(k = 1) { this.tone(900 * k, 620 * k, .05, .10, 'square'); this.hiss(3200, .02, .12); }
  no() { this.tone(170, 120, .16, .14, 'square'); }
  coin() { [988, 1319].forEach((f, i) => this.tone(f, f, .16, .11, 'square', i * .07)); }
  win() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, f, .22, .12, 'triangle', i * .09)); }
  level() { [392, 523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, f, .3, .12, 'triangle', i * .08)); }
  whoosh(d) { this.hiss(700, .22, .16, .8, 0, d); }
  punch(f = 1, d) { this.tone(150, 45, .16, .5 * f, 'sine', 0, d); this.hiss(1400, .07, .35 * f, .7, 0, d); }
  bonk(d) { this.tone(420, 210, .12, .2, 'triangle', 0, d); }
  pop(d) { this.hiss(900, .3, .45, .5, 0, d); this.tone(320, 60, .22, .35, 'sine', 0, d); }
  splat(d) { this.hiss(600, .14, .4, .9, 0, d, 'lowpass'); }
  crunch(d) { for (let i = 0; i < 6; i++) this.hiss(300 + Math.random() * 1500, .08, .35, 2, i * .07, d); this.tone(90, 60, .5, .2, 'sawtooth', 0, d); }
  snap(d) { this.hiss(4200, .06, .6, 1.5, 0, d); this.tone(1900, 700, .09, .2, 'square', 0, d); }
  chip(d) { this.tone(2100 + Math.random() * 500, 1500, .10, .16, 'triangle', 0, d); this.hiss(2600, .05, .3, 1, 0, d); }
  boom(d) { this.tone(110, 26, .8, .9, 'sine', 0, d); this.hiss(260, .8, .9, .4, 0, d, 'lowpass'); }
  fizz(d) { this.hiss(5200, .12, .05, 1, 0, d); }
  thud(f, d) { this.tone(130, 55, .12, .25 * f, 'sine', 0, d); }
  // ---- the radio plays three short loops
  static TRACKS = [
    { name: 'FROSTBITE', bpm: 92, bass: [45, 45, 41, 43], chord: [[57, 60, 64], [57, 60, 64], [53, 57, 60], [55, 59, 62]], lead: [76, 0, 72, 0, 71, 72, 0, 69, 0, 0, 67, 69, 0, 72, 0, 0], wave: 'triangle', swing: .2 },
    { name: 'BANANA BOUNCE', bpm: 124, bass: [48, 45, 41, 43], chord: [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], lead: [79, 0, 76, 79, 0, 84, 0, 83, 79, 0, 76, 0, 74, 76, 0, 0], wave: 'square', swing: 0 },
    { name: 'BASEMENT HUM', bpm: 74, bass: [38, 38, 34, 36], chord: [[50, 53, 57], [50, 53, 60], [46, 50, 53], [48, 52, 55]], lead: [69, 0, 0, 0, 65, 0, 64, 0, 0, 0, 62, 0, 0, 60, 0, 0], wave: 'sine', swing: .1 }];
  get song() { return Sound.TRACKS[this.track]; }
  skip() { this.track = (this.track + 1) % Sound.TRACKS.length; this.step = 0; }
  music(distance) {
    const a = this.ac; if (!a || !this.radio) return; const on = this.playing ? this.store.me.set.music * Math.max(0, 1 - distance / 11) ** 2 * .55 : 0; this.radio.gain.setTargetAtTime(on, a.currentTime, .15); if (on < .003) { this.next = 0; return; }
    const s = this.song, len = 60 / s.bpm / 4; if (this.next < a.currentTime) this.next = a.currentTime + .05; const hz = n => 440 * 2 ** ((n - 69) / 12), R = this.radio;
    while (this.next < a.currentTime + .16) { const i = this.step % 16, bar = Math.floor(this.step / 16) % 4, t = this.next - a.currentTime + (i % 2 ? len * s.swing : 0);
      if (i % 4 === 0) this.tone(120, 42, .16, .55, 'sine', t, 0, R); if (i % 8 === 4) this.hiss(1800, .12, .28, .7, t, 0, 'bandpass', R); if (i % 2 === 0) this.hiss(7500, .03, .09, 1, t, 0, 'highpass', R);
      if ([0, 3, 6, 10, 12].includes(i)) this.tone(hz(s.bass[bar]), hz(s.bass[bar]), len * 2.2, .3, 'triangle', t, 0, R); if (i === 0 || i === 6 || i === 11) s.chord[bar].forEach(n => this.tone(hz(n), hz(n), len * 3, .06, s.wave, t, 0, R));
      const n = s.lead[(i + bar * 3) % 16]; if (n && (this.step >> 6) % 2) this.tone(hz(n), hz(n), len * 1.8, .10, s.wave, t, 0, R); this.step++; this.next += len; }
  }
}
