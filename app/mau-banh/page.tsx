import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Catalogue } from '@/components/Catalogue';
import { PageTop } from '@/components/PageTop';
import { Steps } from '@/components/Steps';

export const metadata: Metadata = { title: 'Mẫu bánh su kem, bánh giấy gạo, bó hoa su', description: 'Hơn 60 mẫu bánh thật của The K House: bánh sinh nhật xếp từ su kem, bó hoa su, bánh kem giấy gạo, khay trái cây và hộp quà.', alternates: { canonical: '/mau-banh' } };

export default function Page() {
  return (
    <>
      <PageTop title="Mẫu bánh của Tiệm" text="Toàn bộ là ảnh bánh Tiệm đã làm cho khách. Mẫu nào cũng ghi giá theo cỡ, Khách Yêu bấm vào để chọn." />
      <Suspense fallback={<div className="min-h-screen" />}><Catalogue /></Suspense>
      <Steps />
    </>
  );
}
