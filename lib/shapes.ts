// Toạ độ su trên đế bánh vuông 100 x 100 cho công cụ tự xếp bánh.
export type Spot = { x: number; y: number; s: number };
export type Shape = 'tron' | 'tim' | 'hoa' | 'so';

export const shapeNames: Record<Shape, string> = { tron: 'Vòng tròn', tim: 'Trái tim', hoa: 'Bó hoa', so: 'Số tuổi' };

const ring = (cx: number, cy: number, r: number, n: number, s: number, off = 0): Spot[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + off;
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, s };
  });

function heart(): Spot[] {
  const at = (t: number, k: number) => ({
    x: 50 + 16 * Math.sin(t) ** 3 * k,
    y: 42 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * k,
  });
  const walk = (k: number, n: number, s: number): Spot[] => {
    const pts = Array.from({ length: 401 }, (_, i) => at((i / 400) * Math.PI * 2, k));
    const len = [0];
    for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    const total = len[len.length - 1];
    return Array.from({ length: n }, (_, i) => {
      const j = len.findIndex((l) => l >= (i / n) * total);
      return { ...pts[j], s };
    });
  };
  return [...walk(2.25, 18, 13), ...walk(1.25, 9, 13), { x: 50, y: 42, s: 13 }];
}

const digits: Record<string, string> = {
  '0': '.##.|#..#|#..#|#..#|#..#|.##.',
  '1': '..#.|.##.|..#.|..#.|..#.|.###',
  '2': '.##.|#..#|...#|..#.|.#..|####',
  '3': '###.|...#|.##.|...#|...#|###.',
  '4': '#..#|#..#|####|...#|...#|...#',
  '5': '####|#...|###.|...#|...#|###.',
  '6': '.##.|#...|###.|#..#|#..#|.##.',
  '7': '####|...#|..#.|..#.|.#..|.#..',
  '8': '.##.|#..#|.##.|#..#|#..#|.##.',
  '9': '.##.|#..#|#..#|.###|...#|.##.',
};

function number(value: string): Spot[] {
  const list = value.replace(/\D/g, '').slice(0, 2).split('');
  if (!list.length) return [];
  const step = list.length === 1 ? 12.5 : 10.4;
  const width = list.length * 3 * step + (list.length - 1) * step * 1.35;
  const top = 42 - 2.5 * step;
  return list.flatMap((d, k) =>
    digits[d].split('|').flatMap((row, r) =>
      row.split('').flatMap((v, i) => (v === '#' ? [{ x: 50 - width / 2 + k * step * 4.35 + i * step, y: top + r * step, s: step * 1.12 }] : [])),
    ),
  );
}

export function spots(shape: Shape, value: string): Spot[] {
  if (shape === 'tim') return heart();
  if (shape === 'so') return number(value || '1');
  if (shape === 'hoa') return [{ x: 42, y: 36, s: 13.4 }, ...ring(42, 36, 12.6, 6, 13.4, 0.3), ...ring(42, 36, 25, 12, 13.4)];
  return [{ x: 50, y: 42, s: 15 }, ...ring(50, 42, 14.4, 6, 15, 0.3), ...ring(50, 42, 28.4, 12, 15)];
}

export const mixes = {
  tron: { name: 'Trộn đủ vị', puffs: ['heart-red', 'almond-l', 'choco-white', 'mango-l', 'spiral', 'orange-r', 'cheese', 'pink-almond-l', 'heart-kiwi', 'face', 'choco-almond-r', 'pink-pearl'] },
  hong: { name: 'Hồng ngọt', puffs: ['spiral', 'pink-almond-l', 'heart-red', 'pink-pearl', 'swirl-red', 'pink-almond-r', 'face'] },
  socola: { name: 'Socola', puffs: ['choco-white', 'choco-almond-r', 'choco-purple', 'almond-l', 'choco-almond-l'] },
  vang: { name: 'Xoài phô mai', puffs: ['mango-l', 'cheese', 'orange-r', 'almond-r', 'mango-m', 'orange-l', 'mango-r'] },
} as const;
export type Mix = keyof typeof mixes;
