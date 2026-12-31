'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { gsap, useScene } from '@/lib/gsap';
import type { ImageKey } from '@/lib/images';
import type { Occasion } from '@/lib/cakes';
import { Pic } from './Pic';
import { Arrow } from './icons';

const list: { key: Occasion; title: string; text: string; bg: string; a: [ImageKey, string]; b: [ImageKey, string] }[] = [
  { key: 'sinh-nhat', title: 'Sinh nhật', text: 'Số tuổi, con vật bé thích, hay một ngôi nhà có đủ mặt cả gia đình. Tên người nhận viết ngay giữa bánh.', bg: 'bg-pink', a: ['so-tuoi-su-ho-con', 'Bánh su xếp số 4 hình hổ con tặng bé'], b: ['so-tuoi-su-tra-xanh', 'Bánh su trà xanh xếp số 10'] },
  { key: 'ky-niem', title: 'Kỷ niệm', text: 'Bánh hồng đỏ, bánh in lịch khoanh ngày, hoặc khay trái cây kèm một lá thư viết bằng socola.', bg: 'bg-butter', a: ['giay-gao-hong-do', 'Bánh giấy gạo trắng phủ hồng đỏ'], b: ['o-trai-cay-ky-niem', 'Khay ô trái cây kèm lời nhắn kỷ niệm 9 năm ngày cưới'] },
  { key: '20-10', title: '8/3 và 20/10', text: 'Bó hoa su để ngắm trước rồi ăn sau. Có hộp nhỏ cho cơ quan tặng nhiều người cùng lúc.', bg: 'bg-blush', a: ['bo-hoa-su-dau-kiwi', 'Bó hoa su dâu kiwi với cuống kem hồng'], b: ['hop-tim-su-hoa', 'Hộp trái tim đựng su hoa kem'] },
  { key: '20-11', title: 'Ngày Nhà giáo', text: 'Mỗi chiếc su là một bạn trong lớp, cô giáo đứng giữa. Tiệm ghi tên từng bạn nếu lớp gửi danh sách.', bg: 'bg-[#d9ecc9]', a: ['su-co-va-tro', 'Khay su có hình thầy cô và học trò'], b: ['vong-su-nha-giao', 'Vòng su mừng Ngày Nhà giáo Việt Nam'] },
  { key: 'noel', title: 'Noel và năm mới', text: 'Tuần lộc, cây thông, ông già Noel. Đặt nhiều khay cùng kiểu cho tiệc cuối năm của công ty.', bg: 'bg-[#f7b9ae]', a: ['vong-su-noel-lon', 'Vòng su Noel lớn với ông già Noel và cây thông'], b: ['vong-su-tuan-loc', 'Vòng su Noel hình tuần lộc'] },
];

export function Occasions() {
  const root = useRef<HTMLElement>(null);
  useScene(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('.oc-card');
      cards.forEach((card, i) => {
        gsap.fromTo(card.querySelectorAll('.oc-pic'), { y: 90, rotate: (k) => (k ? 9 : -9) }, { y: 0, rotate: (k) => (k ? 3 : -2.5), ease: 'none', scrollTrigger: { trigger: card.parentElement, start: 'top bottom', end: 'top 12%', scrub: 0.5 } });
        if (i < cards.length - 1) gsap.to(card, { scale: 0.93, ease: 'none', transformOrigin: '50% 0%', scrollTrigger: { trigger: cards[i + 1].parentElement, start: 'top bottom', end: 'top 14%', scrub: true } });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="wrap sec-top">
      <h2 data-rise className="h-lg max-w-[15ch]">Dịp nào cũng có một chiếc bánh vừa ý</h2>
      <div className="mt-10 md:mt-14">
        {list.map((o, i) => (
          <div key={o.key} className="sticky pb-5 last:pb-0" style={{ top: `calc(5.6rem + ${i * 0.7}rem)` }}>
            <div className={`oc-card ${o.bg} grid items-center gap-7 overflow-hidden rounded-[2.25rem] p-6 pb-9 md:p-10 lg:min-h-[min(38rem,calc(100svh-9.5rem))] lg:grid-cols-[1fr_1.7fr] lg:gap-10 lg:pl-14`}>
              <div>
                <h3 className="font-display text-[clamp(2.2rem,5.4vw,4.8rem)] leading-[1.02] font-extrabold tracking-tight">{o.title}</h3>
                <p className="mt-3 max-w-[28rem] md:mt-5 md:text-lg">{o.text}</p>
                <Link href={`/mau-banh?dip=${o.key}`} className="btn btn-ink mt-5 md:mt-7">Xem mẫu <Arrow className="size-5" /></Link>
              </div>
              <div className="grid grid-cols-2 items-center gap-3 md:gap-6">
                {[o.a, o.b].map(([k, alt]) => (
                  <div key={k} className="oc-pic flex items-center justify-center">
                    <Pic k={k} alt={alt} sizes="(min-width:1024px) 28vw, 44vw" maxH="(100svh - 15rem)" className="h-auto rounded-[1.4rem] border-[5px] border-white shadow-[0_22px_36px_-16px_rgba(80,30,30,.5)] md:border-[7px]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
