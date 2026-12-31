import Link from 'next/link';
import { lines, type Line } from '@/lib/cakes';
import type { ImageKey } from '@/lib/images';
import { lineSizes, vnd } from '@/lib/pricing';
import { Pic } from './Pic';
import { Arrow } from './icons';

const pics: Record<Line, ImageKey> = { su: 'dan-su-heo-vang', hoa: 'bo-hoa-su-do', 'giay-gao': 'giay-gao-hoa-hong-buom', 'dot-chay': 'banh-lich-dot-chay', 'trai-cay': 'o-trai-cay-ky-niem', hop: 'hop-su-halloween-4' };

export function PriceTable() {
  return (
    <section id="bang-gia" className="wrap scroll-mt-24 pt-18 md:pt-28">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4"><h2 data-rise className="h-lg max-w-[14ch]">Bảng giá bánh theo cỡ</h2><p className="max-w-[27rem] text-cocoa">Giá mẫu cơ bản, đã gồm đế, hộp và chữ viết. Mẫu vẽ nhiều chi tiết hoặc gắn hoa tươi được ghi giá riêng ở từng trang bánh.</p></div>
      <ul data-pop className="mt-9 grid gap-4 md:gap-5 lg:grid-cols-2">
        {(Object.keys(lines) as Line[]).map((l) => (
          <li key={l} className="grid grid-cols-[6.5rem_1fr] gap-4 rounded-card bg-cream p-4 sm:grid-cols-[11rem_1fr] sm:gap-6 md:p-5">
            <Pic k={pics[l]} alt={lines[l]} sizes="180px" className="h-auto w-full rounded-[1.2rem]" />
            <div className="min-w-0">
              <h3 className="text-[1.3rem] leading-tight font-bold md:text-[1.6rem]"><Link href={`/mau-banh?dong=${l}`} className="inline-flex items-center gap-2 hover:text-berry">{lines[l]} <Arrow className="size-5" /></Link></h3>
              <table className="mt-2 w-full text-left"><thead className="sr-only"><tr><th>Cỡ</th><th>Giá</th></tr></thead><tbody className="divide-y divide-ink/10">
                {lineSizes[l].map((s) => <tr key={s.id}><td className="py-2 pr-3"><span className="font-bold">{s.label}</span><span className="block text-[.92rem] leading-tight text-cocoa">{s.serves}</span></td><td className="py-2 text-right align-top font-extrabold whitespace-nowrap">{vnd(s.price)}</td></tr>)}
              </tbody></table>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
