import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

// Hiệu ứng luôn chạy theo yêu cầu, kể cả khi trình duyệt bật giảm chuyển động.
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

// Hàng đợi: dựng hiệu ứng từng phần một, giữa hai phần trình duyệt kịp nhận thao tác của khách.
// Dựng xong hết thì đo lại vị trí cuộn một lần.
const queue: (() => void)[] = [];
let busy = false;
const next = () => {
  const job = queue.shift();
  if (!job) { busy = false; ScrollTrigger.refresh(); return; }
  job();
  window.setTimeout(next, 0);
};

type Setup = NonNullable<Parameters<typeof useGSAP>[0]>;

// Giống useGSAP, dành cho phần nằm dưới màn hình đầu tiên nên không cần dựng ngay
export function useScene(setup: Extract<Setup, (...a: never[]) => unknown>, config: { scope: React.RefObject<HTMLElement | null> }) {
  useGSAP((context, contextSafe) => {
    const job = contextSafe!(() => setup(context, contextSafe));
    queue.push(job);
    if (!busy) { busy = true; window.setTimeout(next, 0); }
    return () => { const i = queue.indexOf(job); if (i >= 0) queue.splice(i, 1); };
  }, config);
}

export { gsap, useGSAP, ScrollTrigger, SplitText };
