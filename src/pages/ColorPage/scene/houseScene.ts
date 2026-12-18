import type { Scene } from 'three';
import {
  BoxGeometry,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  type Material,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  Shape,
  SphereGeometry,
} from 'three';

import type { ColorScene, SceneOptions } from './parts';
import { createStage, type PartMaterials } from './stage';

const std = (color: string, roughness = 0.9, metalness = 0) =>
  new MeshStandardMaterial({ color, roughness, metalness });

/** Nhà 2 tầng minh hoạ: tường chính / điểm nhấn / viền / mái đổi màu được. */
export function createHouseScene(host: HTMLElement, opts: SceneOptions): ColorScene {
  return createStage(
    host,
    opts,
    { dir: [0.55, 0.28, 1], target: [0, 3.3, 0], distance: (a) => Math.max(23, 22 / a) },
    (scene: Scene) => {
      const wall = std('#ece6da');
      const accent = std('#c9bfae');
      const trim = std('#f6f3ec');
      const roof = std('#7a4b3a', 0.8);
      const parts: PartMaterials = { wall: [wall], accent: [accent], trim: [trim], roof: [roof] };

      const glass = new MeshStandardMaterial({
        color: '#8fb4c9',
        roughness: 0.15,
        metalness: 0.3,
      });
      const wood = std('#6d4c3a', 0.7);
      const dark = std('#2b2b2e', 0.5, 0.4);
      const grass = std('#cfe3bd', 1);
      const path = std('#d7d3cb', 1);
      const leaf = std('#6fa86a', 1);
      const trunk = std('#7b5b45', 1);

      const house = new Group();
      const add = (
        w: number,
        h: number,
        d: number,
        x: number,
        y: number,
        z: number,
        mat: Material,
        part?: string,
        shadow = true,
      ) => {
        const m = new Mesh(new BoxGeometry(w, h, d), mat);
        m.position.set(x, y, z);
        m.castShadow = shadow;
        m.receiveShadow = true;
        if (part) m.userData.part = part;
        house.add(m);
        return m;
      };

      // nền + lối đi
      const ground = new Mesh(new PlaneGeometry(40, 40), grass);
      ground.rotation.x = -Math.PI / 2;
      ground.receiveShadow = true;
      scene.add(ground);
      add(2.2, 0.04, 6, 1.2, 0.02, 5.2, path, undefined, false);

      // tầng 1
      add(7, 3.1, 5, 0, 1.55 + 0.2, 0, wall, 'wall');
      add(7.15, 0.5, 5.15, 0, 0.25, 0, trim, 'trim'); // chân tường
      add(7.4, 0.22, 5.4, 0, 3.45, 0, trim, 'trim'); // sàn / gờ tầng 2
      // tầng 2
      add(4.6, 2.9, 4.2, -1.1, 3.56 + 1.45, -0.4, wall, 'wall');
      add(4.64, 0.55, 4.24, -1.1, 4.0, -0.4, accent, 'accent'); // đai điểm nhấn
      add(4.9, 0.18, 4.5, -1.1, 6.52, -0.4, trim, 'trim'); // gờ mái

      // mái (đầu hồi)
      const tri = new Shape();
      tri.moveTo(-2.6, 0);
      tri.lineTo(2.6, 0);
      tri.lineTo(0, 1.7);
      tri.closePath();
      const roofMesh = new Mesh(
        new ExtrudeGeometry(tri, { depth: 4.7, bevelEnabled: false }),
        roof,
      );
      roofMesh.position.set(-1.1, 6.6, -0.4 - 2.35);
      roofMesh.castShadow = true;
      roofMesh.userData.part = 'roof';
      house.add(roofMesh);

      // cổng hiên + cột điểm nhấn
      add(3, 0.2, 1.9, 1.7, 3.0, 3.1, trim, 'trim');
      [0.35, 3.05].forEach((x) => add(0.42, 2.9, 0.42, x, 1.65, 3.35, accent, 'accent'));
      add(3.3, 0.14, 2.1, 1.7, 0.1, 3.1, path, undefined, false);

      // cửa chính
      add(1.25, 2.3, 0.08, 1.7, 1.4, 2.54, wood);
      add(1.4, 2.4, 0.04, 1.7, 1.45, 2.52, trim, 'trim');

      // cửa sổ: tầng 1 (trái), tầng 2
      const windowAt = (x: number, y: number, z: number, w = 1.5, h = 1.4) => {
        add(w + 0.2, h + 0.2, 0.06, x, y, z, trim, 'trim');
        add(w, h, 0.1, x, y, z + 0.02, glass, undefined, false);
        add(0.05, h, 0.12, x, y, z + 0.03, trim, 'trim');
      };
      windowAt(-2.4, 1.9, 2.52);
      windowAt(-0.4, 1.9, 2.52);
      windowAt(-2.6, 5.0, 1.72, 1.3, 1.6);
      windowAt(-0.4, 5.0, 1.72, 1.3, 1.6);

      // ban công lan can sắt (tầng 1 mái)
      for (let i = 0; i < 14; i++) {
        const b = new Mesh(new CylinderGeometry(0.025, 0.025, 0.9, 6), dark);
        b.position.set(-3.2 + i * 0.4, 4.05, 2.4);
        house.add(b);
      }
      add(5.6, 0.07, 0.07, -0.4, 4.52, 2.4, dark);

      // cây & bụi
      [
        [-5, 3.2, 1],
        [5.2, 2.0, 1.1],
        [-4.2, -3, 1.2],
      ].forEach(([x, z, s]) => {
        const t = new Mesh(new CylinderGeometry(0.12 * s, 0.16 * s, 1.5 * s, 8), trunk);
        t.position.set(x, 0.75 * s, z);
        t.castShadow = true;
        const c = new Mesh(new ConeGeometry(1.0 * s, 2.6 * s, 10), leaf);
        c.position.set(x, 2.5 * s, z);
        c.castShadow = true;
        house.add(t, c);
      });
      [-3.4, -1.5, 3.4, 4.3].forEach((x, i) => {
        const b = new Mesh(new SphereGeometry(0.45 + (i % 2) * 0.12, 12, 8), leaf);
        b.scale.y = 0.8;
        b.position.set(x, 0.3, 2.95);
        b.castShadow = true;
        house.add(b);
      });
      scene.add(house);

      scene.add(new HemisphereLight('#ffffff', '#b9c7a8', 1.25));
      const sun = new DirectionalLight('#fff4e2', 2.1);
      sun.position.set(9, 14, 10);
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      Object.assign(sun.shadow.camera, {
        left: -12,
        right: 12,
        top: 12,
        bottom: -12,
        near: 1,
        far: 40,
      });
      sun.shadow.bias = -0.0005;
      scene.add(sun);

      return { parts };
    },
  );
}
