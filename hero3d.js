// Hero 3D: a slowly turning gold "braid knot" with drifting gold dust.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function init() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    document.documentElement.classList.add('no-webgl');
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  const root = new THREE.Group();
  scene.add(root);

  // The knot: a (2,3) torus knot reads as an interlaced braid
  const gold = new THREE.MeshPhysicalMaterial({
    color: 0xd6a756, metalness: 1, roughness: 0.2, clearcoat: 0.6, clearcoatRoughness: 0.15,
  });
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.45, 0.4, 360, 56, 2, 3), gold);
  root.add(knot);

  // Thin orbit rings
  const ringMat = new THREE.MeshStandardMaterial({ color: 0xe9cf96, metalness: 1, roughness: 0.35 });
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.018, 12, 220), ringMat);
  ring1.rotation.set(1.25, 0.25, 0);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.15, 0.01, 12, 220), ringMat);
  ring2.rotation.set(1.6, -0.45, 0.3);
  root.add(ring1, ring2);

  // Gold dust
  const COUNT = 260;
  const pos = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    const r = 3 + Math.random() * 3.5;
    const t = Math.random() * Math.PI * 2;
    const p = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(p) * Math.cos(t);
    pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t) * 0.7;
    pos[i * 3 + 2] = r * Math.cos(p) * 0.6;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    color: 0xf1d79e, size: 0.04, transparent: true, opacity: 0.75, depthWrite: false,
  }));
  scene.add(dust);

  // Warm key + cool rim
  const key = new THREE.DirectionalLight(0xffe2b0, 2.2);
  key.position.set(4, 5, 6);
  const rim = new THREE.DirectionalLight(0xffffff, 1.2);
  rim.position.set(-6, -2, -4);
  scene.add(key, rim, new THREE.AmbientLight(0xffffff, 0.15));

  // Sizing: knot sits right on desktop, centered/behind text on mobile
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const wide = w > 900;
    // visible half-width of the scene at the knot's depth
    const halfW = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect;
    root.position.x = wide ? Math.min(2.9, halfW * 0.5) : 0;
    root.position.y = wide ? 0 : 1.85;
    root.scale.setScalar(wide ? 0.7 : Math.min(0.62, halfW / 2.6));
    dust.position.x = root.position.x;
    if (reduceMotion) renderer.render(scene, camera);
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  // Mouse parallax
  const target = { x: 0, y: 0 };
  window.addEventListener('pointermove', e => {
    target.x = (e.clientX / window.innerWidth - 0.5);
    target.y = (e.clientY / window.innerHeight - 0.5);
  }, { passive: true });

  // Only render while hero is on screen
  let visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(canvas);

  const clock = new THREE.Clock();
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const t = clock.getElapsedTime();
    knot.rotation.x = t * 0.18;
    knot.rotation.y = t * 0.27;
    ring1.rotation.z = t * 0.12;
    ring2.rotation.z = -t * 0.08;
    dust.rotation.y = t * 0.03;
    root.rotation.y += (target.x * 0.6 - root.rotation.y) * 0.05;
    root.rotation.x += (target.y * 0.4 - root.rotation.x) * 0.05;
    knot.position.y = Math.sin(t * 0.9) * 0.12;
    renderer.render(scene, camera);
  }

  if (reduceMotion) {
    knot.rotation.set(0.5, 0.6, 0);
    renderer.render(scene, camera);
  } else {
    frame();
  }
  document.documentElement.classList.add('webgl-ready');
}

init();
