'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

export function CountUp({ to }: { to: number }) {
  const el = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.4, ease: 'power3.out', onUpdate: () => { if (el.current) el.current.textContent = String(Math.round(o.v)); }, scrollTrigger: { trigger: el.current, start: 'top 90%', once: true } });
  });
  return <span ref={el} className="tabular-nums">{to}</span>;
}
