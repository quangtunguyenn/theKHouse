import type { ImageKey } from './images';

export const lines = {
  su: 'Bánh sinh nhật su kem',
  hoa: 'Bó hoa su',
  'giay-gao': 'Bánh kem giấy gạo',
  'dot-chay': 'Bánh đốt cháy',
  'trai-cay': 'Khay ô trái cây',
  hop: 'Hộp su quà tặng',
} as const;
export type Line = keyof typeof lines;

export const occasions = {
  'sinh-nhat': 'Sinh nhật',
  'ky-niem': 'Kỷ niệm',
  '20-10': '8/3 và 20/10',
  '20-11': 'Ngày Nhà giáo',
  noel: 'Noel',
  halloween: 'Halloween',
  'cong-ty': 'Công ty',
} as const;
export type Occasion = keyof typeof occasions;

export type Cake = { slug: ImageKey; name: string; line: Line; for: Occasion[]; note: string };

const c = (slug: ImageKey, name: string, line: Line, occ: Occasion[], note: string): Cake => ({ slug, name, line, for: occ, note });

export const cakes: Cake[] = [
  c('vong-su-hoa-hanh-nhan', 'Vòng su hoa hạnh nhân', 'su', ['sinh-nhat'], 'Su phủ hạnh nhân lát, xoài tươi, socola và mứt trái tim, quây quanh tấm socola trắng viết tên.'),
  c('ngoi-nha-su-ca-nha-yeu-con', 'Ngôi nhà su cho bé', 'su', ['sinh-nhat'], 'Mái nhà từ su trái tim, cửa socola, hai hàng mặt cười bên dưới là cả nhà.'),
  c('dan-su-heo-vang', 'Đàn su heo vàng', 'su', ['sinh-nhat'], 'Chú heo lớn ngồi giữa đàn heo nhỏ, mỗi chiếc su một biểu cảm.'),
  c('so-tuoi-su-ho-con', 'Số tuổi su hổ con', 'su', ['sinh-nhat'], 'Su mặt hổ và mặt cười xếp thành số tuổi của bé. Đổi số, đổi con vật đều được.'),
  c('banh-lich-dot-chay', 'Bánh lịch tháng quây su', 'dot-chay', ['sinh-nhat', 'ky-niem'], 'Bánh kem in lịch khoanh đúng ngày của Khách Yêu, đặt giữa một vòng su nhiều vị.'),
  c('vong-su-dau-tay', 'Vòng su dâu tây', 'su', ['sinh-nhat'], 'Cỡ nhỏ cho nhóm vài người, điểm dâu tươi, dưa leo và chà bông.'),
  c('ngoi-nha-su-socola', 'Ngôi nhà su socola', 'su', ['sinh-nhat'], 'Mái phủ socola và hoa hạnh nhân, trước hiên là hai vợ chồng và đàn con.'),
  c('khay-su-trai-cay', 'Khay su trái cây', 'su', ['sinh-nhat', 'cong-ty'], 'Dâu, nho xanh, kem tươi và bánh quy, xếp ngay hàng cho tiệc đông người.'),
  c('so-tuoi-su-tra-xanh', 'Số tuổi su trà xanh', 'su', ['sinh-nhat'], 'Tông xanh lá từ đầu đến cuối, có thêm lịch tháng khoanh ngày sinh.'),
  c('vong-su-be-tho', 'Vòng su bé thỏ', 'su', ['sinh-nhat'], 'Bánh kem phủ vụn vàng ở giữa để viết lời chúc dài, quanh viền là su thỏ và bé gái.'),
  c('ngoi-nha-sweet-home', 'Ngôi nhà Sweet Home', 'su', ['sinh-nhat', 'ky-niem'], 'Căn nhà mái vàng giữa vườn cỏ, phần đế chừa rộng để viết cả một lá thư.'),
  c('vong-su-pastel', 'Vòng su pastel', 'su', ['sinh-nhat', 'noel'], 'Su hồng, kem trái tim và bông tuyết, đủ cho cả tập thể.'),
  c('su-san-pickleball', 'Sân pickleball su', 'su', ['sinh-nhat', 'cong-ty'], 'Bánh kem làm mặt sân, su làm khán giả, dành cho hội chơi pickleball.'),
  c('vong-su-tiec-cong-ty', 'Vòng su tiệc công ty', 'su', ['cong-ty', 'sinh-nhat'], 'Hơn ba mươi chiếc nhiều vị, ở giữa ghi tên đội nhóm.'),

  c('giay-gao-hoa-hong-buom', 'Hoa hồng và bướm', 'giay-gao', ['sinh-nhat', 'ky-niem'], 'Cánh giấy gạo hồng phấn xếp thành từng bông hồng, bướm trắng đậu quanh bánh.'),
  c('banh-no-hong-ngoc-trai', 'Bánh nơ hồng ngọc trai', 'giay-gao', ['sinh-nhat'], 'Nơ lớn trên đỉnh, dây kem buông quanh thân, điểm trái tim và ngọc trai đường.'),
  c('giay-gao-mau-don', 'Mẫu đơn trắng hồng', 'giay-gao', ['sinh-nhat', 'ky-niem'], 'Cánh xếp nếp như vải, ba bông mẫu đơn và bướm trắng.'),
  c('banh-no-lua-hong', 'Bánh nơ lụa hồng', 'giay-gao', ['sinh-nhat'], 'Thân bánh xếp nếp trắng sữa, nơ lụa hồng cao bằng nửa chiếc bánh.'),
  c('giay-gao-hoa-tuoi', 'Giấy gạo và hồng tươi', 'giay-gao', ['sinh-nhat', '20-10'], 'Cánh trắng kem đi cùng hồng nhí và cúc tana.'),
  c('giay-gao-hong-do', 'Hồng đỏ', 'giay-gao', ['ky-niem', 'sinh-nhat'], 'Hồng đỏ quây trên nền cánh trắng, dành cho ngày kỷ niệm.'),
  c('giay-gao-me-yeu', 'Bánh tặng Mẹ', 'giay-gao', ['sinh-nhat', '20-10'], 'Cánh trắng, hồng phấn, tông ấm, chữ viết tay theo ý người tặng.'),
  c('giay-gao-vuong-mien', 'Vương miện hoa hồng', 'giay-gao', ['sinh-nhat'], 'Hồng trắng ngà đội vương miện, đặt trên đế đen.'),
  c('giay-gao-vang-bo', 'Vàng bơ', 'giay-gao', ['sinh-nhat', 'ky-niem'], 'Cánh vàng bơ và nơ nhũ vàng, hợp tặng người lớn.'),
  c('giay-gao-xanh-may', 'Xanh mây', 'giay-gao', ['ky-niem', 'sinh-nhat'], 'Cánh xanh nhạt trên đế đen, có lịch khoanh ngày kỷ niệm.'),
  c('giay-gao-tim-pastel', 'Tím hồng pastel', 'giay-gao', ['sinh-nhat', '20-10'], 'Cánh tím pha hồng, gắn hai thẻ tên.'),
  c('giay-gao-do-ruou', 'Đỏ rượu vang', 'giay-gao', ['ky-niem', 'sinh-nhat'], 'Trắng, hồng san hô và đỏ rượu đan nhau, nơ nhung trên đỉnh.'),
  c('giay-gao-sot-dau', 'Hồng phấn sốt dâu', 'giay-gao', ['sinh-nhat'], 'Mặt bánh phủ sốt hồng, viền quanh là hoa giấy gạo.'),
  c('giay-gao-hai-tang-lan', 'Hai tầng hoa lan', 'giay-gao', ['sinh-nhat', 'cong-ty'], 'Bánh hai tầng, cánh trắng chạy xoắn và lan hồ điệp hồng.'),
  c('giay-gao-hoa-hong-tuoi', 'Trắng và hồng leo', 'giay-gao', ['sinh-nhat', 'ky-niem'], 'Cánh trắng tinh, hồng leo tươi cài một bên.'),
  c('banh-trai-tim-tuyet', 'Trái tim tuyết', 'giay-gao', ['sinh-nhat', 'ky-niem'], 'Bánh hình tim phủ vụn trắng, dải đá màu chạy ngang.'),
  c('giay-gao-hoa-lan', 'Trắng điểm hoa lan', 'giay-gao', ['sinh-nhat'], 'Cánh trắng ôm nửa chiếc bánh, một nhành lan cam đào bên cạnh.'),
  c('cap-giay-gao-hong-trang', 'Cặp hồng và trắng', 'giay-gao', ['sinh-nhat', 'ky-niem'], 'Hai bánh đặt cùng lúc cho hai người chung ngày vui.'),

  c('bo-hoa-su-dau-kiwi', 'Bó hoa su dâu kiwi', 'hoa', ['20-10', '20-11'], 'Dâu, kiwi và nho trên kem tươi, phần cuống bó hoa bắt bằng kem hồng.'),
  c('bo-hoa-su-do', 'Bó hoa su đỏ', 'hoa', ['20-10', 'cong-ty'], 'Hoa kem đỏ ở giữa, quanh viền là su socola và mứt đỏ.'),
  c('bo-hoa-su-hoa-hong', 'Bó hoa su ghi tên', 'hoa', ['20-10'], 'Mỗi chiếc su ghi tên một người, viền quanh là hoa hồng kem.'),
  c('bo-hoa-su-xanh-la', 'Bó hoa su xanh lá', 'hoa', ['20-10', 'sinh-nhat'], 'Nho xanh, dâu và cúc trắng, nơ xanh đậm.'),
  c('bo-hoa-su-hong-lon', 'Bó hoa su cỡ lớn', 'hoa', ['20-11', 'cong-ty'], 'Cỡ lớn cho cơ quan, chừa góc để gắn logo.'),
  c('doi-bo-hoa-su', 'Đôi bó hoa su', 'hoa', ['20-10'], 'Một bó đỏ, một bó xanh, đặt chung để tặng hai người.'),

  c('khay-o-trai-cay-lon', 'Khay ô trái cây lớn', 'trai-cay', ['cong-ty', 'sinh-nhat'], 'Hơn năm mươi ô, mỗi ô một phần, tiện chia cho tiệc đông.'),
  c('khay-o-trai-cay-gau', 'Khay ô trái cây hai mươi phần', 'trai-cay', ['sinh-nhat', '20-10'], 'Xoài, dâu, nho xanh, lựu và cam, cài cúc trắng.'),
  c('o-trai-cay-ky-niem', 'Khay ô kèm thư tay', 'trai-cay', ['ky-niem'], 'Chín ô trái cây, phần đế để dành cho một lá thư viết bằng socola.'),
  c('khay-o-trai-cay-nho', 'Khay ô thắt nơ', 'trai-cay', ['20-10', 'sinh-nhat'], 'Mười hai ô, thắt nơ ngang, dễ cầm đi tặng.'),
  c('khay-o-trai-cay-lop', 'Khay ô cho cả lớp', 'trai-cay', ['20-11', 'cong-ty'], 'Đặt nhiều khay cỡ khác nhau cho cùng một buổi tiệc.'),
  c('khay-o-trai-cay-cong-ty', 'Khay kỷ niệm thành lập', 'trai-cay', ['cong-ty'], 'Khay lớn nhiều tầng màu, gắn số năm thành lập.'),

  c('hop-su-6-chiec', 'Hộp sáu chiếc thắt nơ', 'hop', ['20-10', 'ky-niem'], 'Sáu chiếc su viết chữ, hộp trong, ruy băng lụa.'),
  c('hop-tim-su-hoa', 'Hộp tim su hoa', 'hop', ['20-10', 'ky-niem'], 'Hộp trái tim nắp đỏ, bên trong là hoa kem, dâu tươi và bướm vàng.'),
  c('hop-tim-20-10', 'Hộp tim cam sấy', 'hop', ['20-10'], 'Tấm socola trắng viết chữ, cam sấy và sung.'),
  c('hop-su-4-qua-tang', 'Hộp bốn chiếc tặng nhiều người', 'hop', ['20-10', 'cong-ty'], 'Hộp nhỏ đặt số lượng lớn, mỗi hộp một ruy băng.'),

  c('thap-su-happy-women-day', 'Tháp su Women’s Day', 'su', ['20-10'], 'Su xếp cao thành tháp, trên đỉnh là hoa kem.'),
  c('su-ca-lop-tang-co', 'Cả lớp tặng cô', 'su', ['20-11'], 'Mỗi chiếc su cắm một bạn nhỏ, cô giáo đứng giữa.'),
  c('su-co-va-tro', 'Cô và trò', 'su', ['20-11'], 'Hàng trên là thầy cô, hàng dưới là su trái cây.'),
  c('trai-tim-su-socola', 'Trái tim su socola', 'su', ['20-11', 'ky-niem'], 'Su socola trắng đen quây tấm socola hình tim.'),
  c('vong-su-nha-giao', 'Vòng su nhà giáo', 'su', ['20-11'], 'Kèm hình thầy cô, sách vở, lời cảm ơn ở giữa.'),
  c('thap-su-tri-an', 'Tháp su tri ân', 'su', ['20-11'], 'Su hoa kem và socola xếp vồng, viết lời chúc trên đỉnh.'),
  c('vong-su-nho-20-11', 'Vòng su nhỏ 20/11', 'su', ['20-11'], 'Mười mấy chiếc su, vừa đủ cho một phòng giáo viên.'),

  c('vong-su-tuan-loc', 'Vòng su tuần lộc', 'su', ['noel'], 'Tuần lộc socola, bông tuyết bạc và bánh quy xoắn.'),
  c('khay-su-noel', 'Khay su đêm Noel', 'su', ['noel', 'cong-ty'], 'Ông già Noel, cây thông và lời chúc ghi giữa khay.'),
  c('vong-su-noel-lon', 'Vòng su Noel cho lớp', 'su', ['noel'], 'Mừng sinh nhật và Giáng sinh trên cùng một chiếc bánh.'),
  c('hop-tim-noel', 'Hộp tim Noel', 'hop', ['noel'], 'Ông bà Noel nằm trong hộp tim đỏ.'),
  c('cay-thong-su', 'Cây thông su', 'su', ['noel'], 'Mười chiếc su xếp thành cây thông trên nền giấy xanh.'),
  c('cap-banh-noel', 'Cặp bánh Noel', 'giay-gao', ['noel'], 'Một cây thông giấy gạo xanh và một vòng su.'),
  c('ba-khay-su-noel', 'Ba khay su Noel', 'su', ['noel', 'cong-ty'], 'Đặt đồng bộ nhiều khay cho tiệc cuối năm.'),

  c('khay-su-halloween', 'Khay su Halloween', 'su', ['halloween'], 'Bí ngô, xác ướp, mạng nhện, ghép thêm tên lớp ở giữa.'),
  c('su-lau-dai-halloween', 'Lâu đài Halloween', 'su', ['halloween'], 'Kem tím và xanh lá, lâu đài và mặt trăng cắm phía trên.'),
  c('khay-su-halloween-rip', 'Khay su đêm hội', 'su', ['halloween', 'cong-ty'], 'Bốn mươi hai chiếc su cho tiệc hoá trang.'),
  c('hop-su-halloween-12', 'Hộp mười hai chiếc Halloween', 'hop', ['halloween'], 'Hộp nắp trong, mang đi tặng hoặc chia bạn bè.'),
  c('hop-su-halloween-4', 'Hộp bốn chiếc Halloween', 'hop', ['halloween'], 'Bốn chiếc, bốn gương mặt.'),
];

export const cake = (slug: string) => cakes.find((x) => x.slug === slug);
