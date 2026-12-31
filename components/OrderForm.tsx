'use client';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { cake, cakes, lines, type Line } from '@/lib/cakes';
import { clearCart, total, useCart } from '@/lib/cart';
import { gsap } from '@/lib/gsap';
import { mixes, shapeNames, type Mix, type Shape } from '@/lib/shapes';
import { fromPrice, vnd } from '@/lib/pricing';
import { site } from '@/lib/site';
import { CartLines } from './Cart';
import { Pic } from './Pic';
import { Arrow, Check, Copy, Phone } from './icons';

const today = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
type Errors = Partial<Record<'ten' | 'sdt' | 'ngay' | 'diachi', string>>;

function Field({ id, label, error, children, wide }: { id: string; label: string; error?: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={id} className="mb-2 block font-bold">{label}</label>
      {children}
      {error && <p id={`${id}-loi`} className="mt-1.5 font-bold text-berry">{error}</p>}
    </div>
  );
}

export function OrderForm() {
  const params = useSearchParams();
  const picked = cake(params.get('mau') ?? '');
  const shape = params.get('xep') as Shape | null;
  const mix = params.get('vi') as Mix | null;
  const own = shape && shape in shapeNames
    ? `Tự xếp: dáng ${shapeNames[shape].toLowerCase()}${shape === 'so' ? ` ${params.get('so') ?? ''}` : ''}${mix && mix in mixes ? `, vị ${mixes[mix].name.toLowerCase()}` : ''}` : '';
  const askedLine = params.get('dong');
  const guess = Number(params.get('gia'));
  const ownPrice = own && guess > 0 && guess < 5000000 ? guess : 0;
  const items = useCart();
  const has = items.length > 0;

  const [model, setModel] = useState<string>(picked?.slug ?? (own ? 'tu-xep' : ''));
  const [way, setWay] = useState<'tiem' | 'giao'>('tiem');
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const shown = cake(model);

  useEffect(() => {
    if (!message || !done.current) return;
    done.current.focus({ preventScroll: true });
    done.current.scrollIntoView({ block: 'center' });
    gsap.from(done.current, { scale: 0.92, opacity: 0, duration: 0.6, ease: 'back.out(1.8)' });
  }, [message]);

  const copy = async (text: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(true); } catch { setCopied(false); }
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? '').trim();
    const err: Errors = {};
    if (!v('ten')) err.ten = 'Khách Yêu cho Tiệm xin tên nhé';
    if (!/^(0|\+?84)\d{9}$/.test(v('sdt').replace(/[\s.-]/g, ''))) err.sdt = 'Số điện thoại cần đủ 10 số, ví dụ 0912 345 678';
    if (!v('ngay')) err.ngay = 'Chọn ngày nhận bánh';
    else if (v('ngay') < today()) err.ngay = 'Ngày nhận đã qua, chọn lại giúp Tiệm';
    if (way === 'giao' && !v('diachi')) err.diachi = 'Ghi địa chỉ để Tiệm báo phí giao';
    setErrors(err);
    const first = Object.keys(err)[0];
    if (first) { form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    const date = v('ngay').split('-').reverse().join('/');
    const lines_ = [
      'ĐẶT BÁNH THE K HOUSE',
      `Tên: ${v('ten')}`,
      `SĐT/Zalo: ${v('sdt')}`,
      ...(has ? ['Giỏ bánh:', ...items.map((x) => `- ${x.qty} x ${x.name} (${x.detail}): ${vnd(x.price * x.qty)}`), `Tạm tính: ${vnd(total(items))}, chưa gồm phí giao`] : []),
      (!has || model) && `${has ? 'Thêm mẫu' : 'Mẫu'}: ${model === 'tu-xep' ? `${own}${ownPrice ? `, khoảng ${vnd(ownPrice)}` : ''}` : shown ? `${shown.name}, từ ${vnd(fromPrice(shown))}` : 'Nhờ Tiệm tư vấn'}`,
      !has && `Dòng bánh: ${shown ? lines[shown.line] : v('dong') || 'Nhờ Tiệm tư vấn'}`,
      v('songuoi') && `Số người ăn: ${v('songuoi')}`,
      `Nhận: ${date}${v('gio') ? ` lúc ${v('gio')}` : ''}, ${way === 'giao' ? `giao tới ${v('diachi')}` : 'lấy tại Tiệm'}`,
      v('loinhan') && `Lời nhắn trên bánh: ${v('loinhan')}`,
      v('ghichu') && `Ghi chú: ${v('ghichu')}`,
      shown && `Ảnh mẫu: ${window.location.origin}/mau-banh/${shown.slug}`,
    ].filter(Boolean).join('\n');
    setCopied(false);
    setMessage(lines_);
    void copy(lines_);
  };
  const aria = (k: keyof Errors) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-loi` : undefined });

  return (
    <section className="wrap grid items-start gap-8 sec-top lg:grid-cols-[1.45fr_1fr] lg:gap-12">
      <form ref={form} onSubmit={submit} noValidate className="rounded-[2.25rem] bg-cream p-5 py-8 md:p-10">
        <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
          <Field id="ten" label="Tên Khách Yêu" error={errors.ten}><input id="ten" name="ten" autoComplete="name" className="field" {...aria('ten')} /></Field>
          <Field id="sdt" label="Số điện thoại hoặc Zalo" error={errors.sdt}><input id="sdt" name="sdt" type="tel" inputMode="tel" autoComplete="tel" className="field" {...aria('sdt')} /></Field>
          <Field id="mau" label={has ? 'Thêm một mẫu khác (nếu cần)' : 'Mẫu bánh'} wide>
            <select id="mau" name="mau" value={model} onChange={(e) => setModel(e.target.value)} className="field">
              <option value="">{has ? 'Không, chỉ lấy bánh trong giỏ' : 'Chưa chọn, nhờ Tiệm tư vấn'}</option>
              {own && <option value="tu-xep">{own}</option>}
              {(Object.keys(lines) as Line[]).map((l) => <optgroup key={l} label={lines[l]}>{cakes.filter((c) => c.line === l).map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</optgroup>)}
            </select>
          </Field>
          {!shown && !has && (
            <Field id="dong" label="Dòng bánh quan tâm" wide>
              <select id="dong" name="dong" className="field" defaultValue={own ? lines.su : askedLine && askedLine in lines ? lines[askedLine as Line] : ''}>
                <option value="">Nhờ Tiệm gợi ý</option>{Object.values(lines).map((l) => <option key={l}>{l}</option>)}
              </select>
            </Field>
          )}
          <Field id="ngay" label="Ngày nhận bánh" error={errors.ngay}><input id="ngay" name="ngay" type="date" className="field" {...aria('ngay')} /></Field>
          <Field id="gio" label="Giờ nhận"><input id="gio" name="gio" type="time" className="field" /></Field>
          <Field id="songuoi" label="Số người ăn" wide>
            <select id="songuoi" name="songuoi" className="field" defaultValue=""><option value="">Chưa rõ</option>{['Dưới 5 người', '5 đến 10 người', '10 đến 20 người', '20 đến 40 người', 'Trên 40 người'].map((x) => <option key={x}>{x}</option>)}</select>
          </Field>
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 font-bold">Cách nhận</legend>
            <div className="grid grid-cols-2 gap-2 rounded-[1.25rem] bg-white p-1.5">
              {([['tiem', 'Lấy tại Tiệm'], ['giao', 'Giao tận nơi']] as const).map(([k, t]) => (
                <label key={k} className={`grid min-h-12 place-items-center rounded-2xl px-2 text-center font-bold transition-colors has-focus-visible:outline-3 has-focus-visible:outline-berry ${way === k ? 'bg-ink text-white' : 'hover:bg-blush'}`}><input type="radio" name="cach" value={k} checked={way === k} onChange={() => setWay(k)} className="sr-only" />{t}</label>
              ))}
            </div>
          </fieldset>
          {way === 'giao' && <Field id="diachi" label="Địa chỉ giao" error={errors.diachi} wide><input id="diachi" name="diachi" autoComplete="street-address" className="field" placeholder="Số nhà, đường, phường, quận" {...aria('diachi')} /></Field>}
          <Field id="loinhan" label="Lời nhắn trên bánh" wide><input id="loinhan" name="loinhan" className="field" defaultValue={params.get('chu') ?? ''} placeholder="Ví dụ: Chúc mừng sinh nhật Mẹ yêu" /></Field>
          <Field id="ghichu" label="Ghi chú thêm" wide><textarea id="ghichu" name="ghichu" rows={4} className="field" placeholder="Màu sắc, vị thích hoặc kiêng, dị ứng, ngân sách…" /></Field>
        </div>

        <div className="mt-8">
          <label className="flex items-start gap-4">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="peer sr-only" />
            <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center border-[1.5px] border-ink transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-berry ${agree ? 'bg-ink text-white' : 'bg-white'}`}>{agree && <Check className="size-5" />}</span>
            <span className="pt-0.5">Tôi đã đọc và đồng ý với điều khoản và chính sách riêng tư</span>
          </label>
          {/* Nút tượng trưng: bấm vào không làm gì, theo yêu cầu */}
          <button type="button" className="mt-3 ml-11 border-b border-current pb-1 text-left text-cocoa">Điều khoản và chính sách riêng tư</button>
        </div>
        <button type="submit" className="btn btn-ink mt-8 w-full sm:w-auto">Soạn phiếu đặt bánh <Arrow className="size-5" /></button>

        {message && (
          <div ref={done} tabIndex={-1} className="mt-8 rounded-card bg-white p-5 outline-none md:p-8">
            <h2 className="h-md">Phiếu đã soạn xong, còn một bước gửi</h2>
            <p className="mt-2">{copied ? 'Nội dung đã được sao chép. Mở Zalo của Tiệm, dán vào khung chat rồi bấm gửi.' : 'Bấm sao chép, mở Zalo của Tiệm, dán vào khung chat rồi bấm gửi.'}</p>
            <pre className="mt-5 max-h-80 overflow-auto rounded-2xl bg-blush p-4 font-sans leading-relaxed whitespace-pre-wrap">{message}</pre>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={site.zalo} target="_blank" rel="noopener noreferrer" className="btn btn-ink">Mở Zalo để gửi</a>
              <button type="button" onClick={() => copy(message)} className="btn btn-line">{copied ? <Check className="size-5" /> : <Copy className="size-5" />}{copied ? 'Đã sao chép' : 'Sao chép'}</button>
            </div>
          </div>
        )}
      </form>

      <aside className={`space-y-5 lg:sticky lg:top-28 ${has ? 'max-lg:order-first' : 'max-lg:hidden'}`}>
        {has && (
          <div className="rounded-[2.25rem] bg-white p-6 shadow-[0_0_0_2px_var(--color-pink)] md:p-7">
            <div className="flex items-baseline justify-between gap-4"><h2 className="h-md">Giỏ bánh</h2><button type="button" onClick={clearCart} className="font-bold text-cocoa underline underline-offset-4 hover:text-berry">Bỏ hết</button></div>
            <CartLines items={items} />
            <p className="flex items-baseline justify-between border-t-2 border-ink pt-4"><span className="font-bold">Tạm tính</span><strong className="font-display text-[1.9rem] leading-none">{vnd(total(items))}</strong></p>
            <p className="mt-2 text-[.95rem] text-cocoa">Chưa gồm phí giao. Tiệm nhắn xác nhận rồi mới làm bánh.</p>
          </div>
        )}
        {(!has || model) && <div className="overflow-hidden rounded-[2.25rem] bg-blush max-lg:hidden">
          <Pic key={shown?.slug ?? 'mac-dinh'} k={shown?.slug ?? 'vong-su-hoa-hanh-nhan'} alt={shown?.name ?? 'Vòng su hoa hạnh nhân của The K House'} sizes="(min-width:1024px) 36vw, 92vw" maxH="62svh" className="mx-auto h-auto" />
          <div className="p-6"><p className="font-display text-2xl leading-tight font-bold">{shown?.name ?? (model === 'tu-xep' ? 'Mẫu Khách Yêu tự xếp' : 'Chưa chọn mẫu')}</p><p className="mt-1">{shown?.note ?? (model === 'tu-xep' ? `${own}.` : 'Không sao, Tiệm sẽ gợi ý theo dịp và người nhận.')}</p>{(shown || ownPrice > 0) && <p className="mt-2 font-display text-2xl font-bold text-berry">{shown ? `Từ ${vnd(fromPrice(shown))}` : `Khoảng ${vnd(ownPrice)}`}</p>}</div>
        </div>}
        <a href={`tel:${site.phone}`} className="flex items-center gap-4 rounded-card bg-butter p-6 max-lg:hidden"><Phone className="size-8 shrink-0" /><span><strong className="block font-display text-2xl leading-tight font-bold">{site.phoneText}</strong>Cần bánh gấp thì gọi cho Tiệm</span></a>
      </aside>
    </section>
  );
}
