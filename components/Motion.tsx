'use client';
import { useRef } from 'react';
import { gsap, SplitText, useScene } from '@/lib/gsap';

// Chuyển động dùng chung, gắn bằng thuộc tính:
// data-rise: tiêu đề nảy lên từng chữ | data-pop: phần tử con nở ra như su trong lò
// data-iris: ảnh mở ra từ hình tròn | data-drift="12": trôi nhẹ theo cuộn
export function Motion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useScene(
    (_, contextSafe) => {
      const play = contextSafe!((el: HTMLElement) => {
        el.style.opacity = '';
        if (el.hasAttribute('data-rise')) {
          const split = SplitText.create(el, { type: 'words' });
          gsap.from(split.words, { yPercent: 70, rotate: 5, opacity: 0, transformOrigin: '0% 100%', duration: 0.85, ease: 'back.out(1.7)', stagger: 0.055 });
        } else {
          gsap.from(el.children, { scale: 0.86, y: 46, opacity: 0, duration: 0.8, ease: 'back.out(1.6)', stagger: 0.09, clearProps: 'transform,opacity' });
        }
      });
      // Chỉ tách chữ và dựng hiệu ứng khi khối vào màn hình, nên lúc mở trang không phải xử lý hết một lượt
      const io = new IntersectionObserver((list) => {
        for (const { isIntersecting, boundingClientRect: r, target } of list) {
          const el = target as HTMLElement;
          if (isIntersecting) { io.unobserve(el); play(el); }
          else if (r.top > 0) el.style.opacity = '0';
          else io.unobserve(el);
        }
      }, { rootMargin: '0px 0px -13% 0px' });
      const waiting = gsap.utils.toArray<HTMLElement>('[data-rise], [data-pop]');
      waiting.forEach((el) => io.observe(el));

      gsap.utils.toArray<HTMLElement>('[data-iris]').forEach((el) => {
        gsap.fromTo(el, { clipPath: 'circle(18% at 50% 50%)' }, {
          clipPath: 'circle(76% at 50% 50%)', ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 45%', scrub: 0.6 },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((el) => {
        const d = Number(el.dataset.drift) || 10;
        gsap.fromTo(el, { yPercent: d }, { yPercent: -d, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      return () => { io.disconnect(); waiting.forEach((el) => { el.style.opacity = ''; }); };
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
