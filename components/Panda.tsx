// Gấu trúc vẽ lại từ favicon.svg của tiệm, bỏ nền trắng để đặt sau bánh
export function Panda({ className }: { className?: string }) {
  return (
    <svg viewBox="40 50 925 850" className={className} aria-hidden="true">
      <circle cx="250" cy="160" r="99" /><circle cx="741" cy="160" r="99" />
      <path d="M503 60C290 60 118 235 118 500L118 700H888L888 500C888 235 716 60 503 60Z" />
      <path fill="#fff" d="M503 103C315 103 160 262 160 470L236 655C300 600 400 556 505 556C610 556 706 600 770 655L848 470C848 262 691 103 503 103Z" />
      <path d="M118 495C70 540 50 610 50 680C50 762 85 812 140 840H255L330 700L236 656C226 640 250 592 270 562C292 528 304 500 285 477C260 452 200 454 158 470Z" />
      <path d="M888 495C936 540 955 610 955 680C955 762 920 812 868 840H750L676 700L770 656C780 640 756 592 736 562C714 528 700 500 719 477C746 452 806 454 850 470Z" />
      <path d="M236 655C300 590 400 556 505 556C610 556 706 590 770 655L800 840H205Z" />
      <path fill="#fff" d="M255 832C262 710 375 624 503 624C632 624 744 710 750 830Z" />
      <path d="M128 832C250 826 370 826 503 826C640 826 760 826 880 832L880 868Q880 886 862 885C740 880 640 880 503 880C370 880 260 880 146 885Q128 886 128 868Z" />
      <ellipse cx="363" cy="368" rx="64" ry="104" transform="rotate(32 363 368)" /><ellipse cx="633" cy="368" rx="64" ry="104" transform="rotate(-32 633 368)" />
      <ellipse cx="409" cy="340" rx="36" ry="29" fill="#fff" transform="rotate(12 409 340)" /><ellipse cx="587" cy="340" rx="36" ry="29" fill="#fff" transform="rotate(-12 587 340)" />
      <g fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round"><path d="M384 338C394 354 416 360 440 348" /><path d="M612 338C602 354 580 360 556 348" /></g>
      <path d="M458 487C466 463 540 463 550 487C549 506 528 530 514 540V566H494V540C480 530 461 508 458 487Z" />
      <g stroke="#000" strokeWidth="12" strokeLinecap="round"><path d="M392 551L432 567" /><path d="M615 551L575 567" /></g>
    </svg>
  );
}

// Đế ren tròn lót dưới bánh
export function Doily({ className }: { className?: string }) {
  const n = 28;
  const dots = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return { x: +(200 + Math.cos(a) * 178).toFixed(2), y: +(200 + Math.sin(a) * 178).toFixed(2), hx: +(200 + Math.cos(a) * 172).toFixed(2), hy: +(200 + Math.sin(a) * 172).toFixed(2) };
  });
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <mask id="doily"><rect width="400" height="400" fill="#fff" />{dots.map((d, i) => <circle key={i} cx={d.hx} cy={d.hy} r="6.500" fill="#000" />)}</mask>
      <g mask="url(#doily)" fill="currentColor"><circle cx="200" cy="200" r="178" />{dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r="20.500" />)}</g>
      <circle cx="200" cy="200" r="152" fill="none" stroke="var(--color-pink)" strokeWidth="1.500" strokeDasharray="3 7" strokeLinecap="round" />
    </svg>
  );
}
