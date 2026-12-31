import Link from 'next/link';
import { posts, type Post } from '@/lib/journal';
import { Pic } from './Pic';
import { Arrow } from './icons';

export function PostCard({ p, wide }: { p: Post; wide?: boolean }) {
  return (
    <Link href={`/cam-nang/${p.slug}`} className={`group grid overflow-hidden rounded-card bg-cream transition-colors hover:bg-butter ${wide ? 'content-start' : 'grid-cols-[38%_1fr] items-center'}`}>
      <span className="block h-full overflow-hidden"><Pic k={p.image} alt={p.alt} sizes={wide ? '(min-width:1024px) 48vw, 92vw' : '(min-width:1024px) 18vw, 36vw'} className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${wide ? 'h-auto max-h-[30rem] object-[50%_70%]' : 'h-full min-h-40 object-[50%_65%]'}`} /></span>
      <span className={`block ${wide ? 'p-6 md:p-8' : 'p-4 md:p-6'}`}>
        <span className={`block font-display leading-tight font-bold ${wide ? 'text-[1.6rem] md:text-[2.1rem]' : 'text-[1.15rem] md:text-[1.45rem]'}`}>{p.title}</span>
        <span className={`mt-2 text-cocoa ${wide ? 'block' : 'hidden sm:block'}`}>{p.lead}</span>
        <span className="mt-3 inline-flex items-center gap-2 font-bold">{p.read} <Arrow className="size-5 transition-transform group-hover:translate-x-1.5" /></span>
      </span>
    </Link>
  );
}

export function Journal() {
  const [a, ...rest] = [posts[4], posts[0], posts[1], posts[3]];
  return (
    <section className="wrap pt-18 md:pt-28">
      <div className="flex flex-wrap items-end justify-between gap-5"><h2 data-rise className="h-lg max-w-[15ch]">Trước khi đặt, đọc nhanh vài mẹo</h2><Link href="/cam-nang" className="btn btn-line">Tất cả cẩm nang <Arrow className="size-5" /></Link></div>
      <div data-pop className="mt-8 grid gap-4 md:mt-12 md:gap-5 lg:grid-cols-2"><PostCard p={a} wide /><div className="grid gap-4 md:gap-5">{rest.map((p) => <PostCard key={p.slug} p={p} />)}</div></div>
    </section>
  );
}
