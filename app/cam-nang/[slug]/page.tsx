import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PostCard } from '@/components/Journal';
import { Pic } from '@/components/Pic';
import { Arrow } from '@/components/icons';
import { img } from '@/lib/images';
import { post, posts } from '@/lib/journal';

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = post((await params).slug);
  if (!p) return {};
  const i = img(p.image);
  return { title: p.title, description: p.lead, alternates: { canonical: `/cam-nang/${p.slug}` }, openGraph: { type: 'article', images: [{ url: i.src, width: i.w, height: i.h, alt: p.alt }] } };
}

export default async function Page({ params }: Props) {
  const p = post((await params).slug);
  if (!p) notFound();
  return (
    <>
      <article className="wrap grid items-start gap-10 pt-28 md:pt-36 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div className="lg:sticky lg:top-32"><div className="overflow-hidden rounded-[2.25rem] bg-blush"><Pic k={p.image} alt={p.alt} preload sizes="(min-width:1024px) 40vw, 92vw" maxH="72svh" className="mx-auto h-auto" /></div></div>
        <div>
          <p className="text-cocoa"><Link href="/cam-nang" className="link">Cẩm nang</Link> / {p.read}</p>
          <h1 data-rise className="h-lg mt-3 font-extrabold">{p.title}</h1>
          <p className="mt-5 max-w-[42rem] text-[1.25rem] leading-relaxed">{p.lead}</p>
          {p.body.map((s) => (
            <section key={s.h} className="mt-9 max-w-[42rem]">
              <h2 className="h-md">{s.h}</h2>
              {s.p?.map((t) => <p key={t} className="mt-3 text-[1.1rem]">{t}</p>)}
              {s.list && <ul className="mt-4 space-y-3">{s.list.map((t) => <li key={t} className="flex gap-3.5 text-[1.1rem]"><span aria-hidden="true" className="mt-2.5 size-2.5 shrink-0 rounded-full bg-choux" />{t}</li>)}</ul>}
            </section>
          ))}
          <Link href={p.cta.href} className="btn btn-ink mt-10">{p.cta.label} <Arrow className="size-5" /></Link>
        </div>
      </article>
      <section className="wrap pt-20 md:pt-28"><h2 data-rise className="h-lg">Đọc tiếp</h2><div data-pop className="mt-8 grid gap-4 md:gap-5 lg:grid-cols-2">{posts.filter((x) => x.slug !== p.slug).map((x) => <PostCard key={x.slug} p={x} />)}</div></section>
    </>
  );
}
