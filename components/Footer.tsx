import Image from 'next/image';
import Link from 'next/link';
import { nav, site } from '@/lib/site';
import { lines } from '@/lib/cakes';
import { puffImg } from '@/lib/puffs';
import { Arrow, Clock, Mail, Phone, Pin } from './icons';
import { Panda } from './Panda';

const row = ['heart-red', 'almond-l', 'choco-white', 'mango-l', 'spiral', 'orange-r', 'face', 'pink-almond-l', 'cheese', 'heart-kiwi', 'choco-almond-r', 'pink-pearl', 'mango-r', 'swirl-red', 'almond-r', 'choco-purple'];

export function Footer() {
  return (
    <footer className="relative mt-[clamp(16rem,26vw,24rem)] bg-ink text-white">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-full">
        <Panda className="mx-auto -mb-[3.2%] block w-[clamp(9.5rem,17vw,15rem)]" />
        <div className="relative flex items-end justify-center overflow-hidden">
          {row.map((n, i) => (
            <Image key={n} {...puffImg(n, '(min-width:1024px) 7vw, (min-width:768px) 9vw, 17vw')} alt="" className={`-mx-[.4%] h-auto w-[17%] shrink-0 md:w-[9%] lg:w-[7%] ${i % 2 ? 'translate-y-[12%]' : ''}`} />
          ))}
        </div>
      </div>
      <div className="wrap pt-16 pb-28 md:pt-24 md:pb-12">
        <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr]">
          <h2 data-rise className="h-xl max-w-[14ch]">Hôm nay mình đặt bánh cho ai?</h2>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/dat-banh" className="btn btn-butter">Đặt bánh <Arrow className="size-5" /></Link>
            <a href={site.zalo} target="_blank" rel="noopener noreferrer" className="btn text-white shadow-[inset_0_0_0_2px_#fff] hover:bg-white hover:text-ink">Nhắn Zalo cho tiệm</a>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 border-t border-white/20 pt-10 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <p className="font-display text-2xl font-bold">The K House</p>
            <p className="mt-1 text-white/75">Su kem Singapore & Tea. Trước đây là Bánh su kem Singapore.</p>
            <ul className="mt-5 space-y-3">
              <li><a href={site.maps} target="_blank" rel="noopener noreferrer" className="inline-flex gap-3"><Pin className="mt-0.5 size-5 shrink-0 text-butter" /><span className="link">{site.address}</span></a></li>
              <li><a href={`tel:${site.phone}`} className="inline-flex gap-3"><Phone className="mt-0.5 size-5 shrink-0 text-butter" /><span className="link">{site.phoneText}</span></a></li>
              <li className="flex gap-3"><Clock className="mt-0.5 size-5 shrink-0 text-butter" />{site.hours.text}</li>
              <li><a href={`mailto:${site.email}`} className="inline-flex gap-3 break-all"><Mail className="mt-0.5 size-5 shrink-0 text-butter" /><span className="link">{site.email}</span></a></li>
            </ul>
          </div>
          <nav aria-label="Dòng bánh">
            <p className="font-display text-xl font-bold">Bánh của tiệm</p>
            <ul className="mt-4 space-y-2.5 text-white/85">
              {Object.entries(lines).map(([k, v]) => <li key={k}><Link href={`/mau-banh?dong=${k}`} className="hover:text-butter">{v}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Cuối trang">
            <p className="font-display text-xl font-bold">Ghé xem</p>
            <ul className="mt-4 space-y-2.5 text-white/85">
              {nav.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-butter">{n.label}</Link></li>)}
              <li><Link href="/chinh-sach" className="hover:text-butter">Chính sách đặt bánh</Link></li>
              <li><a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-butter">Facebook</a></li>
            </ul>
          </nav>
        </div>
        <p className="mt-12 pr-16 text-white/70 md:pr-0">© 2026 The K House - Su kem Singapore & Tea</p>
      </div>
    </footer>
  );
}
