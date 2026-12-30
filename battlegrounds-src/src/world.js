import * as THREE from 'three';
import { world, NOISE_GLSL, rand, SUN } from './shared.js';
import { loadCampus } from './campus.js';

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
      // blue mountains far away
      float az=atan(d.z,d.x); for(int i=0;i<2;i++){ float q=float(i), r=.115-q*.045+.075*(n3(vec3(cos(az)*(3.+q*2.),sin(az)*(3.+q*2.),q*7.+2.))-.4)+.018*n3(vec3(cos(az)*19.,sin(az)*19.,q*3.)); c=mix(c,mix(vec3(.36,.60,.76),vec3(.20,.46,.56),q)+vec3(.12)*smoothstep(r,-.05,h),smoothstep(r+.002,r-.002,h)); }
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
  const ready = loadCampus(out, blobs, cutU, CUT, tex);
  return { blobs: blobs.value, cut: cutU.value, out, ready };
}

export function buildSign(scene) {
  const s = new THREE.Group(), g = board(GOJO), k = board(SUKUNA), l = board(LUFFY), b = board(GEAR4), d = board(GEAR5), t = board(TEACH); t.visible = k.visible = l.visible = b.visible = d.visible = false; s.add(g, k, l, b, d, t); s.position.set(3.9, 0, .9); s.scale.setScalar(1.25); s.rotation.y = -.85; scene.add(s); s.who = (w) => { g.visible = w === 'gojo'; k.visible = w === 'sukuna'; l.visible = w === 'luffy'; b.visible = w === 'gear4'; d.visible = w === 'gear5'; t.visible = w === 'teach'; }; return s;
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
  head('Change character', '#9fd0ff'); line('Click either thumbstick.'); head('Crouch', '#9fd0ff'); line('Hold the right thumbstick down. Let go to stand.');
}, TEACH = ({ head, line }) => {
  head('Hands', '#d8b46a'); line('Grip: claw.  Grip and trigger: fist.  Nothing: open palm.');
  head('Haki', '#c9a6ff'); line('Y and B together: Armament, on or off.'); line('Y and B twice fast: Conqueror\u2019s Haki.');
  head('Crouch', '#9fd0ff'); line('Hold the right thumbstick down. Let go to stand.');
  head('Swap fruits', '#9fd0ff'); line('X and A together: Dark-Dark or Quake-Quake.');
  head('DARK: Black Vortex', '#b98cff'); line('Reach out and hold grip. They fly into your hand and'); line('their powers are sealed. Hit them with your free hand.');
  head('DARK: Black Hole', '#b98cff'); line('Throw both open palms down at the ground to swallow'); line('everyone. Throw both hands up for Liberation.');
  head('DARK: Dark Matter', '#b98cff'); line('Grip with both hands close together until the ball is'); line('big, then push it forward.');
  head('DARK + HAKI: Dark Chain', '#b98cff'); line('Hold only the trigger and whip your hand at someone to'); line('chain their feet. Pull back to drag them to you.');
  head('QUAKE: Air Crack', '#bfeaff'); line('Make a fist until the bubble is full, then punch.');
  head('QUAKE: Earthquake', '#bfeaff'); line('Punch straight down near the ground.');
  head('QUAKE: Sea Quake', '#bfeaff'); line('Swing both fists out to your sides. With Haki on, four'); line('waves rise around you instead of two.');
  head('QUAKE: Island Shake', '#bfeaff'); line('Hold both grips to grab the air, then yank it.');
  head('QUAKE: Skull Quake', '#bfeaff'); line('Grab someone with grip, then slam them into the ground.');
  head('Haki on', '#c9a6ff'); line('Every quake turns purple-black and hits harder.');
  head('Dark Quake', '#ffffff'); line('Catch someone with Black Vortex, swap to Quake while'); line('you hold them, then punch.');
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
  head('Change character', '#9fd0ff'); line('Click either thumbstick.'); head('Crouch', '#9fd0ff'); line('Hold the right thumbstick down. Let go to stand.');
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
  head('Change character', '#9fd0ff'); line('Click either thumbstick.'); head('Crouch', '#9fd0ff'); line('Hold the right thumbstick down. Let go to stand.');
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
  head('Change character', '#9fd0ff'); line('Click either thumbstick.'); head('Crouch', '#9fd0ff'); line('Hold the right thumbstick down. Let go to stand.');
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
  head('Change character', '#9fd0ff'); line('Click either thumbstick.'); head('Crouch', '#9fd0ff'); line('Hold the right thumbstick down. Let go to stand.');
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
