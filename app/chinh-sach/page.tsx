import type { Metadata } from 'next';
import { PageTop } from '@/components/PageTop';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Chính sách đặt bánh', description: 'Cách The K House báo giá, xác nhận đơn, giao bánh, xử lý khi bánh có vấn đề và giữ thông tin của khách.', alternates: { canonical: '/chinh-sach' } };

// BẢN NHÁP, CẦN TIỆM DUYỆT: nội dung dưới đây là cam kết của tiệm với khách.
const parts = [
  { id: 'gia', h: 'Giá và xác nhận đơn', p: ['Giá trên web là giá theo cỡ, đã gồm đế, hộp và chữ viết trên bánh. Trái cây theo mùa, logo hoặc chi tiết vẽ thêm có thể làm giá thay đổi.', 'Đơn được tính là đã nhận khi Tiệm nhắn lại xác nhận mẫu, giá, ngày giờ nhận. Trước lúc đó Tiệm chưa làm bánh và Khách Yêu chưa phải trả khoản nào.'] },
  { id: 'coc', h: 'Đặt cọc và thanh toán', p: ['Với bánh làm theo mẫu riêng, Tiệm báo mức cọc và cách chuyển khoản khi chốt đơn. Khách Yêu chỉ chuyển theo thông tin Tiệm gửi từ đúng số Zalo ghi trên web.'] },
  { id: 'doi', h: 'Đổi hoặc huỷ đơn', p: ['Cần đổi ngày, đổi mẫu hay huỷ, Khách Yêu báo càng sớm càng tốt. Khi Tiệm chưa bắt đầu làm thì việc đổi rất dễ. Khi bánh đã vào bếp, hai bên sẽ trao đổi theo phần việc đã làm.'] },
  { id: 'giao', h: 'Giao và nhận bánh', p: [`Khách Yêu lấy bánh tại ${site.address}, hoặc nhờ Tiệm gọi giao tận nơi. Phí giao tính theo quãng đường và được báo cùng lúc với giá bánh.`, 'Khi nhận, Khách Yêu mở hộp xem mẫu, tên và lời nhắn trước khi người giao rời đi.'] },
  { id: 'loi', h: 'Khi bánh có vấn đề', p: ['Bánh sai chữ, sai mẫu đã chốt hoặc bị xô lệch lúc giao, Khách Yêu chụp ảnh và nhắn Tiệm ngay khi nhận để Tiệm tìm cách xử lý kịp giờ tiệc.'] },
  { id: 'di-ung', h: 'Dị ứng và thành phần', p: ['Su kem có bột mì, trứng, sữa. Nhiều lớp phủ có hạnh nhân, đậu phộng. Nếu trong tiệc có người dị ứng, Khách Yêu ghi vào phiếu để Tiệm tư vấn mẫu phù hợp.'] },
  { id: 'rieng-tu', h: 'Thông tin cá nhân', p: ['Web không lưu phiếu đặt trên máy chủ. Tên, số điện thoại và địa chỉ chỉ nằm trong nội dung Khách Yêu tự gửi qua Zalo, Tiệm dùng để làm và giao bánh. Giỏ bánh được lưu ngay trên máy của Khách Yêu.'] },
];

export default function Page() {
  return (
    <>
      <PageTop title="Chính sách đặt bánh" text="Những điều Tiệm và Khách Yêu cùng rõ với nhau trước khi làm bánh." puffs={['cheese', 'pink-pearl', 'mango-l']} />
      <section className="wrap grid items-start gap-10 pt-18 md:pt-28 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <nav aria-label="Mục lục" className="rounded-card bg-butter p-6 lg:sticky lg:top-32"><ul className="space-y-2.5">{parts.map((x) => <li key={x.id}><a href={`#${x.id}`} className="font-bold hover:text-berry">{x.h}</a></li>)}</ul></nav>
        <div className="space-y-10">{parts.map((x) => <section key={x.id} id={x.id} className="scroll-mt-28"><h2 className="h-md">{x.h}</h2>{x.p.map((t) => <p key={t} className="mt-3 max-w-[44rem] text-[1.1rem]">{t}</p>)}</section>)}
          <p className="max-w-[44rem] rounded-card bg-cream p-6">Còn điều gì chưa rõ, Khách Yêu gọi <a href={`tel:${site.phone}`} className="link font-extrabold">{site.phoneText}</a> hoặc nhắn <a href={site.zalo} target="_blank" rel="noopener noreferrer" className="link font-extrabold">Zalo của Tiệm</a>.</p>
        </div>
      </section>
    </>
  );
}
