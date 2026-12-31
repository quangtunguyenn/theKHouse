'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { Cake } from '@/lib/cakes';
import { addToCart } from '@/lib/cart';
import { vnd, type Size } from '@/lib/pricing';
import { AddButton } from './AddButton';
import { cartItem } from './PriceCard';
import { Arrow, Minus, Plus } from './icons';

export function Buy({ c, sizes }: { c: Cake; sizes: Size[] }) {
  const router = useRouter();
  const [id, setId] = useState(sizes[Math.min(1, sizes.length - 1)].id);
  const [qty, setQty] = useState(1);
  const s = sizes.find((x) => x.id === id)!;
  const item = cartItem(c, s);
  return (
    <div className="mt-5">
      <p className="font-display text-[2.6rem] leading-none font-extrabold text-berry md:text-[3.1rem]" aria-live="polite">{vnd(s.price * qty)}</p>
      <fieldset className="mt-5">
        <legend className="mb-2.5 font-bold">Chọn cỡ</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {sizes.map((x) => (
            <label key={x.id} className={`flex min-h-16 items-center justify-between gap-3 rounded-2xl px-4 py-2.5 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-berry ${id === x.id ? 'bg-ink text-white' : 'bg-blush hover:bg-pink'}`}>
              <input type="radio" name="co-banh" value={x.id} checked={id === x.id} onChange={() => setId(x.id)} className="sr-only" />
              <span><strong className="block leading-tight">{x.label}</strong><span className={`text-[.95rem] ${id === x.id ? 'text-white/80' : 'text-cocoa'}`}>{x.serves}</span></span>
              <strong className="whitespace-nowrap">{vnd(x.price)}</strong>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-5 flex flex-wrap gap-3">
        <div className="inline-flex items-center rounded-full bg-cream" role="group" aria-label="Số lượng">
          <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Bớt một" className="grid size-13 place-items-center rounded-full hover:bg-butter"><Minus className="size-5" /></button>
          <span className="min-w-7 text-center text-lg font-extrabold" aria-live="polite">{qty}</span>
          <button type="button" onClick={() => setQty(Math.min(99, qty + 1))} aria-label="Thêm một" className="grid size-13 place-items-center rounded-full hover:bg-butter"><Plus className="size-5" /></button>
        </div>
        <AddButton item={item} qty={qty} />
        <button type="button" onClick={() => { addToCart(item, qty); router.push('/dat-banh'); }} className="btn btn-line">Đặt ngay <Arrow className="size-5" /></button>
      </div>
    </div>
  );
}
