import Image from 'next/image';
import Link from 'next/link';
import type { ImageKey } from '@/lib/images';
import { lineFrom, vnd } from '@/lib/pricing';
import { toppings } from '@/lib/menu';
import { puffImg } from '@/lib/puffs';
import { Pic } from './Pic';
import { Arrow } from './icons';

const From = ({ n, unit = '', className = 'bg-white' }: { n: number; unit?: string; className?: string }) => <p className={`mt-4 self-start rounded-full px-4 py-1.5 font-display text-[1.1rem] leading-tight font-bold text-ink ${className}`}>Từ {vnd(n)}{unit}</p>;
const puffFrom = Math.min(...toppings.map((t) => t.price ?? Infinity));
const Go = ({ children }: { children: React.ReactNode }) => (
  <span className="mt-5 inline-flex items-center gap-2 font-extrabold"><span className="link">{children}</span><Arrow className="size-5 transition-transform duration-300 group-hover:translate-x-1.5" /></span>
);
const arches: [ImageKey, string][] = [
  ['giay-gao-xanh-may', 'Bánh giấy gạo xanh mây trên đế đen'],
  ['giay-gao-tim-pastel', 'Bánh giấy gạo tím hồng pastel'],
  ['giay-gao-vang-bo', 'Bánh giấy gạo vàng bơ với nơ nhũ vàng'],
];
const float = 'transition-transform duration-700 ease-[cubic-bezier(.3,1.6,.5,1)]';

export function Lines() {
  return (
    <section className="wrap sec-top">
      <h2 data-rise className="h-lg max-w-[18ch]">Bốn kiểu bánh Khách Yêu hay tìm tới Tiệm</h2>
      <div data-pop className="mt-10 grid gap-4 md:mt-14 md:gap-5 lg:grid-cols-12">
        <Link href="/mau-banh?dong=su" className="group relative flex min-h-[34rem] flex-col overflow-hidden rounded-card bg-pink p-7 md:p-10 lg:col-span-7 lg:row-span-2">
          <h3 className="h-md">Bánh sinh nhật xếp từ su</h3>
          <p className="mt-2 max-w-[27rem]">Xếp thành ngôi nhà, trái tim, con số hay đàn heo. Mỗi chiếc su là một phần, tới lúc ăn khỏi cần cắt.</p>
          <From n={lineFrom('su')} />
          <Go>Xem các dáng bánh</Go>
          <Pic k="cut-ngoi-nha" alt="Bánh su kem xếp hình ngôi nhà với mái là su trái tim" sizes="(min-width:1024px) 46vw, 92vw" className={`mx-auto mt-auto w-[min(100%,34rem)] lg:w-[min(100%,41rem)] translate-y-4 pt-6 drop-shadow-[0_24px_24px_rgba(150,50,80,.28)] group-hover:-translate-y-1 group-hover:-rotate-1 ${float}`} />
        </Link>

        <Link href="/menu" className="group relative flex min-h-72 flex-col overflow-hidden rounded-card bg-butter p-7 md:p-9 lg:col-span-5">
          <h3 className="h-md">Su kem Singapore nướng</h3>
          <p className="mt-2 max-w-[24rem]">Nhiều nhân, nhiều lớp phủ, mua lẻ vài chiếc hay lấy cả hộp đều được.</p>
          <From n={puffFrom} unit=" một chiếc" />
          <Go>Xem menu su</Go>
          <div className="mt-auto flex items-end justify-center pt-7">
            {['mango-l', 'choco-white', 'heart-red', 'cheese'].map((n, i) => (
              <Image key={n} {...puffImg(n, '128px')} alt="" className={`-mx-1.5 h-auto w-[25%] max-w-32 drop-shadow-[0_12px_10px_rgba(120,70,10,.3)] group-hover:-translate-y-3 ${float}`} style={{ transitionDelay: `${i * 60}ms` }} />
            ))}
          </div>
        </Link>

        <Link href="/mau-banh/banh-lich-dot-chay" className="group relative flex min-h-80 flex-col overflow-hidden rounded-card bg-ink p-7 text-white md:p-9 lg:col-span-5">
          <h3 className="h-md">Bánh “đốt cháy”</h3>
          <p className="mt-2 max-w-[24rem] text-white/85">Châm lửa lên mặt bánh, lời nhắn giấu bên dưới hiện ra. Quanh bánh vẫn là một vòng su kem.</p>
          <From n={lineFrom('dot-chay')} className="bg-butter" />
          <Go>Xem mẫu bánh</Go>
          <Pic k="cut-dot-chay" alt="Bánh kem in lịch tháng đặt giữa vòng su kem" sizes="(min-width:1024px) 30vw, 80vw" className={`mx-auto -mb-[22%] w-[min(94%,24rem)] pt-6 group-hover:-translate-y-4 ${float}`} />
        </Link>

        <Link href="/mau-banh?dong=giay-gao" className="group relative grid items-end gap-x-10 overflow-hidden rounded-card bg-cream px-7 pt-8 md:px-10 md:pt-12 lg:col-span-12 lg:grid-cols-[.8fr_1.5fr]">
          <div className="self-center pb-8 lg:pb-12">
            <h3 className="h-md">Bánh kem giấy gạo</h3>
            <p className="mt-2 max-w-[24rem]">Cánh hoa làm từ giấy gạo ăn được, xếp từng lớp như váy lụa. Khách Yêu chọn màu, thêm nơ, bướm hoặc hoa tươi.</p>
            <From n={lineFrom('giay-gao')} className="inline-block" />
            <br /><Go>Xem bánh giấy gạo</Go>
          </div>
          <div className="grid grid-cols-3 items-end gap-2.5 md:gap-5">
            {arches.map(([k, alt], i) => (
              <div key={k} className={`overflow-hidden rounded-t-full ${i === 1 ? '' : 'mt-8 md:mt-14'}`}>
                <Pic k={k} alt={alt} sizes="(min-width:1024px) 20vw, 30vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-105" />
              </div>
            ))}
          </div>
        </Link>
      </div>
    </section>
  );
}
