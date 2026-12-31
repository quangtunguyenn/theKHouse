import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OrderForm } from '@/components/OrderForm';
import { PageTop } from '@/components/PageTop';
import { Faq } from '@/components/Faq';

export const metadata: Metadata = { title: 'Đặt bánh', description: 'Điền phiếu đặt bánh su kem, bánh giấy gạo, bánh đốt cháy của The K House. Tiệm xác nhận giá và lịch qua Zalo.', alternates: { canonical: '/dat-banh' } };

export default function Page() {
  return (
    <>
      <PageTop title="Phiếu đặt bánh" text="Điền khoảng hai phút. Web soạn sẵn nội dung để Khách Yêu gửi Tiệm qua Zalo, Tiệm xác nhận giá và lịch rồi mới làm." puffs={['pink-almond-r', 'almond-l', 'orange-r']} />
      <Suspense fallback={<div className="min-h-screen" />}><OrderForm /></Suspense>
      <Faq />
    </>
  );
}
