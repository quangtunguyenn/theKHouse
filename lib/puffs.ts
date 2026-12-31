// Từng chiếc su cắt từ ảnh bánh thật (cut/vong-su.webp). x, y, w tính theo % khung ảnh đó, để khi bay về đúng chỗ thì khớp với ảnh gốc.
export type Puff = { n: string; x: number; y: number; w: number; ar: number };

export const heroPuffs: Puff[] = [
  { n: 'almond-top', x: 22.638, y: 24.602, w: 13.364, ar: 1.2609 },
  { n: 'swirl-red', x: 34.159, y: 17.952, w: 12.903, ar: 1.098 },
  { n: 'swirl-kiwi', x: 46.774, y: 17.288, w: 11.751, ar: 1.0851 },
  { n: 'pink-sprinkle', x: 42.281, y: 28.058, w: 11.982, ar: 1.3 },
  { n: 'cheese', x: 17.742, y: 36.237, w: 12.903, ar: 1.0182 },
  { n: 'heart-red', x: 30.933, y: 32.845, w: 14.055, ar: 1.1509 },
  { n: 'heart-kiwi', x: 65.726, y: 31.648, w: 13.825, ar: 1.1111 },
  { n: 'choco-almond-r', x: 78.341, y: 29.255, w: 11.982, ar: 1.0196 },
  { n: 'choco-purple', x: 28.456, y: 45.745, w: 12.212, ar: 0.9138 },
  { n: 'choco-white', x: 69.931, y: 45.346, w: 13.134, ar: 1.0179 },
  { n: 'pink-pearl', x: 82.028, y: 42.021, w: 14.516, ar: 1.1667 },
  { n: 'choco-almond-l', x: 16.071, y: 49.668, w: 13.825, ar: 1.0169 },
  { n: 'almond-r', x: 85.138, y: 55.651, w: 15.783, ar: 1.0703 },
  { n: 'spiral', x: 31.452, y: 58.91, w: 12.673, ar: 0.9649 },
  { n: 'almond-l', x: 18.203, y: 64.828, w: 16.014, ar: 1.0373 },
  { n: 'mango-r', x: 68.894, y: 62.034, w: 14.747, ar: 0.9846 },
  { n: 'mango-m', x: 55.991, y: 68.484, w: 14.286, ar: 0.9688 },
  { n: 'mango-l', x: 41.359, y: 68.551, w: 15.438, ar: 1.0308 },
  { n: 'orange-r', x: 83.295, y: 70.412, w: 16.935, ar: 1.0809 },
  { n: 'orange-l', x: 26.498, y: 76.595, w: 17.512, ar: 1 },
  { n: 'pink-almond-r', x: 69.816, y: 79.188, w: 16.129, ar: 0.9333 },
  { n: 'pink-almond-l', x: 40.207, y: 85.771, w: 16.82, ar: 0.9733 },
  { n: 'face', x: 56.221, y: 86.104, w: 16.475, ar: 0.9728 },
  { n: 'medal', x: 48.618, y: 43.882, w: 28.341, ar: 1.1389 },
];

export const puffSrc = (n: string) => `/images/puffs/${n}.webp`;
// Thuộc tính cho next/image, đúng tỉ lệ từng chiếc. sizes là bề rộng chiếc su trên màn hình, để máy khách chỉ tải đúng cỡ cần
export const puffImg = (n: string, sizes: string) => ({ src: puffSrc(n), sizes, quality: 88, width: 280, height: Math.round(280 / (heroPuffs.find((p) => p.n === n)?.ar ?? 1)) });
