import { site } from '@/lib/site';
import { FacebookIcon, MessengerIcon, PhoneSolid, ZaloIcon } from './icons';

const items = [
  { href: `tel:${site.phone}`, label: `Gọi tiệm ${site.phoneText}`, Icon: PhoneSolid },
  { href: site.zalo, label: 'Nhắn Zalo cho tiệm', Icon: ZaloIcon },
  { href: site.messenger, label: 'Nhắn Messenger cho tiệm', Icon: MessengerIcon },
  { href: site.facebook, label: 'Mở trang Facebook của tiệm', Icon: FacebookIcon },
];

export function FloatingContact() {
  return (
    <div className="fixed right-3 bottom-4 z-40 flex flex-col gap-3 md:right-5 md:bottom-6 md:gap-4">
      {items.map(({ href, label, Icon }) => (
        <a key={href} href={href} aria-label={label} title={label} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="block transition-transform duration-300 hover:-translate-x-1 hover:scale-110">
          <Icon className="block size-11 drop-shadow-[0_6px_10px_rgba(40,20,20,.28)] md:size-12" />
        </a>
      ))}
    </div>
  );
}
