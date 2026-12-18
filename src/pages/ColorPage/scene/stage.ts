import {
  Color,
  type Material,
  type Mesh,
  type MeshStandardMaterial,
  type Object3D,
  PCFSoftShadowMap,
  PerspectiveCamera,
  Raycaster,
  Scene,
  SRGBColorSpace,
  Vector2,
  WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

import type { ColorScene, SceneOptions } from './parts';

export type PartMaterials = Record<string, MeshStandardMaterial[]>;

export interface Built {
  parts: PartMaterials;
  setGloss?: (glossy: boolean) => void;
}

interface Camera {
  /** hướng nhìn (đơn vị, nhân với khoảng cách) */
  dir: [number, number, number];
  target: [number, number, number];
  /** khoảng cách vừa khung theo tỉ lệ khung hình */
  distance: (aspect: number) => number;
}

/**
 * Khung render nhẹ: chỉ vẽ khi có thay đổi (xoay, đổi màu, resize), tạm dừng khi ngoài màn hình
 * hoặc tab ẩn, giảm pixel ratio trên màn hình nhỏ, và giải phóng toàn bộ tài nguyên khi huỷ.
 */
export function createStage(
  host: HTMLElement,
  opts: SceneOptions,
  cam: Camera,
  build: (scene: Scene) => Built,
): ColorScene {
  const small = Math.min(host.clientWidth, window.innerWidth) < 768;
  const renderer = new WebGLRenderer({
    antialias: !small,
    alpha: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
  renderer.setSize(host.clientWidth, host.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false; // cảnh tĩnh: chỉ tính bóng một lần
  host.appendChild(renderer.domElement);
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.touchAction = 'none';

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, host.clientWidth / host.clientHeight, 0.1, 200);
  const built = build(scene);
  renderer.shadowMap.needsUpdate = true;

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enablePan = false;
  controls.enableDamping = false;
  controls.maxPolarAngle = Math.PI / 2 - 0.04;
  controls.target.set(...cam.target);

  let raf = 0;
  let visible = true;
  const anims = new Set<{ t0: number; ms: number; fn: (k: number) => void }>();
  const anim = (ms: number, fn: (k: number) => void) => {
    if (opts.reducedMotion) return fn(1);
    anims.add({ t0: performance.now(), ms, fn });
    invalidate();
  };

  const render = () => {
    raf = 0;
    if (!visible || document.hidden) return;
    const now = performance.now();
    anims.forEach((a) => {
      const k = Math.min(1, (now - a.t0) / a.ms);
      a.fn(k * (2 - k)); // easeOutQuad
      if (k >= 1) anims.delete(a);
    });
    renderer.render(scene, camera);
    if (anims.size) invalidate();
  };
  function invalidate() {
    if (!raf) raf = requestAnimationFrame(render);
  }
  controls.addEventListener('change', invalidate);

  const fit = () => {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    const d = cam.distance(camera.aspect);
    const [x, y, z] = cam.dir;
    const len = Math.hypot(x, y, z);
    const [tx, ty, tz] = cam.target;
    camera.position.set(tx + (x / len) * d, ty + (y / len) * d, tz + (z / len) * d);
    controls.minDistance = d * 0.45;
    controls.maxDistance = d * 1.35;
    camera.updateProjectionMatrix();
    controls.update();
    invalidate();
  };
  fit();
  const ro = new ResizeObserver(fit);
  ro.observe(host);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) invalidate();
  });
  io.observe(host);
  const onVis = () => invalidate();
  document.addEventListener('visibilitychange', onVis);

  // Chạm / bấm vào một phần để chọn phần đó (bỏ qua khi đang kéo xoay)
  const ray = new Raycaster();
  const ndc = new Vector2();
  let down: { x: number; y: number; t: number } | null = null;
  const el = renderer.domElement;
  const onDown = (e: PointerEvent) => (down = { x: e.clientX, y: e.clientY, t: performance.now() });
  const onUp = (e: PointerEvent) => {
    if (!down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    const quick = performance.now() - down.t < 500;
    down = null;
    if (moved > 6 || !quick) return;
    const r = el.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(scene.children, true).find((i) => partOf(i.object));
    const part = hit && partOf(hit.object);
    if (part) opts.onPick(part);
  };
  el.addEventListener('pointerdown', onDown);
  el.addEventListener('pointerup', onUp);

  const target = new Color();
  const setColor = (part: string, hex: string) => {
    built.parts[part]?.forEach((m) => {
      const from = m.color.clone();
      target.set(hex);
      const to = target.clone();
      anim(320, (k) => {
        m.color.lerpColors(from, to, k);
      });
    });
  };
  Object.entries(opts.initial).forEach(([p, hex]) =>
    built.parts[p]?.forEach((m) => m.color.set(hex)),
  );
  invalidate();

  return {
    setColor,
    setActive: (part) => {
      built.parts[part]?.forEach((m) => {
        anim(700, (k) => m.emissive.setScalar(0.28 * (1 - k)));
      });
    },
    setGloss: (g) => {
      built.setGloss?.(g);
      invalidate();
    },
    capture: () => {
      renderer.render(scene, camera);
      return el.toDataURL('image/png');
    },
    dispose: () => {
      cancelAnimationFrame(raf);
      anims.clear();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointerup', onUp);
      controls.dispose();
      scene.traverse((o: Object3D) => {
        const m = o as Mesh;
        if (m.geometry) m.geometry.dispose();
        if (m.material) {
          ((Array.isArray(m.material) ? m.material : [m.material]) as Material[]).forEach((x) =>
            x.dispose(),
          );
        }
      });
      renderer.dispose();
      el.remove();
    },
  };
}

/** Tên phần sơn (userData.part) của object hoặc tổ tiên gần nhất. */
function partOf(o: Object3D | null): string | undefined {
  for (let n: Object3D | null = o; n; n = n.parent) {
    const p = n.userData.part as string | undefined;
    if (p) return p;
  }
  return undefined;
}
