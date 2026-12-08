import { animate } from 'animejs';
import {
  AmbientLight,
  BoxGeometry,
  Color,
  ConeGeometry,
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
  TorusGeometry,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export const PIG_COLORS = ['#f72585', '#fcbf49', '#4cc9f0', '#7b2cbf', '#2a9d8f', '#d62828'];

export interface PiggyScene {
  setColor: (hex: string) => void;
  dispose: () => void;
}

const PARTICLE_COUNT = 46;

export function createPiggyScene(host: HTMLElement, reducedMotion: boolean): PiggyScene {
  const isMobile = host.clientWidth < 640;
  const renderer = new WebGLRenderer({
    antialias: !isMobile,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
  renderer.setSize(host.clientWidth, host.clientHeight);
  host.appendChild(renderer.domElement);
  renderer.domElement.style.touchAction = 'pan-y';

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTexture;

  const camera = new PerspectiveCamera(38, host.clientWidth / host.clientHeight, 0.1, 100);
  camera.position.set(0, 0.6, 7.4);

  scene.add(new AmbientLight(0xffffff, 0.5));
  const key = new DirectionalLight(0xffffff, 2.2);
  key.position.set(4, 5, 5);
  scene.add(key);
  const rim = new DirectionalLight(0xfcbf49, 1.4);
  rim.position.set(-5, 2, -4);
  scene.add(rim);

  // ---------- Pig ----------
  const bodyMat = new MeshPhysicalMaterial({
    color: PIG_COLORS[0],
    roughness: 0.22,
    metalness: 0.15,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  });
  const darkMat = new MeshStandardMaterial({ color: '#1b1b2f', roughness: 0.4 });
  const goldMat = new MeshStandardMaterial({ color: '#fcbf49', metalness: 1, roughness: 0.25 });

  const pig = new Group();
  const body = new Mesh(new SphereGeometry(1, 64, 64), bodyMat);
  body.scale.set(1.3, 1.05, 1.05);
  pig.add(body);

  const snout = new Mesh(new CylinderGeometry(0.4, 0.42, 0.4, 40), bodyMat);
  snout.rotation.z = Math.PI / 2;
  snout.position.set(1.32, -0.12, 0);
  pig.add(snout);
  [-0.15, 0.15].forEach((z) => {
    const nostril = new Mesh(new SphereGeometry(0.055, 16, 16), darkMat);
    nostril.position.set(1.54, -0.12, z);
    nostril.scale.set(0.5, 1.3, 1);
    pig.add(nostril);
  });
  [-1, 1].forEach((s) => {
    const eye = new Mesh(new SphereGeometry(0.1, 24, 24), darkMat);
    eye.position.set(1.0, 0.32, s * 0.55);
    pig.add(eye);
    const ear = new Mesh(new ConeGeometry(0.3, 0.55, 4), bodyMat);
    ear.position.set(0.7, 0.98, s * 0.5);
    ear.rotation.set(s * 0.35, 0.8, -0.35);
    pig.add(ear);
    [0.65, -0.65].forEach((x) => {
      const leg = new Mesh(new CylinderGeometry(0.22, 0.26, 0.55, 24), bodyMat);
      leg.position.set(x, -1.0, s * 0.5);
      pig.add(leg);
    });
  });
  const tail = new Mesh(new TorusGeometry(0.14, 0.045, 12, 24, Math.PI * 1.6), bodyMat);
  tail.position.set(-1.35, 0.25, 0);
  tail.rotation.y = Math.PI / 2;
  pig.add(tail);
  const slot = new Mesh(new BoxGeometry(0.7, 0.05, 0.12), darkMat);
  slot.position.set(-0.05, 1.04, 0);
  pig.add(slot);
  const coin = new Mesh(new CylinderGeometry(0.34, 0.34, 0.06, 40), goldMat);
  coin.rotation.x = Math.PI / 2;
  pig.add(coin);
  pig.position.y = -0.2;
  scene.add(pig);

  // ---------- Floating paint particles ----------
  const palette = ['#d62828', '#f77f00', '#fcbf49', '#4cc9f0', '#7b2cbf', '#f72585', '#2a9d8f'].map(
    (c) => new Color(c),
  );
  const particles = new InstancedMesh(
    new IcosahedronGeometry(0.11, 1),
    new MeshBasicMaterial(),
    PARTICLE_COUNT,
  );
  const seeds = Array.from({ length: PARTICLE_COUNT }, () => ({
    radius: 2.6 + Math.random() * 1.8,
    speed: 0.15 + Math.random() * 0.3,
    phase: Math.random() * Math.PI * 2,
    y: (Math.random() - 0.5) * 3.6,
    scale: 0.5 + Math.random() * 1.2,
  }));
  seeds.forEach((_, i) => particles.setColorAt(i, palette[i % palette.length]));
  scene.add(particles);
  const m4 = new Matrix4();
  const pos = new Vector3();
  const quat = new Quaternion();
  const scl = new Vector3();
  const updateParticles = (t: number) => {
    seeds.forEach((s, i) => {
      const a = s.phase + t * s.speed;
      pos.set(
        Math.cos(a) * s.radius,
        s.y + Math.sin(t * 0.8 + s.phase) * 0.25,
        Math.sin(a) * s.radius * 0.7,
      );
      scl.setScalar(s.scale);
      m4.compose(pos, quat, scl);
      particles.setMatrixAt(i, m4);
    });
    particles.instanceMatrix.needsUpdate = true;
  };

  // ---------- Interaction ----------
  const pointer = { x: 0, y: 0 };
  const onMove = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  window.addEventListener('pointermove', onMove, { passive: true });

  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.position.z = w < 640 ? 9.4 : 7.4;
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

  // ---------- Loop ----------
  let raf = 0;
  const start = performance.now();
  const frame = () => {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    const t = (performance.now() - start) / 1000;
    if (!reducedMotion) {
      updateParticles(t);
      pig.rotation.y += (pointer.x * 0.6 + Math.sin(t * 0.6) * 0.35 - pig.rotation.y) * 0.05;
      pig.rotation.x += (pointer.y * 0.2 - pig.rotation.x) * 0.05;
      pig.position.y = -0.2 + Math.sin(t * 1.4) * 0.12;
      coin.position.set(-0.05, 1.5 + Math.sin(t * 2) * 0.15, 0);
      coin.rotation.z = t * 2.4;
    }
    renderer.render(scene, camera);
  };
  updateParticles(0);
  coin.position.set(-0.05, 1.5, 0);
  frame();

  // ---------- API ----------
  const proxy = { r: bodyMat.color.r, g: bodyMat.color.g, b: bodyMat.color.b };
  return {
    setColor: (hex) => {
      const target = new Color(hex);
      animate(proxy, {
        r: target.r,
        g: target.g,
        b: target.b,
        duration: 700,
        ease: 'outQuad',
        onUpdate: () => bodyMat.color.setRGB(proxy.r, proxy.g, proxy.b),
      });
    },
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
      envTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
