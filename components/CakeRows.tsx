'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { gsap, useScene } from '@/lib/gsap';
import { cake, type Cake } from '@/lib/cakes';
import { img, type ImageKey } from '@/lib/images';
import { Pic } from './Pic';
import { Arrow } from './icons';

const rowA = ['vong-su-dau-tay', 'giay-gao-hoa-hong-buom', 'dan-su-heo-vang', 'giay-gao-hong-do', 'khay-su-trai-cay', 'bo-hoa-su-dau-kiwi', 'banh-no-hong-ngoc-trai'];
const rowB = ['ngoi-nha-su-socola', 'giay-gao-mau-don', 'so-tuoi-su-ho-con', 'khay-o-trai-cay-gau', 'giay-gao-hoa-tuoi', 'hop-tim-su-hoa', 'vong-su-tiec-cong-ty'];
// hàng ảnh cao cố định, nên bề rộng tính theo tỉ lệ từng ảnh
const wide = (k: ImageKey) => { const r = img(k).w / img(k).h; return `(min-width:768px) ${Math.round(384 * r)}px, ${Math.round(280 * r)}px`; };
const get = (s: string[]) => s.map((x) => cake(x)).filter((x): x is Cake => !!x);

function Row({ items, className }: { items: Cake[]; className: string }) {
  return (
    <div className={`${className} flex w-max gap-4 px-5 md:gap-6`}>
      {items.map((c) => (
        <Link key={c.slug} href={`/mau-banh/${c.slug}`} className="group block shrink-0">
          <span className="block overflow-hidden rounded-card">
            <Pic k={c.slug} alt={c.name} sizes={wide(c.slug)} className="h-[17.5rem] w-auto max-w-none transition-transform duration-700 group-hover:scale-[1.04] md:h-[24rem]" />
          </span>
          <span className="mt-3 block font-display text-lg font-bold md:text-xl">{c.name}</span>
        </Link>
      ))}
    </div>
  );
}

export function CakeRows() {
  const root = useRef<HTMLElement>(null);
  useScene(
    () => {
      const st = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true };
      // lấy phần tử qua ref: hàm này còn chạy lại khi khối khác gọi ScrollTrigger.refresh(), lúc đó selector của GSAP nằm trong phạm vi khối kia
      const over = (s: string) => (root.current?.querySelector(s)?.scrollWidth ?? window.innerWidth) - window.innerWidth;
      gsap.fromTo('.row-a', { x: 0 }, { x: () => -over('.row-a'), ease: 'none', scrollTrigger: st });
      gsap.fromTo('.row-b', { x: () => -over('.row-b') }, { x: 0, ease: 'none', scrollTrigger: st });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="relative overflow-hidden bg-butter pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <h2 data-rise className="h-lg max-w-[16ch]">Bánh thật, vừa rời Tiệm</h2>
        <Link href="/mau-banh" className="btn btn-ink">Xem tất cả mẫu <Arrow className="size-5" /></Link>
      </div>
      <Row items={get(rowA)} className="row-a mt-10 md:mt-14" />
      <Row items={get(rowB)} className="row-b mt-8 md:mt-10" />
      <div className="scallop bottom-0 rotate-180 [--edge:var(--color-milk)]" />
    </section>
  );
}
