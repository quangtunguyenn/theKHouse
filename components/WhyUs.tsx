'use client';
import { useRef } from 'react';
import { gsap, useScene } from '@/lib/gsap';
import { Eye, Milk, Oven, Pencil, Puff, Tag } from './icons';
import { Panda } from './Panda';

const reasons = [
  { Icon: Puff, title: 'Vỏ su công nghệ Singapore', text: 'Nướng vàng đều, dai mềm chứ không giòn vụn, ôm được nhiều kem bên trong.' },
  { Icon: Milk, title: 'Bơ sữa Úc và New Zealand', text: 'Kem béo mà nhẹ, ăn chiếc thứ hai vẫn không thấy ngấy.' },
  { Icon: Oven, title: 'Có khách mới nướng', text: 'Bánh vào lò khi có người đặt hoặc ghé mua, không nướng sẵn để qua ngày.' },
  { Icon: Pencil, title: 'Khách Yêu là người thiết kế', text: 'Chọn dáng, vị, màu, lời nhắn. Gửi ảnh tham khảo cũng được.' },
  { Icon: Tag, title: 'Giá có sẵn, chốt rồi mới làm', text: 'Web ghi giá từng cỡ. Có thay đổi gì, Tiệm báo trước và chờ Khách Yêu đồng ý.' },
  { Icon: Eye, title: 'Làm bánh ngay tại quầy', text: 'Ghé Tiệm là nhìn thấy thợ bắt kem, gắn trái cây và viết chữ lên bánh.' },
];

const ink = { stroke: '#1a1311', strokeWidth: 7, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const swirl = [[52, 34], [100, 24], [152, 20], [204, 24], [254, 34]] as const;

/* Năm lớp của một chiếc su, vẽ cùng nét với gấu trúc trên logo */
const layers = [
  { name: 'Lớp phủ', side: 'r', svg: (
    <svg viewBox="0 0 310 122" aria-hidden="true"><path {...ink} fill="#ffb3c6" d="M34 74C34 28 94 6 155 6S276 28 276 74C278 98 254 100 246 84 240 108 214 110 206 88 198 116 164 116 156 90 148 110 122 110 114 88 106 106 82 104 74 86 64 102 32 100 34 74Z" />
      <path d="M66 48C80 34 104 27 126 25" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".85" />
      <g strokeWidth="8" strokeLinecap="round"><path stroke="#ffdf94" d="M98 56l12 7" /><path stroke="#fff" d="M146 44l4 13" /><path stroke="#8cc26b" d="M186 58l12-6" /><path stroke="#c22a58" d="M220 48l9 10" /><path stroke="#c22a58" d="M124 74l12-4" /><path stroke="#ffdf94" d="M172 78l10 6" /><path stroke="#fff" d="M242 68l8-7" /></g></svg>) },
  { name: 'Vỏ su', side: 'l', svg: (
    <svg viewBox="0 0 310 126" aria-hidden="true"><path {...ink} fill="#eeb05a" d="M14 92C-2 44 44 34 66 24 88 6 124 12 146 8 184 0 208 14 236 24 276 34 310 48 296 92 290 114 260 116 240 106 216 122 190 118 166 108 142 122 110 120 86 107 62 118 22 116 14 92Z" />
      <path d="M40 72C46 56 62 48 78 44M112 34C126 28 142 27 156 28" fill="none" stroke="#ffd896" strokeWidth="9" strokeLinecap="round" /><g fill="none" stroke="#b9772a" strokeWidth="6" strokeLinecap="round"><path d="M196 40c10 2 18 8 22 16M100 78c12-6 24-6 34-2M240 74c10 0 18 4 24 10" /></g></svg>) },
  { name: 'Kem tươi', side: 'r', svg: (
    <svg viewBox="0 0 306 84" aria-hidden="true"><g {...ink} fill="#fffaf0">{swirl.map(([x, y]) => <ellipse key={x} cx={x} cy={y + 16} rx="44" ry="30" />)}</g><g fill="#fffaf0">{swirl.map(([x, y]) => <ellipse key={x} cx={x} cy={y + 16} rx="42" ry="27" />)}</g><g fill="none" stroke="#eadbc4" strokeWidth="6" strokeLinecap="round">{swirl.map(([x, y]) => <path key={x} d={`M${x - 20} ${y + 22}c10 12 30 10 36-4`} />)}</g></svg>) },
  { name: 'Nhân mứt', side: 'l', svg: (
    <svg viewBox="0 0 290 76" aria-hidden="true"><path {...ink} fill="#d8315f" d="M20 34C22 10 78 6 145 6S268 10 270 34C272 54 250 56 238 48 230 74 206 74 200 52 178 60 128 60 104 52 98 70 74 68 68 50 50 58 18 54 20 34Z" /><path d="M52 28C72 21 100 19 124 19" fill="none" stroke="#ff9db4" strokeWidth="8" strokeLinecap="round" /></svg>) },
  { name: 'Đế su', side: 'r', svg: (
    <svg viewBox="0 0 310 92" aria-hidden="true"><path {...ink} fill="#e29c45" d="M12 24C10 62 74 86 155 86S300 62 298 24Z" /><ellipse {...ink} cx="155" cy="24" rx="143" ry="18" fill="#ffe0a6" /><path d="M46 54c14 10 34 17 54 20" fill="none" stroke="#ffd08a" strokeWidth="8" strokeLinecap="round" /></svg>) },
] as const;
// vị trí khép (thành một chiếc su) và vị trí mở, tính theo % chiều cao khung
const shut = [40, 45.5, 55, 57, 59.5];
const wide = [0, 14.5, 32, 44.5, 57];

// top, bottom: màu của khối liền trước và liền sau để viền kem nối đúng màu
export function WhyUs({ top, bottom = '[--edge:var(--color-milk)]' }: { top?: string; bottom?: string }) {
  const root = useRef<HTMLElement>(null);
  useScene(
    () => {
      // điện thoại: tách lớp ngay khi vừa ló lên, để không có khoảng trống giữa tiêu đề và chiếc su
      const phone = window.innerWidth < 1024;
      const st = { trigger: '.why-puff', start: phone ? 'top 100%' : 'top 78%', end: phone ? 'top 42%' : 'top 14%', scrub: 0.6 };
      gsap.utils.toArray<HTMLElement>('.why-layer').forEach((el, i) => {
        gsap.fromTo(el, { y: () => ((shut[i] - wide[i]) / 100) * el.parentElement!.offsetHeight, rotate: 0 }, { y: 0, rotate: i % 2 ? 2 : -2, ease: 'power1.inOut', scrollTrigger: { ...st, invalidateOnRefresh: true } });
      });
      gsap.fromTo('.why-name', { opacity: 0, x: (_, el: HTMLElement) => (el.dataset.side === 'l' ? 30 : -30) }, { opacity: 1, x: 0, stagger: 0.12, ease: 'power2.out', scrollTrigger: { ...st, start: phone ? 'top 70%' : 'top 45%' } });
    },
    { scope: root },
  );
  const Item = ({ Icon, title, text }: (typeof reasons)[number]) => (
    <li className="rounded-card bg-white p-5 md:p-7">
      <span className="grid size-14 place-items-center rounded-full bg-butter"><Icon className="size-7" /></span>
      <h3 className="mt-4 text-[1.35rem] leading-tight font-bold md:text-[1.55rem]">{title}</h3>
      <p className="mt-1.5 text-cocoa">{text}</p>
    </li>
  );
  return (
    <section ref={root} className={`sec-in-bottom relative bg-blush ${top ? 'sec-in-top' : 'sec-top'}`}>
      <div className="wrap">
        <div className="text-center">
          <h2 data-rise className="h-lg mx-auto max-w-[17ch]">Vì sao Khách Yêu chọn The K House</h2>
          <p className="mx-auto mt-4 max-w-[34rem] text-[1.1rem]">Mở một chiếc su ra là thấy. Cuộn xuống để xem từng lớp.</p>
        </div>
        <div className="mt-10 grid items-center gap-5 md:mt-12 lg:grid-cols-[1fr_minmax(20rem,1.05fr)_1fr] lg:gap-8">
          <ul data-pop className="order-2 grid gap-4 sm:grid-cols-3 lg:order-none lg:grid-cols-1">{reasons.slice(0, 3).map((r) => <Item key={r.title} {...r} />)}</ul>
          <div className="why-puff relative mx-auto aspect-[10/15] w-full max-w-[26rem]" role="img" aria-label="Hình vẽ gấu trúc đội một chiếc su kem tách thành năm lớp: lớp phủ, vỏ su, kem tươi, nhân mứt và đế su">
            <div className="why-panda absolute inset-x-[16%] bottom-0"><Panda className="sway w-full [--sway:1.6deg] [transform-origin:50%_100%]" /></div>
            {layers.map((l, i) => (
              <div key={l.name} className="why-layer absolute left-[22%] w-[56%] sm:left-[19%] sm:w-[62%]" style={{ top: `${wide[i]}%`, zIndex: 10 - i }}>
                {l.svg}
                <span data-side={l.side} className={`why-name absolute top-1/2 -translate-y-1/2 font-display text-[.98rem] leading-tight font-bold whitespace-nowrap md:text-lg ${l.side === 'l' ? 'right-full mr-2.5 text-right' : 'left-full ml-2.5'}`}>{l.name}</span>
              </div>
            ))}
          </div>
          <ul data-pop className="order-3 grid gap-4 sm:grid-cols-3 lg:order-none lg:grid-cols-1">{reasons.slice(3).map((r) => <Item key={r.title} {...r} />)}</ul>
        </div>
      </div>
      {top && <div className={`scallop top-0 ${top}`} />}
      <div className={`scallop bottom-0 rotate-180 ${bottom}`} />
    </section>
  );
}
