'use client';
import { useSyncExternalStore } from 'react';

// Giỏ bánh lưu trên máy của khách (localStorage), chưa gửi đi đâu cho tới khi khách bấm gửi Zalo.
export type CartItem = { key: string; name: string; detail: string; price: number; qty: number; image: string; href: string };
const KEY = 'khouse-gio-banh';
const EMPTY: CartItem[] = [];
let items: CartItem[] | null = null;
const subs = new Set<() => void>();

const isItem = (x: unknown): x is CartItem => {
  const o = x as CartItem;
  return !!o && typeof o.key === 'string' && typeof o.name === 'string' && typeof o.price === 'number' && typeof o.qty === 'number' && typeof o.image === 'string';
};
const read = (): CartItem[] => {
  if (items) return items;
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    items = Array.isArray(raw) ? raw.filter(isItem) : EMPTY;
  } catch { items = EMPTY; }
  return items;
};
const write = (next: CartItem[]) => {
  items = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* chế độ ẩn danh có thể chặn lưu, giỏ vẫn dùng được trong phiên */ }
  subs.forEach((f) => f());
};
const subscribe = (f: () => void) => {
  const other = (e: StorageEvent) => { if (e.key === KEY) { items = null; f(); } };
  subs.add(f);
  window.addEventListener('storage', other);
  return () => { subs.delete(f); window.removeEventListener('storage', other); };
};

export const useCart = () => useSyncExternalStore(subscribe, read, () => EMPTY);
export const addToCart = (it: Omit<CartItem, 'qty'>, qty = 1) => {
  const now = read();
  write(now.some((x) => x.key === it.key) ? now.map((x) => (x.key === it.key ? { ...x, qty: Math.min(99, x.qty + qty) } : x)) : [...now, { ...it, qty }]);
  window.dispatchEvent(new Event('gio-them'));
};
export const setQty = (key: string, qty: number) => write(qty < 1 ? read().filter((x) => x.key !== key) : read().map((x) => (x.key === key ? { ...x, qty: Math.min(99, qty) } : x)));
export const clearCart = () => write([]);
export const total = (list: CartItem[]) => list.reduce((s, x) => s + x.price * x.qty, 0);
export const count = (list: CartItem[]) => list.reduce((s, x) => s + x.qty, 0);
