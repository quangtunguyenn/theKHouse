import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  turbopack: { root: __dirname },
  poweredByHeader: false,
  async headers() {
    return [{ source: '/images/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }] }];
  },
  images: {
    // AVIF nhẹ hơn WebP khoảng một nửa, trình duyệt cũ tự nhận WebP
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 88],
    // Ảnh gốc rộng tối đa khoảng 1200px, nên không tạo cỡ lớn hơn
    deviceSizes: [480, 640, 750, 828, 960, 1080, 1200],
    imageSizes: [64, 96, 128, 160, 200, 280, 384],
    // Đổi ảnh thì đặt tên tệp mới, vì bản đã tối ưu được giữ 30 ngày
    minimumCacheTTL: 2592000,
  },
};
export default config;
