'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { gsap, useScene } from '@/lib/gsap';
import { Pic } from './Pic';
import { Arrow } from './icons';

// Khung canvas phủ lên ảnh bánh (868 x 773): từ 28% đến 74% ngang, từ -8% đến 52% dọc
const W = 400, H = 464, CX = 201, CY = 326, RX = 133, RY = 112;
const secrets = [
  { id: 'cuoi', chip: 'Cầu hôn', lines: ['Cưới', 'anh nhé?'] },
  { id: 'sn', chip: 'Sinh nhật', lines: ['Tuổi mới', 'rực rỡ!'] },
  { id: 'be', chip: 'Báo tin vui', lines: ['Mình sắp', 'có em bé!'] },
];
const steps = ['Mặt bánh phủ một tấm giấy in hình', 'Châm lửa ở mép, giấy cháy lan dần', 'Lời nhắn giấu bên dưới hiện ra'];

function noise(w: number, h: number) {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const out = new Float32Array(w * h);
  for (const [cell, amp] of [[46, 0.55], [18, 0.3], [6, 0.15]] as const) {
    const gw = Math.ceil(w / cell) + 2;
    const g = Float32Array.from({ length: gw * (Math.ceil(h / cell) + 2) }, rnd);
    for (let y = 0; y < h; y++) {
      const gy = Math.floor(y / cell), fy = (y % cell) / cell, sy = fy * fy * (3 - 2 * fy);
      for (let x = 0; x < w; x++) {
        const gx = Math.floor(x / cell), fx = (x % cell) / cell, sx = fx * fx * (3 - 2 * fx), i = gy * gw + gx;
        out[y * w + x] += amp * ((g[i] * (1 - sx) + g[i + 1] * sx) * (1 - sy) + (g[i + gw] * (1 - sx) + g[i + gw + 1] * sx) * sy);
      }
    }
  }
  return out;
}

type Spark = { x: number; y: number; vx: number; vy: number; life: number; size: number };

export function BurnCake() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const progress = useRef(0);
  const redraw = useRef<(id: string) => void>(() => undefined);
  const chosen = useRef('cuoi');
  const [secret, setSecret] = useState('cuoi');

  // Tính thứ tự cháy của 47.000 điểm ảnh khá nặng, nên chờ khách cuộn gần tới mới làm
  const setup = () => {
    const ctx = canvas.current?.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const n = noise(W, H);
    // Thứ tự cháy của từng điểm ảnh, bắt đầu từ mép dưới bên phải
    const px: { i: number; v: number; a: number }[] = [];
    for (let y = CY - RY; y <= CY + RY; y++) for (let x = CX - RX; x <= CX + RX; x++) {
      const r = Math.hypot((x - CX) / RX, (y - CY) / RY);
      if (r > 1) continue;
      const d = Math.hypot((x - CX) / RX - 0.68, (y - CY) / RY - 0.62) / 1.93;
      px.push({ i: y * W + x, v: d * 0.74 + n[y * W + x] * 0.26, a: Math.min(1, (1 - r) * 16) });
    }
    px.sort((a, b) => a.v - b.v);
    const lo = px[0].v, span = px[px.length - 1].v - lo;
    px.forEach((p) => { p.v = (p.v - lo) / span; });

    const under = document.createElement('canvas');
    under.width = W; under.height = H;
    let base: Uint8ClampedArray = new Uint8ClampedArray(W * H * 4);
    const paint = (id: string) => {
      const c = under.getContext('2d', { willReadFrequently: true })!;
      const s = secrets.find((x) => x.id === id)!;
      const g = c.createRadialGradient(CX, CY - 30, 10, CX, CY, RX * 1.1);
      g.addColorStop(0, '#fff6f2'); g.addColorStop(1, '#ffd3dd');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      const family = getComputedStyle(document.body).getPropertyValue('--font-dancing') || 'cursive';
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#b3123f';
      c.font = `700 54px ${family}`;
      s.lines.forEach((t, k) => c.fillText(t, CX, CY - 30 + k * 56, RX * 1.75));
      base = c.getImageData(0, 0, W, H).data;
      dirty = true;
    };

    const out = ctx.createImageData(W, H);
    const flame = document.createElement('canvas');
    flame.width = flame.height = 64;
    const f = flame.getContext('2d')!;
    const fg = f.createRadialGradient(32, 32, 0, 32, 32, 32);
    fg.addColorStop(0, 'rgba(255,240,170,.95)'); fg.addColorStop(0.3, 'rgba(255,170,40,.6)'); fg.addColorStop(0.7, 'rgba(240,70,10,.18)'); fg.addColorStop(1, 'rgba(240,60,0,0)');
    f.fillStyle = fg; f.fillRect(0, 0, 64, 64);

    let dirty = true, last = -1;
    const sparks: Spark[] = [];
    const find = (v: number) => { let a = 0, b = px.length; while (a < b) { const m = (a + b) >> 1; if (px[m].v < v) a = m + 1; else b = m; } return a; };

    const frame = () => {
      const t = progress.current * 1.14 - 0.06;
      const lit = t > 0 && t < 1.02;
      if (t === last && !dirty && !lit && !sparks.length) return;
      if (t !== last || dirty) {
        const d = out.data;
        for (const { i, v, a } of px) {
          const k = i * 4, e = t - v;
          let r = 0, g = 0, b = 0, al = 0;
          if (e > 0.05) { r = base[k]; g = base[k + 1]; b = base[k + 2]; al = a; }
          else if (e > 0.02) { const m = (e - 0.02) / 0.03; r = 30 + (base[k] - 30) * m; g = 15 + (base[k + 1] - 15) * m; b = 10 + (base[k + 2] - 10) * m; al = a; }
          else if (e > 0) { const m = e / 0.02; r = 255; g = 200 - 130 * m; b = 70 - 60 * m; al = a; }
          else if (e > -0.06) { const m = 1 + e / 0.06; r = 70; g = 32; b = 10; al = a * m * m * 0.88; }
          d[k] = r; d[k + 1] = g; d[k + 2] = b; d[k + 3] = al * 255;
        }
        last = t; dirty = false;
      }
      ctx.putImageData(out, 0, 0);
      if (lit) {
        const a = find(t - 0.012), b = Math.max(a + 1, find(t + 0.006));
        for (let q = 0; q < 7 && sparks.length < 220; q++) {
          const p = px[Math.min(px.length - 1, a + Math.floor(Math.random() * (b - a)))];
          if (p) sparks.push({ x: p.i % W, y: Math.floor(p.i / W), vx: (Math.random() - 0.5) * 0.7, vy: -0.9 - Math.random() * 1.5, life: 1, size: 13 + Math.random() * 20 });
        }
      }
      ctx.globalCompositeOperation = 'lighter';
      for (let q = sparks.length - 1; q >= 0; q--) {
        const s = sparks[q];
        s.x += s.vx + Math.sin(s.y * 0.09 + q) * 0.35; s.y += s.vy; s.life -= 0.034;
        if (s.life <= 0) { sparks.splice(q, 1); continue; }
        const z = s.size * (0.35 + s.life * 0.85);
        ctx.globalAlpha = s.life;
        ctx.drawImage(flame, s.x - z / 2, s.y - z * 0.85, z, z * 1.5);
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    };

    paint(chosen.current);
    void document.fonts.load(`700 54px ${getComputedStyle(document.body).getPropertyValue('--font-dancing')}`, 'Cưới').then(() => paint(chosen.current)).catch(() => undefined);
    redraw.current = paint;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) gsap.ticker.add(frame); else gsap.ticker.remove(frame); });
    io.observe(canvas.current!);
    return () => { gsap.ticker.remove(frame); io.disconnect(); };
  };

  useEffect(() => {
    let stop: (() => void) | undefined;
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); stop = setup(); } }, { rootMargin: '120% 0px' });
    near.observe(root.current!);
    return () => { near.disconnect(); stop?.(); };
  }, []);

  useScene(
    () => {
      const items = gsap.utils.toArray<HTMLElement>('[data-step]');
      gsap.set(items, { opacity: (i) => (i ? 0.55 : 1) });
      let now = 0;
      const show = (i: number) => {
        if (i === now) return;
        now = i;
        gsap.to(items, { opacity: (k) => (k === i ? 1 : 0.55), x: (k) => (k === i ? 8 : 0), duration: 0.35, overwrite: true });
      };
      const tl = gsap.timeline({
        scrollTrigger: { trigger: '.burn-track', start: 'top top', end: () => `+=${window.innerHeight * 1.7}`, scrub: 0.5, invalidateOnRefresh: true },
        onUpdate: () => {
          const p = progress.current;
          show(p < 0.06 ? 0 : p < 0.82 ? 1 : 2);
        },
      });
      tl.fromTo('.burn-cake', { scale: 0.9 }, { scale: 1.04, duration: 1.25, ease: 'none' }, 0)
        .to(progress, { current: 1, duration: 1, ease: 'none' }, 0.1)
        .fromTo('.burn-glow', { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'none' }, 0.12)
        .to('.burn-glow', { opacity: 0.25, duration: 0.25, ease: 'none' }, 1);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="sec-out relative bg-ink pb-[calc(var(--r)+1.75rem)] text-white">
      <div className="scallop top-0 [--edge:var(--color-milk)]" />
      {/* giữ khối đứng yên bằng sticky, đoạn trống bên dưới là quãng cuộn để bánh cháy */}
      <div className="burn-track">
      <div className="sticky top-0 overflow-hidden">
        <div className="burn-glow pointer-events-none absolute top-1/2 left-1/2 h-[90vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(255,130,30,.34),transparent)] lg:left-[68%]" />
        <div className="wrap relative grid min-h-svh content-center items-center gap-x-10 gap-y-4 pt-24 pb-6 lg:grid-cols-[1fr_1.25fr] lg:pt-28">
          <div className="lg:self-end">
            <h2 data-rise className="h-lg max-w-[13ch]">Châm lửa để đọc lời nhắn</h2>
            <ol className="mt-4 space-y-1 md:mt-8 md:space-y-4">
              {steps.map((s) => <li key={s} data-step className="font-display text-[1.05rem] leading-snug font-semibold md:text-2xl">{s}</li>)}
            </ol>
          </div>
          <div className="burn-cake relative mx-auto w-[min(100%,54svh)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:w-[min(100%,84svh)]">
            <Pic k="cut-dot-chay" alt="Bánh kem in lịch tháng giữa vòng su kem, dùng để minh hoạ hiệu ứng đốt cháy" sizes="(min-width:1024px) 46vw, 92vw" className="h-auto w-full" />
            <canvas ref={canvas} width={W} height={H} aria-hidden="true" className="absolute top-[-8%] left-[28%] h-[60%] w-[46%]" />
          </div>
          <div className="lg:col-start-1 lg:row-start-2 lg:mt-4 lg:self-start">
            <p className="font-bold" id="chon-loi-nhan">Thử giấu một lời nhắn khác</p>
            <div role="group" aria-labelledby="chon-loi-nhan" className="mt-2.5 flex flex-wrap gap-2 pr-14 lg:pr-0">
              {secrets.map((s) => (
                <button key={s.id} type="button" aria-pressed={secret === s.id} onClick={() => { setSecret(s.id); chosen.current = s.id; redraw.current(s.id); }}
                  className={`min-h-11 rounded-full px-5 font-bold transition-colors ${secret === s.id ? 'bg-butter text-ink' : 'bg-white/12 hover:bg-white/25'}`}>{s.chip}</button>
              ))}
            </div>
            <p className="mt-3 max-w-[30rem] pr-14 text-white/75 md:mt-5 lg:pr-0">Minh hoạ trên ảnh bánh của Tiệm. <Link href="/dat-banh?dong=dot-chay" className="link inline-flex items-center gap-1.5 font-bold text-white">Đặt bánh đốt cháy <Arrow className="size-4" /></Link></p>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="h-[170svh]" />
      </div>
      <div className="scallop bottom-0 rotate-180 [--edge:var(--color-blush)]" />
    </section>
  );
}
