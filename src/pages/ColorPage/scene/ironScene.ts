import {
  BoxGeometry,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedMesh,
  type Material,
  Matrix4,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  type Scene,
  TorusGeometry,
} from 'three';

import type { ColorScene, SceneOptions } from './parts';
import { createStage, type PartMaterials } from './stage';

const std = (color: string, roughness = 0.9) => new MeshStandardMaterial({ color, roughness });

/** Cổng, cửa sổ, lan can, giá & bàn ghế sắt: mỗi nhóm một màu, có chế độ bóng / mờ. */
export function createIronScene(host: HTMLElement, opts: SceneOptions): ColorScene {
  return createStage(
    host,
    opts,
    { dir: [0.2, 0.3, 1], target: [0.1, 1.4, 1], distance: (a) => Math.max(14, 23 / a) },
    (scene: Scene) => {
      const iron = () =>
        new MeshPhysicalMaterial({
          color: '#2b2b2e',
          roughness: 0.32,
          metalness: 0.25,
          clearcoat: 0.6,
          clearcoatRoughness: 0.12,
        });
      const mats = { gate: iron(), window: iron(), rail: iron(), furniture: iron() };
      const parts: PartMaterials = {
        gate: [mats.gate],
        window: [mats.window],
        rail: [mats.rail],
        furniture: [mats.furniture],
      };
      const concrete = std('#bdb8ae', 0.95);
      const wood = std('#b08968', 0.7);
      const glass = new MeshStandardMaterial({ color: '#a9c7d8', roughness: 0.1, metalness: 0.2 });
      const clay = std('#c2724f', 0.9);
      const green = std('#6fa86a', 1);

      const root = new Group();
      scene.add(root);
      const box = (
        w: number,
        h: number,
        d: number,
        x: number,
        y: number,
        z: number,
        m: Material,
        part?: string,
      ) => {
        const o = new Mesh(new BoxGeometry(w, h, d), m);
        o.position.set(x, y, z);
        o.castShadow = true;
        o.receiveShadow = true;
        if (part) o.userData.part = part;
        root.add(o);
        return o;
      };
      const cyl = (
        r: number,
        h: number,
        x: number,
        y: number,
        z: number,
        m: Material,
        part?: string,
      ) => {
        const o = new Mesh(new CylinderGeometry(r, r, h, 8), m);
        o.position.set(x, y, z);
        o.castShadow = true;
        if (part) o.userData.part = part;
        root.add(o);
        return o;
      };
      /** Nhiều thanh giống nhau bằng InstancedMesh (một draw call). */
      const instanced = (
        geo: CylinderGeometry | ConeGeometry,
        m: Material,
        pos: [number, number, number][],
        part: string,
      ) => {
        const im = new InstancedMesh(geo, m, pos.length);
        const mx = new Matrix4();
        pos.forEach((p, i) => im.setMatrixAt(i, mx.makeTranslation(...p)));
        im.castShadow = true;
        im.userData.part = part;
        root.add(im);
      };

      // nền + tường sau
      const floor = new Mesh(new PlaneGeometry(40, 30), std('#cfc9bd', 1));
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      scene.add(floor);
      const back = new Mesh(new PlaneGeometry(40, 9), std('#efe9dd', 1));
      back.position.set(0, 4.5, -0.9);
      back.receiveShadow = true;
      scene.add(back);

      // ---- Cổng sắt 2 cánh ----
      const leaf = (cx: number) => {
        const m = mats.gate;
        box(1.6, 0.1, 0.1, cx, 2.4, 0, m, 'gate');
        box(1.6, 0.1, 0.1, cx, 0.22, 0, m, 'gate');
        box(1.6, 0.07, 0.07, cx, 1.35, 0, m, 'gate');
        box(0.1, 2.3, 0.1, cx - 0.75, 1.3, 0, m, 'gate');
        box(0.1, 2.3, 0.1, cx + 0.75, 1.3, 0, m, 'gate');
        const xs = Array.from({ length: 8 }, (_, i) => cx - 0.61 + i * 0.175);
        instanced(
          new CylinderGeometry(0.022, 0.022, 2.2, 6),
          m,
          xs.map((x) => [x, 1.3, 0]),
          'gate',
        );
        instanced(
          new ConeGeometry(0.05, 0.16, 6),
          m,
          xs.map((x) => [x, 2.58, 0]),
          'gate',
        );
        [1.9, 0.78].forEach((y) => {
          const t = new Mesh(new TorusGeometry(0.26, 0.022, 8, 28), m);
          t.position.set(cx, y, 0);
          t.userData.part = 'gate';
          t.castShadow = true;
          root.add(t);
        });
      };
      leaf(-1.6);
      leaf(0);
      [-2.6, 1.0].forEach((x) => box(0.5, 3.1, 0.5, x, 1.55, 0, concrete));

      // ---- Cửa sổ khung sắt ----
      const wm = mats.window;
      box(2.4, 0.12, 0.7, -5, 0.78, -0.35, concrete);
      const pane = new Mesh(new PlaneGeometry(1.9, 1.7), glass);
      pane.position.set(-5, 1.75, -0.8);
      root.add(pane);
      box(2.1, 0.08, 0.1, -5, 2.62, 0, wm, 'window');
      box(2.1, 0.08, 0.1, -5, 0.9, 0, wm, 'window');
      box(0.08, 1.8, 0.1, -6.02, 1.76, 0, wm, 'window');
      box(0.08, 1.8, 0.1, -3.98, 1.76, 0, wm, 'window');
      instanced(
        new CylinderGeometry(0.02, 0.02, 1.75, 6),
        wm,
        [-5.55, -5.2, -4.85, -4.5].map((x) => [x, 1.76, 0]),
        'window',
      );
      [1.48, 2.04].forEach((y) => box(2.0, 0.05, 0.06, -5, y, 0, wm, 'window'));

      // ---- Giá sắt + bàn ghế (hàng phía trước) ----
      const furnStart = root.children.length;
      const fm = mats.furniture;
      [
        [-0.65, -0.2],
        [0.65, -0.2],
        [-0.65, 0.2],
        [0.65, 0.2],
      ].forEach(([dx, dz]) => box(0.05, 1.9, 0.05, 1.7 + dx, 0.95, dz, fm, 'furniture'));
      [0.3, 0.85, 1.4, 1.9].forEach((y) => box(1.4, 0.04, 0.46, 1.7, y, 0, fm, 'furniture'));
      [
        [1.35, 0.85],
        [2.0, 1.4],
      ].forEach(([x, y]) => {
        const p = new Mesh(new CylinderGeometry(0.13, 0.1, 0.22, 12), clay);
        p.position.set(x, y + 0.13, 0);
        p.castShadow = true;
        root.add(p);
        const l = new Mesh(new CylinderGeometry(0.02, 0.2, 0.28, 8), green);
        l.position.set(x, y + 0.36, 0);
        root.add(l);
      });
      // bàn
      box(1.1, 0.05, 0.65, 3.9, 0.78, 0.2, wood);
      [
        [-0.5, -0.27],
        [0.5, -0.27],
        [-0.5, 0.27],
        [0.5, 0.27],
      ].forEach(([dx, dz]) => cyl(0.025, 0.78, 3.9 + dx, 0.39, 0.2 + dz, fm, 'furniture'));
      box(1.0, 0.04, 0.04, 3.9, 0.3, 0.2, fm, 'furniture');
      // ghế
      box(0.5, 0.05, 0.5, 3.9, 0.45, 1.05, wood);
      [
        [-0.22, -0.22],
        [0.22, -0.22],
        [-0.22, 0.22],
        [0.22, 0.22],
      ].forEach(([dx, dz]) => cyl(0.02, 0.45, 3.9 + dx, 0.225, 1.05 + dz, fm, 'furniture'));
      [-0.22, 0.22].forEach((dx) => cyl(0.02, 0.5, 3.9 + dx, 0.7, 1.27, fm, 'furniture'));
      box(0.5, 0.06, 0.04, 3.9, 0.95, 1.27, fm, 'furniture');
      box(0.5, 0.06, 0.04, 3.9, 0.78, 1.27, fm, 'furniture');

      const furn = new Group();
      root.children.slice(furnStart).forEach((c) => furn.add(c));
      furn.position.set(0.2, 0, 2.4);
      root.add(furn);

      // ---- Lan can sắt ----
      const rm = mats.rail;
      box(3.4, 0.14, 0.8, 4.3, 0.07, 0.1, concrete);
      box(3.0, 0.07, 0.09, 4.3, 1.1, 0, rm, 'rail');
      box(3.0, 0.05, 0.07, 4.3, 0.25, 0, rm, 'rail');
      [2.85, 3.55, 4.25, 4.95, 5.65].forEach((x) => box(0.07, 1.0, 0.07, x, 0.65, 0, rm, 'rail'));
      instanced(
        new CylinderGeometry(0.016, 0.016, 0.85, 6),
        rm,
        Array.from(
          { length: 17 },
          (_, i) => [2.95 + i * 0.165, 0.67, 0] as [number, number, number],
        ),
        'rail',
      );

      scene.add(new HemisphereLight('#ffffff', '#cfc9bd', 1.5));
      const sun = new DirectionalLight('#fff4e2', 2);
      sun.position.set(5, 9, 9);
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      Object.assign(sun.shadow.camera, {
        left: -11,
        right: 11,
        top: 7,
        bottom: -3,
        near: 1,
        far: 30,
      });
      sun.shadow.bias = -0.0006;
      scene.add(sun);

      return {
        parts,
        setGloss: (glossy) =>
          Object.values(mats).forEach((m) => {
            m.roughness = glossy ? 0.32 : 0.78;
            m.clearcoat = glossy ? 0.6 : 0;
            m.metalness = glossy ? 0.25 : 0.1;
            m.needsUpdate = true;
          }),
      };
    },
  );
}
