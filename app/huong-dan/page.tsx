import type { Metadata } from 'next';
import Link from 'next/link';
import { Faq } from '@/components/Faq';
import { PageTop } from '@/components/PageTop';
import { Pic } from '@/components/Pic';
import { Steps } from '@/components/Steps';
import { Arrow } from '@/components/icons';

export const metadata: Metadata = { title: 'Hướng dẫn đặt bánh', description: 'Bốn bước đặt bánh su kem tại The K House, những thông tin cần chuẩn bị và câu trả lời cho các câu hỏi thường gặp.', alternates: { canonical: '/huong-dan' } };

const prep = [
  ['Mẫu bánh', 'Tên mẫu trên web hoặc ảnh Khách Yêu lưu được. Chưa có thì tả dịp và người nhận.'],
  ['Số người ăn', 'Để Tiệm tính số su hoặc cỡ bánh, đủ ăn mà không thừa.'],
  ['Lời nhắn', 'Viết đúng dấu, đúng tên. Lời dài thì chọn mẫu có phần đế rộng.'],
  ['Ngày giờ nhận', 'Ghi giờ sớm hơn giờ thổi nến một chút cho thong thả.'],
];

export default function Page() {
  return (
    <>
      <PageTop title="Đặt bánh dễ như nhắn tin" text="Khách Yêu gửi phiếu trên web, gọi điện hoặc nhắn Zalo đều được. Tiệm luôn chốt giá và lịch trước khi vào bếp." puffs={['mango-r', 'pink-almond-l', 'heart-kiwi']} />
      <Steps title="Bốn bước là xong" />
      <section className="wrap pt-18 md:pt-28">
        <div className="grid items-center gap-8 rounded-[2.25rem] bg-cream p-5 md:p-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div data-iris className="overflow-hidden rounded-card"><Pic k="giay-gao-mau-don" alt="Bánh giấy gạo mẫu đơn trắng hồng được cầm trên tay" sizes="(min-width:1024px) 36vw, 90vw" className="h-auto w-full" /></div>
          <div className="p-2">
            <h2 data-rise className="h-lg">Chuẩn bị sẵn bốn điều</h2>
            <dl className="mt-7 space-y-5">{prep.map(([t, d]) => <div key={t}><dt className="font-display text-2xl font-bold">{t}</dt><dd className="mt-0.5 max-w-[34rem] text-cocoa">{d}</dd></div>)}</dl>
            <Link href="/dat-banh" className="btn btn-ink mt-8">Điền phiếu đặt bánh <Arrow className="size-5" /></Link>
          </div>
        </div>
      </section>
      <Faq />
    </>
  );
}
