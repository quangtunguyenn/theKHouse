import type { Metadata } from 'next';
import { Faq } from '@/components/Faq';
import { PageTop } from '@/components/PageTop';
import { Visit } from '@/components/Visit';
import { FacebookIcon, MessengerIcon, PhoneSolid, ZaloIcon } from '@/components/icons';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Liên hệ', description: `The K House, ${site.address}. Hotline và Zalo ${site.phoneText}.`, alternates: { canonical: '/lien-he' } };

const ways = [
  { href: `tel:${site.phone}`, Icon: PhoneSolid, title: 'Gọi điện', text: site.phoneText, note: 'Nhanh nhất khi cần bánh gấp' },
  { href: site.zalo, Icon: ZaloIcon, title: 'Zalo', text: site.phoneText, note: 'Gửi ảnh mẫu, chốt giá và lịch' },
  { href: site.messenger, Icon: MessengerIcon, title: 'Messenger', text: 'The K House', note: 'Nhắn từ trang Facebook của Tiệm' },
  { href: site.facebook, Icon: FacebookIcon, title: 'Facebook', text: 'Su kem Singapore & Tea', note: 'Ảnh bánh mới mỗi ngày lễ' },
];

export default function Page() {
  return (
    <>
      <PageTop title="Nhắn Tiệm một tiếng" text="Khách Yêu cần tư vấn mẫu, hỏi giá hay đặt gấp thì chọn cách nào tiện nhất." puffs={['cheese', 'heart-red', 'choco-almond-r']} />
      <section className="wrap pt-20 md:pt-28">
        <ul data-pop className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ways.map(({ href, Icon, title, text, note }) => (
            <li key={title}>
              <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="flex h-full items-center gap-5 rounded-card bg-cream p-5 transition-colors hover:bg-butter sm:block sm:p-7">
                <Icon className="size-14 shrink-0" />
                <span className="block sm:mt-5"><strong className="block font-display text-2xl font-bold">{title}</strong><span className="block font-bold">{text}</span><span className="block text-cocoa">{note}</span></span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <Visit heading="Đường tới Tiệm" />
      <Faq />
    </>
  );
}
