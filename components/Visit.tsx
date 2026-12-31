import { site } from '@/lib/site';
import { Clock, Mail, Phone, Pin } from './icons';

export function Visit({ heading = 'Ghé Tiệm ở Phú Nhuận' }: { heading?: string }) {
  return (
    <section className="wrap pt-18 md:pt-28">
      <div className="grid overflow-hidden rounded-[2.25rem] bg-butter lg:grid-cols-[1fr_1.25fr]">
        <div className="p-7 md:p-12">
          <h2 data-rise className="h-lg">{heading}</h2>
          <ul className="mt-7 space-y-5 text-[1.1rem]">
            <li className="flex gap-4"><Pin className="mt-0.5 size-6 shrink-0" /><span><strong className="block">{site.address}</strong><a className="link" href={site.maps} target="_blank" rel="noopener noreferrer">Mở trên Google Maps</a></span></li>
            <li className="flex gap-4"><Phone className="mt-0.5 size-6 shrink-0" /><span><a className="font-extrabold" href={`tel:${site.phone}`}>{site.phoneText}</a> (gọi, Zalo)<br />{site.landlines.map((l, i) => <span key={l.tel}>{i > 0 && ' hoặc '}<a className="whitespace-nowrap hover:underline" href={`tel:${l.tel}`}>{l.text}</a></span>)}</span></li>
            <li className="flex gap-4"><Clock className="mt-0.5 size-6 shrink-0" /><span><strong className="block">{site.hours.text}</strong>Ngày lễ nên gọi trước</span></li>
            <li className="flex gap-4"><Mail className="mt-0.5 size-6 shrink-0" /><a className="break-all hover:underline" href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
          <p className="mt-6">Bánh đặt làm riêng thì Khách Yêu nhắn trước, còn su lẻ cứ ghé Tiệm chọn tại quầy.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={site.maps} target="_blank" rel="noopener noreferrer" className="btn btn-ink">Chỉ đường</a>
            <a href={site.zalo} target="_blank" rel="noopener noreferrer" className="btn btn-line">Nhắn Zalo</a>
          </div>
        </div>
        <iframe src={site.mapEmbed} title="Bản đồ tới The K House, Huỳnh Văn Bánh, Phú Nhuận" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[22rem] w-full border-0 lg:h-full lg:min-h-[34rem]" />
      </div>
    </section>
  );
}
