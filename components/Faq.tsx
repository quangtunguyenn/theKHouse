import { faq } from '@/lib/faq';
import { Plus } from './icons';

export function Faq() {
  return (
    <section className="wrap grid gap-8 pt-18 md:pt-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <h2 data-rise className="h-lg max-w-[11ch]">Khách Yêu hay hỏi</h2>
      <div className="border-b-2 border-ink">
        {faq.map((f) => (
          <details key={f.q} className="group border-t-2 border-ink">
            <summary className="flex list-none items-center justify-between gap-5 py-5 font-display text-[1.2rem] leading-snug font-bold md:text-[1.4rem] [&::-webkit-details-marker]:hidden">{f.q}<span className="grid size-10 shrink-0 place-items-center rounded-full bg-blush transition-transform duration-300 group-open:rotate-45"><Plus className="size-5" /></span></summary>
            <p className="max-w-[42rem] pb-6 text-cocoa">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
