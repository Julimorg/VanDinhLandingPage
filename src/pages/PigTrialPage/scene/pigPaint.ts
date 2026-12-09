import type { PatternId } from './config';

/**
 * 2D painting layers for the pig body (equirectangular UV map).
 * Camera-facing side centre ≈ u 0.25, other side ≈ u 0.75, face ≈ u 0.5, tail ≈ u 0/1.
 */
export class PigPaint {
  readonly comp: HTMLCanvasElement;
  private pattern: HTMLCanvasElement;
  private strokes: HTMLCanvasElement;
  private base = '#d4af37';
  private reveal = 1;

  constructor(
    readonly w: number,
    readonly h: number,
  ) {
    const mk = () => Object.assign(document.createElement('canvas'), { width: w, height: h });
    this.comp = mk();
    this.pattern = mk();
    this.strokes = mk();
    this.composite();
  }

  private get ctx() {
    return this.comp.getContext('2d')!;
  }

  setBase(hex: string) {
    this.base = hex;
    this.composite();
  }

  setReveal(r: number) {
    this.reveal = r;
    this.composite();
  }

  composite() {
    const c = this.ctx;
    c.globalCompositeOperation = 'source-over';
    c.fillStyle = this.base;
    c.fillRect(0, 0, this.w, this.h);
    const ph = Math.max(1, Math.round(this.h * this.reveal));
    c.drawImage(this.pattern, 0, 0, this.w, ph, 0, 0, this.w, ph);
    c.drawImage(this.strokes, 0, 0);
  }

  clearStrokes() {
    this.strokes.getContext('2d')!.clearRect(0, 0, this.w, this.h);
    this.composite();
  }

  /** Free-hand stroke between two UV points. Returns false if skipped (seam jump). */
  stroke(u0: number, v0: number, u1: number, v1: number, color: string, size: number) {
    if (Math.abs(u1 - u0) > 0.4) return false;
    const draw = (c: CanvasRenderingContext2D) => {
      c.strokeStyle = color;
      c.lineWidth = size * (this.w / 512);
      c.lineCap = 'round';
      c.lineJoin = 'round';
      c.beginPath();
      c.moveTo(u0 * this.w, (1 - v0) * this.h);
      c.lineTo(u1 * this.w + 0.01, (1 - v1) * this.h);
      c.stroke();
    };
    draw(this.strokes.getContext('2d')!);
    draw(this.ctx); // keep comp in sync without a full composite
    return true;
  }

  drawPattern(id: PatternId, color: string, width: number) {
    const c = this.pattern.getContext('2d')!;
    c.clearRect(0, 0, this.w, this.h);
    if (id === 'none') return this.composite();
    const { w, h } = this;
    const lw = (width * w) / 400;
    c.strokeStyle = color;
    c.fillStyle = color;
    c.lineWidth = lw;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    const sides = [0.25, 0.75];

    if (id === 'swirl') {
      sides.forEach((u) => {
        const cx = u * w,
          cy = h * 0.46,
          R = h * 0.28;
        c.beginPath();
        for (let a = 0; a <= Math.PI * 5; a += 0.05) {
          const r = (a / (Math.PI * 5)) * R;
          const x = cx + Math.cos(a) * r * 1.15,
            y = cy + Math.sin(a) * r;
          if (a === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
        }
        c.stroke();
        // tail curl + small satellites
        [
          [-1, -0.55],
          [1, 0.6],
        ].forEach(([dx, dy]) => {
          c.beginPath();
          c.arc(cx + dx * R * 1.25, cy + dy * R * 0.55, R * 0.16, 0, Math.PI * 1.6);
          c.stroke();
        });
      });
      c.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const y = h * 0.8 + Math.sin((x / w) * Math.PI * 14) * h * 0.025;
        if (x === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.stroke();
    }

    if (id === 'flower') {
      sides.forEach((u) => {
        const cx = u * w,
          cy = h * 0.46,
          R = h * 0.26;
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          c.save();
          c.translate(cx, cy);
          c.rotate(a);
          c.beginPath();
          c.ellipse(R * 0.55, 0, R * 0.42, R * 0.2, 0, 0, Math.PI * 2);
          c.stroke();
          c.restore();
        }
        c.beginPath();
        c.arc(cx, cy, R * 0.18, 0, Math.PI * 2);
        c.fill();
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2;
          c.beginPath();
          c.arc(cx + Math.cos(a) * R * 1.25, cy + Math.sin(a) * R * 1.25, lw * 0.9, 0, Math.PI * 2);
          c.fill();
        }
        // leaves
        [-1, 1].forEach((s) => {
          c.beginPath();
          c.moveTo(cx + s * R * 1.4, cy + R * 0.9);
          c.quadraticCurveTo(cx + s * R * 2.1, cy + R * 0.6, cx + s * R * 2.3, cy + R * 1.2);
          c.quadraticCurveTo(cx + s * R * 1.7, cy + R * 1.4, cx + s * R * 1.4, cy + R * 0.9);
          c.stroke();
        });
      });
    }

    if (id === 'stripe') {
      [0.3, 0.34, 0.66, 0.7].forEach((t) => {
        c.beginPath();
        c.moveTo(0, h * t);
        c.lineTo(w, h * t);
        c.stroke();
      });
      c.beginPath();
      for (let x = 0; x <= w; x += w / 60) {
        const y = h * (0.5 + ((Math.round(x / (w / 60)) % 2) - 0.5) * 0.1);
        if (x === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.stroke();
    }

    if (id === 'dot') {
      const step = h / 9;
      for (let row = 1; row < 9; row++) {
        for (let x = (row % 2) * (step / 2); x < w; x += step) {
          c.beginPath();
          c.arc(x, row * step, lw * 1.1, 0, Math.PI * 2);
          c.fill();
        }
      }
    }

    if (id === 'lattice') {
      const step = h / 8;
      c.beginPath();
      for (let x = -h; x < w + h; x += step) {
        c.moveTo(x, h * 0.18);
        c.lineTo(x + h * 0.64, h * 0.82);
        c.moveTo(x + h * 0.64, h * 0.18);
        c.lineTo(x, h * 0.82);
      }
      c.stroke();
    }
    this.composite();
  }
}

/** Glitter flakes layer: transparent canvas with small coloured squares. */
export function buildFlakes(w: number, h: number, color: string, density: number) {
  const cv = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const c = cv.getContext('2d')!;
  const count = Math.floor(w * h * (0.0012 + 0.006 * density));
  const size = w >= 2048 ? 3 : 2;
  for (let i = 0; i < count; i++) {
    c.fillStyle = color === 'rainbow' ? `hsl(${Math.floor(Math.random() * 360)} 90% 62%)` : color;
    c.fillRect(Math.random() * w, Math.random() * h, size, size + (Math.random() < 0.4 ? 1 : 0));
  }
  return cv;
}

/** Random per-flake tangent-space normals → each flake catches the light at a different angle. */
export function buildFlakeNormals(w: number, h: number) {
  const data = new Uint8Array(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const nx = (Math.random() - 0.5) * 1.3;
    const ny = (Math.random() - 0.5) * 1.3;
    const nz = Math.sqrt(Math.max(0.05, 1 - nx * nx - ny * ny));
    data[i * 4] = Math.round((nx * 0.5 + 0.5) * 255);
    data[i * 4 + 1] = Math.round((ny * 0.5 + 0.5) * 255);
    data[i * 4 + 2] = Math.round((nz * 0.5 + 0.5) * 255);
    data[i * 4 + 3] = 255;
  }
  return data;
}
