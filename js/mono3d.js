/* Logo JV en 3D: se arrastra en el inicio y gira con el scroll de los capítulos. */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const canvas = document.getElementById('gl');
const hero = document.querySelector('.hero');
const chapters = document.getElementById('capitulos');
const caseEl = document.getElementById('case');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) { canvas.remove(); throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.95;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
camera.position.set(0, 0, 10);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

/* --- logo JV: mismos puntos que img/logo.svg (eje Y invertido: y = 900 - y del SVG) --- */
const LOGO_H = 688;
const poly = pts => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, 900 - y) : s.moveTo(x, 900 - y)); s.closePath(); return s; };
const J = poly([[134, 137], [425, 137], [425, 825], [134, 456], [250, 456], [336, 566], [336, 222], [134, 222]]);
const V = poly([[465, 137], [552, 137], [552, 566], [637, 456], [637, 137], [727, 137], [727, 489], [465, 825]]);

const geo = new THREE.ExtrudeGeometry([J, V], {
  depth: 110, bevelEnabled: true,
  bevelThickness: 12, bevelSize: 7, bevelSegments: 5
});
geo.center();
geo.computeVertexNormals();

const mat = new THREE.MeshPhysicalMaterial({
  color: 0xe01d12, metalness: 0.35, roughness: 0.2,
  clearcoat: 1, clearcoatRoughness: 0.05, sheen: 0.25, sheenColor: new THREE.Color(0xff6a5a),
  envMapIntensity: 1.25
});
const mono = new THREE.Mesh(geo, mat);
const group = new THREE.Group();
group.add(mono);
scene.add(group);

/* halo rojo detrás */
const gc = document.createElement('canvas'); gc.width = gc.height = 256;
const g2 = gc.getContext('2d');
const grd = g2.createRadialGradient(128, 128, 0, 128, 128, 128);
[[0,.5],[.2,.3],[.4,.13],[.6,.05],[.8,.012],[1,0]].forEach(([o,a]) => grd.addColorStop(o, `rgba(255,40,30,${a})`));
g2.fillStyle = grd; g2.fillRect(0, 0, 256, 256);
const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, depthWrite: false, toneMapped: false }));
halo.material.map.colorSpace = THREE.SRGBColorSpace;
halo.position.z = -2.5;
scene.add(halo);

const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 6, 8); scene.add(key);
const rim = new THREE.PointLight(0xff5a40, 60, 30); rim.position.set(-5, 2, -3); scene.add(rim);
const fill = new THREE.PointLight(0x88aaff, 18, 30); fill.position.set(6, -4, 4); scene.add(fill);

/* --- tamaño --- */
let W = 1, H = 1, visH = 1, visW = 1, baseScale = 1;
function resize() {
  W = innerWidth; H = innerHeight;
  renderer.setSize(W, H, false);
  camera.aspect = W / H; camera.updateProjectionMatrix();
  visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  visW = visH * camera.aspect;
  const wide = camera.aspect > 0.9;
  const targetH = Math.min(visH * (wide ? 0.5 : 0.33), (visW * 0.66) / 0.86);
  baseScale = targetH / LOGO_H;
  halo.scale.setScalar(targetH * 3);
}
addEventListener('resize', resize);
resize();

/* --- interacción --- */
let dragX = 0, dragY = 0, velX = 0, dragging = false, lastX = 0, lastY = 0;
let mx = 0, my = 0;
addEventListener('pointermove', e => { mx = e.clientX / W - 0.5; my = e.clientY / H - 0.5; }, { passive: true });
hero.addEventListener('pointerdown', e => {
  if (e.target.closest('a,button')) return;
  dragging = true; lastX = e.clientX; lastY = e.clientY; hero.classList.add('dragging');
});
addEventListener('pointermove', e => {
  if (!dragging) return;
  const dx = e.clientX - lastX, dy = e.clientY - lastY;
  lastX = e.clientX; lastY = e.clientY;
  velX = dx * 0.012; dragX += velX;
  if (e.pointerType === 'mouse') dragY = Math.max(-0.8, Math.min(0.8, dragY + dy * 0.008));
}, { passive: true });
const end = () => { dragging = false; hero.classList.remove('dragging'); };
addEventListener('pointerup', end); addEventListener('pointercancel', end);
hero.classList.add('grab');
addEventListener('keydown', e => {
  if (scrollY > H * 0.5 || e.target.closest('input,textarea')) return;
  if (e.key === 'ArrowLeft') velX = -0.12; if (e.key === 'ArrowRight') velX = 0.12;
});

/* --- loop --- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = t => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
let cur = { x: 0, y: 0, ry: 0, rx: 0, s: 0 }, appear = 0;
let ready = document.body.classList.contains('loading') ? false : true;
addEventListener('jv:ready', () => { ready = true; });
const clock = new THREE.Clock();

function frame() {
  requestAnimationFrame(frame);
  const t = clock.getElapsedTime();
  const sy = scrollY;
  const chEnd = chapters.offsetTop + chapters.offsetHeight;
  const toCh = smooth(clamp(sy / H));
  const chP = clamp((sy - chapters.offsetTop + H * 0.5) / (chapters.offsetHeight));
  const fade = 1 - clamp((sy - (chEnd - H * 1.05)) / (H * 0.6));
  canvas.style.opacity = fade;
  if (fade <= 0.001 || !caseEl.hidden) return;

  const wide = camera.aspect > 0.9;
  appear = lerp(appear, ready ? 1 : 0, 0.05);

  if (!dragging) { dragX += velX; velX *= 0.94; dragX *= 0.985; dragY *= 0.95; }

  const tx = wide ? lerp(0, visW * 0.23, toCh) : 0;
  const ty = wide ? lerp(visH * 0.14, 0, toCh) : lerp(-visH * 0.075, -visH * 0.2, toCh);
  const idle = RM ? 0 : Math.sin(t * 0.6) * 0.32;
  const ry = idle + dragX + chP * Math.PI * 2 + mx * 0.5;
  const rx = (RM ? 0 : Math.sin(t * 0.8) * 0.06) + dragY + my * 0.3 + toCh * 0.12;

  cur.x = lerp(cur.x, tx, 0.08); cur.y = lerp(cur.y, ty + (RM ? 0 : Math.sin(t * 1.1) * 0.06), 0.08);
  cur.ry = lerp(cur.ry, ry, 0.1); cur.rx = lerp(cur.rx, rx, 0.1);
  const s = baseScale * (0.6 + 0.4 * appear) * lerp(1, 0.9, toCh);
  cur.s = lerp(cur.s, s, 0.12);

  group.position.set(cur.x, cur.y, 0);
  group.rotation.set(cur.rx, cur.ry, 0);
  group.scale.setScalar(cur.s);
  halo.position.x = cur.x; halo.position.y = cur.y;
  halo.material.opacity = appear;
  rim.position.x = -5 + Math.sin(t * 0.4) * 3;
  renderer.render(scene, camera);
}
frame();
