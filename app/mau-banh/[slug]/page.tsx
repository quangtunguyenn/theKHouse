import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Pic } from '@/components/Pic';
import { Buy } from '@/components/Buy';
import { PriceCard } from '@/components/PriceCard';
import { Check, Oven, Phone, Pin, Tag } from '@/components/icons';
import { cake, cakes, lines, occasions } from '@/lib/cakes';
import { img } from '@/lib/images';
import { fromPrice, sizesOf, vnd } from '@/lib/pricing';
import { site } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => cakes.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = cake((await params).slug);
  if (!c) return {};
  const i = img(c.slug);
  return { title: `${c.name}, ${lines[c.line].toLowerCase()}`, description: `${c.note} Giá từ ${vnd(fromPrice(c))} tại The K House, Phú Nhuận.`, alternates: { canonical: `/mau-banh/${c.slug}` }, openGraph: { images: [{ url: i.src, width: i.w, height: i.h, alt: c.name }] } };
}

const change = ['Đổi màu, đổi vị nhân và lớp phủ', 'Viết tên, ngày và lời nhắn theo ý', 'Tăng giảm cỡ theo số người ăn'];

const notes = [
  { Icon: Tag, t: 'Giá đã gồm', d: 'Đế, hộp và chữ viết trên bánh. Phí giao báo riêng theo địa chỉ.' },
  { Icon: Oven, t: 'Ngon nhất trong ngày', d: 'Chưa ăn ngay thì đậy kín, để ngăn mát.' },
  { Icon: Pin, t: 'Nhận bánh', d: `Lấy tại ${site.street} hoặc nhờ Tiệm giao tận nơi.` },
];

export default async function Page({ params }: Props) {
  const c = cake((await params).slug);
  if (!c) notFound();
  const same = cakes.filter((x) => x.slug !== c.slug && x.line === c.line);
  const near = [...same, ...cakes.filter((x) => x.slug !== c.slug && x.line !== c.line && x.for.some((o) => c.for.includes(o)))].slice(0, 4);
  const ld = { '@context': 'https://schema.org', '@type': 'Product', name: c.name, description: c.note, image: `${site.url}${img(c.slug).src}`, brand: { '@type': 'Brand', name: 'The K House' }, offers: { '@type': 'AggregateOffer', priceCurrency: 'VND', lowPrice: fromPrice(c), highPrice: Math.max(...sizesOf(c).map((s) => s.price)), offerCount: sizesOf(c).length, availability: 'https://schema.org/MadeToOrder' } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <section className="wrap grid items-start gap-8 pt-28 md:pt-36 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="overflow-hidden rounded-[2.25rem] bg-blush"><Pic k={c.slug} alt={`${c.name}: ${c.note}`} preload sizes="(min-width:1024px) 52vw, 92vw" maxH="80svh" className="mx-auto h-auto" /></div>
        <div className="lg:sticky lg:top-32">
          <nav aria-label="Đường dẫn" className="flex flex-wrap gap-x-2 text-cocoa"><Link href="/mau-banh" className="link">Mẫu bánh</Link><span aria-hidden="true">/</span><Link href={`/mau-banh?dong=${c.line}`} className="link">{lines[c.line]}</Link></nav>
          <h1 data-rise className="h-lg mt-4 font-extrabold">{c.name}</h1>
          <p className="mt-4 max-w-[34rem] text-[1.15rem]">{c.note}</p>
          <p className="mt-4"><strong>Hợp cho:</strong> {c.for.map((o) => occasions[o]).join(', ')}</p>
          <Buy c={c} sizes={sizesOf(c)} />
          <ul className="mt-7 space-y-2.5">{change.map((t) => <li key={t} className="flex gap-3"><span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-butter"><Check className="size-4" /></span>{t}</li>)}</ul>
          <dl className="mt-7 divide-y divide-ink/10 rounded-card bg-cream px-6">{notes.map(({ Icon, t, d }) => <div key={t} className="relative py-4 pl-10"><dt className="font-bold"><Icon className="absolute top-4.5 left-0 size-6" />{t}</dt><dd className="text-cocoa">{d}</dd></div>)}</dl>
          <p className="mt-5">Muốn hỏi thêm về mẫu này? <a href={`tel:${site.phone}`} className="link inline-flex items-center gap-1.5 font-extrabold"><Phone className="size-4" />{site.phoneText}</a></p>
        </div>
      </section>
      <section className="wrap pt-20 md:pt-28">
        <h2 data-rise className="h-lg">Mẫu gần giống</h2>
        <div data-pop className="mt-8 grid grid-cols-2 items-start gap-x-3 gap-y-7 md:gap-5 lg:grid-cols-4">
          {near.map((n) => <PriceCard key={n.slug} c={n} sizes="(min-width:1024px) 24vw, 46vw" />)}
        </div>
      </section>
    </>
  );
}
