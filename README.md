# The K House: website bán bánh

Next.js 16 (App Router), Tailwind CSS 4, GSAP + ScrollTrigger, Lenis.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Đưa lên Vercel

Vào Vercel, chọn Add New > Project, chọn repo này rồi bấm Deploy, không cần chỉnh gì thêm. Khi gắn tên miền riêng, đặt biến môi trường `NEXT_PUBLIC_SITE_URL=https://ten-mien` để ảnh chia sẻ, sitemap và canonical đúng địa chỉ.

## Sửa nội dung ở đâu

| Cần sửa | Tệp |
| --- | --- |
| Địa chỉ, số điện thoại, Zalo, bản đồ | `lib/site.ts` |
| Mẫu bánh: tên, dòng bánh, dịp, mô tả | `lib/cakes.ts` |
| Giá bánh theo cỡ, phụ phí từng mẫu | `lib/pricing.ts` |
| Nhân, lớp phủ, đồ uống và giá món lẻ | `lib/menu.ts` |
| Bài cẩm nang | `lib/journal.ts` |
| Tên công ty, lớp học đã đặt | `components/Teams.tsx` |
| Câu chuyện của tiệm, chính sách | `app/ve-tiem/page.tsx`, `app/chinh-sach/page.tsx` |
| Câu hỏi thường gặp | `lib/faq.ts` |
| Lời nhắn của khách, trích dẫn bài review | `lib/feedback.ts` |
| Kích thước ảnh trong `public/images` | `lib/images.ts` |

## Ảnh và tốc độ

- Ảnh gốc nằm trong `public/images`. Next tự tạo bản AVIF hoặc WebP đúng cỡ màn hình của khách. Mức nén và các cỡ ảnh nằm ở `next.config.ts`.
- Đổi ảnh thì đặt tên tệp mới, vì bản cũ được lưu đệm 30 ngày. Ảnh mới nên rộng khoảng 1200px.
- Hiệu ứng ở phần dưới màn hình đầu tiên dùng `useScene` trong `lib/gsap.ts` để dựng lần lượt, tránh làm khựng trang.
- Font đã rút gọn còn chữ Việt và Latin, nằm ở `app/fonts` (giấy phép SIL OFL 1.1).

## Thêm mẫu bánh

Thêm mẫu bánh mới: bỏ ảnh vào `public/images/cakes`, thêm một dòng ở `lib/images.ts`, rồi một dòng ở `lib/cakes.ts`.

## Cần tiệm xác nhận trước khi chạy thật

- Số nhà trên đường Huỳnh Văn Bánh: danh thiếp trong ảnh ghi 284C (đang dùng), Google Maps ghi 290, các trang review ghi 304. Sửa ở `lib/site.ts`.
- Bảng giá: đang là giá tham khảo theo thị trường TP.HCM (tháng 12/2026), chưa phải giá của tiệm.
- Giờ mở cửa: đang ghi 8:00 đến 20:00 theo Toplist và Mytour, một trang khác ghi 7:00 đến 22:00. Sửa ở `lib/site.ts`.
- Trang `/chinh-sach` là bản nháp, tiệm cần đọc và duyệt vì đây là cam kết với khách.
- Xin phép Nhựa Bình Minh, FCE Việt Nam, SOMO Group trước khi nêu tên trên web.
- Thời gian đặt trước, phí giao.
- Tên và danh sách đồ uống. Ảnh đồ uống hiện là ảnh minh hoạ giấy phép CC0 (rawpixel, StockSnap).
- Danh sách nhân bánh đang bán.

## Lưu ý

- Giỏ bánh lưu trên trình duyệt của khách, chưa có thanh toán trực tuyến.
- Phiếu đặt bánh chưa có máy chủ nhận đơn. Phiếu soạn sẵn nội dung, sao chép và mở Zalo để khách gửi.
- Ô đồng ý điều khoản và nút "Điều khoản và chính sách riêng tư" chỉ mang tính tượng trưng.
- Hiệu ứng luôn chạy, kể cả khi trình duyệt bật giảm chuyển động.
