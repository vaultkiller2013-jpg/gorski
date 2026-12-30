import * as THREE from 'three';
import { world, GLOW_GLSL, NOISE_GLSL, HALF, rand, SUN } from './shared.js';

export function buildWorld(scene) {
  // Sky: gradient, sun and slow painted clouds.
  const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 20), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { uTime: world.uTime, uSun: { value: SUN } },
    vertexShader: `varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec3 vD; uniform float uTime; uniform vec3 uSun; ${NOISE_GLSL}
    void main(){ vec3 d=normalize(vD); float h=d.y;
      vec3 c=mix(vec3(.62,.82,.95),vec3(.09,.30,.68),smoothstep(-.02,.65,h));
      c=mix(c,vec3(.40,.60,.80),smoothstep(0.,-.5,h));
      float s=max(dot(d,uSun),0.); c+=vec3(1.,.85,.6)*(pow(s,350.)*2.+pow(s,10.)*.16);
      vec3 p=vec3(d.xz/(max(h,0.)+.22)*1.5,uTime*.012)+vec3(37.3,51.7,9.);
      float n=n3(p*1.2+vec3(uTime*.01,0.,0.))*.6+n3(p*3.)*.28+n3(p*7.)*.12;
      float m=smoothstep(.52,.62,n)*smoothstep(.02,.16,h);
      c=mix(c,mix(vec3(.75,.84,.94),vec3(1.),smoothstep(.55,.72,n)),m*.85);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }` }));
  sky.renderOrder = -10; const out = new THREE.Group(); scene.add(out); /* everything a domain can hide */ sky.frustumCulled = false; out.add(sky);

  // Ground slab with a painted grass top.
  const cv = document.createElement('canvas'); cv.width = cv.height = 512;
  const g = cv.getContext('2d'); g.fillStyle = '#4b9a35'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 9000; i++) {
    g.fillStyle = `hsla(${rand(88, 122)},${rand(42, 62)}%,${rand(24, 46)}%,.35)`;
    const r = rand(1, 7), x = rand(512), y = rand(512);
    for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) {
      if (x + ox < -8 || x + ox > 520 || y + oy < -8 || y + oy > 520) continue;
      g.beginPath(); g.ellipse(x + ox, y + oy, r, r * .5, i, 0, 7); g.fill();
    }
  }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 8;
  const cutU = { value: [new THREE.Vector4(), new THREE.Vector4()] }; // a trench: from xz to xz, then half width, depth of the cut, seed
  const CUT = `uniform vec4 uCut[2]; float trench(vec2 p){ vec2 a=uCut[0].xy,b=uCut[0].zw-a; float t=clamp(dot(p-a,b)/max(dot(b,b),.001),0.,1.); return uCut[1].y*(1.-smoothstep(uCut[1].x*.86,uCut[1].x,length(p-a-b*t))); }`;
  const blobs = { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0, 0)) }; // xz, radius, darkness
  const top = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2, HALF * 2).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: { ...world, map: { value: tex }, uB: blobs, uCut: cutU },
    vertexShader: `varying vec3 vW; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
    fragmentShader: `varying vec3 vW; uniform sampler2D map; uniform vec4 uB[4]; uniform vec4 uS; uniform float uSA; ${GLOW_GLSL} ${CUT}
    void main(){ vec3 c=texture2D(map,vW.xz*.22).rgb*.8+texture2D(map,vW.zx*.037).rgb*.3;
      for(int i=0;i<4;i++) c*=1.-uB[i].w*(1.-smoothstep(.15,1.,length(vW.xz-uB[i].xy)/max(uB[i].z,.01)));
      float cu=trench(vW.xz); c=mix(c,vec3(.13,.075,.04)*(.75+.5*c.g*2.),cu); c*=1.-.6*(smoothstep(.0,.5,cu)-smoothstep(.5,1.,cu));
      c+=(c*2.+.05)*energyLight(vW,vec3(0.,1.,0.));
      c*=1.+uSA*.7*exp(-pow((length(vW-uS.xyz)-uS.w)*2.2,2.));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }` }));
  out.add(top);
  const dirt = new THREE.Mesh(new THREE.BoxGeometry(HALF * 2, 1.6, HALF * 2), new THREE.MeshBasicMaterial({ color: 0x6b4a2f }));
  dirt.position.y = -.81; out.add(dirt);

  // Grass: one draw call. Blades sway in wind, bend toward Blue, flatten away from Red.
  const blade = [], idx = [];
  for (let b = 0; b < 4; b++) {
    const a = b * 1.7 + .3, ox = Math.cos(b * 2.4) * .07, oz = Math.sin(b * 2.4) * .07, s = blade.length / 3;
    const cx = Math.cos(a) * .013, cz = Math.sin(a) * .013;
    blade.push(ox - cx, 0, oz - cz, ox + cx, 0, oz + cz, ox - cx * .75, .55, oz - cz * .75, ox + cx * .75, .55, oz + cz * .75, ox, 1, oz);
    idx.push(s, s + 1, s + 2, s + 1, s + 3, s + 2, s + 2, s + 3, s + 4);
  }
  const N = 10000, geo = new THREE.InstancedBufferGeometry(), off = new Float32Array(N * 4);
  geo.setAttribute('position', new THREE.Float32BufferAttribute(blade, 3)); geo.setIndex(idx);
  for (let i = 0; i < N; i++) off.set([rand(-HALF + .1, HALF - .1), rand(-HALF + .1, HALF - .1), rand(6.28), rand(.07, .17)], i * 4);
  geo.setAttribute('inst', new THREE.InstancedBufferAttribute(off, 4)); geo.instanceCount = N;
  const grass = new THREE.Mesh(geo, new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { ...world, uB: blobs, uCut: cutU },
    vertexShader: `attribute vec4 inst; uniform float uTime,uSA; uniform vec4 uF[4],uS,uVoid; uniform vec4 uB[4];
    varying vec3 vC; ${GLOW_GLSL} ${CUT}
    void main(){ float s=sin(inst.z),c=cos(inst.z); float k=position.y;
      vec3 p=vec3(position.x*c-position.z*s,k*inst.w,position.x*s+position.z*c); vec3 root=vec3(inst.x,0.,inst.y);
      vec2 wind=vec2(sin(uTime*1.6+root.x*.5+root.z*.35),cos(uTime*1.3+root.z*.6))*.22+sin(uTime*4.+inst.z*5.)*.06+.12;
      vec2 bend=wind;
      for(int i=0;i<4;i++){ vec3 d=uF[i].xyz-root; float l=length(d);
        float fl=uF[i].w*exp(-l*.55); bend+=normalize(d.xz+.0001)*fl*(1.+.35*sin(uTime*26.+l*7.+inst.z)); }
      vec3 ds=root-uS.xyz; float ls=length(ds); bend+=normalize(ds.xz+.0001)*uSA*3.*exp(-pow((ls-uS.w)*1.3,2.));
      float m=length(bend); bend*=min(1.,1.5/max(m,.001)); m=min(m,1.5);
      p.xz+=bend*k*k*inst.w; p.y*=1.-.28*m*k;
      vec3 w=root+p*(1.-min(1.,trench(root.xz)*1.4))*(1.-uVoid.w*step(length(root.xz-uVoid.xy),uVoid.z));
      vec3 col=mix(vec3(.035,.17,.025),vec3(.30,.60,.10),k)*(.8+.4*fract(inst.z*7.3));
      for(int i=0;i<4;i++) col*=1.-uB[i].w*.8*(1.-smoothstep(.15,1.,length(root.xz-uB[i].xy)/max(uB[i].z,.01)));
      vC=col+(col*2.5+.04)*energyLight(w,vec3(0.,1.,0.))*(.4+k);
      gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
    fragmentShader: `varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.);
      #include <colorspace_fragment>
    }` }));
  grass.frustumCulled = false; out.add(grass);
  return { blobs: blobs.value, cut: cutU.value, out };
}

export function buildSign(scene) {
  const s = new THREE.Group(), g = board(GOJO), k = board(SUKUNA), l = board(LUFFY), b = board(GEAR4), d = board(GEAR5); k.visible = l.visible = b.visible = d.visible = false; s.add(g, k, l, b, d); s.position.set(3.9, 0, .9); s.scale.setScalar(1.25); s.rotation.y = -.85; scene.add(s); s.who = (w) => { g.visible = w === 'gojo'; k.visible = w === 'sukuna'; l.visible = w === 'luffy'; b.visible = w === 'gear4'; d.visible = w === 'gear5'; }; return s;
}
const GOJO = ({ head, line }) => {
  head('Hands', '#d8b46a'); line('Grip: point.  Trigger: two fingers.  Both: fist.  None: palm.');
  head('Cursed Energy', '#9fd0ff'); line('Press X and A together. Techniques need it.');
  head('Lapis Blue', '#58b4ff'); line('Circle both hands. Grab it with grip, throw, let go.');
  head('Maximum Blue', '#58b4ff'); line('Keep circling until it rings, push it out with both palms,'); line('circle 5 more seconds, then swipe a hand to send it.');
  head('Reversal Red', '#ff6a5c'); line('Hold two fingers up until it bursts.');
  head('Maximum Red', '#ff6a5c'); line('Right after Red, hold your open palm out in front.');
  head('Hollow Purple', '#c58bff'); line('Hold both triggers with your hands pressed together.'); line('When it forms, let go, aim, and pull a trigger to flick it.'); line('Or finish the dummy with Maximum Blue, then hit the'); line('floating Blue with Maximum Red.');
  head('Infinite Void', '#b9c8ff'); line('Press B by itself. Press B again to end it early.');
  head('Saw', '#ff6a5c'); line('Lower an arm onto the blade. To grow it back, turn on'); line('Cursed Energy, then press B and Y together.'); line('Press them twice fast to heal in one second.');
  head('Close up', '#d8b46a'); line('Hold the dummy with grip, hit it 3 times with a palm.'); line('With Cursed Energy, a fist that connects has a 1 in 3'); line('chance of a Black Flash.');
  head('Change character', '#9fd0ff'); line('Click either thumbstick.');
}, LUFFY = ({ head, line }) => {
  head('Hands', '#d8b46a'); line('Both triggers: fist.  Grip or trigger: point.');
  head('Punch', '#ffb02e'); line('Any punch stretches out to whoever you aim at.');
  head('Gum Gum Pistol', '#ffb02e'); line('Put one fist behind your back to stretch it, then punch.'); line('The longer you hold it, the faster it goes.');
  head('Gum Gum Bazooka', '#ffb02e'); line('Both fists behind your back, then throw them forward.');
  head('Gum Gum Rifle', '#ffb02e'); line('Circle one hand until it buzzes, pull it behind your back,'); line('then punch. Whoever you hit spins with your fist.');
  head('Gum Gum Gatling', '#ffb02e'); line('Make a fist and press A twice. Not in Gear 3.');
  head('Haki', '#c9a6ff'); line('Press X and A together. Your arms harden and hit harder.');
  head('Red Hawk', '#ff7a3c'); line('With Haki on, stretch one hand back until it catches'); line('fire, then punch.');
  head('Conqueror\u2019s Haki', '#ff6a5c'); line('Press B and Y together.');
  head('Observation Haki', '#ff6a5c'); line('Point straight up right in front of your eye and hold.');
  head('Gear 2', '#ff9aa8'); line('Hold your fist on the ground. Do it again to stop.');
  head('Gear 3', '#ffb02e'); line('Bring your fist to your mouth and hold it there to blow.'); line('Works on either hand. Blow again to shrink it.');
  head('Gear 4', '#ff5470'); line('Turn on Haki, then put your forearm across your mouth'); line('and bite it. This board then shows the Gear 4 moves.');
  head('Gear 5', '#ffffff'); line('Turn on Haki, then bang a fist on your chest 3 times.');
  head('Saw', '#ff6a5c'); line('Lost arms grow back by themselves.');
  head('Change character', '#9fd0ff'); line('Click either thumbstick.');
}, GEAR4 = ({ head, line }) => {
  head('Gear 4: Boundman', '#ff5470'); line('Lasts 2 minutes, then rests for 15 seconds.'); line('Bite your arm again to leave early.');
  head('Kong Gun', '#ff5470'); line('Pull one fist back and hold it. The arm squeezes in and'); line('swells up. Then punch. Longer holds hit faster and'); line('harder, up to 3 seconds. A ring tells you it is full.');
  head('Leo Bazooka', '#ff5470'); line('The same with both fists at once.');
  head('Culverin', '#ff5470'); line('Circle one fist until it buzzes, pull it back, then punch.'); line('It turns corners in the air to find its target.');
  head('King Kong Gun', '#ff5470'); line('Hold your fist to your mouth to blow it up, pull it back,'); line('then punch.');
  head('Kong Gatling', '#ff5470'); line('Make a fist and press A twice.');
  head('Rhino Schneider', '#ff5470'); line('Press B by itself to kick with both feet.');
  head('Bounce', '#c9a6ff'); line('With open hands, press A to jump where you look.'); line('Press it again in the air to keep going.');
  head('Snakeman', '#ff9aa8'); line('Hold your fist on the ground. Punches chase people'); line('around corners. Do it again to go back.'); line('Hold a full 3 seconds for King Cobra, or press A twice'); line('with a fist for Black Mamba.');
  head('Change character', '#9fd0ff'); line('Click either thumbstick.');
}, GEAR5 = ({ head, line }) => {
  const W = '#ffffff', Y = '#ffd23c';
  head('Gear 5', W); line('Bang your chest 3 times again to turn it off.');
  head('Dawn Pistol', Y); line('Put one fist behind your back, hold it, then punch.');
  head('Star Gun', Y); line('Circle one fist until it buzzes, pull it back, then punch.');
  head('Dawn Rocket', Y); line('Both fists behind your back, then punch with both.'); line('You fly at them.');
  head('Dawn Gatling', Y); line('Make a fist and press A twice.');
  head('Dawn Cymbal', Y); line('Open hands wide apart, then clap. Giant hands squash'); line('whoever you look at flat.');
  head('Mole Pistol', Y); line('Slam a fist on the ground. The ground punches them.');
  head('Dawn Whip', Y); line('Press B by itself for a spinning kick.');
  head('Lightning', Y); line('Reach up with an open hand and grab. Then throw it.');
  head('Giant', Y); line('Hold your fist to your mouth and blow.'); line('Blow again to shrink.');
  head('Bajrang Gun', '#c98bff'); line('Hold a fist up over your head until it fills the sky,'); line('then swing it down.');
  head('Bounce', '#c9a6ff'); line('With open hands, press A to jump. Again in the air.');
  head('Change character', '#9fd0ff'); line('Click either thumbstick.');
}, SUKUNA = ({ head, line }) => {
  head('Hands', '#d8b46a'); line('Trigger: two fingers.  Grip: flat hand.  Both: fist.');
  head('Cursed Energy', '#ff6a5c'); line('Press X and A together. Slashes and fire need it.');
  head('Dismantle', '#ff6a5c'); line('Point two fingers ahead and hold them there.');
  head('Cleave', '#ff6a5c'); line('Flick your two fingers. It cuts the way you flick,'); line('and takes off arms, legs and heads.');
  head('X slash', '#ff6a5c'); line('Hold both grips and cross your hands in front of you.');
  head('World Cutting Slash', '#ff6a5c'); line('Hold grip on one hand and swing it. It cuts the way you'); line('swing, and cuts anyone in half. Nothing heals it.');
  head('Grab', '#ff6a5c'); line('Grip someone by the head and pull to rip it off.'); line('Grip the body to hold them, then hit with a palm.');
  head('Flame Arrow', '#ffb45e'); line('1. Hold two fingers up on one hand.'); line('2. Grab those fingers with the other hand (grip).'); line('3. Smash your hands together twice.'); line('4. Hold grip, pull that hand back, and let go.');
  head('Malevolent Shrine', '#ff6a5c'); line('Hold both triggers and press your hands together.'); line('Do it again to end it early.');
  head('Rip your heart out', '#ff6a5c'); line('Hold grip for a flat hand, push it into your chest,'); line('and pull it out. Trigger crushes it, letting go drops it.');
  head('Punch', '#d8b46a'); line('Your hits land harder than Gojo\u2019s. With Cursed Energy'); line('there is a 1 in 3 chance of a Black Flash.');
  head('Healing', '#d8b46a'); line('Press B and Y together. 1.5 times faster than Gojo.'); line('Press them twice fast to heal in one second.');
  head('Change character', '#9fd0ff'); line('Click either thumbstick.');
};
function board(text) {
  const W = 1024, H = 1815, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  g.fillStyle = '#17202b'; g.fillRect(0, 0, W, H); g.strokeStyle = '#d8b46a'; g.lineWidth = 10; g.strokeRect(14, 14, W - 28, H - 28);
  let y = 22; const head = (s, col) => { y += 52; g.fillStyle = col; g.font = 'bold 46px sans-serif'; g.fillText(s, 56, y); }, line = (s) => { y += 39; g.fillStyle = '#eef3f7'; g.font = '34px sans-serif'; g.fillText(s, 56, y); };
  text({ head, line });
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const s = new THREE.Group(), w = 1.6, h = w * H / W, m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx }));
  const wood = new THREE.MeshBasicMaterial({ color: 0x5a3d25 }), back = new THREE.Mesh(new THREE.BoxGeometry(w + .06, h + .06, .04), wood); back.position.z = -.025;
  m.position.y = back.position.y = .45 + h / 2; s.add(m, back);
  for (const x of [-.65, .65]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.07, .6, .07), wood); p.position.set(x, .25, -.03); s.add(p); }
  return s;
}
