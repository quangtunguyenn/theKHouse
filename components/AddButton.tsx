'use client';
import { useRef, useState } from 'react';
import { addToCart, type CartItem } from '@/lib/cart';
import { gsap } from '@/lib/gsap';
import { Check, Plus } from './icons';

export function AddButton({ item, qty = 1, label = 'Thêm vào giỏ', className = 'btn btn-ink', small }: { item: Omit<CartItem, 'qty'>; qty?: number; label?: string; className?: string; small?: boolean }) {
  const [ok, setOk] = useState(false);
  const t = useRef(0);
  const el = useRef<HTMLButtonElement>(null);
  const add = () => {
    addToCart(item, qty);
    setOk(true);
    window.clearTimeout(t.current);
    t.current = window.setTimeout(() => setOk(false), 1600);
    gsap.fromTo(el.current, { scale: 0.92 }, { scale: 1, duration: 0.5, ease: 'back.out(3)', clearProps: 'transform' });
  };
  if (small) return (
    <button ref={el} type="button" onClick={add} aria-label={`Thêm ${item.name} vào giỏ`} className={`grid size-12 shrink-0 place-items-center rounded-full transition-colors ${ok ? 'bg-berry text-white' : 'bg-butter hover:bg-ink hover:text-white'}`}>{ok ? <Check /> : <Plus />}</button>
  );
  return <button ref={el} type="button" onClick={add} className={className}>{ok ? <Check className="size-5" /> : <Plus className="size-5" />}{ok ? 'Đã thêm vào giỏ' : label}</button>;
}
