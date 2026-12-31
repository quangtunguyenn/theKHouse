'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { cake, type Cake } from '@/lib/cakes';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { sizesOf, type Size } from '@/lib/pricing';
import { PriceCard } from './PriceCard';
import { Arrow } from './icons';

const tiers: { id: string; label: string; text: string; picks: [string, string][] }[] = [
  { id: '300', label: 'Dưới 400.000đ', text: 'Vừa cho bốn tới tám người, hoặc một hộp quà nhỏ.', picks: [['vong-su-dau-tay', 's'], ['o-trai-cay-ky-niem', '9'], ['hop-su-halloween-4', '4'], ['vong-su-pastel', 's']] },
  { id: '500', label: 'Khoảng 500.000đ', text: 'Cỡ được chọn cho sinh nhật tại nhà, khoảng mười người.', picks: [['so-tuoi-su-ho-con', 'm'], ['banh-lich-dot-chay', '14'], ['giay-gao-me-yeu', '14'], ['dan-su-heo-vang', 'm']] },
  { id: '700', label: 'Khoảng 700.000đ', text: 'Bánh lớn hơn, nhiều chi tiết vẽ tay hoặc hoa giấy gạo.', picks: [['ngoi-nha-sweet-home', 'm'], ['giay-gao-hong-do', '16'], ['bo-hoa-su-do', 'm'], ['banh-no-hong-ngoc-trai', '16']] },
  { id: '1000', label: 'Từ 950.000đ', text: 'Cho tiệc hai mươi người trở lên, lớp học và công ty.', picks: [['khay-su-noel', 'xl'], ['bo-hoa-su-do', 'l'], ['khay-su-halloween-rip', 'xl'], ['su-san-pickleball', 'xl']] },
];
const pick = ([slug, id]: [string, string]) => {
  const c = cake(slug); const s = c && sizesOf(c).find((x) => x.id === id);
  return c && s ? [{ c, s }] : [];
};

export function Budget() {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState('500');
  const tier = tiers.find((t) => t.id === on)!;
  const list: { c: Cake; s: Size }[] = tier.picks.flatMap(pick);
  const last = useRef(on);

  useGSAP(() => {
    if (last.current === on) return;
    last.current = on;
    gsap.from('.bud-card', { y: 34, rotate: (i) => (i % 2 ? 2.5 : -2.5), scale: 0.93, opacity: 0, duration: 0.55, ease: 'back.out(1.7)', stagger: 0.06, clearProps: 'transform,opacity' });
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 700);
    return () => window.clearTimeout(id);
  }, { dependencies: [on], scope: root });

  return (
    <section ref={root} className="wrap pt-18 md:pt-28">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 data-rise className="h-lg max-w-[15ch]">Khách Yêu định chi khoảng bao nhiêu?</h2>
        <p className="max-w-[25rem] text-cocoa">Giá đã gồm đế, hộp và chữ viết trên bánh. Trái cây theo mùa có thể làm giá đổi nhẹ, Tiệm báo trước khi làm.</p>
      </div>
      <div role="group" aria-label="Chọn ngân sách" className="no-bar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
        {tiers.map((t) => <button key={t.id} type="button" aria-pressed={on === t.id} onClick={() => setOn(t.id)} className={`min-h-13 shrink-0 rounded-full px-6 font-display text-[1.1rem] font-bold whitespace-nowrap transition-colors md:text-xl ${on === t.id ? 'bg-ink text-white' : 'bg-blush hover:bg-pink'}`}>{t.label}</button>)}
      </div>
      <p className="mt-5 text-[1.1rem]" aria-live="polite">{tier.text}</p>
      <div data-pop className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 lg:grid-cols-4">
        {list.map(({ c, s }) => <div key={`${on}-${c.slug}`} className="bud-card"><PriceCard c={c} size={s} sizes="(min-width:1024px) 24vw, 46vw" /></div>)}
      </div>
      <Link href="/mau-banh" className="btn btn-line mt-9">Xem giá tất cả mẫu <Arrow className="size-5" /></Link>
    </section>
  );
}
