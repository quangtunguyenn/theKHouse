import type { ImageKey } from './images';

// Lời nhắn chép lại từ chữ viết trên bánh khách đã đặt. Không ghi họ tên đầy đủ.
export const notes: { image: ImageKey; text: string; from: string }[] = [
  { image: 'o-trai-cay-ky-niem', text: 'Cùng anh đi qua những năm tháng, cùng nhau đón những món quà của cuộc đời. Cảm ơn anh đã cùng em viết nên câu chuyện có Na, Nin và Nấm.', from: 'Bánh kỷ niệm 9 năm ngày cưới' },
  { image: 'ngoi-nha-sweet-home', text: 'Chỉ mong đến sau cùng, chúng ta vẫn luôn là những người bạn thân thương bên nhau.', from: 'Bánh sinh nhật tặng bạn thân' },
  { image: 'so-tuoi-su-ho-con', text: 'Chúc con trai của Ba Mẹ một đời bình an, vui vẻ.', from: 'Bánh sinh nhật bé 4 tuổi' },
  { image: 'ngoi-nha-su-ca-nha-yeu-con', text: 'Cả nhà yêu con.', from: 'Bánh sinh nhật bé gái' },
  { image: 'vong-su-be-tho', text: 'Chúc con sinh nhật vui vẻ, mạnh khoẻ và thành công trong học tập.', from: 'Bánh sinh nhật tặng con' },
  { image: 'giay-gao-me-yeu', text: 'Happy birthday Mẹ Yêu.', from: 'Bánh giấy gạo tặng Mẹ' },
  { image: 'su-ca-lop-tang-co', text: 'Tập thể lớp chúc Cô 20/11 vui vẻ.', from: 'Bánh cả lớp tặng cô' },
  { image: 'khay-o-trai-cay-cong-ty', text: 'Chúc mừng 49 năm thành lập.', from: 'Khay trái cây tiệc công ty' },
  { image: 'giay-gao-xanh-may', text: 'Happy our 4th wedding anniversary.', from: 'Bánh kỷ niệm 4 năm ngày cưới' },
  { image: 'bo-hoa-su-do', text: 'Chúc mừng 20/10.', from: 'Bó hoa su tặng chị em cơ quan' },
];

// Trích nguyên văn từ các bài viết công khai
export const press = [
  { quote: 'Bánh su dai mềm, kem béo ngậy, thêm lớp kem phomai ở bên trên, ăn hợp vị, ngon mà không ngấy.', by: 'Toplist.vn', href: 'https://toplist.vn/top-list/tiem-banh-su-kem-ngon-nhat-thanh-pho-ho-chi-minh-30293.htm', about: 'Tiệm bánh su kem được yêu thích nhất tại TP.HCM' },
  { quote: 'Bánh luôn tươi mới vì khi bạn hàng đến ăn hay mua về, nhân viên mới nướng bánh.', by: 'Kênh Homestay', href: 'https://kenhhomestay.com/banh-su-kem-sai-gon/', about: 'Tiệm bánh su kem ngon nhất Sài Gòn' },
  { quote: 'Đến The K house, bạn có thể trực tiếp nhìn thấy nhân viên trang trí bánh su kem ngay tại quầy, mới thấy hết sự khéo léo, tỉ mỉ trong đó.', by: 'Top1HCM', href: 'https://top1hcm.com/am-thuc/banh-su-kem-tphcm.html', about: 'Tiệm bánh su kem ngon ở TP.HCM' },
];
