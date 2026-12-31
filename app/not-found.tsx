import Link from 'next/link';
import { Panda } from '@/components/Panda';

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col items-center justify-center pt-32 text-center">
      <Panda className="w-44" />
      <h1 className="h-lg mt-6">Trang này hết bánh rồi</h1>
      <p className="mt-3">Đường dẫn không còn hoặc bị gõ nhầm.</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3"><Link href="/mau-banh" className="btn btn-ink">Xem mẫu bánh</Link><Link href="/" className="btn btn-line">Về trang chủ</Link></div>
    </section>
  );
}
