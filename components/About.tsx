import Link from 'next/link';
import { cakes, lines } from '@/lib/cakes';
import { toppings } from '@/lib/menu';
import { CountUp } from './CountUp';
import { Pic } from './Pic';
import { Arrow } from './icons';

const numbers = [
  { n: cakes.length, label: 'mẫu bánh đã làm, có ảnh trên web' },
  { n: toppings.length, label: 'kiểu lớp phủ su kem' },
  { n: Object.keys(lines).length, label: 'dòng bánh cho đủ dịp' },
];

export function About() {
  return (
    <section className="wrap pt-18 md:pt-28">
      <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_1fr] lg:gap-16">
        <div className="relative pb-[16%]">
          <div data-iris className="ml-auto w-[80%] overflow-hidden rounded-[2.25rem]"><Pic k="ke-banh-logo" alt="Sáu chiếc bánh giấy gạo xếp trên kệ có logo The K House, chờ khách tới lấy" sizes="(min-width:1024px) 42vw, 74vw" className="h-auto w-full" /></div>
          <div data-drift="9" className="absolute bottom-0 left-0 w-[45%] overflow-hidden rounded-card border-[6px] border-milk shadow-[0_24px_40px_-18px_rgba(80,30,30,.5)]"><Pic k="thung-hop-qua" alt="Thùng hộp su bốn chiếc thắt ruy băng" sizes="(min-width:1024px) 24vw, 42vw" className="h-auto w-full" /></div>
        </div>
        <div>
          <h2 data-rise className="h-lg max-w-[13ch]">Tiệm su nhỏ có chú gấu trúc</h2>
          <div className="mt-5 max-w-[34rem] space-y-4 text-[1.1rem]">
            <p>Khách quen lâu năm vẫn gọi Tiệm bằng tên cũ: <strong>Bánh su kem Singapore</strong>. Nay Tiệm tên The K House, thêm trà, thêm bánh giấy gạo và bánh đốt cháy, còn chiếc su nướng thì vẫn làm như trước.</p>
            <p>Vỏ su theo công nghệ Singapore, bơ sữa từ Úc và New Zealand. Khách ghé quầy sẽ thấy thợ bắt kem và vẽ mặt cười lên từng chiếc.</p>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-3 md:gap-4">
            {numbers.map((x, i) => (
              <div key={x.label} className={`flex flex-col-reverse justify-end rounded-card p-4 md:p-5 ${['bg-pink', 'bg-butter', 'bg-[#d9ecc9]'][i]}`}>
                <dt className="mt-1 text-[.95rem] leading-snug">{x.label}</dt><dd className="font-display text-[2.6rem] leading-none font-extrabold md:text-[3.4rem]"><CountUp to={x.n} /></dd>
              </div>
            ))}
          </dl>
          <Link href="/ve-tiem" className="btn btn-ink mt-8">Chuyện của Tiệm <Arrow className="size-5" /></Link>
        </div>
      </div>
    </section>
  );
}
