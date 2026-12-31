'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { ScrollTrigger } from '@/lib/gsap';

export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const path = usePathname();

  useEffect(() => {
    // autoRaf: vòng lặp chỉ chạy lúc đang cuộn, đứng yên thì nghỉ để máy khách mát và đỡ tốn pin
    const l = new Lenis({ lerp: 0.11, anchors: { offset: -90 }, autoRaf: true, respectReducedMotion: false });
    lenis.current = l;
    l.on('scroll', ScrollTrigger.update);
    return () => {
      l.destroy();
      lenis.current = null;
    };
  }, []);

  useEffect(() => {
    if (!window.location.hash) lenis.current?.scrollTo(0, { immediate: true, force: true });
  }, [path]);

  return null;
}
