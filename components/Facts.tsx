import { site } from '@/lib/site';
import { Milk, Pencil, Pin, Puff } from './icons';

const facts = [
  { Icon: Puff, title: 'Công nghệ Singapore', text: 'Vỏ su nướng vàng, dai mềm' },
  { Icon: Milk, title: 'Nguyên liệu nhập khẩu', text: 'Từ Úc và New Zealand' },
  { Icon: Pencil, title: 'Khách Yêu tự thiết kế', text: 'Dáng, vị, màu và lời nhắn' },
  { Icon: Pin, title: site.street, text: site.hours.text },
];

export function Facts() {
  return (
    <section aria-label="Về tiệm" className="wrap pt-14 md:pt-20">
      <ul data-pop className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
        {facts.map(({ Icon, title, text }) => (
          <li key={title} className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-butter md:size-16"><Icon className="size-7 md:size-8" /></span>
            <span><strong className="block font-display text-[1.15rem] leading-tight font-bold md:text-xl">{title}</strong><span className="text-cocoa">{text}</span></span>
          </li>
        ))}
      </ul>
    </section>
  );
}
