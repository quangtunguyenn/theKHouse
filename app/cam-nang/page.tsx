import type { Metadata } from 'next';
import { Guests } from '@/components/Guests';
import { PostCard } from '@/components/Journal';
import { PageTop } from '@/components/PageTop';
import { posts } from '@/lib/journal';

export const metadata: Metadata = { title: 'Cẩm nang đặt bánh', description: 'Tính số su theo số người, cách đốt bánh an toàn, giữ su ngon và gợi ý lời nhắn viết trên bánh.', alternates: { canonical: '/cam-nang' } };

export default function Page() {
  const [a, b, ...rest] = posts;
  return (
    <>
      <PageTop title="Cẩm nang của Tiệm" text="Những câu Khách Yêu hay hỏi trước và sau khi nhận bánh, Tiệm viết lại cho dễ tìm." puffs={['orange-r', 'heart-kiwi', 'choco-white']} />
      <section className="wrap pt-18 md:pt-28">
        <div data-pop className="grid gap-4 md:gap-5 lg:grid-cols-2"><PostCard p={a} wide /><PostCard p={b} wide /></div>
        <div data-pop className="mt-4 grid gap-4 md:mt-5 md:gap-5 lg:grid-cols-3">{rest.map((p) => <PostCard key={p.slug} p={p} />)}</div>
      </section>
      <Guests />
    </>
  );
}
