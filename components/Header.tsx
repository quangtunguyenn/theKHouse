'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { nav, site } from '@/lib/site';
import { gsap, useGSAP } from '@/lib/gsap';
import { Cart } from './Cart';
import { Burger, Close, Phone } from './icons';

export function Header() {
  const path = usePathname();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path;
  const sheet = useRef<HTMLDivElement>(null);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpenAt(null);
    window.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', key);
      document.body.style.overflow = '';
    };
  }, [open]);

  useGSAP(() => {
    if (open) gsap.from('[data-sheet] > *', { y: 26, opacity: 0, duration: 0.5, ease: 'back.out(1.6)', stagger: 0.045 });
  }, { dependencies: [open], scope: sheet });

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
      <div className={`mx-auto flex max-w-[82rem] items-center justify-between gap-3 rounded-full bg-white py-2 pr-2 pl-4 transition-shadow duration-300 md:pl-7 ${solid ? 'shadow-[0_10px_34px_-14px_rgba(96,40,40,.38)]' : ''}`}>
        <Link href="/" className="shrink-0" aria-label="The K House, về trang chủ">
          <Image src="/images/logo.png" width={385} height={241} alt="The K House, su kem Singapore & Tea" sizes="90px" quality={88} preload className="h-[3.1rem] w-auto md:h-[3.5rem]" />
        </Link>
        <nav aria-label="Chính" className="hidden items-center lg:flex">
          {nav.map((n) => {
            const on = path.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} aria-current={on ? 'page' : undefined}
                className={`rounded-full px-2.5 py-2 font-bold whitespace-nowrap transition-colors xl:px-3.5 ${on ? 'bg-blush' : 'hover:bg-blush/60'}`}>{n.label}</Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`tel:${site.phone}`} className="hidden items-center gap-2 px-3 font-extrabold whitespace-nowrap min-[1360px]:flex"><Phone className="size-5" />{site.phoneText}</a>
          <Cart />
          <Link href="/dat-banh" className="btn btn-ink min-h-12 px-4 whitespace-nowrap max-[359px]:hidden sm:px-5 xl:px-7">Đặt bánh</Link>
          <button type="button" onClick={() => setOpenAt(open ? null : path)} aria-expanded={open} aria-controls="menu-di-dong" aria-label={open ? 'Đóng menu' : 'Mở menu'}
            className="grid size-12 place-items-center rounded-full bg-blush lg:hidden">{open ? <Close /> : <Burger />}</button>
        </div>
      </div>
      {open && (
        <div id="menu-di-dong" ref={sheet} data-lenis-prevent className="fixed inset-x-3 top-[5.4rem] max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-[2rem] bg-blush p-6 shadow-2xl lg:hidden">
          <div data-sheet className="flex flex-col">
            {[{ href: '/', label: 'Trang chủ' }, ...nav].map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpenAt(null)} className="border-b border-ink/10 py-2.5 font-display text-[1.6rem] font-bold">{n.label}</Link>
            ))}
            <div className="mt-6"><a href={`tel:${site.phone}`} className="btn btn-ink w-full"><Phone className="size-5" />{site.phoneText}</a></div>
            <p className="mt-4 text-center font-semibold">{site.address}</p>
          </div>
        </div>
      )}
    </header>
  );
}
