import type { ImageKey } from './images';
import { cakes, type Cake, type Line } from './cakes';

// BẢNG GIÁ THAM KHẢO theo mặt bằng thị trường TP.HCM, CẦN TIỆM XÁC NHẬN trước khi chạy thật.
// Sửa số ở đây là đổi trên toàn website: thẻ bánh, trang chi tiết, menu, giỏ bánh, phiếu đặt.
export type Size = { id: string; label: string; serves: string; price: number };
const z = (id: string, label: string, serves: string, price: number): Size => ({ id, label, serves, price });

/** Giá một chiếc su dùng để ước tính bánh tự xếp */
export const PUFF = 19000;
/** Đế, hộp, nến và chữ viết trên bánh tự xếp */
export const BOARD = 45000;

export const lineSizes: Record<Line, Size[]> = {
  su: [z('s', '16 su', '6 đến 8 người', 350000), z('m', '25 su', '10 đến 12 người', 520000), z('l', '36 su', '15 đến 18 người', 730000), z('xl', '50 su', '22 đến 25 người', 990000)],
  hoa: [z('s', '19 su', '8 đến 10 người', 430000), z('m', '30 su', '12 đến 15 người', 650000), z('l', '45 su', '20 đến 22 người', 950000)],
  'giay-gao': [z('14', 'Cỡ 14 cm', '3 đến 5 người', 490000), z('16', 'Cỡ 16 cm', '5 đến 7 người', 570000), z('18', 'Cỡ 18 cm', '8 đến 10 người', 670000), z('20', 'Cỡ 20 cm', '12 đến 14 người', 790000)],
  'dot-chay': [z('14', 'Cỡ 14 cm, quây 12 su', '8 đến 10 người', 520000), z('16', 'Cỡ 16 cm, quây 16 su', '12 đến 14 người', 620000), z('18', 'Cỡ 18 cm, quây 20 su', '16 đến 18 người', 740000)],
  'trai-cay': [z('9', '9 ô', '4 đến 6 người', 320000), z('12', '12 ô', '6 đến 8 người', 390000), z('20', '20 ô', '10 đến 14 người', 590000), z('35', '35 ô', '18 đến 24 người', 950000)],
  hop: [z('6', 'Hộp 6 chiếc', '3 đến 4 người', 125000), z('12', 'Hộp 12 chiếc', '6 đến 8 người', 240000)],
};

// Mẫu có cỡ riêng, không theo bảng chung
const own: Partial<Record<ImageKey, Size[]>> = {
  'giay-gao-hai-tang-lan': [z('2t', 'Hai tầng 16 và 22 cm', '18 đến 22 người', 1350000), z('2tl', 'Hai tầng 18 và 26 cm', '28 đến 35 người', 1750000)],
  'cap-giay-gao-hong-trang': [z('c14', 'Cặp hai bánh 14 cm', '8 đến 10 người', 950000), z('c16', 'Cặp hai bánh 16 cm', '10 đến 14 người', 1100000)],
  'cap-banh-noel': [z('c', 'Bánh 14 cm và vòng 16 su', '10 đến 12 người', 820000)],
  'doi-bo-hoa-su': [z('d', 'Hai bó, mỗi bó 19 su', '16 đến 20 người', 850000), z('dl', 'Hai bó, mỗi bó 30 su', '25 đến 30 người', 1280000)],
  'ba-khay-su-noel': [z('b', 'Ba khay, mỗi khay 36 su', '45 đến 50 người', 2150000)],
  'khay-o-trai-cay-lop': [z('l', 'Bộ ba khay', '25 đến 30 người', 1290000)],
  'khay-o-trai-cay-lon': [z('35', '35 ô', '18 đến 24 người', 950000), z('54', '54 ô', '30 đến 36 người', 1390000)],
  'khay-o-trai-cay-cong-ty': [z('54', '54 ô, gắn số', '30 đến 36 người', 1490000), z('72', '72 ô, gắn số', '40 đến 50 người', 1890000)],
  'hop-tim-su-hoa': [z('t', 'Hộp tim', '4 đến 6 người', 360000)],
  'hop-tim-20-10': [z('t', 'Hộp tim', '4 đến 6 người', 360000)],
  'hop-tim-noel': [z('t', 'Hộp tim', '4 đến 6 người', 360000)],
  'hop-su-4-qua-tang': [z('4', 'Hộp 4 chiếc', '2 người', 90000)],
  'hop-su-halloween-4': [z('4', 'Hộp 4 chiếc', '2 người', 90000)],
  'hop-su-halloween-12': [z('12', 'Hộp 12 chiếc', '6 đến 8 người', 250000)],
  'hop-su-6-chiec': [z('6', 'Hộp 6 chiếc', '3 đến 4 người', 130000)],
  'cay-thong-su': [z('10', '10 su', '4 đến 5 người', 240000)],
};

// Phụ phí trang trí so với mẫu cơ bản cùng dòng
const extra: Partial<Record<ImageKey, number>> = {
  'ngoi-nha-su-ca-nha-yeu-con': 70000, 'ngoi-nha-su-socola': 70000, 'ngoi-nha-sweet-home': 130000, 'so-tuoi-su-ho-con': 60000, 'dan-su-heo-vang': 60000,
  'vong-su-be-tho': 60000, 'su-san-pickleball': 90000, 'vong-su-dau-tay': -30000, 'cay-thong-su': 0, 'su-ca-lop-tang-co': 60000, 'su-co-va-tro': 60000,
  'vong-su-nho-20-11': -30000, 'su-lau-dai-halloween': 60000, 'bo-hoa-su-hoa-hong': 40000,
  'giay-gao-hoa-hong-buom': 60000, 'banh-no-hong-ngoc-trai': 80000, 'banh-no-lua-hong': 80000, 'giay-gao-mau-don': 60000, 'giay-gao-hoa-tuoi': 70000,
  'giay-gao-hong-do': 90000, 'giay-gao-vuong-mien': 90000, 'giay-gao-hoa-hong-tuoi': 90000, 'giay-gao-hoa-lan': 50000, 'banh-trai-tim-tuyet': 40000,
};

export const sizesOf = (c: Cake): Size[] => own[c.slug] ?? lineSizes[c.line].map((s) => ({ ...s, price: s.price + (extra[c.slug] ?? 0) }));
export const fromPrice = (c: Cake) => Math.min(...sizesOf(c).map((s) => s.price));
export const lineFrom = (l: Line) => Math.min(...cakes.filter((c) => c.line === l).map(fromPrice));
export const vnd = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}đ`;

/** Tính hai chiếc su cho mỗi người, làm tròn theo cỡ bánh Tiệm xếp */
export const forGuests = (people: number) => {
  const need = people * 2;
  const steps = [6, 12, 16, 25, 36, 50];
  const count = steps.find((s) => s >= need) ?? Math.ceil(need / 10) * 10;
  const s = lineSizes.su.find((x) => x.label === `${count} su`);
  const h = lineSizes.hop.find((x) => x.label === `Hộp ${count} chiếc`);
  return { need, count, box: !!h, price: s?.price ?? h?.price ?? count * PUFF + BOARD };
};
