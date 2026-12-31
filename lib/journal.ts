import type { ImageKey } from './images';

export type Post = { slug: string; title: string; lead: string; image: ImageKey; alt: string; read: string; body: { h: string; p?: string[]; list?: string[] }[]; cta: { href: string; label: string } };

export const posts: Post[] = [
  {
    slug: 'tinh-so-su-theo-so-nguoi', title: 'Mười người ăn thì đặt bao nhiêu su?', image: 'khay-su-trai-cay', alt: 'Khay su trái cây xếp ngay hàng cho tiệc đông người', read: '3 phút đọc',
    lead: 'Cách tính nhanh để bánh vừa đủ, không ai thiếu phần mà cũng không phải mang về cả hộp.',
    body: [
      { h: 'Lấy hai chiếc một người làm mốc', p: ['Một chiếc su có nhân kem và lớp phủ nên khá no. Sau bữa ăn chính, phần lớn khách dùng một tới hai chiếc. Lấy hai chiếc một người là con số an toàn cho tiệc sinh nhật tại nhà hoặc ở văn phòng.'] },
      { h: 'Khi nào nên giảm bớt', list: ['Tiệc có thêm chè, trái cây hoặc bánh khác: tính khoảng một chiếc rưỡi mỗi người.', 'Khách chủ yếu là em bé dưới năm tuổi: tính một chiếc mỗi bé.', 'Tiệc tối muộn, ăn bánh sau khi nướng hoặc lẩu: một chiếc mỗi người là vừa.'] },
      { h: 'Khi nào nên tăng thêm', list: ['Tiệc xế không có món mặn: tính hai chiếc rưỡi tới ba chiếc mỗi người.', 'Lớp học, đội bóng, nhóm bạn trẻ: cộng thêm khoảng năm chiếc để dành.', 'Muốn biếu thêm vài người không tới được: đặt kèm một hộp sáu chiếc.'] },
      { h: 'Dáng bánh cũng ảnh hưởng số su', p: ['Vòng tròn và trái tim đẹp từ khoảng mười sáu chiếc. Hai chữ số tuổi cần từ hai mươi lăm chiếc để nhìn rõ số. Ngôi nhà và bó hoa lớn nên từ ba mươi chiếc trở lên.'] },
    ],
    cta: { href: '/mau-banh?dong=su', label: 'Xem bánh xếp từ su' },
  },
  {
    slug: 'dot-banh-an-toan', title: 'Đốt bánh “đốt cháy” sao cho đẹp và an toàn', image: 'banh-lich-dot-chay', alt: 'Bánh lịch tháng quây su dùng cho hiệu ứng đốt cháy', read: '3 phút đọc',
    lead: 'Khoảnh khắc tờ giấy cháy chỉ kéo dài vài giây. Chuẩn bị trước một chút để ai cũng kịp quay lại.',
    body: [
      { h: 'Trước khi châm lửa', list: ['Đặt bánh trên mặt bàn phẳng, cách rèm, bóng bay, khăn trải bàn và hoa khô ít nhất một mét.', 'Tắt quạt và tránh luồng gió máy lạnh thổi thẳng vào bánh.', 'Rút hết nến, bảng tên giấy và đồ trang trí dễ cháy trên mặt bánh.', 'Để sẵn một ly nước hoặc khăn ướt trong tầm tay.'] },
      { h: 'Lúc đốt', p: ['Người lớn cầm bật lửa loại cán dài, châm vào mép giấy ở phía xa người mình. Chỉ cần châm một điểm, lửa sẽ tự lan vào giữa.', 'Em bé và người tóc dài đứng lùi lại. Đừng cúi sát mặt xuống bánh để thổi khi giấy còn đang cháy.'] },
      { h: 'Sau khi giấy cháy hết', p: ['Đợi lửa tắt hẳn rồi mới chụp ảnh gần. Gạt nhẹ phần tro còn sót ở viền bằng đầu dao hoặc khăn giấy trước khi cắt bánh.'] },
      { h: 'Mẹo quay video', list: ['Đặt điện thoại đứng yên, ngang tầm mặt bánh, quay từ trước khi châm lửa.', 'Giảm bớt đèn trong phòng để thấy rõ viền lửa.', 'Chọn lời nhắn ngắn, hai dòng là đẹp nhất.'] },
    ],
    cta: { href: '/mau-banh/banh-lich-dot-chay', label: 'Xem bánh đốt cháy' },
  },
  {
    slug: 'giu-banh-su-ngon', title: 'Giữ bánh su ngon từ Tiệm về tới nhà', image: 'vong-su-dau-tay', alt: 'Vòng su kem nhiều vị với dâu tươi', read: '2 phút đọc',
    lead: 'Su kem sợ nhất là nóng và ẩm. Vài lưu ý nhỏ giúp vỏ còn dai, kem còn đứng.',
    body: [
      { h: 'Trên đường đi', list: ['Đặt hộp nằm phẳng dưới sàn xe hơi hoặc trên yên có người giữ, đừng treo móc xe.', 'Tránh để hộp dưới nắng, kể cả vài phút lúc dừng đèn đỏ.', 'Đi xa hơn ba mươi phút thì mở máy lạnh, hoặc nhờ Tiệm tư vấn giờ lấy mát hơn.'] },
      { h: 'Chưa ăn ngay', p: ['Đậy kín hộp và cho vào ngăn mát. Đừng để chung với thức ăn nặng mùi vì kem rất dễ bắt mùi. Lấy bánh ra trước khi ăn khoảng mười phút để kem mềm lại.'] },
      { h: 'Ăn không hết', p: ['Su nhân kem ngon nhất trong ngày. Phần còn lại cất ngăn mát và ăn sớm trong hôm sau. Bánh có trái cây tươi thì nên ăn hết trong ngày vì trái cây sẽ ra nước.', 'Không nên cho su vào ngăn đông, vỏ sẽ bở và kem tách nước khi rã đông.'] },
    ],
    cta: { href: '/menu', label: 'Xem menu su kem' },
  },
  {
    slug: 'viet-gi-len-mat-banh', title: 'Viết gì lên mặt bánh? Hai mươi câu để chọn', image: 'ngoi-nha-sweet-home', alt: 'Bánh su hình ngôi nhà với lời nhắn dài viết trên đế', read: '3 phút đọc',
    lead: 'Câu ngắn viết giữa bánh, câu dài viết trên đế. Khách Yêu chép nguyên câu vào phiếu đặt là được.',
    body: [
      { h: 'Tặng con', list: ['Cả nhà yêu con', 'Con cứ lớn chậm thôi nhé', 'Mừng con tròn một tuổi', 'Chúc con một đời bình an, vui vẻ', 'Siêu nhân của Ba Mẹ'] },
      { h: 'Tặng ba mẹ', list: ['Mừng tuổi mới, Mẹ yêu', 'Cảm ơn Ba vì tất cả', 'Nhà mình luôn có nhau', 'Sống khoẻ với tụi con thật lâu nhé', 'Mẹ là nhất'] },
      { h: 'Tặng người thương', list: ['Cưới anh nhé?', 'Thêm một năm mình có nhau', 'Tuổi mới rực rỡ nha em', 'Cảm ơn vì đã ở đây', 'Hôm nay lại thích em thêm một chút'] },
      { h: 'Tặng thầy cô, đồng nghiệp', list: ['Tụi em cảm ơn Cô', 'Lớp mình thương Thầy', 'Chúc mừng sinh nhật Sếp', 'Cảm ơn cả đội vì một năm chăm chỉ', 'Nhỏ mà có võ'] },
      { h: 'Viết sao cho không sai', p: ['Ghi đủ dấu và đúng cách viết hoa tên riêng. Với tên tiếng Anh hoặc biệt danh, Khách Yêu gửi thêm ảnh chụp chữ để Tiệm đối chiếu trước khi viết.'] },
    ],
    cta: { href: '/dat-banh', label: 'Viết lời nhắn vào phiếu' },
  },
  {
    slug: 'dat-banh-cho-cong-ty-lop-hoc', title: 'Đặt bánh cho công ty, lớp học: hỏi gì trước?', image: 'thung-hop-qua', alt: 'Thùng nhiều hộp bốn chiếc su thắt ruy băng, mỗi hộp một màu', read: '3 phút đọc',
    lead: 'Đơn đông người dễ rối ở khâu tên và giờ nhận. Gom đủ mấy thông tin này thì chốt đơn rất nhanh.',
    body: [
      { h: 'Chọn khay chung hay hộp riêng', p: ['Khay chung hợp với lúc cả nhóm quây lại thổi nến, chụp hình. Hộp riêng bốn hoặc sáu chiếc hợp khi mỗi người ngồi một phòng, hoặc muốn mang về cho gia đình.', 'Nhiều nơi đặt cả hai: một khay lớn đặt giữa phòng họp và hộp nhỏ để tặng từng người.'] },
      { h: 'Danh sách tên', p: ['Nếu muốn ghi tên từng người lên su, gửi danh sách dạng chữ đánh máy, mỗi tên một dòng. Kiểm tra lại dấu trước khi gửi.'] },
      { h: 'Logo và màu', p: ['Gửi logo nền trong suốt hoặc ảnh rõ nét. Tiệm sẽ nói trước phần nào vẽ được bằng kem, phần nào nên in lên tấm giấy ăn được.'] },
      { h: 'Giao nhận', list: ['Tên và số điện thoại người nhận tại chỗ, không chỉ người đặt.', 'Giờ bắt đầu buổi tiệc, để Tiệm hẹn giao sớm hơn.', 'Toà nhà có cần đăng ký giao hàng hay thang máy riêng không.'] },
    ],
    cta: { href: '/mau-banh?dip=cong-ty', label: 'Xem mẫu cho công ty' },
  },
];
export const post = (slug: string) => posts.find((p) => p.slug === slug);
