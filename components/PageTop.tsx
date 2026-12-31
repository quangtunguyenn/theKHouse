import Image from 'next/image';
import { puffImg } from '@/lib/puffs';

// Đầu trang con: nền hồng, vài chiếc su thật rải ở mép phải
export function PageTop({ title, text, puffs = ['heart-red', 'mango-l', 'choco-white'], children }: { title: string; text: string; puffs?: [string, string, string] | string[]; children?: React.ReactNode }) {
  const at = ['right-[3%] top-[5.5rem] w-[4.6rem] lg:right-[24%] lg:top-[9rem] lg:w-36', 'right-[24%] -bottom-3 w-0 lg:right-[13%] lg:bottom-6 lg:w-44', 'right-[-4%] bottom-[-1.6rem] w-24 lg:right-[1%] lg:top-[8rem] lg:bottom-auto lg:w-40'];
  return (
    <section className="scallop-room relative z-10 bg-blush">
      <div className="wrap relative pt-32 pb-12 md:pt-44 md:pb-20">
        {puffs.map((p, i) => (
          <Image key={p} {...puffImg(p, '(min-width:1024px) 176px, 96px')} alt="" loading="eager" data-drift={14 + i * 16} className={`pointer-events-none absolute z-20 h-auto drop-shadow-[0_16px_12px_rgba(120,60,50,.28)] ${at[i]}`} />
        ))}
        <h1 data-rise className="h-xl relative max-w-[13ch] pr-16 lg:pr-0">{title}</h1>
        <p className="relative mt-5 max-w-[36rem] pr-10 text-[1.1rem] md:text-[1.2rem] lg:pr-0">{text}</p>
        {children}
      </div>
      <div className="scallop top-full [--edge:var(--color-blush)]" />
    </section>
  );
}
