import { animate } from 'animejs';
import {
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  CircleGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DataTexture,
  DirectionalLight,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  NearestFilter,
  PerspectiveCamera,
  PMREMGenerator,
  Raycaster,
  RGBAFormat,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector2,
  WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import { type Finish, getBase, type PigConfig } from './config';
import { buildFlakeNormals, buildFlakes, PigPaint } from './pigPaint';

export interface PigScene {
  apply: (cfg: PigConfig) => void;
  setDrawing: (on: boolean) => void;
  clearStrokes: () => void;
  capture: () => string;
  dispose: () => void;
}

const FINISH: Record<Finish, { clearcoat: number; ccRough: number }> = {
  none: { clearcoat: 0, ccRough: 0.5 },
  nc: { clearcoat: 0.55, ccRough: 0.22 },
  pu: { clearcoat: 1, ccRough: 0.03 },
};

export function createPigScene(host: HTMLElement, reducedMotion: boolean): PigScene {
  const small = Math.min(host.clientWidth, window.innerWidth) < 768;
  const TEX_W = small ? 1024 : 2048;
  const TEX_H = TEX_W / 2;

  const renderer = new WebGLRenderer({
    antialias: !small,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.75 : 2));
  renderer.setSize(host.clientWidth, host.clientHeight);
  host.appendChild(renderer.domElement);
  renderer.domElement.style.display = 'block';

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  const camera = new PerspectiveCamera(35, host.clientWidth / host.clientHeight, 0.1, 100);
  scene.add(new AmbientLight(0xffffff, 0.25));
  const key = new DirectionalLight(0xffffff, 1.5);
  key.position.set(3, 5, 5);
  scene.add(key);
  const rim = new DirectionalLight(0xffffff, 1.2);
  rim.position.set(-4, 2, -4);
  scene.add(rim);

  // ---------- Paint layers ----------
  const paint = new PigPaint(TEX_W, TEX_H);
  const paintTex = new CanvasTexture(paint.comp);
  paintTex.colorSpace = SRGBColorSpace;
  paintTex.anisotropy = 8;

  const bodyMat = new MeshPhysicalMaterial({
    map: paintTex,
    color: 0xffffff,
    metalness: 0.05,
    roughness: 0.5,
  });
  const partMat = new MeshPhysicalMaterial({ color: '#d4af37', metalness: 0.05, roughness: 0.5 });
  const tongueMat = new MeshStandardMaterial({ color: '#7a4b47', roughness: 0.5 });
  const darkMat = new MeshStandardMaterial({ color: '#17171c', roughness: 0.35 });

  // ---------- Pig ----------
  const pig = new Group();
  const bodyGeo = new SphereGeometry(1, 96, 64);
  const body = new Mesh(bodyGeo, bodyMat);
  body.scale.set(1.0, 1.15, 1.02);
  pig.add(body);

  // glitter shell (only the body)
  const flakeTex = new CanvasTexture(buildFlakes(TEX_W, TEX_H, '#fff', 0.5));
  flakeTex.colorSpace = SRGBColorSpace;
  const NW = TEX_W / 2,
    NH = TEX_H / 2;
  const normalTex = new DataTexture(buildFlakeNormals(NW, NH), NW, NH, RGBAFormat);
  normalTex.magFilter = NearestFilter;
  normalTex.needsUpdate = true;
  const glitterMat = new MeshStandardMaterial({
    map: flakeTex,
    alphaTest: 0.5,
    metalness: 1,
    roughness: 0.14,
    normalMap: normalTex,
    envMapIntensity: 2.4,
  });
  glitterMat.normalScale.set(1.4, 1.4);
  const glitter = new Mesh(bodyGeo, glitterMat);
  glitter.scale.copy(body.scale).multiplyScalar(1.006);
  glitter.visible = false;
  pig.add(glitter);

  // Chubby sitting pig (modelled on the reference photo): egg body + big head.
  const head = new Mesh(bodyGeo, partMat);
  head.scale.set(0.98, 0.88, 1.05);
  head.position.set(0.3, 1.02, 0);
  pig.add(head);
  const snout = new Mesh(new CylinderGeometry(0.3, 0.32, 0.2, 40), partMat);
  snout.rotation.z = Math.PI / 2;
  snout.position.set(1.22, 0.9, 0);
  snout.scale.set(1, 1, 1.15);
  pig.add(snout);
  [-0.1, 0.1].forEach((z) => {
    const n = new Mesh(new SphereGeometry(0.045, 16, 16), darkMat);
    n.position.set(1.33, 0.9, z);
    n.scale.set(0.45, 1.2, 0.8);
    pig.add(n);
  });
  // open laughing mouth + tongue
  const mouth = new Mesh(new SphereGeometry(0.2, 24, 16), darkMat);
  mouth.position.set(1.1, 0.58, 0);
  mouth.scale.set(0.4, 0.5, 1.25);
  pig.add(mouth);
  const tongue = new Mesh(new SphereGeometry(0.12, 16, 16), tongueMat);
  tongue.position.set(1.12, 0.52, 0);
  tongue.scale.set(0.4, 0.5, 1.2);
  pig.add(tongue);
  [-1, 1].forEach((s) => {
    // closed smiling eye (arc) with a short lash
    const eye = new Mesh(new TorusGeometry(0.115, 0.018, 8, 24, Math.PI), darkMat);
    eye.position.set(1.1, 1.2, s * 0.5);
    eye.rotation.y = Math.PI / 2 - s * 0.45;
    pig.add(eye);
    const ear = new Mesh(new ConeGeometry(0.4, 0.7, 32), partMat);
    ear.scale.set(1, 1, 0.45);
    ear.position.set(0.15, 1.78, s * 0.68);
    ear.rotation.set(s * 0.35, s * 0.7, -0.1);
    pig.add(ear);
    // front feet
    const foot = new Mesh(bodyGeo, partMat);
    foot.scale.set(0.34, 0.2, 0.26);
    foot.position.set(0.78, -1.08, s * 0.38);
    pig.add(foot);
    // haunches
    const haunch = new Mesh(bodyGeo, partMat);
    haunch.scale.set(0.62, 0.5, 0.36);
    haunch.position.set(-0.25, -0.75, s * 0.78);
    pig.add(haunch);
  });
  const tail = new Mesh(new TorusGeometry(0.13, 0.04, 12, 24, Math.PI * 1.6), partMat);
  tail.position.set(-0.98, -0.45, 0);
  tail.rotation.y = Math.PI / 2;
  pig.add(tail);
  const slot = new Mesh(new BoxGeometry(0.55, 0.05, 0.1), darkMat);
  slot.position.set(-0.5, 0.98, 0);
  slot.rotation.z = 0.55;
  pig.add(slot);
  pig.position.y = -0.4;
  pig.rotation.y = -0.9;
  scene.add(pig);

  // soft contact shadow
  const sh = document.createElement('canvas');
  sh.width = sh.height = 128;
  const sc = sh.getContext('2d')!;
  const g = sc.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, 'rgba(0,0,0,.45)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  sc.fillStyle = g;
  sc.fillRect(0, 0, 128, 128);
  const shadow = new Mesh(
    new CircleGeometry(1.9, 32),
    new MeshBasicMaterial({ map: new CanvasTexture(sh), transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.57;
  scene.add(shadow);

  // ---------- Controls ----------
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.autoRotate = !reducedMotion;
  controls.autoRotateSpeed = 1.6;
  controls.target.set(0, 0, 0);
  let idleTimer = 0;
  controls.addEventListener('start', () => {
    controls.autoRotate = false;
    window.clearTimeout(idleTimer);
  });
  controls.addEventListener('end', () => {
    if (reducedMotion || drawing) return;
    idleTimer = window.setTimeout(() => (controls.autoRotate = true), 3500);
  });

  const fit = () => {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    const d = Math.max(7.6, 6.6 / camera.aspect);
    camera.position.set(d * 0.3, d * 0.12, d * 0.95);
    controls.minDistance = d * 0.55;
    controls.maxDistance = d * 1.4;
    camera.updateProjectionMatrix();
    controls.update();
  };
  fit();
  const ro = new ResizeObserver(fit);
  ro.observe(host);

  // ---------- Free-hand drawing (raycast → UV) ----------
  let drawing = false;
  let last: { u: number; v: number } | null = null;
  let brush = { color: '#ffffff', size: 3 };
  const ray = new Raycaster();
  const ndc = new Vector2();
  const hitUV = (e: PointerEvent) => {
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObject(body, false)[0];
    return hit?.uv ? { u: hit.uv.x, v: hit.uv.y } : null;
  };
  const refresh = () => (paintTex.needsUpdate = true);
  const onDown = (e: PointerEvent) => {
    if (!drawing) return;
    renderer.domElement.setPointerCapture(e.pointerId);
    last = hitUV(e);
    if (last) {
      paint.stroke(last.u, last.v, last.u, last.v, brush.color, brush.size);
      refresh();
    }
  };
  const onMove = (e: PointerEvent) => {
    if (!drawing || !(e.buttons & 1 || e.pointerType === 'touch')) return;
    const p = hitUV(e);
    if (p && last) {
      paint.stroke(last.u, last.v, p.u, p.v, brush.color, brush.size);
      refresh();
    }
    last = p;
  };
  const onUp = () => (last = null);
  const el = renderer.domElement;
  el.addEventListener('pointerdown', onDown);
  el.addEventListener('pointermove', onMove);
  el.addEventListener('pointerup', onUp);
  el.addEventListener('pointercancel', onUp);

  // ---------- Visibility / loop ----------
  let visible = true;
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
  });
  io.observe(host);
  let raf = 0;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    controls.update();
    renderer.render(scene, camera);
  };
  frame();

  // ---------- Apply config (diffed) ----------
  let cur: PigConfig | null = null;
  const colorProxy = { r: 0, g: 0, b: 0 };
  let shownBase = '#d4af37';

  const applyMaterial = (cfg: PigConfig) => {
    const f = FINISH[cfg.finish];
    const metal = cfg.metallic;
    for (const m of [bodyMat, partMat]) {
      m.metalness = metal ? 0.85 : 0.05;
      m.roughness = metal
        ? cfg.finish === 'none'
          ? 0.38
          : 0.26
        : cfg.finish === 'none'
          ? 0.6
          : 0.34;
      m.clearcoat = f.clearcoat;
      m.clearcoatRoughness = f.ccRough;
      m.envMapIntensity = metal ? 1.5 : 0.55;
      m.needsUpdate = true;
    }
  };

  const rebuildGlitter = (cfg: PigConfig) => {
    glitterMat.map?.dispose();
    const tex = new CanvasTexture(
      buildFlakes(TEX_W, TEX_H, cfg.glitter.color, cfg.glitter.density),
    );
    tex.colorSpace = SRGBColorSpace;
    glitterMat.map = tex;
    glitterMat.needsUpdate = true;
  };

  return {
    apply: (cfg) => {
      const prev = cur;
      cur = cfg;
      const base = getBase(cfg.baseId).hex;
      if (!prev || prev.baseId !== cfg.baseId) {
        const from = new Color(shownBase);
        const to = new Color(base);
        shownBase = base;
        colorProxy.r = from.r;
        colorProxy.g = from.g;
        colorProxy.b = from.b;
        if (!prev) {
          partMat.color.copy(to);
          paint.setBase(base);
          refresh();
        } else {
          animate(colorProxy, {
            r: to.r,
            g: to.g,
            b: to.b,
            duration: 500,
            ease: 'outQuad',
            onUpdate: () => {
              partMat.color.setRGB(colorProxy.r, colorProxy.g, colorProxy.b);
              paint.setBase(
                `#${new Color(colorProxy.r, colorProxy.g, colorProxy.b).getHexString()}`,
              );
              refresh();
            },
          });
        }
      }
      if (!prev || prev.finish !== cfg.finish || prev.metallic !== cfg.metallic) applyMaterial(cfg);
      if (
        !prev ||
        prev.pattern.id !== cfg.pattern.id ||
        prev.pattern.color !== cfg.pattern.color ||
        prev.pattern.width !== cfg.pattern.width
      ) {
        paint.drawPattern(cfg.pattern.id, cfg.pattern.color, cfg.pattern.width);
        if (
          prev &&
          cfg.pattern.id !== 'none' &&
          !reducedMotion &&
          prev.pattern.id !== cfg.pattern.id
        ) {
          const r = { v: 0 };
          paint.setReveal(0);
          animate(r, {
            v: 1,
            duration: 1100,
            ease: 'inOutQuad',
            onUpdate: () => {
              paint.setReveal(r.v);
              refresh();
            },
          });
        } else {
          paint.setReveal(1);
        }
        refresh();
      }
      glitter.visible = cfg.glitter.on;
      if (
        !prev ||
        prev.glitter.color !== cfg.glitter.color ||
        prev.glitter.density !== cfg.glitter.density
      )
        rebuildGlitter(cfg);
      brush = cfg.brush;
    },
    setDrawing: (on) => {
      drawing = on;
      controls.enabled = !on;
      controls.autoRotate = !on && !reducedMotion;
      el.style.touchAction = on ? 'none' : '';
      el.style.cursor = on ? 'crosshair' : '';
    },
    clearStrokes: () => {
      paint.clearStrokes();
      refresh();
    },
    capture: () => {
      renderer.render(scene, camera);
      return renderer.domElement.toDataURL('image/png');
    },
    dispose: () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idleTimer);
      ro.disconnect();
      io.disconnect();
      controls.dispose();
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      scene.traverse((o) => {
        if (o instanceof Mesh) {
          o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        }
      });
      [paintTex, flakeTex, normalTex].forEach((t) => t.dispose());
      glitterMat.map?.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      el.remove();
    },
  };
}
