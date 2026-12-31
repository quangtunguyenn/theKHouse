'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useRef } from 'react';
import { cakes, lines, occasions, type Line, type Occasion } from '@/lib/cakes';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { fromPrice, vnd } from '@/lib/pricing';
import { Pic } from './Pic';

export function Catalogue() {
  const root = useRef<HTMLDivElement>(null);
  const params = useSearchParams();
  const router = useRouter();
  const line = params.get('dong');
  const occ = params.get('dip');
  const set = (key: 'dong' | 'dip' | 'gia', value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    router.replace(next.size ? `/mau-banh?${next}` : '/mau-banh', { scroll: false });
  };
  const sort = params.get('gia');
  const found = cakes.filter((c) => (!line || c.line === line) && (!occ || c.for.includes(occ as Occasion)));
  const list = sort === 'tang' || sort === 'giam' ? [...found].sort((a, b) => (fromPrice(a) - fromPrice(b)) * (sort === 'tang' ? 1 : -1)) : found;

  useGSAP(
    () => {
      gsap.set('.cake-card', { opacity: 0, y: 40, scale: 0.94 });
      ScrollTrigger.batch('.cake-card', {
        start: 'top 96%', once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: 'back.out(1.5)', stagger: 0.06, clearProps: 'transform,opacity' }),
      });
      ScrollTrigger.refresh();
    },
    { dependencies: [line, occ, sort], scope: root, revertOnUpdate: true },
  );

  const chip = (on: boolean) => `min-h-11 shrink-0 rounded-full px-4 font-bold whitespace-nowrap transition-colors md:px-5 ${on ? 'bg-ink text-white' : 'bg-blush hover:bg-pink'}`;
  return (
    <div ref={root} className="wrap pt-16 md:pt-24">
      <div className="space-y-4">
        <div role="group" aria-label="Lọc theo dòng bánh" className="no-bar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          <button type="button" className={chip(!line)} aria-pressed={!line} onClick={() => set('dong', null)}>Tất cả dòng bánh</button>
          {(Object.keys(lines) as Line[]).map((k) => <button key={k} type="button" className={chip(line === k)} aria-pressed={line === k} onClick={() => set('dong', line === k ? null : k)}>{lines[k]}</button>)}
        </div>
        <div role="group" aria-label="Lọc theo dịp" className="no-bar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          <button type="button" className={chip(!occ)} aria-pressed={!occ} onClick={() => set('dip', null)}>Mọi dịp</button>
          {(Object.keys(occasions) as Occasion[]).map((k) => <button key={k} type="button" className={chip(occ === k)} aria-pressed={occ === k} onClick={() => set('dip', occ === k ? null : k)}>{occasions[k]}</button>)}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-cocoa" aria-live="polite">{list.length} mẫu{list.length ? ', mẫu nào cũng đổi được màu, vị và lời nhắn' : ''}</p>
        <label className="flex items-center gap-3 font-bold whitespace-nowrap">Sắp xếp<select value={sort ?? ''} onChange={(e) => set('gia', e.target.value || null)} className="field !min-h-11 !w-auto !rounded-full !py-1.5"><option value="">Tiệm gợi ý</option><option value="tang">Giá thấp trước</option><option value="giam">Giá cao trước</option></select></label>
      </div>
      {list.length ? (
        <div className="mt-6 columns-2 gap-3 sm:gap-5 md:columns-3 xl:columns-4">
          {list.map((c, i) => (
            <Link key={c.slug} href={`/mau-banh/${c.slug}`} className="cake-card group mb-6 block break-inside-avoid md:mb-8">
              <span className="block overflow-hidden rounded-[1.25rem] md:rounded-card">
                <Pic k={c.slug} alt={c.name} preload={i < 2} sizes="(min-width:1280px) 300px, (min-width:768px) 31vw, 46vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-105" />
              </span>
              <span className="mt-3 block font-display text-[1.1rem] leading-tight font-bold md:text-xl">{c.name}</span>
              <span className="mt-0.5 block text-[.95rem] text-cocoa">{lines[c.line]}</span>
              <span className="mt-0.5 block font-display text-[1.15rem] leading-tight font-bold text-berry md:text-[1.3rem]">Từ {vnd(fromPrice(c))}</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-card bg-cream p-8 md:p-12">
          <p className="h-md font-display font-bold">Chưa có ảnh mẫu cho lựa chọn này</p>
          <p className="mt-2 max-w-[34rem]">Tiệm vẫn làm được theo ý Khách Yêu. Gửi ảnh hoặc ý tưởng, hoặc bỏ bớt bộ lọc để xem thêm mẫu.</p>
          <div className="mt-6 flex flex-wrap gap-3"><Link href="/dat-banh" className="btn btn-ink">Gửi ý tưởng</Link><button type="button" onClick={() => router.replace('/mau-banh', { scroll: false })} className="btn btn-line">Xem lại tất cả</button></div>
        </div>
      )}
    </div>
  );
}
