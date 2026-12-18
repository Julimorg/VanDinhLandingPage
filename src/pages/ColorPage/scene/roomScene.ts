import type { Scene } from 'three';
import {
  BoxGeometry,
  CylinderGeometry,
  DirectionalLight,
  HemisphereLight,
  type Material,
  Mesh,
  MeshStandardMaterial,
  PointLight,
  SphereGeometry,
} from 'three';

import type { ColorScene, SceneOptions } from './parts';
import { createStage, type PartMaterials } from './stage';

const std = (color: string, roughness = 0.9, metalness = 0) =>
  new MeshStandardMaterial({ color, roughness, metalness });

/** Phòng khách cắt lớp: tường chính / tường điểm nhấn / trần / phào chân tường đổi màu được. */
export function createRoomScene(host: HTMLElement, opts: SceneOptions): ColorScene {
  return createStage(
    host,
    opts,
    { dir: [0.5, 0.62, 1], target: [0, 1.5, 0], distance: (a) => Math.max(19, 21 / a) },
    (scene: Scene) => {
      const wall = std('#ece6da');
      const accent = std('#c9bfae');
      const ceiling = std('#fbfaf6');
      const trim = std('#f6f3ec');
      const parts: PartMaterials = {
        wall: [wall],
        accent: [accent],
        ceiling: [ceiling],
        trim: [trim],
      };

      const floor = std('#b98f67', 0.6);
      const rug = std('#d9d4c8', 1);
      const sofa = std('#5d6b7a', 0.95);
      const cushion = std('#e2b25c', 0.95);
      const wood = std('#7a5640', 0.65);
      const glass = new MeshStandardMaterial({
        color: '#bfe0f0',
        roughness: 0.1,
        metalness: 0.2,
        emissive: '#9ec9de',
        emissiveIntensity: 0.35,
      });
      const frameMat = std('#2b2b2e', 0.5, 0.3);
      const lamp = new MeshStandardMaterial({ color: '#fff3d2', emissive: '#ffe3a0' });
      const leaf = std('#5f9a5c', 1);
      const pot = std('#e8e2d6', 0.8);

      const W = 9;
      const D = 7;
      const H = 3.4;
      const add = (
        w: number,
        h: number,
        d: number,
        x: number,
        y: number,
        z: number,
        mat: Material,
        part?: string,
      ) => {
        const m = new Mesh(new BoxGeometry(w, h, d), mat);
        m.position.set(x, y, z);
        m.castShadow = true;
        m.receiveShadow = true;
        if (part) m.userData.part = part;
        scene.add(m);
        return m;
      };

      // sàn, tường sau (chính), tường trái (điểm nhấn)
      add(W + 0.4, 0.2, D + 0.4, 0, -0.1, 0, floor);
      add(W + 0.4, H, 0.2, 0, H / 2, -D / 2 - 0.1, wall, 'wall');
      add(0.2, H, D, -W / 2 - 0.1, H / 2, 0, accent, 'accent');
      // phào chân tường
      add(W, 0.22, 0.06, 0, 0.11, -D / 2 + 0.03, trim, 'trim');
      add(0.06, 0.22, D, -W / 2 + 0.03, 0.11, 0, trim, 'trim');
      // trần: dải phào trần + trần rút gọn (một mảng sát tường sau để vẫn nhìn được từ trên)
      add(W, 0.16, 0.16, 0, H - 0.08, -D / 2 + 0.08, trim, 'trim');
      add(0.16, 0.16, D, -W / 2 + 0.08, H - 0.08, 0, trim, 'trim');
      add(W, 0.12, 1.1, 0, H + 0.06, -D / 2 + 0.55, ceiling, 'ceiling'); // trần nhô ra
      add(1.1, 0.12, D, -W / 2 + 0.55, H + 0.06, 0, ceiling, 'ceiling');

      // cửa sổ trên tường sau
      add(2.6, 1.9, 0.08, 1.6, 1.9, -D / 2 + 0.04, trim, 'trim');
      add(2.3, 1.6, 0.1, 1.6, 1.9, -D / 2 + 0.06, glass);
      add(0.07, 1.6, 0.12, 1.6, 1.9, -D / 2 + 0.07, trim, 'trim');
      add(2.3, 0.07, 0.12, 1.6, 1.9, -D / 2 + 0.07, trim, 'trim');

      // tranh trên tường sau & tường trái
      add(1.5, 1.0, 0.06, -1.8, 2.0, -D / 2 + 0.05, frameMat);
      add(1.3, 0.8, 0.08, -1.8, 2.0, -D / 2 + 0.06, std('#e6c9a4', 0.9));
      add(0.06, 1.1, 1.8, -W / 2 + 0.05, 2.0, 0.4, frameMat);
      add(0.08, 0.9, 1.6, -W / 2 + 0.06, 2.0, 0.4, std('#9fb6a6', 0.9));

      // thảm, sofa, bàn trà
      add(5, 0.04, 3.4, -0.4, 0.02, 0.6, rug);
      add(3.6, 0.5, 1.2, -0.5, 0.3, -2.4, sofa); // sofa lưng sát tường sau
      add(3.6, 0.9, 0.3, -0.5, 0.85, -2.95, sofa);
      add(0.3, 0.7, 1.2, -2.15, 0.55, -2.4, sofa);
      add(0.3, 0.7, 1.2, 1.15, 0.55, -2.4, sofa);
      add(0.7, 0.5, 0.18, -1.4, 0.8, -2.55, cushion);
      add(0.7, 0.5, 0.18, 0.3, 0.8, -2.55, cushion);
      add(1.8, 0.1, 1.0, -0.5, 0.5, -0.5, wood);
      [-1.3, 0.3].forEach((x) =>
        [-0.9, -0.1].forEach((z) => add(0.1, 0.45, 0.1, x + 0.1, 0.25, z, wood)),
      );

      // kệ TV sát tường trái
      add(0.6, 0.6, 3.0, -W / 2 + 0.4, 0.35, 0.4, wood);
      add(0.08, 1.0, 1.7, -W / 2 + 0.2, 1.4, 0.4, frameMat);

      // đèn cây & cây trong chậu
      const stand = new Mesh(new CylinderGeometry(0.03, 0.03, 1.6, 8), frameMat);
      stand.position.set(2.9, 0.8, -2.6);
      const shade = new Mesh(new CylinderGeometry(0.28, 0.4, 0.45, 14), lamp);
      shade.position.set(2.9, 1.75, -2.6);
      scene.add(stand, shade);
      const potMesh = new Mesh(new CylinderGeometry(0.3, 0.24, 0.5, 14), pot);
      potMesh.position.set(-3.7, 0.25, 2.3);
      potMesh.castShadow = true;
      const plant = new Mesh(new SphereGeometry(0.62, 14, 10), leaf);
      plant.position.set(-3.7, 1.0, 2.3);
      plant.scale.y = 1.3;
      plant.castShadow = true;
      scene.add(potMesh, plant);

      scene.add(new HemisphereLight('#ffffff', '#e8d8c4', 1.35));
      const sun = new DirectionalLight('#fff4e2', 1.7);
      sun.position.set(6, 9, 8);
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      Object.assign(sun.shadow.camera, {
        left: -8,
        right: 8,
        top: 8,
        bottom: -8,
        near: 1,
        far: 30,
      });
      sun.shadow.bias = -0.0005;
      scene.add(sun);
      scene.add(Object.assign(new PointLight('#ffe6b0', 8, 9, 2), {}).translateY(2.6));

      return { parts };
    },
  );
}
