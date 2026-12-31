import Link from 'next/link';
import type { ImageKey } from '@/lib/images';
import { site } from '@/lib/site';
import { Pic } from './Pic';
import { Arrow, Check, Phone } from './icons';

// Tên nơi đặt lấy đúng theo chữ viết trên bánh trong ảnh của tiệm.
export const teams: { k: ImageKey; name: string; text: string }[] = [
  { k: 'khay-o-trai-cay-cong-ty', name: 'Nhựa Bình Minh', text: 'Kỷ niệm 49 năm thành lập' },
  { k: 'fce-viet-nam', name: 'FCE Việt Nam', text: 'Ngày Nhà giáo Việt Nam' },
  { k: 'somo-group', name: 'SOMO Group', text: 'Hai bó hoa su xanh cho 20/10' },
  { k: 'ca-lop-9-16', name: 'Lớp 9/16', text: 'Mỗi bạn một ô bánh, một tấm bảng tên' },
];
const good = ['Ghi tên từng người lên su hoặc bảng tên', 'Vẽ logo, làm đúng tông màu của nhóm', 'Đặt nhiều khay, nhiều hộp cho cùng một buổi'];

export function Teams() {
  return (
    <section className="wrap pt-18 md:pt-28">
      <div className="rounded-[2.25rem] bg-[#d9ecc9] p-5 py-9 md:p-12">
        <div className="grid items-end gap-x-14 gap-y-6 lg:grid-cols-[1fr_1fr]">
          <h2 data-rise className="h-lg max-w-[15ch]">Công ty, lớp học cũng gọi Tiệm</h2>
          <ul className="space-y-2.5">{good.map((g) => <li key={g} className="flex gap-3 text-[1.1rem]"><span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ink text-white"><Check className="size-4" /></span>{g}</li>)}</ul>
        </div>
        <ul data-pop className="mt-9 grid grid-cols-2 items-end gap-x-3 gap-y-7 md:mt-12 md:gap-5 lg:grid-cols-4">
          {teams.map((t, i) => (
            <li key={t.k} className={i % 2 ? 'lg:pb-8' : ''}>
              <div className="overflow-hidden rounded-[1.25rem] border-4 border-white md:rounded-card md:border-[6px]"><Pic k={t.k} alt={`Bánh ${t.name} đặt: ${t.text}`} sizes="(min-width:1024px) 22vw, 42vw" className="h-auto w-full" /></div>
              <h3 className="mt-3 text-[1.15rem] leading-tight font-bold md:text-[1.4rem]">{t.name}</h3><p className="text-[#3f5230]">{t.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-wrap gap-3"><Link href="/mau-banh?dip=cong-ty" className="btn btn-ink">Mẫu cho tiệc đông <Arrow className="size-5" /></Link><a href={`tel:${site.phone}`} className="btn btn-line"><Phone className="size-5" />Hỏi giá đơn số lượng</a></div>
      </div>
    </section>
  );
}
