import QRCode from 'qrcode';

export type QrTheme = { id: string; name: string; tier: string; blurb?: string; fg: string; bg: string; bg2: string; ink: string; frame: string; dots: boolean };

/** A real, scannable QR drawn as SVG: round dots or squares, finder eyes always solid so phones read it fast. */
export function QrSvg({ text, fg, dots, size = 160 }: { text: string; fg: string; dots: boolean; size?: number }) {
  const q = QRCode.create(text, { errorCorrectionLevel: 'M' });
  const n = q.modules.size, d = q.modules.data;
  const eye = (x: number, y: number) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  const cells: React.ReactNode[] = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (!d[y * n + x] || eye(x, y)) continue;
    cells.push(dots ? <circle key={`${x}-${y}`} cx={x + 0.5} cy={y + 0.5} r={0.42} /> : <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} />);
  }
  const Eye = ({ x, y }: { x: number; y: number }) => (
    <g>
      <rect x={x + 0.5} y={y + 0.5} width={6} height={6} rx={dots ? 1.8 : 0.6} fill="none" stroke={fg} strokeWidth={1} />
      <rect x={x + 2} y={y + 2} width={3} height={3} rx={dots ? 0.9 : 0.3} />
    </g>
  );
  return (
    <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} width={size} height={size} fill={fg} role="img" aria-label="QR code">
      {cells}
      <Eye x={0} y={0} /><Eye x={n - 7} y={0} /><Eye x={0} y={n - 7} />
    </svg>
  );
}

const Powered = ({ light = false }: { light?: boolean }) => (
  <div className="mt-2.5 text-center text-[8.5px] font-bold tracking-[.04em]" style={{ color: light ? 'rgba(255,255,255,.6)' : 'rgba(29,29,29,.52)' }}>
    Powered by Assudani Developers
  </div>
);

/** Five genuinely distinct printable QR standee cards mirroring the owner app. */
export default function QrDesign({ t, url, name = 'Saffron Courtyard', caption = 'Scan for menu' }: { t: QrTheme; url: string; name?: string; caption?: string }) {
  if (t.id === 'plain') {
    return <div className="grid place-items-center rounded-2xl bg-white p-5 shadow-sm"><QrSvg text={url} fg={t.fg} dots={t.dots} size={170} /></div>;
  }
  if (t.id === 'bistro_ticket') {
    return (
      <div className="relative overflow-hidden rounded-[18px] border border-[#1F1915]/20 bg-[#FCF8F0] shadow-md">
        <span aria-hidden className="absolute -left-3 top-[102px] size-6 rounded-full border border-[#1F1915]/15 bg-[#EEF0EB]" />
        <span aria-hidden className="absolute -right-3 top-[102px] size-6 rounded-full border border-[#1F1915]/15 bg-[#EEF0EB]" />
        <div className="px-5 pb-4 pt-4 text-center">
          <div className="flex items-center justify-between font-mono text-[9px] font-bold tracking-[.14em] text-[#C2410C]">
            <span>ADMIT · TABLE</span>
            <span className="rounded bg-[#C2410C] px-1.5 py-0.5 text-[8px] text-white">NO. 01</span>
          </div>
          <div className="mt-2 font-serif text-[21px] font-extrabold leading-tight text-[#1F1915]" style={{ fontFamily: 'var(--font-fraunces), serif' }}>{name}</div>
          <div className="mt-0.5 font-mono text-[7.5px] tracking-[.12em] text-[#1F1915]/60">DIGITAL MENU &amp; ORDERING PASS</div>
        </div>
        <div className="mx-5 border-t-2 border-dashed border-[#1F1915]/30" />
        <div className="px-5 pb-3.5 pt-4 text-center">
          <div className="mx-auto w-fit rounded-xl border-2 border-[#1F1915] bg-white p-2.5"><QrSvg text={url} fg="#1F1915" dots={false} size={132} /></div>
          <div className="mt-2.5 font-mono text-[8px] font-bold tracking-[.1em] text-[#1F1915]/70">— SCAN TO ORDER · NO APP —</div>
          <Powered />
        </div>
      </div>
    );
  }
  if (t.id === 'royal_arch') {
    const scallop = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="32" height="16" viewBox="0 0 32 16"><path d="M0 0h32v5c-4 0-7 2-8 5-2 0-6 1-8 5-2-4-6-5-8-5-1-3-4-5-8-5z" fill="#5B1410"/></svg>')}")`;
    return (
      <div className="overflow-hidden rounded-[22px] border-2 border-[#C99A3E] bg-[#FFFBF2] text-center shadow-md">
        <div className="relative bg-[#5B1410] px-4 pb-4 pt-3 text-white">
          <div className="text-[7.5px] font-extrabold tracking-[.22em] text-[#F3D899]">◆ ROYAL MENU ◆</div>
          <div className="mt-1 text-[21px] leading-tight" style={{ fontFamily: 'var(--font-rozha), Georgia, serif' }}>{name}</div>
          <div aria-hidden className="absolute inset-x-0 -bottom-3 h-4" style={{ backgroundImage: scallop, backgroundPosition: 'center', backgroundRepeat: 'repeat-x' }} />
        </div>
        <div className="px-5 pb-3.5 pt-6">
          <div className="mx-auto w-fit rounded-b-[14px] rounded-t-[84px] border-2 border-[#C99A3E] bg-white px-3 pb-3 pt-4 shadow-[0_8px_20px_-10px_rgba(201,154,62,.5)]">
            <QrSvg text={url} fg="#3A150A" dots size={126} />
          </div>
          <div className="mt-2.5 text-[14px] font-bold text-[#3A150A]" style={{ fontFamily: 'var(--font-cormorant), serif' }}>Scan with your phone camera</div>
          <Powered />
        </div>
      </div>
    );
  }
  if (t.id === 'artisan_fold') {
    return (
      <div className="overflow-hidden rounded-[20px] border-2 border-[#12372A] bg-[#FBFDF9] text-center shadow-md">
        <div className="relative bg-[#12372A] px-4 pb-7 pt-4 text-[#F6EFDB]">
          <div className="text-[20px] font-bold leading-tight" style={{ fontFamily: 'var(--font-fraunces), serif' }}>{name}</div>
          <div className="absolute -bottom-5 left-1/2 grid size-10 -translate-x-1/2 place-items-center rounded-full border-2 border-[#C59B38] bg-[#12372A] text-lg font-extrabold text-[#C59B38] ring-[3px] ring-[#FBFDF9]" style={{ fontFamily: 'var(--font-fraunces), serif' }}>
            {(name || 'S').charAt(0).toUpperCase()}
          </div>
        </div>
        <div className="px-5 pb-3 pt-7">
          <div className="text-[9px] font-extrabold tracking-[.16em] text-[#12372A]">{caption.toUpperCase()}</div>
          <div className="mx-auto mt-2.5 w-fit rounded-2xl border border-[#C59B38]/80 bg-white p-2.5"><QrSvg text={url} fg="#12372A" dots size={128} /></div>
          <div className="mx-2 mt-3 border-t border-dashed border-[#C59B38]" />
          <div className="mt-1.5 text-[7.5px] font-extrabold tracking-[.12em] text-[#12372A]/55">✂ FOLD HERE FOR TABLE TENT</div>
          <Powered />
        </div>
      </div>
    );
  }
  if (t.id === 'noir_acrylic') {
    return (
      <div className="relative rounded-[24px] border border-[#E7C779]/65 bg-gradient-to-br from-[#0E0A14] via-[#231436] to-[#0E0A14] px-5 pb-3.5 pt-4 text-center shadow-[0_14px_36px_-14px_rgba(231,199,121,.45)]">
        <div className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-[#E7C779]/45 bg-[#E7C779]/15 px-2.5 py-0.5 text-[8px] font-extrabold tracking-[.16em] text-[#E7C779]">
          <i className="size-1.5 rounded-full bg-emerald-400" />LIVE MENU
        </div>
        <div className="mt-2 text-[25px] font-bold leading-none text-white" style={{ fontFamily: 'var(--font-cormorant), serif' }}>{name}</div>
        <div className="mx-auto mt-3 w-fit rounded-[18px] bg-white p-3 shadow-[0_0_24px_-4px_rgba(231,199,121,.45)]">
          <QrSvg text={url} fg="#0E0A14" dots size={130} />
        </div>
        <div className="mt-3 text-[8px] font-extrabold tracking-[.14em] text-[#E7C779]/90">POINT CAMERA TO BROWSE &amp; ORDER</div>
        <Powered light />
      </div>
    );
  }
  // Default: scanhere (retro 3D offset-block sticker inspired by the user's photo)
  return (
    <div className="rounded-[26px] border border-[#1F1F1F]/15 bg-[#F6F3ED] px-5 pb-3.5 pt-4 text-center shadow-md">
      <div className="font-display text-[44px] font-black leading-[.86] tracking-[.03em] text-[#C53028]" style={{ WebkitTextStroke: '2px #1F1F1F', textShadow: '2px 2.5px 0 #1F1F1F' }}>SCAN</div>
      <div className="font-display text-[31px] font-black leading-[.96] tracking-[.04em] text-[#F4CE34]" style={{ WebkitTextStroke: '1.8px #1F1F1F', textShadow: '2px 2px 0 #1F1F1F' }}>HERE</div>
      <div className="relative mx-auto mt-3 w-fit">
        <div aria-hidden className="absolute -bottom-2 -right-2 left-2 top-2 rounded-[18px] border-2 border-[#1F1F1F] bg-[#9F221C]" />
        <div className="relative rounded-[18px] border-2 border-[#1F1F1F] bg-white p-2.5"><QrSvg text={url} fg="#1F1F1F" dots={false} size={128} /></div>
      </div>
      <div className="mx-1 mt-5 rounded-full border-2 border-[#1F1F1F] bg-[#F6F3ED] py-1 shadow-[0_3.5px_0_#F4CE34]">
        <span className="font-display text-[22px] font-black leading-none tracking-[.12em] text-[#F4CE34]" style={{ WebkitTextStroke: '1.5px #1F1F1F' }}>MENU</span>
      </div>
      <div className="mt-2 truncate text-[10.5px] font-extrabold text-[#1F1F1F]/85">{name}</div>
      <Powered />
    </div>
  );
}
