'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { puffImg } from '@/lib/puffs';
import { mixes, shapeNames, spots, type Mix, type Shape } from '@/lib/shapes';
import { BOARD, PUFF, vnd } from '@/lib/pricing';
import { Arrow } from './icons';

const POOL = 30;

export function Studio() {
  const root = useRef<HTMLElement>(null);
  const [shape, setShape] = useState<Shape>('tim');
  const [age, setAge] = useState('18');
  const [mix, setMix] = useState<Mix>('tron');
  const [text, setText] = useState('Thương Khách Yêu');
  const layout = useMemo(() => spots(shape, age), [shape, age]);
  const shown = useRef(false);

  const place = (from: 'random' | 'center') =>
    gsap.to(gsap.utils.toArray<HTMLElement>('.st-puff', root.current), {
      left: (i) => `${layout[i]?.x ?? 50}%`,
      top: (i) => `${layout[i]?.y ?? 42}%`,
      width: (i) => `${layout[i]?.s ?? 10}%`,
      scale: (i) => (layout[i] ? 1 : 0),
      rotate: (i) => (layout[i] ? ((i * 47) % 50) - 25 : 180),
      duration: 0.85, ease: 'back.out(1.3)', stagger: { each: 0.014, from }, overwrite: true,
    });

  useGSAP(() => {
    gsap.set('.st-puff', { xPercent: -50, yPercent: -50, scale: 0 });
  }, { scope: root });

  useGSAP(() => {
    if (shown.current) { place('random'); return; }
    ScrollTrigger.create({ trigger: '.st-board', start: 'top 72%', once: true, onEnter: () => { shown.current = true; place('center'); } });
  }, { dependencies: [layout], scope: root });

  useGSAP(() => {
    if (shown.current) gsap.fromTo('.st-puff img', { scale: 0.55 }, { scale: 1, duration: 0.55, ease: 'back.out(2.4)', stagger: { each: 0.012, from: 'random' } });
  }, { dependencies: [mix], scope: root });

  const query = new URLSearchParams({ xep: shape, gia: String(layout.length * PUFF + BOARD), vi: mix, chu: text.trim(), ...(shape === 'so' ? { so: age || '1' } : {}) });
  const chip = (on: boolean) => `min-h-12 rounded-full px-5 font-bold transition-colors ${on ? 'bg-ink text-white' : 'bg-white hover:bg-pink'}`;

  return (
    <section ref={root} className="wrap pt-18 md:pt-28">
      <div className="grid items-center gap-10 rounded-[2.25rem] bg-blush p-5 pt-10 md:p-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:p-16">
        <div>
          <h2 data-rise className="h-lg max-w-[13ch]">Khách Yêu tự xếp thử một chiếc</h2>
          <p className="mt-4 max-w-[30rem]">Chọn dáng và vị, viết lời nhắn. Ưng rồi thì gửi thẳng cho Tiệm, khỏi phải tả dài.</p>

          <fieldset className="mt-8">
            <legend className="mb-3 font-display text-xl font-bold">Dáng bánh</legend>
            <div className="flex flex-wrap items-center gap-2">
              {(Object.keys(shapeNames) as Shape[]).map((s) => <button key={s} type="button" aria-pressed={shape === s} onClick={() => setShape(s)} className={chip(shape === s)}>{shapeNames[s]}</button>)}
              {shape === 'so' && (
                <input value={age} onChange={(e) => setAge(e.target.value.replace(/\D/g, '').slice(0, 2))} inputMode="numeric" aria-label="Số tuổi muốn xếp, tối đa hai chữ số" className="field !min-h-12 !w-20 !rounded-full text-center font-display text-xl font-bold" />
              )}
            </div>
          </fieldset>
          <fieldset className="mt-6">
            <legend className="mb-3 font-display text-xl font-bold">Vị và màu</legend>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(mixes) as Mix[]).map((m) => (
                <button key={m} type="button" aria-pressed={mix === m} onClick={() => setMix(m)} className={`${chip(mix === m)} inline-flex items-center gap-2 !pl-2`}>
                  <Image {...puffImg(mixes[m].puffs[0], '32px')} alt="" className="size-8 object-contain" />{mixes[m].name}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="mt-6 block">
            <span className="mb-3 block font-display text-xl font-bold">Lời nhắn trên bánh</span>
            <input value={text} onChange={(e) => setText(e.target.value)} maxLength={32} className="field" placeholder="Ví dụ: Mừng tuổi mới, Mẹ yêu" />
          </label>
          <Link href={`/dat-banh?${query}`} className="btn btn-ink mt-7">Gửi mẫu này cho Tiệm <Arrow className="size-5" /></Link>
        </div>

        <div>
          <div className="st-board relative aspect-square w-full rounded-[.6rem] bg-[#fbf9ff] shadow-[0_3px_0_#d9d1e4,0_30px_50px_-18px_rgba(150,50,80,.45)]" role="img"
            aria-label={`Bánh su dáng ${shapeNames[shape].toLowerCase()}${shape === 'so' ? ` ${age}` : ''}, ${mixes[mix].name.toLowerCase()}, lời nhắn: ${text}`}>
            {shape === 'hoa' && (
              <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true">
                <g fill="none" stroke="#ff9db4" strokeWidth="4.600" strokeLinecap="round">{[[70, 92], [77, 89], [83, 84], [88, 78], [92, 71]].map(([x, y]) => <path key={x} d={`M58 55Q${(58 + x) / 2 + 3} ${(55 + y) / 2 - 2} ${x} ${y}`} />)}</g>
                <g fill="none" stroke="#ffc2d1" strokeWidth="1.200" strokeLinecap="round">{[[70, 92], [77, 89], [83, 84], [88, 78], [92, 71]].map(([x, y]) => <path key={x} d={`M58 55Q${(58 + x) / 2 + 3} ${(55 + y) / 2 - 2} ${x} ${y}`} />)}</g>
              </svg>
            )}
            {Array.from({ length: POOL }, (_, i) => (
              <div key={i} className="st-puff absolute drop-shadow-[0_5px_4px_rgba(110,60,40,.28)]" style={{ left: '50%', top: '42%', width: '10%', transform: 'scale(0)' }}>
                <Image {...puffImg(mixes[mix].puffs[(i * 5 + (i >> 2)) % mixes[mix].puffs.length], '(min-width:1024px) 90px, 60px')} alt="" className="block h-auto w-full" />
              </div>
            ))}
            <p className={`absolute bottom-[5%] font-icing leading-tight font-bold break-words text-[#c9173f] ${shape === 'hoa' ? 'left-[6%] w-[54%] text-[clamp(1.3rem,5.4vw,2.2rem)] lg:text-[clamp(1.5rem,2.5vw,2.4rem)]' : 'inset-x-[5%] text-center text-[clamp(1.4rem,6vw,2.5rem)] lg:text-[clamp(1.6rem,2.8vw,2.7rem)]'}`}>{text}</p>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-card bg-white px-6 py-4"><p>Khoảng {layout.length} chiếc su,<br className="hidden sm:block" /> đã gồm đế, hộp và chữ viết</p><p className="font-display text-[1.9rem] leading-none font-extrabold text-berry">{vnd(layout.length * PUFF + BOARD)}</p></div>
        </div>
      </div>
    </section>
  );
}
