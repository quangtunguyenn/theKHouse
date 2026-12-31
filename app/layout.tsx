import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { site } from '@/lib/site';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingContact } from '@/components/FloatingContact';
import { SmoothScroll } from '@/components/SmoothScroll';
import './globals.css';

// Baloo 2, Nunito, Dancing Script đã rút gọn còn chữ Việt và Latin, mỗi font một tệp
const baloo = localFont({ src: './fonts/baloo2-vi.woff2', weight: '600 800', variable: '--font-baloo' });
const nunito = localFont({ src: './fonts/nunito-vi.woff2', weight: '500 800', variable: '--font-nunito' });
// Chữ viết tay chỉ dùng ở phần dưới trang nên không tải trước
const dancing = localFont({ src: './fonts/dancing-vi.woff2', weight: '700', variable: '--font-dancing', preload: false });

const description = 'Bánh sinh nhật xếp từ su kem Singapore, bánh kem giấy gạo và bánh đốt cháy, làm theo ý Khách Yêu tại Phú Nhuận, TP.HCM. Đặt bánh qua Zalo 0939 132 739.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'The K House | Bánh sinh nhật xếp từ su kem Singapore', template: '%s | The K House' },
  description,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: { type: 'website', locale: 'vi_VN', siteName: 'The K House', title: 'The K House | Su kem Singapore & Tea', description, images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Vòng bánh su kem nhiều vị của The K House' }] },
};

export const viewport: Viewport = { themeColor: '#ffdde5', width: 'device-width', initialScale: 1 };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Bakery',
  name: 'The K House - Su kem Singapore & Tea',
  image: `${site.url}/og.jpg`,
  url: site.url,
  telephone: '+84939132739',
  email: site.email,
  address: { '@type': 'PostalAddress', streetAddress: site.street, addressLocality: 'Phú Nhuận', addressRegion: 'TP.HCM', addressCountry: 'VN' },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: site.maps,
  priceRange: '18.000đ - 2.150.000đ',
  servesCuisine: 'Su kem Singapore, bánh sinh nhật, trà',
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: site.hours.open, closes: site.hours.close },
  sameAs: [site.facebook],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${baloo.variable} ${nunito.variable} ${dancing.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#noi-dung" className="btn btn-ink fixed top-3 left-3 z-[100] -translate-y-24 focus:translate-y-0">Tới nội dung chính</a>
        <SmoothScroll />
        <Header />
        <main id="noi-dung">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
