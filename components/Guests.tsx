'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { forGuests, vnd } from '@/lib/pricing';
import { puffImg } from '@/lib/puffs';
import { Arrow } from './icons';

// xếp thành khay vuông vắn như ngoài tiệm
const cols: Record<number, number> = { 6: 3, 12: 4, 16: 4, 25: 5, 36: 6, 50: 8 };
const kinds = ['heart-red', 'almond-l', 'choco-white', 'mango-l', 'spiral', 'orange-r', 'face', 'heart-kiwi', 'cheese', 'pink-almond-l', 'choco-almond-r', 'pink-pearl', 'mango-r', 'swirl-red'];

export function Guests() {
  const root = useRef<HTMLElement>(null);
  const [people, setPeople] = useState(12);
  const { count, box, price, need } = forGuests(people);
  const before = useRef(0);

  useGSAP(() => {
    const all = gsap.utils.toArray<HTMLElement>('.gu-puff');
    const from = before.current;
    before.current = count;
    const pop = { scale: 1, y: 0, rotate: 0, duration: 0.55, ease: 'back.out(1.7)', stagger: 0.018, overwrite: true };
    if (!from) gsap.fromTo(all, { scale: 0, y: -60, rotate: -80 }, { ...pop, scrollTrigger: { trigger: '.gu-board', start: 'top 80%', once: true } });
    else {
      gsap.fromTo(all.slice(0, from), { scale: count > from ? 1.25 : 0.7 }, { ...pop, stagger: 0.008 });
      gsap.fromTo(all.slice(from), { scale: 0, y: -60, rotate: -80 }, pop);
    }
    return () => { before.current = 0; };
  }, { dependencies: [count], scope: root });

  return (
    <section ref={root} className="wrap pt-18 md:pt-28">
      <div className="grid overflow-hidden rounded-[2.25rem] bg-butter lg:grid-cols-[1fr_1.15fr]">
        <div className="p-6 py-9 md:p-12 lg:p-14">
          <h2 data-rise className="h-lg max-w-[12ch]">Bao nhiêu su thì đủ tiệc?</h2>
          <p className="mt-4 max-w-[28rem]">Kéo theo số khách. Tiệm tính hai chiếc một người rồi làm tròn lên cỡ bánh gần nhất.</p>
          <label className="mt-8 block">
            <span className="flex items-baseline justify-between"><span className="font-bold">Số người ăn</span><output className="font-display text-[2.6rem] leading-none font-extrabold">{people}</output></span>
            <input type="range" min={3} max={25} value={people} onChange={(e) => setPeople(Number(e.target.value))} className="slider mt-3" style={{ '--v': `${((people - 3) / 22) * 100}%` } as React.CSSProperties} />
          </label>
          <dl className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-card bg-white p-4 md:p-5"><dt className="text-cocoa">Nên đặt</dt><dd className="font-display text-[1.5rem] leading-tight font-extrabold sm:text-[1.9rem] md:text-[2.3rem]">{count} su</dd></div>
            <div className="rounded-card bg-white p-4 md:p-5"><dt className="text-cocoa">Khoảng</dt><dd className="font-display text-[1.5rem] leading-tight font-extrabold text-berry sm:text-[1.9rem] md:text-[2.3rem]">{vnd(price)}</dd></div>
          </dl>
          <p className="mt-4">{count > need ? `Dư khoảng ${count - need} chiếc cho ai muốn ăn thêm.` : 'Vừa đủ mỗi người hai chiếc.'}</p>
          <div className="mt-6 flex flex-wrap gap-3"><Link href={box ? '/mau-banh?dong=hop' : '/mau-banh?dong=su'} className="btn btn-ink">{box ? 'Xem hộp su' : 'Chọn mẫu bánh'} <Arrow className="size-5" /></Link><Link href="/cam-nang/tinh-so-su-theo-so-nguoi" className="btn btn-line">Cách tính kỹ hơn</Link></div>
        </div>
        <div className="gu-board grid content-center bg-[#fff6e0] p-5 md:p-10" aria-hidden="true">
          <div className="mx-auto grid w-full max-w-[34rem] items-center gap-1 md:gap-2" style={{ gridTemplateColumns: `repeat(${cols[count] ?? 8}, minmax(0, 1fr))` }}>
            {Array.from({ length: count }, (_, i) => <span key={i} className="gu-puff grid place-items-center"><Image {...puffImg(kinds[(i * 5 + (i >> 3)) % kinds.length], '110px')} alt="" className="h-auto w-full drop-shadow-[0_6px_5px_rgba(120,70,20,.28)]" /></span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
