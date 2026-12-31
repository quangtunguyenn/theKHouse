'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { gsap, useScene } from '@/lib/gsap';
import { puffImg } from '@/lib/puffs';
import { site } from '@/lib/site';

gsap.registerPlugin(MotionPathPlugin);

export const orderSteps = [
  { title: 'Chọn mẫu', text: 'Lấy một mẫu có sẵn, tự xếp thử trên web, hoặc gửi ảnh Khách Yêu thích.' },
  { title: 'Điền phiếu', text: 'Ngày giờ nhận, lời nhắn trên bánh, số người ăn và số điện thoại.' },
  { title: 'Chốt giá', text: 'Tiệm nhắn lại qua Zalo, báo giá và xác nhận lịch rồi mới làm bánh.' },
  { title: 'Nhận bánh', text: `Ghé ${site.street} lấy bánh, hoặc nhờ Tiệm giao tận nơi.` },
];

export function Steps({ title = 'Đặt bánh trong bốn bước' }: { title?: string }) {
  const root = useRef<HTMLElement>(null);
  useScene(
    () => {
      const mm = gsap.matchMedia();
      const roll = (path: string, puff: string, start: string, end: string) => {
        const line = gsap.utils.toArray<SVGPathElement>(path)[0];
        const len = line.getTotalLength();
        const st = { trigger: '.steps-body', start, end, scrub: 0.6 };
        gsap.fromTo(line, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: st });
        gsap.fromTo(puff, { rotation: 0 }, { rotation: 1080, ease: 'none', motionPath: { path, align: path, alignOrigin: [0.5, 0.5] }, scrollTrigger: st });
      };
      mm.add('(min-width: 1024px)', () => roll('#duong-ngang', '.puff-ngang', 'top 80%', 'bottom 62%'));
      mm.add('(max-width: 1023px)', () => roll('#duong-doc', '.puff-doc', 'top 70%', 'bottom 60%'));
    },
    { scope: root },
  );
  return (
    <section ref={root} className="wrap pt-18 md:pt-28">
      <h2 data-rise className="h-lg max-w-[16ch]">{title}</h2>
      <div className="steps-body relative mt-10 pl-16 md:mt-14 lg:pt-32 lg:pl-0">
        <svg viewBox="0 0 1200 110" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-28 w-full overflow-visible lg:block" aria-hidden="true">
          <path d="M20 60C120 0 200 0 300 60S500 120 600 60 800 0 900 60 1080 115 1180 50" fill="none" stroke="#f3dfd6" strokeWidth="10" strokeLinecap="round" />
          <path id="duong-ngang" d="M20 60C120 0 200 0 300 60S500 120 600 60 800 0 900 60 1080 115 1180 50" fill="none" stroke="var(--color-choux)" strokeWidth="10" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 40 600" preserveAspectRatio="none" className="absolute inset-y-0 left-1 h-full w-10 overflow-visible lg:hidden" aria-hidden="true">
          <path d="M20 6C44 100 -4 200 20 300S44 500 20 594" fill="none" stroke="#f3dfd6" strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <path id="duong-doc" d="M20 6C44 100 -4 200 20 300S44 500 20 594" fill="none" stroke="var(--color-choux)" strokeWidth="7" strokeLinecap="round" />
        </svg>
        <Image {...puffImg('orange-l', '96px')} alt="" loading="eager" className="puff-ngang absolute top-0 left-0 z-10 hidden h-24 w-auto drop-shadow-[0_10px_8px_rgba(120,70,10,.3)] lg:block" />
        <Image {...puffImg('orange-l', '96px')} alt="" loading="eager" className="puff-doc absolute top-0 left-0 z-10 h-14 w-auto drop-shadow-[0_6px_6px_rgba(120,70,10,.3)] lg:hidden" />
        <ol data-pop className="grid gap-9 lg:grid-cols-4 lg:gap-8">
          {orderSteps.map((s, i) => (
            <li key={s.title}>
              <h3 className="h-md"><span className="text-berry">{i + 1}.</span> {s.title}</h3>
              <p className="mt-2 max-w-[24rem] text-cocoa">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
