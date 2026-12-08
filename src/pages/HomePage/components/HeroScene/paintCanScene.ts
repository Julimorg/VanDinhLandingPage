import {
  AmbientLight,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Quaternion,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface SceneHandle {
  dispose: () => void;
}

const PARTICLES = 36;

const makeLabel = (title: string, sub: string, dark: boolean) => {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = dark ? '#0a0a0a' : '#fafafa';
  g.fillRect(0, 0, 1024, 512);
  g.fillStyle = dark ? '#fafafa' : '#0a0a0a';
  g.fillRect(0, 150, 1024, 8);
  g.fillRect(0, 354, 1024, 8);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (const x of [256, 768]) {
    g.font = '900 96px Roboto, Arial, sans-serif';
    g.fillText(title, x, 236);
    g.font = '500 34px Roboto, Arial, sans-serif';
    g.fillText(sub, x, 308);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

/** Monochrome 3D scene: three paint buckets with a "VẠN DINH" label, orbited by grey particles. */
export function createPaintCanScene(host: HTMLElement, reducedMotion: boolean): SceneHandle {
  const isMobile = host.clientWidth < 640;
  const renderer = new WebGLRenderer({ antialias: !isMobile, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
  renderer.setSize(host.clientWidth, host.clientHeight);
  host.appendChild(renderer.domElement);
  renderer.domElement.style.touchAction = 'pan-y';

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  const camera = new PerspectiveCamera(36, host.clientWidth / host.clientHeight, 0.1, 100);
  camera.position.set(0, 1.2, 9);
  camera.lookAt(0, 0.2, 0);
  scene.add(new AmbientLight(0xffffff, 0.6));
  const key = new DirectionalLight(0xffffff, 2.4);
  key.position.set(4, 6, 5);
  scene.add(key);

  const metal = new MeshStandardMaterial({ color: '#cfcfcf', metalness: 1, roughness: 0.3 });
  const paintTop = new MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.15, clearcoat: 1 });
  const labels = [
    makeLabel('VẠN DINH', 'SƠN NƯỚC', true),
    makeLabel('VẠN DINH', 'SƠN NƯỚC', false),
  ];

  const buildCan = (labelIdx: number, scale: number) => {
    const can = new Group();
    const radius = 1;
    const height = 1.5;
    const side = new MeshPhysicalMaterial({
      map: labels[labelIdx],
      roughness: 0.35,
      metalness: 0.1,
      clearcoat: 0.6,
    });
    const body = new Mesh(new CylinderGeometry(radius, radius, height, 64, 1, true), side);
    can.add(body);
    const bottom = new Mesh(new CylinderGeometry(radius, radius, 0.08, 64), metal);
    bottom.position.y = -height / 2;
    can.add(bottom);
    for (const y of [height / 2, -height / 2]) {
      const rim = new Mesh(new TorusGeometry(radius, 0.05, 16, 64), metal);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = y;
      can.add(rim);
    }
    const paint = new Mesh(new CylinderGeometry(radius - 0.04, radius - 0.04, 0.05, 64), paintTop);
    paint.position.y = height / 2 - 0.12;
    can.add(paint);
    const handle = new Mesh(new TorusGeometry(radius * 0.98, 0.03, 12, 48, Math.PI), metal);
    handle.position.y = height / 2;
    can.add(handle);
    // paint drip
    const drip = new Mesh(new SphereGeometry(0.12, 24, 24), paintTop);
    drip.scale.set(1, 1.7, 1);
    drip.position.set(radius * 0.9, height / 2 - 0.6, 0.2);
    can.add(drip);
    can.scale.setScalar(scale);
    return can;
  };

  const cans = [
    { g: buildCan(0, 1.15), x: 0, y: -0.2, z: 0 },
    { g: buildCan(1, 0.8), x: -2.6, y: -0.75, z: -1.2 },
    { g: buildCan(1, 0.65), x: 2.5, y: -0.95, z: -0.4 },
  ];
  const root = new Group();
  cans.forEach((c) => {
    c.g.position.set(c.x, c.y, c.z);
    root.add(c.g);
  });
  scene.add(root);

  const shades = ['#ffffff', '#d4d4d4', '#a3a3a3', '#737373', '#171717'].map((c) => new Color(c));
  const parts = new InstancedMesh(
    new IcosahedronGeometry(0.09, 0),
    new MeshBasicMaterial(),
    PARTICLES,
  );
  const seeds = Array.from({ length: PARTICLES }, () => ({
    r: 3 + Math.random() * 1.6,
    sp: 0.1 + Math.random() * 0.25,
    ph: Math.random() * 6.28,
    y: (Math.random() - 0.5) * 3.6,
    s: 0.5 + Math.random() * 1.2,
  }));
  seeds.forEach((_, i) => parts.setColorAt(i, shades[i % shades.length]));
  scene.add(parts);
  const m4 = new Matrix4(),
    pos = new Vector3(),
    q = new Quaternion(),
    sc = new Vector3();
  const updateParts = (t: number) => {
    seeds.forEach((s, i) => {
      const a = s.ph + t * s.sp;
      pos.set(Math.cos(a) * s.r, s.y + Math.sin(t + s.ph) * 0.2, Math.sin(a) * s.r * 0.6);
      sc.setScalar(s.s);
      m4.compose(pos, q, sc);
      parts.setMatrixAt(i, m4);
    });
    parts.instanceMatrix.needsUpdate = true;
  };

  const pointer = { x: 0, y: 0 };
  const onMove = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  window.addEventListener('pointermove', onMove, { passive: true });

  const resize = () => {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.position.z = w < 640 ? 14 : 11.5;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  let visible = true;
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
  });
  io.observe(host);

  let raf = 0;
  const t0 = performance.now();
  const frame = () => {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    const t = (performance.now() - t0) / 1000;
    if (!reducedMotion) {
      updateParts(t);
      root.rotation.y += (pointer.x * 0.5 + Math.sin(t * 0.4) * 0.5 - root.rotation.y) * 0.05;
      root.rotation.x += (pointer.y * 0.12 - root.rotation.x) * 0.05;
      cans.forEach((c, i) => {
        c.g.position.y = c.y + Math.sin(t * 1.2 + i * 1.7) * 0.1;
        c.g.rotation.y = t * (0.3 + i * 0.1);
      });
    }
    renderer.render(scene, camera);
  };
  updateParts(0);
  frame();

  return {
    dispose: () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      ro.disconnect();
      io.disconnect();
      scene.traverse((o) => {
        if (o instanceof Mesh || o instanceof InstancedMesh) {
          o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        }
      });
      labels.forEach((l) => l.dispose());
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
