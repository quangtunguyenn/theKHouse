import type { ImageKey } from './images';

// Nhân: vani, trà xanh, đậu phộng, mứt theo các bài viết về tiệm.
// Lớp phủ: theo những gì nhìn thấy trên ảnh bánh của tiệm.
// price là giá tham khảo một chiếc hoặc một ly, tính bằng đồng, cần tiệm xác nhận.
export type MenuItem = { name: string; note: string; price?: number };

export const fillings: MenuItem[] = [
  { name: 'Vani', note: 'Thơm vani, vị quen thuộc nhất của su kem.' },
  { name: 'Trà xanh', note: 'Đắng nhẹ, thơm trà, cân lại vị béo của kem.' },
  { name: 'Đậu phộng', note: 'Bùi và đậm, hợp người thích vị mặn ngọt.' },
  { name: 'Mứt trái cây', note: 'Chua ngọt, mở ra thấy ngay màu mứt ở giữa.' },
];

export type Topping = MenuItem & { puff: string };
export const toppings: Topping[] = [
  { puff: 'cheese', name: 'Phô mai bào', price: 20000, note: 'Phô mai sợi mặn nhẹ phủ kín mặt su.' },
  { puff: 'almond-l', name: 'Hạnh nhân lát', price: 20000, note: 'Hạnh nhân nướng giòn.' },
  { puff: 'mango-l', name: 'Xoài và kem tươi', price: 25000, note: 'Xoài cắt khối trên kem bông.' },
  { puff: 'choco-white', name: 'Socola đen', price: 20000, note: 'Áo socola bóng, vẽ hoa kem trắng.' },
  { puff: 'spiral', name: 'Áo hồng', price: 18000, note: 'Lớp phủ hồng vẽ vòng xoắn.' },
  { puff: 'pink-pearl', name: 'Ngọc trai đường', price: 20000, note: 'Áo hồng rắc bi bạc.' },
  { puff: 'heart-red', name: 'Tim mứt đỏ', price: 22000, note: 'Kem bơ bắt hình tim, nhân mứt đỏ.' },
  { puff: 'heart-kiwi', name: 'Tim mứt xanh', price: 22000, note: 'Kem bơ bắt hình tim, nhân mứt xanh.' },
  { puff: 'orange-r', name: 'Hoa kem mứt cam', price: 22000, note: 'Viền kem xoắn, giữa là mứt cam.' },
  { puff: 'choco-almond-r', name: 'Socola hoa hạnh nhân', price: 22000, note: 'Bốn cánh hạnh nhân trên socola đen.' },
  { puff: 'pink-almond-l', name: 'Hồng hoa hạnh nhân', price: 22000, note: 'Áo hồng, cánh hoa hạnh nhân.' },
  { puff: 'face', name: 'Mặt cười', price: 25000, note: 'Vẽ tay, đổi tóc và biểu cảm theo ý.' },
];

// Chưa có menu đồ uống từ tiệm: bốn món dưới đây và ảnh đi kèm là minh hoạ, cần tiệm xác nhận.
export const drinks: (MenuItem & { image: ImageKey })[] = [
  { image: 'drink-tra-trai-cay', name: 'Trà trái cây', price: 42000, note: 'Mát, chua nhẹ, hợp với su nhân kem.' },
  { image: 'drink-tra-dau', name: 'Trà dâu', price: 42000, note: 'Màu đỏ cam, vị dâu rõ.' },
  { image: 'drink-tra-chanh', name: 'Trà chanh', price: 32000, note: 'Uống kèm để đỡ ngấy.' },
  { image: 'drink-matcha', name: 'Matcha sữa', price: 49000, note: 'Ấm hoặc đá.' },
];
