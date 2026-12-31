import Link from 'next/link';
import { notes, press } from '@/lib/feedback';
import { site } from '@/lib/site';
import { Pic } from './Pic';
import { Arrow } from './icons';

export function Press() {
  return (
    <ul data-pop className="grid gap-x-10 gap-y-9 md:grid-cols-3">
      {press.map((p) => (
        <li key={p.by} className="flex flex-col border-t-2 border-ink pt-5">
          <blockquote className="font-display text-[1.3rem] leading-snug font-semibold md:text-[1.45rem]">“{p.quote}”</blockquote>
          <a href={p.href} target="_blank" rel="noopener noreferrer" className="group mt-auto block pt-5">
            <strong className="link">{p.by}</strong><span className="mt-1 block text-cocoa">{p.about}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Feedback() {
  const [big, a, b] = notes;
  return (
    <section className="sec-out sec-in-top sec-in-bottom relative bg-cream">
      <div className="scallop top-0 [--edge:var(--color-milk)]" />
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 data-rise className="h-lg max-w-[17ch]">Khách Yêu gửi gì lên mặt bánh</h2>
          <Link href="/feedback" className="btn btn-line">Đọc thêm lời nhắn <Arrow className="size-5" /></Link>
        </div>
        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <figure>
            <div data-iris className="overflow-hidden rounded-card"><Pic k={big.image} alt="Khay trái cây với lá thư kỷ niệm 9 năm ngày cưới viết trên đế bánh" sizes="(min-width:1024px) 50vw, 92vw" className="h-auto w-full" /></div>
            <figcaption className="mt-5"><p className="font-icing text-[1.65rem] leading-snug font-bold text-berry md:text-[2.1rem]">{big.text}</p><p className="mt-2 text-cocoa">{big.from}</p></figcaption>
          </figure>
          <div className="grid content-between gap-10">
            {[a, b].map((n) => (
              <figure key={n.image} className="grid items-center gap-5 sm:grid-cols-[1fr_1fr] lg:grid-cols-[1.4fr_1fr]">
                <div data-iris className="overflow-hidden rounded-card"><Pic k={n.image} alt={n.from} sizes="(min-width:1024px) 26vw, (min-width:640px) 46vw, 92vw" className="h-auto w-full" /></div>
                <figcaption><p className="font-icing text-[1.6rem] leading-snug font-bold text-berry">{n.text}</p><p className="mt-2 text-cocoa">{n.from}</p></figcaption>
              </figure>
            ))}
          </div>
        </div>
        <h3 className="h-md mt-20 mb-8 md:mt-28">Các trang review viết về Tiệm</h3>
        <Press />
        <p className="mt-10"><a href={site.facebook} target="_blank" rel="noopener noreferrer" className="link font-bold">Xem bình luận của khách trên Facebook The K House</a></p>
      </div>
      <div className="scallop bottom-0 rotate-180 [--edge:var(--color-milk)]" />
    </section>
  );
}
