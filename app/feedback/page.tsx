import type { Metadata } from 'next';
import { PageTop } from '@/components/PageTop';
import { Pic } from '@/components/Pic';
import { Press } from '@/components/Feedback';
import { notes } from '@/lib/feedback';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Feedback của Khách Yêu', description: 'Lời nhắn thật trên những chiếc bánh The K House đã làm và các bài viết về tiệm.', alternates: { canonical: '/feedback' } };

export default function Page() {
  return (
    <>
      <PageTop title="Chuyện kể trên mặt bánh" text="Mỗi đơn là một lời nhắn. Đây là những dòng chữ Khách Yêu đã nhờ Tiệm viết, chép lại từ ảnh bánh thật." puffs={['face', 'heart-red', 'pink-pearl']} />
      <section className="wrap sec-top">
        <div data-pop className="-mb-8 sm:mb-0 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {notes.map((n) => (
            <figure key={n.image} className="mb-8 break-inside-avoid overflow-hidden rounded-card bg-cream">
              <Pic k={n.image} alt={n.from} sizes="(min-width:1024px) 31vw, (min-width:640px) 46vw, 92vw" className="h-auto w-full" />
              <figcaption className="p-6"><p className="font-icing text-[1.65rem] leading-snug font-bold text-berry">{n.text}</p><p className="mt-2 text-cocoa">{n.from}</p></figcaption>
            </figure>
          ))}
          <figure className="mb-8 break-inside-avoid overflow-hidden rounded-card bg-cream">
            <Pic k="khach-yeu-cung-banh" alt="Cô gái ngồi cạnh bó hoa trắng, trên tay là bánh giấy gạo trắng" sizes="(min-width:1024px) 31vw, (min-width:640px) 46vw, 92vw" className="h-auto w-full" />
            <figcaption className="p-6"><p className="text-cocoa">Bánh giấy gạo trắng trong một buổi chụp ảnh sinh nhật</p></figcaption>
          </figure>
        </div>
      </section>
      <section className="wrap sec-top">
        <h2 data-rise className="h-lg mb-10 max-w-[16ch]">Các trang review viết về Tiệm</h2>
        <Press />
        <div className="mt-14 rounded-[2.25rem] bg-butter p-7 md:p-12">
          <h2 className="h-md">Khách Yêu đã nhận bánh rồi?</h2>
          <p className="mt-2 max-w-[36rem]">Gửi ảnh và vài dòng nhận xét cho Tiệm trên Facebook hoặc Google Maps. Khen hay góp ý, Tiệm đều đọc.</p>
          <div className="mt-6 flex flex-wrap gap-3"><a href={site.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-ink">Nhận xét trên Facebook</a><a href={site.maps} target="_blank" rel="noopener noreferrer" className="btn btn-line">Đánh giá trên Google Maps</a></div>
        </div>
      </section>
    </>
  );
}
