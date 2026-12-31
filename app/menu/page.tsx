import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { AddButton } from '@/components/AddButton';
import { PageTop } from '@/components/PageTop';
import { PriceTable } from '@/components/PriceTable';
import { Pic } from '@/components/Pic';
import { Arrow } from '@/components/icons';
import { drinks, fillings, toppings } from '@/lib/menu';
import { img } from '@/lib/images';
import { puffImg, puffSrc } from '@/lib/puffs';
import { vnd } from '@/lib/pricing';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Menu và bảng giá su kem, bánh sinh nhật', description: 'Bảng giá bánh su kem, bánh giấy gạo, bánh đốt cháy theo cỡ. Nhân vani, trà xanh, đậu phộng, mứt trái cây cùng mười hai kiểu lớp phủ su kem Singapore và đồ uống tại The K House.', alternates: { canonical: '/menu' } };

export default function Page() {
  return (
    <>
      <PageTop title="Menu và bảng giá" text="Su lẻ, hộp quà, bánh sinh nhật và đồ uống. Món nào cũng ghi giá, Khách Yêu bấm dấu cộng để bỏ vào giỏ." puffs={['orange-r', 'spiral', 'almond-l']} />

      <section className="wrap pt-20 md:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4"><h2 data-rise className="h-lg">Su kem bán lẻ</h2><p className="max-w-[27rem] text-cocoa">Giá tính theo chiếc, đã gồm nhân. Khách Yêu chọn lẫn nhiều kiểu trong cùng một hộp.</p></div>
        <ul data-pop className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {toppings.map((t) => (
            <li key={t.name} className="group relative rounded-card bg-white p-4 pt-6 text-center shadow-[0_0_0_2px_var(--color-blush)] md:p-6">
              <Image {...puffImg(t.puff, '(min-width:768px) 190px, 140px')} alt={`Su kem ${t.name.toLowerCase()}`} className="mx-auto h-32 w-auto object-contain drop-shadow-[0_16px_12px_rgba(120,70,30,.28)] transition-transform duration-500 ease-[cubic-bezier(.3,1.8,.5,1)] group-hover:-translate-y-2 group-hover:rotate-6 md:h-44" />
              <h3 className="mt-4 text-xl font-bold md:text-2xl">{t.name}</h3>
              <p className="mx-auto mt-1 max-w-[15rem] text-cocoa">{t.note}</p>
              {t.price && <div className="mt-3 flex items-center justify-center gap-3"><p className="font-display text-[1.35rem] font-bold text-berry">{vnd(t.price)}</p><AddButton small item={{ key: `su:${t.puff}`, name: `Su ${t.name.toLowerCase()}`, detail: 'Một chiếc', price: t.price, image: puffSrc(t.puff), href: '/menu' }} /></div>}
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pt-18 md:pt-28">
        <div className="grid overflow-hidden rounded-[2.25rem] bg-ink text-white lg:grid-cols-[1.2fr_1fr]">
          <div className="p-7 md:p-14">
            <h2 data-rise className="h-lg">Nhân bên trong</h2>
            <ul className="mt-8 divide-y divide-white/20">
              {fillings.map((f) => (
                <li key={f.name} className="grid gap-x-6 py-5 sm:grid-cols-[11rem_1fr_auto]"><h3 className="text-2xl font-bold text-butter">{f.name}</h3><p className="text-white/85">{f.note}</p></li>
              ))}
            </ul>
            <p className="mt-6 text-white/75">Vị có thể thay đổi theo ngày, Khách Yêu nhắn Tiệm để biết hôm nay có vị nào.</p>
            <a href={site.zalo} target="_blank" rel="noopener noreferrer" className="btn btn-butter mt-6">Hỏi vị hôm nay <Arrow className="size-5" /></a>
          </div>
          <div className="overflow-hidden"><Pic k="vong-su-dau-tay" alt="Vòng su kem nhiều vị với dâu tươi" sizes="(min-width:1024px) 42vw, 92vw" className="h-full w-full object-cover object-[50%_70%]" /></div>
        </div>
      </section>

      <section className="wrap pt-18 md:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-5"><h2 data-rise className="h-lg">Uống kèm</h2><p className="max-w-[27rem] text-cocoa">Ảnh đồ uống là ảnh minh hoạ. Món có trong ngày, Khách Yêu hỏi Tiệm giúp nhé.</p></div>
        <ul data-pop className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 md:mt-10 md:gap-5 lg:grid-cols-4">
          {drinks.map((d) => (
            <li key={d.name}>
              <div className="overflow-hidden rounded-[1.25rem] md:rounded-card"><Pic k={d.image} alt={`${d.name}, ảnh minh hoạ`} sizes="(min-width:1024px) 24vw, 46vw" className="aspect-[7/10] w-full object-cover" /></div>
              <h3 className="mt-4 text-xl font-bold md:text-2xl">{d.name}</h3><p className="text-cocoa">{d.note}</p>{d.price && <div className="mt-2 flex items-center justify-between gap-3"><p className="font-display text-[1.35rem] font-bold text-berry">{vnd(d.price)}</p><AddButton small item={{ key: `nuoc:${d.image}`, name: d.name, detail: 'Một ly', price: d.price, image: img(d.image).src, href: '/menu' }} /></div>}
            </li>
          ))}
        </ul>
      </section>

      <PriceTable />

      <section className="wrap pt-18 md:pt-28">
        <div className="grid items-center gap-8 rounded-[2.25rem] bg-pink p-7 md:grid-cols-[1fr_1.1fr] md:p-14">
          <div><h2 data-rise className="h-lg">Mang su đi tặng</h2><p className="mt-4 max-w-[28rem]">Hộp bốn, sáu hoặc mười hai chiếc, viết chữ lên từng chiếc su và thắt ruy băng. Có hộp trái tim cho người thương.</p><Link href="/mau-banh?dong=hop" className="btn btn-ink mt-6">Xem hộp quà <Arrow className="size-5" /></Link></div>
          <div className="grid grid-cols-2 items-center gap-4"><Pic k="hop-su-6-chiec" alt="Hộp sáu chiếc su thắt ruy băng" sizes="(min-width:768px) 26vw, 42vw" className="h-auto w-full -rotate-2 rounded-card" /><Pic k="hop-tim-20-10" alt="Hộp trái tim đựng su hoa kem và cam sấy" sizes="(min-width:768px) 26vw, 42vw" className="mt-10 h-auto w-full rotate-2 rounded-card" /></div>
        </div>
      </section>
    </>
  );
}
