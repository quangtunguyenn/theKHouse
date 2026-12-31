// Thông tin tiệm. Sửa ở đây là đổi trên toàn website.
export const site = {
  name: 'The K House',
  tagline: 'Su kem Singapore & Tea',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000'),
  phone: '0939132739',
  phoneText: '0939 132 739',
  landlines: [
    { tel: '02836020510', text: '028 3602 0510' },
    { tel: '02836019770', text: '028 3601 9770' },
  ],
  email: 'kittykhanh2911@yahoo.com',
  zalo: 'https://zalo.me/0939132739',
  messenger: 'https://m.me/banhsukemSingapore187xvnt',
  facebook: 'https://www.facebook.com/banhsukemSingapore187xvnt',
  maps: 'https://maps.app.goo.gl/V6Qf7QJtLGJqGhGY6',
  mapEmbed: 'https://www.google.com/maps?q=10.7918729,106.6737497&hl=vi&z=17&output=embed',
  geo: { lat: 10.7918729, lng: 106.6737497 },
  // CẦN XÁC NHẬN: danh thiếp mới trong ảnh của tiệm ghi 284C, Google Maps ghi 290, các trang toplist ghi 304.
  // Bản đồ nhúng theo toạ độ ghim khách gửi để không hiện hai số nhà khác nhau.
  address: '284C Huỳnh Văn Bánh, Phú Nhuận, TP.HCM',
  street: '284C Huỳnh Văn Bánh',
  // CẦN XÁC NHẬN: Toplist và Mytour ghi 8:00 đến 20:00, một trang khác ghi 7:00 đến 22:00.
  hours: { open: '08:00', close: '20:00', text: '8:00 đến 20:00 mỗi ngày' },
};

export const nav = [
  { href: '/ve-tiem', label: 'Về Tiệm' },
  { href: '/mau-banh', label: 'Mẫu bánh' },
  { href: '/menu', label: 'Menu và giá' },
  { href: '/huong-dan', label: 'Cách đặt' },
  { href: '/cam-nang', label: 'Cẩm nang' },
  { href: '/feedback', label: 'Khách Yêu' },
  { href: '/lien-he', label: 'Liên hệ' },
];
