// Scene 3D di The Box in Love: hero cinematografica (box che si apre) e configuratore.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const seg = (p, a, b) => ease(clamp((p - a) / (b - a)));
const lerp = (a, b, t) => a + (b - a) * t;
const MOBILE = matchMedia('(max-width: 760px)').matches;

/* ---------- texture procedurali ---------- */
function grainTexture(size = 256, strength = 40, blur = 0) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'), d = g.createImageData(size, size);
  for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (Math.random() - .5) * strength; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  g.putImageData(d, 0, 0);
  if (blur) { g.filter = `blur(${blur}px)`; g.drawImage(c, 0, 0); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
const leatherGrain = grainTexture(256, 70, .6); leatherGrain.repeat.set(.9, .9);
const paperGrain = grainTexture(256, 30, 0); paperGrain.repeat.set(2, 2);

function textTexture(w = 1024, h = 256) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8;
  t.draw = (txt, font = 'Tinos', maxW = .86) => {
    const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    if (txt) {
      let size = h * .62; g.font = `400 ${size}px ${font},"Times New Roman",serif`;
      const ls = size * .06; const width = () => g.measureText(txt).width + ls * (txt.length - 1);
      while (width() > w * maxW && size > 10) { size -= 4; g.font = `400 ${size}px ${font},"Times New Roman",serif`; }
      g.fillStyle = '#fff'; g.textBaseline = 'middle';
      let x = (w - width()) / 2; for (const ch of txt) { g.fillText(ch, x, h / 2 + size * .04); x += g.measureText(ch).width + size * .06; }
    }
    t.needsUpdate = true;
  };
  return t;
}

/* ---------- materiali ---------- */
const MAT = {
  gold: () => new THREE.MeshStandardMaterial({ color: 0xd9ae58, metalness: 1, roughness: .24 }),
  brass: () => new THREE.MeshStandardMaterial({ color: 0xcfa24f, metalness: 1, roughness: .3 }),
  leather: hex => new THREE.MeshPhysicalMaterial({ color: hex, roughness: .64, metalness: 0, sheen: .22, sheenRoughness: .5, sheenColor: new THREE.Color(hex).multiplyScalar(1.2), bumpMap: leatherGrain, bumpScale: 1.2, envMapIntensity: .55 }),
};
const FINISH = {
  oro: { color: 0xdcb35f, metalness: 1, roughness: .26, opacity: 1 },
  argento: { color: 0xdde1e6, metalness: 1, roughness: .24, opacity: 1 },
  nero: { color: 0x151313, metalness: .2, roughness: .45, opacity: .96 },
  secco: { color: 0x000000, metalness: 0, roughness: .9, opacity: .34 },
};

/* ---------- prodotti ---------- */
function stadiumCurve(w, h, cy) {
  const pts = [], r = w / 2, straight = h - w;
  for (let i = 0; i < 80; i++) {
    const s = i / 80 * (Math.PI * 2 * r + 2 * straight); let x, y;
    const half = Math.PI * r;
    if (s < half) { const a = s / r; x = r * Math.cos(a); y = straight / 2 + r * Math.sin(a); }
    else if (s < half + straight) { x = -r; y = straight / 2 - (s - half); }
    else if (s < 2 * half + straight) { const a = Math.PI + (s - half - straight) / r; x = r * Math.cos(a); y = -straight / 2 + r * Math.sin(a); }
    else { x = r; y = -straight / 2 + (s - 2 * half - straight); }
    pts.push(new THREE.Vector3(x, y + cy, 0));
  }
  return new THREE.CatmullRomCurve3(pts, true);
}
function carabiner(cy) {
  const g = new THREE.Group();
  const tube = new THREE.Mesh(new THREE.TubeGeometry(stadiumCurve(1.5, 4.1, 0), 160, .085, 14, true), MAT.gold());
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, .78, 6), MAT.brass());
  sleeve.position.set(.75, .55, 0);
  g.add(tube, sleeve); g.position.y = cy; g.rotation.z = -.06;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
  return g;
}
function engravingDecal(w, h, z) {
  const tex = textTexture(1024, Math.round(1024 * h / w));
  const mat = new THREE.MeshStandardMaterial({ ...FINISH.oro, alphaMap: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); mesh.position.z = z; mesh.renderOrder = 2;
  return { mesh, tex, mat };
}
export function makeKeychain(kind = 'round', hex = '#858C72') {
  const root = new THREE.Group(), body = MAT.leather(hex);
  let decal, frontZ;
  if (kind === 'round') {
    const s = new THREE.Shape(); s.absarc(0, 0, 2.75, 0, Math.PI * 2, false);
    const hole = new THREE.Path(); hole.absarc(0, 2.2, .2, 0, Math.PI * 2, true); s.holes.push(hole);
    const geo = new THREE.ExtrudeGeometry(s, { depth: .2, bevelEnabled: true, bevelThickness: .08, bevelSize: .08, bevelSegments: 5, curveSegments: 120 });
    geo.translate(0, 0, -.1); frontZ = .18;
    const disc = new THREE.Mesh(geo, body); disc.castShadow = disc.receiveShadow = true; root.add(disc);
    decal = engravingDecal(4.3, 1.4, frontZ + .004); decal.mesh.position.y = -.15; root.add(decal.mesh);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.36, .06, 12, 48), MAT.gold()); ring.position.set(0, 2.42, 0); ring.rotation.y = Math.PI / 2; ring.castShadow = true; root.add(ring);
    root.add(carabiner(2.78 + 2.05));
  } else {
    const s = new THREE.Shape(), W = 1.75, N = .82;
    s.moveTo(-W + .5, -5); s.lineTo(W - .5, -5); s.quadraticCurveTo(W, -5, W, -4.5); s.lineTo(W, .5);
    s.bezierCurveTo(W, 1.4, N, 1.4, N, 2.3); s.lineTo(N, 4.5); s.absarc(0, 4.5, N, 0, Math.PI, false);
    s.lineTo(-N, 2.3); s.bezierCurveTo(-N, 1.4, -W, 1.4, -W, .5); s.lineTo(-W, -4.5); s.quadraticCurveTo(-W, -5, -W + .5, -5);
    const geo = new THREE.ExtrudeGeometry(s, { depth: .2, bevelEnabled: true, bevelThickness: .08, bevelSize: .08, bevelSegments: 5, curveSegments: 60 });
    geo.translate(0, 0, -.1); frontZ = .18;
    const m = new THREE.Mesh(geo, body); m.castShadow = m.receiveShadow = true; root.add(m);
    const rivet = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .12, 40), MAT.brass()); rivet.rotation.x = Math.PI / 2; rivet.position.set(0, 3.75, frontZ + .04); root.add(rivet);
    decal = engravingDecal(3.1, 1.05, frontZ + .004); decal.mesh.position.y = -2.1; root.add(decal.mesh);
    const cb = carabiner(5.3 + 1.9); cb.rotation.y = Math.PI / 2; root.add(cb);
    root.position.y = 2.0;
  }
  const api = {
    root, body, decal, kind,
    setColor(h) { const c = new THREE.Color(h); body.color.copy(c); body.sheenColor.copy(c.clone().multiplyScalar(1.2)); if (api.finish === 'secco') decal.mat.color.copy(c.clone().multiplyScalar(.45)); },
    setFinish(f) { api.finish = f; const F = FINISH[f]; decal.mat.color.set(f === 'secco' ? body.color.clone().multiplyScalar(.45) : F.color); decal.mat.metalness = F.metalness; decal.mat.roughness = F.roughness; decal.mat.opacity = F.opacity; api.baseOpacity = F.opacity; decal.mat.needsUpdate = true; },
    setText(t) { decal.tex.draw(t); },
  };
  api.setFinish('oro');
  return api;
}

function makeBox() {
  const g = new THREE.Group();
  const choc = new THREE.MeshStandardMaterial({ color: 0x22150f, roughness: .8, bumpMap: paperGrain, bumpScale: .6, envMapIntensity: .45 });
  const inner = new THREE.MeshStandardMaterial({ color: 0x0d0805, roughness: .95, envMapIntensity: .15 });
  const S = 12, H = 3.4, T = .22;
  const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  add(new THREE.BoxGeometry(S, T, S), choc, 0, T / 2, 0);
  add(new THREE.BoxGeometry(S - 2 * T, .02, S - 2 * T), inner, 0, T + .01, 0);
  [[0, S / 2 - T / 2, S, T], [0, -S / 2 + T / 2, S, T]].forEach(([x, z, w, d]) => add(new THREE.BoxGeometry(w, H, d), choc, x, H / 2, z));
  [[S / 2 - T / 2, 0], [-S / 2 + T / 2, 0]].forEach(([x, z]) => add(new THREE.BoxGeometry(T, H, S - 2 * T), choc, x, H / 2, z));
  // lining interno
  const lin = new THREE.MeshStandardMaterial({ color: 0x140d09, roughness: .9, envMapIntensity: .15 });
  add(new THREE.BoxGeometry(S - 2 * T - .02, H - .3, .02), lin, 0, H / 2 + .1, S / 2 - T - .02);
  add(new THREE.BoxGeometry(S - 2 * T - .02, H - .3, .02), lin, 0, H / 2 + .1, -S / 2 + T + .02);
  // coperchio
  const lid = new THREE.Group(), L = S + .5, LH = 1.3;
  const lm = (geo, x, y, z) => { const m = new THREE.Mesh(geo, choc); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; lid.add(m); };
  lm(new THREE.BoxGeometry(L, T, L), 0, LH - T / 2, 0);
  lm(new THREE.BoxGeometry(L, LH, T), 0, LH / 2, L / 2 - T / 2); lm(new THREE.BoxGeometry(L, LH, T), 0, LH / 2, -L / 2 + T / 2);
  lm(new THREE.BoxGeometry(T, LH, L - 2 * T), L / 2 - T / 2, LH / 2, 0); lm(new THREE.BoxGeometry(T, LH, L - 2 * T), -L / 2 + T / 2, LH / 2, 0);
  lid.position.y = H - LH + .25;
  g.add(lid);
  return { g, lid, foilTarget: lid, H, LH };
}
async function lidFoil(lidGroup, LH) {
  const c = document.createElement('canvas'); c.width = c.height = 2048; const x = c.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(0, 0, 2048, 2048);
  try { await document.fonts.load('400 120px Syncopate'); await document.fonts.load('600 40px Montserrat'); } catch (e) { }
  const img = new Image(); img.src = 'img/fly.png'; await img.decode().catch(() => { });
  if (img.naturalWidth) { const s = 520; x.drawImage(img, 1024 - s / 2, 520, s, s * img.naturalHeight / img.naturalWidth); }
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = '400 128px Syncopate, "Arial Black", sans-serif'; x.fillText('THE BOX IN LOVE', 1024, 1200);
  x.font = '600 44px Montserrat, sans-serif'; const sp = (t, y) => { x.save(); x.letterSpacing = '18px'; x.fillText(t, 1024, y); x.restore(); };
  sp('SMALL BOX. BIGGER STORY', 1330); sp('EST. 2025', 1410);
  const tex = new THREE.CanvasTexture(c); tex.anisotropy = 8;
  const mat = new THREE.MeshStandardMaterial({ color: 0xd2a754, metalness: 1, roughness: .32, alphaMap: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), mat); p.rotation.x = -Math.PI / 2; p.position.y = LH + .004; lidGroup.add(p);
  return mat;
}

/* ---------- base comune ---------- */
function makeRenderer(canvas) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio, MOBILE ? 1.5 : 1.75));
  r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = .95;
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  return r;
}
function studio(scene, renderer, { shadowSize = 14 } = {}) {
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(renderer), .04).texture; 
  const hemi = new THREE.HemisphereLight(0xffe7d2, 0x5a2414, .55); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff0e0, 2.3); key.position.set(-9, 18, 12); key.castShadow = true;
  key.shadow.mapSize.set(MOBILE ? 1024 : 2048, MOBILE ? 1024 : 2048); key.shadow.radius = 8; key.shadow.bias = -.0004;
  Object.assign(key.shadow.camera, { left: -shadowSize, right: shadowSize, top: shadowSize, bottom: -shadowSize, near: 1, far: 60 });
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffb38a, .9); rim.position.set(12, 8, -10); scene.add(rim);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: .32 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  return { key, rim, floor };
}
function fitRenderer(renderer, camera, el) {
  const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}

/* ---------- HERO ---------- */
export async function initHero(canvas, hooks = {}) {
  const renderer = makeRenderer(canvas), scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 200);
  const { key } = studio(scene, renderer);
  const box = makeBox(); scene.add(box.g);
  const foil = await lidFoil(box.lid, box.LH);
  try { await document.fonts.load('400 80px Tinos'); } catch (e) { }
  const kc = makeKeychain('round', '#858C72'); kc.setText('M.B.'); kc.decal.mat.opacity = 0;
  const holder = new THREE.Group(); holder.add(kc.root); scene.add(holder);
  const glint = new THREE.PointLight(0xfff1c8, 0, 14, 1.6); scene.add(glint);
  const heat = new THREE.PointLight(0xffb070, 0, 9, 2); scene.add(heat);
  let p = 0, target = 0, mx = 0, my = 0, tmx = 0, tmy = 0, running = true, last = performance.now(), t0 = performance.now(), stamped = false;
  const lp = new THREE.Vector3(), cam = new THREE.Vector3(), look = new THREE.Vector3();
  const anchors = { size: new THREE.Vector3(2.85, .3, .2), hook: new THREE.Vector3(.9, 5.6, 0), text: new THREE.Vector3(1.9, -1.9, .2) };
  const resize = () => fitRenderer(renderer, camera, canvas.parentElement); resize(); addEventListener('resize', resize);
  addEventListener('pointermove', e => { tmx = e.clientX / innerWidth - .5; tmy = e.clientY / innerHeight - .5; });
  function frame(now) {
    if (!running) return; requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now; const t = (now - t0) / 1000;
    p = lerp(p, target, 1 - Math.pow(.0009, dt)); mx = lerp(mx, tmx, .04); my = lerp(my, tmy, .04);
    const intro = ease(clamp(t / 2.6));
    // camera: ingresso cinematografico, poi guidata dallo scroll
    const a = seg(p, 0, .3), b = seg(p, .3, .62), c = seg(p, .78, 1);
    const k = MOBILE ? 1.75 : 1, k0 = MOBILE ? 1.6 : 1;
    cam.set(lerp(15, 11, a) * k0, lerp(17, 15, a) * k0, lerp(23, 21, a) * k0);
    cam.lerp(new THREE.Vector3(MOBILE ? 0 : -1.5, 9.5, 29 * k), b);
    cam.lerp(new THREE.Vector3(-4, 10, 33 * k), c);
    cam.x += Math.sin(t * .18) * .5 * (1 - b) + mx * 1.6; cam.y += my * -1.2 + (1 - intro) * 6; cam.z += (1 - intro) * 10;
    look.set(0, lerp(1.8, 3, a), 0).lerp(new THREE.Vector3(MOBILE ? 0 : -2.2, MOBILE ? 7.2 : 8.2, 0), b);
    camera.position.copy(cam); camera.lookAt(look);
    // coperchio che si apre
    const l = seg(p, .08, .34);
    box.lid.position.set(l * 26, lerp(box.H - box.LH + .25, 24, l), -l * 20);
    box.lid.rotation.set(-l * .5, l * .7, l * .35);
    // il portachiavi sale e si gira verso la camera
    const r = seg(p, .26, .6);
    holder.position.set(lerp(-.4, MOBILE ? 0 : 1.2, r), lerp(.62, 6.2, r), lerp(-1.2, 1.2, r));
    holder.rotation.set(lerp(-Math.PI / 2, 0, r), seg(p, .8, 1) * Math.PI * 2 + Math.sin(t * .6) * .05 * r, lerp(.6, 0, r));
    // incisione a caldo
    const e = seg(p, .56, .68); kc.decal.mat.opacity = e * kc.baseOpacityFix;
    const hp = Math.max(0, 1 - Math.abs(p - .6) / .06); heat.intensity = hp * 22; heat.position.set(holder.position.x, holder.position.y - .3, holder.position.z + 2.2);
    if (p > .6 && !stamped) { stamped = true; hooks.onStamp && hooks.onStamp(); } if (p < .5) stamped = false;
    // luce che scorre sulla lamina del coperchio (ingresso + respiro lento)
    const sw = ((t * .16) % 1.4);
    glint.position.set(lerp(-9, 9, sw), 6.5, lerp(4, -4, sw)); glint.intensity = (1 - l) * 38 * Math.sin(clamp(sw) * Math.PI);
    key.intensity = 2.3 * (.6 + .4 * intro);
    renderer.render(scene, camera);
    if (hooks.onFrame) { const out = {}; for (const [n, v] of Object.entries(anchors)) { lp.copy(v).applyMatrix4(kc.root.matrixWorld).project(camera); out[n] = { x: (lp.x + 1) / 2, y: (1 - lp.y) / 2 }; } hooks.onFrame(p, out); }
  }
  kc.baseOpacityFix = 1;
  requestAnimationFrame(frame);
  return {
    setProgress(v) { target = v; },
    setPaused(v) { if (v === !running) return; running = !v; if (running) { last = performance.now(); requestAnimationFrame(frame); } },
  };
}

/* ---------- CONFIGURATORE ---------- */
export async function initConfigurator(canvas, hooks = {}) {
  const renderer = makeRenderer(canvas), scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, .1, 200);
  const { key } = studio(scene, renderer, { shadowSize: 10 });
  key.position.set(-8, 16, 14);
  try { await document.fonts.load('400 80px Tinos'); } catch (e) { }
  const stage = new THREE.Group(); scene.add(stage);
  const heat = new THREE.PointLight(0xffb070, 0, 10, 2); scene.add(heat);
  const sweep = new THREE.PointLight(0xfff3d6, 0, 10, 1.5); scene.add(sweep);
  const controls = new OrbitControls(camera, canvas);
  canvas.style.touchAction = 'pan-y';
  controls.enableDamping = true; controls.dampingFactor = .08; controls.enablePan = false; controls.enableZoom = false;
  controls.minPolarAngle = .35; controls.maxPolarAngle = 1.75; controls.autoRotateSpeed = 1.2;
  const state = { kind: 'round', color: '#858C72', finish: 'oro', text: 'M.B.' }; let kc = null, dist = 27, tDist = 27, idle = 0, running = true, last = performance.now();
  function build() {
    if (kc) { stage.remove(kc.root); kc.root.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
    kc = makeKeychain(state.kind, state.color); kc.setFinish(state.finish); kc.setText(state.text);
    stage.add(kc.root); kc.root.position.y += 4.2; controls.target.set(0, state.kind === 'round' ? 6.2 : 8.6, 0); tDist = state.kind === 'round' ? 27 : 36;
  }
  build(); stage.rotation.y = -.35;
  camera.position.set(0, 8.5, dist);
  const resize = () => fitRenderer(renderer, camera, canvas.parentElement); resize(); addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas.parentElement);
  controls.addEventListener('start', () => { idle = 0; hooks.onInteract && hooks.onInteract(); });
  let fx = null;
  function stamp() {
    hooks.onStamp && hooks.onStamp(); const s = performance.now();
    fx = now => { const k = (now - s) / 1300; if (k > 1) { fx = null; heat.intensity = 0; sweep.intensity = 0; kc.decal.mat.opacity = kc.baseOpacity; return; }
      kc.decal.mat.opacity = kc.baseOpacity * ease(clamp((k - .05) / .35));
      heat.intensity = Math.sin(clamp(k / .5) * Math.PI) * 50; const wp = new THREE.Vector3(0, state.kind === 'round' ? -.15 : -2.1, 2.4).applyMatrix4(kc.root.matrixWorld); heat.position.copy(wp);
      sweep.intensity = Math.sin(clamp((k - .25) / .75) * Math.PI) * 30; sweep.position.set(wp.x + lerp(-3, 3, clamp((k - .25) / .75)), wp.y + .8, wp.z); };
  }
  function frame(now) {
    if (!running) return; requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now; idle += dt;
    controls.autoRotate = idle > 4; dist = lerp(dist, tDist, .08);
    const dir = camera.position.clone().sub(controls.target).normalize(); camera.position.copy(controls.target).addScaledVector(dir, dist);
    controls.update(); if (fx) fx(now);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
  return {
    set(next) { const rebuild = next.kind && next.kind !== state.kind; Object.assign(state, next); if (rebuild) { build(); stamp(); return; }
      if (next.color) kc.setColor(next.color); if (next.finish) { kc.setFinish(next.finish); stamp(); } if (next.text !== undefined) kc.setText(next.text); },
    stamp, zoom(d) { tDist = clamp(tDist + d, 14, 44); idle = 0; },
    front() { idle = 0; const tg = controls.target; camera.position.set(tg.x, tg.y + 1.2, tg.z + dist); stage.rotation.y = 0; },
    setPaused(v) { if (v === !running) return; running = !v; if (running) { last = performance.now(); requestAnimationFrame(frame); } },
  };
}

window.TB3 = { initHero, initConfigurator };
window.dispatchEvent(new Event('tb3ready'));
