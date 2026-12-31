import Image from 'next/image';
import { img, type ImageKey } from '@/lib/images';

type Props = { k: ImageKey; alt: string; sizes: string; className?: string; preload?: boolean; eager?: boolean; quality?: 75 | 88; maxH?: string };

// Ảnh luôn mang đúng tỉ lệ gốc để không cắt mất bánh.
// maxH: chiều cao tối đa. Đổi ra bề rộng cụ thể để ảnh giữ sẵn chỗ khi chưa tải xong, chữ bên dưới không bị nhảy
export function Pic({ k, alt, sizes, className, preload, eager, quality = 88, maxH }: Props) {
  const i = img(k);
  return (
    <Image src={i.src} width={i.w} height={i.h} alt={alt} sizes={sizes} quality={quality} preload={preload} loading={eager ? 'eager' : undefined} fetchPriority={preload ? 'high' : undefined} className={className}
      style={maxH ? { width: `min(100%, calc(${maxH} * ${(i.w / i.h).toFixed(4)}))` } : undefined}
      placeholder={i.blur ? 'blur' : 'empty'} blurDataURL={i.blur} />
  );
}
