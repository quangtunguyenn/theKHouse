import Link from 'next/link';
import type { Cake } from '@/lib/cakes';
import { img } from '@/lib/images';
import { sizesOf, vnd, type Size } from '@/lib/pricing';
import { AddButton } from './AddButton';
import { Pic } from './Pic';

export const cartItem = (c: Cake, s: Size) => ({ key: `${c.slug}:${s.id}`, name: c.name, detail: `${s.label}, ${s.serves}`, price: s.price, image: img(c.slug).src, href: `/mau-banh/${c.slug}` });

/** Thẻ bánh có giá và nút thêm giỏ. Không truyền size thì hiện giá thấp nhất. */
export function PriceCard({ c, size, sizes }: { c: Cake; size?: Size; sizes: string }) {
  const s = size ?? sizesOf(c)[0];
  return (
    <article className="group flex h-full flex-col">
      <Link href={`/mau-banh/${c.slug}`} className="block overflow-hidden rounded-[1.25rem] md:rounded-card" tabIndex={-1} aria-hidden="true">
        <Pic k={c.slug} alt="" sizes={sizes} className="h-auto w-full transition-transform duration-700 group-hover:scale-105" />
      </Link>
      <div className="mt-3 flex flex-1 items-end justify-between gap-2">
        <div className="min-w-0 self-start">
          <h3 className="text-[1.1rem] leading-tight font-bold md:text-xl"><Link href={`/mau-banh/${c.slug}`} className="hover:text-berry">{c.name}</Link></h3>
          <p className="text-[.95rem] text-cocoa">{s.label}</p>
          <p className="mt-0.5 font-display text-[1.2rem] leading-tight font-bold text-berry md:text-[1.4rem]">{size ? '' : 'Từ '}{vnd(s.price)}</p>
        </div>
        <AddButton small item={cartItem(c, s)} />
      </div>
    </article>
  );
}
