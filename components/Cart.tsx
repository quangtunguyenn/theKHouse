'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { count, setQty, total, useCart, type CartItem } from '@/lib/cart';
import { gsap, useGSAP } from '@/lib/gsap';
import { vnd } from '@/lib/pricing';
import { Arrow, Bag, Close, Minus, Plus } from './icons';

export function CartLines({ items }: { items: CartItem[] }) {
  return (
    <ul className="divide-y divide-ink/10">
      {items.map((x) => (
        <li key={x.key} className="grid grid-cols-[4.75rem_1fr] gap-4 py-4">
          <Image src={x.image} alt="" width={152} height={152} sizes="76px" className="size-19 rounded-2xl bg-blush object-contain" />
          <div className="min-w-0">
            <Link href={x.href} className="font-display text-lg leading-tight font-bold hover:text-berry">{x.name}</Link>
            <p className="text-[.95rem] text-cocoa">{x.detail}</p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-blush">
                <button type="button" onClick={() => setQty(x.key, x.qty - 1)} aria-label={`Bớt một ${x.name}`} className="grid size-10 place-items-center rounded-full hover:bg-pink"><Minus className="size-4" /></button>
                <span className="min-w-6 text-center font-extrabold">{x.qty}</span>
                <button type="button" onClick={() => setQty(x.key, x.qty + 1)} aria-label={`Thêm một ${x.name}`} className="grid size-10 place-items-center rounded-full hover:bg-pink"><Plus className="size-4" /></button>
              </span>
              <strong>{vnd(x.price * x.qty)}</strong>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Cart() {
  const items = useCart();
  const path = usePathname();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path;
  const n = count(items);
  const badge = useRef<HTMLSpanElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const bump = () => gsap.fromTo(badge.current, { scale: 1.9, rotate: -25 }, { scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(3)' });
    window.addEventListener('gio-them', bump);
    return () => window.removeEventListener('gio-them', bump);
  }, []);

  useEffect(() => {
    if (!open) return;
    const back = opener.current;
    panel.current?.focus();
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpenAt(null);
    window.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = ''; back?.focus({ preventScroll: true }); };
  }, [open]);

  useGSAP(() => {
    if (open) gsap.from(panel.current, { xPercent: 105, duration: 0.55, ease: 'power3.out' });
  }, { dependencies: [open] });

  return (
    <>
      <button ref={opener} type="button" onClick={() => setOpenAt(path)} aria-label={`Giỏ bánh, ${n} món`} className="relative grid size-12 shrink-0 place-items-center rounded-full bg-butter transition-colors hover:bg-pink">
        <Bag />
        <span ref={badge} className={`absolute -top-1 -right-1 grid h-6 min-w-6 place-items-center rounded-full bg-berry px-1 text-[.8rem] leading-none font-extrabold text-white ${n ? '' : 'invisible'}`}>{n}</span>
      </button>
      {open && (
        <div className="fixed inset-0 z-[70]">
          <button type="button" aria-label="Đóng giỏ bánh" tabIndex={-1} onClick={() => setOpenAt(null)} className="absolute inset-0 cursor-default bg-ink/45" />
          <div ref={panel} role="dialog" aria-modal="true" aria-label="Giỏ bánh" tabIndex={-1} data-lenis-prevent className="absolute inset-y-0 right-0 flex w-[min(100%,27rem)] flex-col bg-milk outline-none sm:rounded-l-[2rem]">
            <div className="flex items-center justify-between px-6 pt-6 pb-3"><p className="h-md font-display font-bold">Giỏ bánh</p><button type="button" onClick={() => setOpenAt(null)} aria-label="Đóng" className="grid size-12 place-items-center rounded-full bg-blush hover:bg-pink"><Close /></button></div>
            <div className="flex-1 overflow-y-auto px-6">
              {items.length ? <CartLines items={items} /> : <div className="py-10"><p className="font-display text-xl font-bold">Giỏ đang trống</p><p className="mt-1 text-cocoa">Khách Yêu xem mẫu bánh hoặc chọn vài chiếc su lẻ nhé.</p><div className="mt-5 flex flex-wrap gap-3"><Link href="/mau-banh" className="btn btn-ink">Xem mẫu bánh</Link><Link href="/menu" className="btn btn-line">Xem menu</Link></div></div>}
            </div>
            {!!items.length && (
              <div className="border-t border-ink/10 px-6 pt-4 pb-6">
                <p className="flex items-baseline justify-between"><span className="font-bold">Tạm tính</span><strong className="font-display text-3xl">{vnd(total(items))}</strong></p>
                <p className="mt-1 text-[.95rem] text-cocoa">Chưa gồm phí giao. Tiệm xác nhận giá trước khi làm.</p>
                <Link href="/dat-banh" onClick={() => setOpenAt(null)} className="btn btn-ink mt-4 w-full">Điền thông tin nhận bánh <Arrow className="size-5" /></Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
