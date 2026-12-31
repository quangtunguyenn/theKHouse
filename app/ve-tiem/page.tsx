import type { Metadata } from 'next';
import Link from 'next/link';
import { PageTop } from '@/components/PageTop';
import { Pic } from '@/components/Pic';
import { Press } from '@/components/Feedback';
import { Teams } from '@/components/Teams';
import { Visit } from '@/components/Visit';
import { WhyUs } from '@/components/WhyUs';
import { Arrow } from '@/components/icons';
import type { ImageKey } from '@/lib/images';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Về Tiệm', description: 'The K House, trước đây là Bánh su kem Singapore, làm su kem, bánh sinh nhật xếp từ su, bánh giấy gạo và bánh đốt cháy tại Phú Nhuận, TP.HCM.', alternates: { canonical: '/ve-tiem' } };

const make: { k: ImageKey; alt: string; title: string; text: string }[] = [
  { k: 'vong-su-dau-tay', alt: 'Vòng su nướng vàng nhiều vị', title: 'Nướng vỏ', text: 'Bột su vào lò khi có đơn. Vỏ nở phồng, vàng đều rồi mới bơm kem.' },
  { k: 'dan-su-heo-vang', alt: 'Đàn su vẽ mặt heo vàng, mỗi chiếc một biểu cảm', title: 'Vẽ từng chiếc', text: 'Mặt cười, hoa hạnh nhân, tim mứt đều làm bằng tay nên không chiếc nào giống hệt chiếc nào.' },
  { k: 'so-tuoi-su-ho-con', alt: 'Su mặt hổ xếp thành số 4', title: 'Xếp thành hình', text: 'Số tuổi, trái tim, bó hoa hay ngôi nhà. Khách Yêu chọn dáng, Tiệm tính số su cho vừa.' },
  { k: 'ngoi-nha-sweet-home', alt: 'Bánh ngôi nhà với lời nhắn viết tay trên đế', title: 'Viết lời nhắn', text: 'Bước cuối là chữ viết tay bằng socola, theo đúng câu Khách Yêu gửi.' },
];

export default function Page() {
  return (
    <>
      <PageTop title="Chuyện của Tiệm" text="Trước đây là Bánh su kem Singapore, nay là The K House trên đường Huỳnh Văn Bánh." puffs={['face', 'almond-l', 'choco-white']} />

      <section className="wrap pt-18 md:pt-28">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h2 data-rise className="h-lg max-w-[13ch]">Tên mới, lò bánh cũ</h2>
            <div className="mt-5 max-w-[36rem] space-y-4 text-[1.1rem]">
              <p>Nhiều khách quen vẫn biết Tiệm với cái tên Bánh su kem Singapore. Đó là cái tên nói đúng món Tiệm làm mỗi ngày: su kem vỏ dai, nhân đầy, nướng khi có người mua.</p>
              <p>Từ chiếc su ấy, Tiệm nhận xếp thành bánh sinh nhật theo ý từng người. Có ngôi nhà su cho em bé, đàn heo vàng, bó hoa su tặng Mẹ, và cả những khay lớn cho lớp học, công ty.</p>
              <p>Bây giờ Tiệm tên The K House, có thêm trà, bánh kem giấy gạo và bánh đốt cháy. Phần Tiệm giữ nguyên là chiếc su: vỏ dai mềm, nhân béo vừa, làm khi có người đặt.</p>
            </div>
          </div>
          <div className="grid grid-cols-[1.25fr_1fr] items-end gap-3 md:gap-5">
            <div data-iris className="overflow-hidden rounded-[2.25rem]"><Pic k="ke-banh-logo" alt="Kệ bánh giấy gạo có logo The K House" sizes="(min-width:1024px) 28vw, 52vw" className="h-auto w-full" /></div>
            <div className="space-y-3 md:space-y-5"><Pic k="giay-gao-mau-don" alt="Bánh giấy gạo mẫu đơn được cầm trên tay" sizes="(min-width:1024px) 22vw, 40vw" className="h-auto w-full rounded-card" /><Pic k="thung-hop-qua" alt="Thùng hộp su thắt ruy băng" sizes="(min-width:1024px) 22vw, 40vw" className="h-auto w-full rounded-card" /></div>
          </div>
        </div>
      </section>

      <section className="wrap pt-18 pb-20 md:pt-28 md:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-5"><h2 data-rise className="h-lg max-w-[15ch]">Một chiếc bánh ra đời thế nào</h2><Link href="/mau-banh" className="btn btn-line">Xem mẫu bánh <Arrow className="size-5" /></Link></div>
        <ol data-pop className="mt-9 grid grid-cols-2 gap-x-3 gap-y-8 md:gap-5 lg:grid-cols-4">
          {make.map((m, i) => (
            <li key={m.k}><div className="overflow-hidden rounded-[1.25rem] md:rounded-card"><Pic k={m.k} alt={m.alt} sizes="(min-width:1024px) 24vw, 46vw" className="h-auto w-full" /></div><h3 className="mt-4 text-[1.3rem] leading-tight font-bold md:text-[1.6rem]"><span className="text-berry">{i + 1}.</span> {m.title}</h3><p className="mt-1 text-cocoa">{m.text}</p></li>
          ))}
        </ol>
      </section>

      <WhyUs top="[--edge:var(--color-milk)]" />
      <Teams />
      <section className="wrap pt-18 md:pt-28">
        <h2 data-rise className="h-lg mb-9 max-w-[16ch]">Người ta viết gì về Tiệm</h2>
        <Press />
        <p className="mt-9"><a href={site.facebook} target="_blank" rel="noopener noreferrer" className="link font-bold">Xem ảnh bánh mới nhất trên Facebook của Tiệm</a></p>
      </section>
      <Visit />
    </>
  );
}
