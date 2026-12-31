'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '@/lib/gsap';
import { heroPuffs, puffImg } from '@/lib/puffs';
import { Arrow } from './icons';
import { Doily, Panda } from './Panda';

// Hướng bay của từng chiếc su: toả ra từ tâm bánh, thêm chút lệch để không đều tăm tắp
const spread = heroPuffs.map((p, i) => {
  const a = Math.atan2(p.y - 45, p.x - 46) + ((i % 5) - 2) * 0.13;
  return { x: Math.cos(a), y: Math.sin(a), k: 1 + ((i * 7) % 5) * 0.13, r: ((i % 2 ? 1 : -1) * (140 + ((i * 37) % 160))) };
});

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const q = gsap.utils.selector(root);
      const stage = q('.hero-stage')[0] as HTMLElement;
      const inner = q('.hero-puff') as HTMLElement[];
      const outer = q('.hero-orbit') as HTMLElement[];
      const w = () => stage.offsetWidth;

      const split = SplitText.create(q('h1'), { type: 'words' });
      gsap.from(split.words, { yPercent: 80, rotate: 6, opacity: 0, transformOrigin: '0% 100%', duration: 0.9, ease: 'back.out(1.7)', stagger: 0.07, delay: 0.1 });
      gsap.from(q('.hero-copy > *:not(h1)'), { y: 28, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1, delay: 0.55 });

      // Từng chiếc su bay về đúng vị trí của nó trong ảnh thật, rồi ảnh thật hiện lên
      const play = contextSafe!(() => {
        gsap.timeline()
          .from(q('.hero-board'), { scale: 0.7, opacity: 0, transformOrigin: '50% 60%', duration: 0.7, ease: 'back.out(1.5)' })
          .fromTo(inner,
            { opacity: 0, x: (i) => spread[i].x * w() * 0.95 * spread[i].k, y: (i) => spread[i].y * w() * 0.8 * spread[i].k, rotate: (i) => spread[i].r, scale: 1.5 },
            { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, duration: 1, ease: 'back.out(1.15)', stagger: 0.05 }, 0.25)
          .to(q('.hero-cake'), { opacity: 1, duration: 0.35, ease: 'none' }, '-=0.15')
          .fromTo(q('.hero-lift'), { scale: 1 }, { scale: 1.035, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.inOut' }, '<')
          .fromTo(q('.hero-panda'), { yPercent: 75, opacity: 1 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: 'back.out(1.7)', immediateRender: false }, '-=0.1');
      });
      const ready = Promise.all((q('.hero-stage img') as HTMLImageElement[]).map((im) => im.decode().catch(() => undefined)));
      let started = false;
      const start = () => { if (!started) { started = true; play(); } };
      void ready.then(start);
      const wait = window.setTimeout(start, 2600);

      // Cuộn xuống thì bánh tách ra, từng chiếc su rơi về phần sau
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: () => `top+=${window.innerWidth < 1024 ? stage.offsetTop * 0.35 : 40} top`, end: 'bottom top+=8%', scrub: 0.7, invalidateOnRefresh: true } })
        .to(q('.hero-fade'), { opacity: 0, duration: 0.12, ease: 'none' }, 0)
        .to(outer, {
          x: (i) => spread[i].x * w() * 0.55 * spread[i].k,
          y: (i) => (spread[i].y * 0.32 + 0.42) * w() * spread[i].k,
          rotate: (i) => -spread[i].r * 0.8, duration: 1, ease: 'power1.in',
        }, 0.02)
        .to(outer, { opacity: 0, duration: 0.2, ease: 'none' }, 0.64)
        .to(q('.hero-panda-wrap'), { yPercent: -18, duration: 1, ease: 'none' }, 0);

      const rx = gsap.quickTo(q('.hero-tilt'), 'rotationX', { duration: 0.7, ease: 'power3' });
      const ry = gsap.quickTo(q('.hero-tilt'), 'rotationY', { duration: 0.7, ease: 'power3' });
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        ry((e.clientX / window.innerWidth - 0.5) * 9);
        rx((0.5 - e.clientY / window.innerHeight) * 7);
      };
      window.addEventListener('pointermove', move);
      return () => {
        started = true;
        window.clearTimeout(wait);
        window.removeEventListener('pointermove', move);
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} className="scallop-room relative z-10 bg-blush">
      <div className="wrap grid items-center gap-x-6 gap-y-4 pt-28 pb-14 md:pt-36 lg:min-h-[min(100svh,58rem)] lg:grid-cols-[1fr_1.12fr] lg:pt-32 lg:pb-20">
        <div className="hero-copy relative z-20">
          <h1 className="h-xl max-w-[11ch]">Bánh sinh nhật xếp từ su kem</h1>
          <p className="mt-5 max-w-[33rem] text-[1.1rem] md:mt-7 md:text-[1.2rem]">
            Vỏ su dai mềm, nhân kem béo ngậy. Khách Yêu chọn dáng, chọn vị và lời nhắn, Tiệm nướng rồi xếp tay từng chiếc.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
            <Link href="/dat-banh" className="btn btn-ink">Đặt bánh <Arrow className="size-5" /></Link>
            <Link href="/mau-banh" className="btn btn-line">Xem mẫu bánh</Link>
          </div>
        </div>

        <div className="hero-stage relative z-10 mx-auto mt-14 w-full max-w-[30rem] [perspective:1100px] sm:max-w-[36rem] lg:mt-10 lg:max-w-none">
          <Doily className="spin absolute top-1/2 left-1/2 w-[112%] -translate-x-1/2 -translate-y-[54%] text-white" />
          <div className="hero-tilt relative aspect-[1085/940] [transform-style:preserve-3d]">
            <div className="hero-panda-wrap absolute top-[-15%] left-[31%] w-[38%]"><div className="hero-panda"><Panda className="sway block w-full" /></div></div>
            <div className="hero-lift absolute inset-0">
              <svg viewBox="0 0 1085 940" className="hero-board absolute inset-0 size-full drop-shadow-[0_26px_26px_rgba(140,60,80,.25)]" aria-hidden="true">
                <path d="M155 133 942 128 1059 912 44 903Z" fill="#f3effa" /><path d="M44 903 1059 912 1059 921 44 912Z" fill="#d9d1e4" />
              </svg>
              {heroPuffs.map((p) => (
                <div key={p.n} className="hero-orbit absolute" style={{ left: `${p.x - p.w / 2}%`, top: `${p.y}%`, width: `${p.w}%` }}>
                  <Image {...puffImg(p.n, `(min-width:1024px) ${Math.ceil(p.w * 0.5)}vw, ${Math.ceil(p.w * 0.92)}vw`)} alt="" loading="eager" className="hero-puff block h-auto w-full" style={{ marginTop: `${-50 / p.ar}%` }} />
                </div>
              ))}
              <div className="hero-fade absolute inset-0">
                <Image src="/images/cut/vong-su.webp" width={1085} height={940} loading="eager" sizes="(min-width:1024px) 50vw, 92vw" quality={88} className="hero-cake absolute inset-0 size-full"
                  alt="Vòng bánh sinh nhật xếp từ hơn hai mươi chiếc su kem nhiều vị, ở giữa là tấm socola trắng viết lời chúc" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scallop top-full [--edge:var(--color-blush)]" />
    </section>
  );
}
