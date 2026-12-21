'use client';
import { Fragment, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Megaphone, MapPin, Star, UtensilsCrossed } from 'lucide-react';
import { VegMark } from './Sheets';
import { BADGE, Dish, MenuData, Template, inr, onColor, photos } from './types';

/** Premium light designs. The colours come from the design itself; `look` decides the header, photo shape and dish row. */
export const isLook = (x?: string) =>
  x === 'rajwada' || x === 'poster' || x === 'gulabi' || x === 'mogra' || x === 'kulhad' || x === 'sagar' || x === 'kesar' || x === 'mint';
const ease = [0.2, 0.8, 0.2, 1] as const;

/** Combo, offer and deal sections are shown as big offer cards in every design. */
export const isOfferSection = (name: string) => /\b(combos?|offers?|deals?)\b/i.test(name);

/** Ten-digit Indian mobile numbers inside owner text become tap-to-call links. */
export function PhoneText({ text }: { text: string }) {
  return <>{text.split(/(\b[6-9]\d{9}\b)/).map((s, i) => (i % 2 ? <a key={i} href={`tel:+91${s}`} className="font-extrabold underline underline-offset-2">{s}</a> : <Fragment key={i}>{s}</Fragment>))}</>;
}

/** The owner's announcement. "A | B | C" becomes a list, so every offer can be read at a glance. */
export function Announcement({ text }: { text: string }) {
  const lines = text.split('|').map((x) => x.trim()).filter(Boolean);
  if (lines.length < 2) {
    return (
      <div style={{ background: 'var(--p)', color: 'var(--onp)' }}>
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-5 py-3 text-sm font-bold"><Megaphone size={17} className="shrink-0" /><span><PhoneText text={text} /></span></div>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-3xl px-4 pb-1 pt-5">
      <div className="rounded-[var(--r)] px-5 py-4" style={{ background: 'var(--p)', color: 'var(--onp)' }}>
        <p className="text-[19px] font-bold leading-snug" style={{ fontFamily: 'var(--hf)' }}><PhoneText text={lines[0]} /></p>
        <ul className="mt-2 grid gap-1.5 text-[14px] font-semibold sm:grid-cols-2">
          {lines.slice(1).map((l) => <li key={l} className="flex items-start gap-2"><Check size={16} strokeWidth={3} className="mt-0.5 shrink-0" /><span><PhoneText text={l} /></span></li>)}
        </ul>
      </div>
    </div>
  );
}

const minPrice = (d: Dish) => (d.variants?.length ? Math.min(...d.variants.map((v) => v.price)) : d.offerPrice || d.price);

/** One combo or discounted dish, large enough to read across a table. */
export function OfferCard({ d, add, onOpen, className = '' }: { d: Dish; add: ReactNode; onOpen: () => void; className?: string }) {
  const img = photos(d)[0];
  const off = !d.variants?.length && d.offerPrice ? Math.round((1 - d.offerPrice / d.price) * 100) : 0;
  return (
    <article onClick={onOpen} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onOpen()}
      className={`relative flex cursor-pointer flex-col overflow-hidden ${className}`} style={{ background: 'var(--sf)', borderRadius: 'var(--r)', border: '1.5px solid var(--p)', opacity: d.isAvailable ? 1 : 0.55 }}>
      {img && <img src={img} alt={d.name} loading="lazy" className="aspect-[2/1] w-full object-cover" />}
      {off > 0 && <span className="absolute left-3 top-3 rounded-lg px-2.5 py-1 text-sm font-extrabold" style={{ background: 'var(--p)', color: 'var(--onp)' }}>{off}% off</span>}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start gap-2"><span className="mt-1.5"><VegMark veg={d.isVeg} size={14} /></span><h3 className="text-[22px] font-bold leading-tight" style={{ fontFamily: 'var(--hf)' }}>{d.name}</h3></div>
        {d.description && <p className="mt-1.5 text-[14.5px] leading-relaxed" style={{ color: 'var(--mu)' }}>{d.description}</p>}
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <span className="flex items-baseline gap-2">
            <b className="text-[34px] leading-none" style={{ fontFamily: 'var(--hf)', color: 'var(--p)' }}>{inr(minPrice(d))}{d.variants?.length ? '+' : ''}</b>
            {off > 0 && <s className="text-base" style={{ color: 'var(--mu)' }}>{inr(d.price)}</s>}
          </span>
          {d.isAvailable ? add : <span className="text-sm font-extrabold text-red-600">Sold out</span>}
        </div>
      </div>
    </article>
  );
}

const Tags = ({ d }: { d: Dish }) => {
  const tags = (d.tags || []).filter((t) => BADGE[t]);
  if (!tags.length) return null;
  return <div className="mt-1 flex flex-wrap gap-1">{tags.map((t) => <span key={t} className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-extrabold" style={{ background: 'var(--ps)', color: 'var(--p)' }}><Star size={10} fill="currentColor" />{BADGE[t]}</span>)}</div>;
};

/** Every size with its price, so guests need not open the dish to compare. */
const Sizes = ({ d }: { d: Dish }) => (
  <dl className="flex gap-x-4">
    {d.variants!.map((v) => <div key={v.id}><dt className="text-[11.5px] font-semibold" style={{ color: 'var(--mu)' }}>{v.name}</dt><dd className="text-[16px] font-extrabold leading-tight">{inr(v.price)}</dd></div>)}
  </dl>
);
const Price = ({ d, big }: { d: Dish; big?: boolean }) => (
  <span className="flex items-baseline gap-1.5"><b className={big ? 'text-[19px]' : 'text-[17px]'}>{inr(minPrice(d))}</b>{d.offerPrice ? <s className="text-xs" style={{ color: 'var(--mu)' }}>{inr(d.price)}</s> : null}</span>
);

export function LookCard({ d, look, add, onOpen, i }: { d: Dish; look: string; add: ReactNode; onOpen: () => void; i: number }) {
  const img = photos(d)[0];
  const act = d.isAvailable ? <div className="ml-auto">{add}</div> : <span className="text-xs font-extrabold text-red-600">Sold out</span>;
  const sized = !!d.variants?.length;
  const base = {
    initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-20px' }, transition: { duration: 0.45, ease, delay: Math.min(i * 0.04, 0.2) },
    onClick: onOpen, role: 'button', tabIndex: 0, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter') onOpen(); },
  };
  const name = (cls: string) => <div className="flex items-start gap-2"><span className="mt-[3px]"><VegMark veg={d.isVeg} size={13} /></span><h3 className={`font-bold leading-snug ${cls}`} style={{ fontFamily: 'var(--hf)' }}>{d.name}</h3></div>;
  const desc = d.description ? <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed" style={{ color: 'var(--mu)' }}>{d.description}</p> : null;

  if (look === 'mogra') {
    return (
      <motion.article {...base} className={`relative mt-14 flex cursor-pointer flex-col items-center p-3 pt-[74px] text-center`} style={{ background: 'var(--sf)', borderRadius: 'var(--r)', opacity: d.isAvailable ? 1 : 0.55 }}>
        {img
          ? <img src={img} alt={d.name} loading="lazy" className="absolute -top-12 left-1/2 size-[112px] -translate-x-1/2 rounded-full object-cover" style={{ border: '5px solid var(--bg)' }} />
          : <span aria-hidden className="absolute -top-12 left-1/2 grid size-[112px] -translate-x-1/2 place-items-center rounded-full bg-white" style={{ border: '5px solid var(--bg)', color: 'var(--p)' }}><UtensilsCrossed size={30} strokeWidth={1.6} /></span>}
        <h3 className="text-[16px] font-bold leading-snug" style={{ fontFamily: 'var(--hf)' }}><span className="mr-1.5 inline-block align-[-1px]"><VegMark veg={d.isVeg} size={13} /></span>{d.name}</h3>
        <Tags d={d} />
        {d.description && <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug" style={{ color: 'var(--mu)' }}>{d.description}</p>}
        <div className="mt-auto flex w-full flex-col items-center gap-2.5 pt-2.5">
          {sized ? <div className="text-[13px] font-bold">{d.variants!.map((v) => inr(v.price)).join(' / ')}</div> : <Price d={d} />}
          {d.isAvailable ? add : act}
        </div>
      </motion.article>
    );
  }
  if (look === 'gulabi') {
    return (
      <motion.article {...base} className="flex cursor-pointer items-center gap-3.5 py-4" style={{ borderTop: i ? '1px solid var(--line)' : undefined, opacity: d.isAvailable ? 1 : 0.55 }}>
        {img && <img src={img} alt={d.name} loading="lazy" className="size-[76px] shrink-0 rounded-full object-cover" />}
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            {name('text-[21px]')}
            {!sized && <><span aria-hidden className="mb-1 min-w-4 flex-1 self-end border-b-2 border-dotted" style={{ borderColor: 'var(--a)' }} /><Price d={d} big /></>}
          </div>
          <Tags d={d} />{desc}
          <div className="mt-2 flex flex-wrap items-end justify-between gap-2">{sized ? <Sizes d={d} /> : <span />}{act}</div>
        </div>
      </motion.article>
    );
  }
  if (look === 'poster') {
    return (
      <motion.article {...base} className="flex min-h-[132px] cursor-pointer overflow-hidden" style={{ background: 'var(--sf)', borderRadius: 'var(--r)', border: '2px solid var(--tx)', opacity: d.isAvailable ? 1 : 0.55 }}>
        <div className="flex min-w-0 flex-1 flex-col p-3.5">
          {name('text-[18px]')}<Tags d={d} />{desc}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-3">
            {sized ? <Sizes d={d} /> : <span className="rounded-md px-2 py-0.5" style={{ background: 'var(--a)', color: 'var(--tx)' }}><Price d={d} big /></span>}
            {act}
          </div>
        </div>
        {img && <img src={img} alt={d.name} loading="lazy" className="w-[34%] max-w-[190px] shrink-0 object-cover" style={{ borderLeft: '2px solid var(--tx)' }} />}
      </motion.article>
    );
  }
  if (look === 'kulhad') {
    return (
      <motion.article {...base} className="flex cursor-pointer gap-3.5 p-3" style={{ background: 'var(--sf)', borderRadius: 'var(--r)', border: '1px solid rgba(166,66,31,.22)', opacity: d.isAvailable ? 1 : 0.55 }}>
        {img && <img src={img} alt={d.name} loading="lazy" className="h-[104px] w-[92px] shrink-0 rounded-[12px] object-cover" />}
        <div className="flex min-w-0 flex-1 flex-col">
          {name('text-[18px]')}<Tags d={d} />{desc}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2.5">
            {sized ? <Sizes d={d} /> : <span className="rounded-lg px-2.5 py-0.5 font-extrabold" style={{ background: 'var(--ps)', color: 'var(--p)' }}><Price d={d} /></span>}
            {act}
          </div>
        </div>
      </motion.article>
    );
  }
  if (look === 'sagar') {
    return (
      <motion.article {...base} className="flex min-h-[118px] cursor-pointer overflow-hidden" style={{ background: 'var(--sf)', borderRadius: 'var(--r)', borderLeft: '4px solid var(--p)', borderTop: '1px solid var(--line)', borderRight: '1px solid var(--line)', borderBottom: '1px solid var(--line)', opacity: d.isAvailable ? 1 : 0.55 }}>
        <div className="flex min-w-0 flex-1 flex-col p-3.5">
          {name('text-[17.5px]')}<Tags d={d} />{desc}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-2.5">{sized ? <Sizes d={d} /> : <Price d={d} big />}{act}</div>
        </div>
        {img && <img src={img} alt={d.name} loading="lazy" className="w-[32%] max-w-[160px] shrink-0 object-cover" />}
      </motion.article>
    );
  }
  if (look === 'kesar') {
    return (
      <motion.article {...base} className="flex cursor-pointer items-center gap-3.5 p-3.5" style={{ background: 'var(--sf)', borderRadius: 'var(--r)', border: '1px solid var(--a)', opacity: d.isAvailable ? 1 : 0.55 }}>
        {img && <img src={img} alt={d.name} loading="lazy" className="size-[84px] shrink-0 rounded-[12px] object-cover" />}
        <div className="flex min-w-0 flex-1 flex-col">
          {name('text-[21px]')}<Tags d={d} />{desc}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-2">{sized ? <Sizes d={d} /> : <span className="font-extrabold" style={{ color: 'var(--p)' }}><Price d={d} big /></span>}{act}</div>
        </div>
      </motion.article>
    );
  }
  if (look === 'mint') {
    return (
      <motion.article {...base} className="flex cursor-pointer flex-col overflow-hidden" style={{ background: 'var(--sf)', borderRadius: 'var(--r)', border: '1px solid var(--line)', opacity: d.isAvailable ? 1 : 0.55 }}>
        {img && <img src={img} alt={d.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />}
        <div className="flex flex-1 flex-col p-3">
          {name('text-[15.5px]')}<Tags d={d} />
          {d.description && <p className="mt-1 line-clamp-2 text-[12px] leading-snug" style={{ color: 'var(--mu)' }}>{d.description}</p>}
          <div className="mt-auto flex items-center justify-between gap-2 pt-2.5">{sized ? <span className="text-[12.5px] font-bold">{d.variants!.map((v) => inr(v.price)).join(' / ')}</span> : <Price d={d} />}{d.isAvailable ? add : act}</div>
        </div>
      </motion.article>
    );
  }
  // rajwada: photos sit in a palace-window arch
  return (
    <motion.article {...base} className="flex cursor-pointer gap-4 p-3.5" style={{ background: 'var(--sf)', borderRadius: 'var(--r)', border: `1px solid var(--a)`, opacity: d.isAvailable ? 1 : 0.55 }}>
      {img && <img src={img} alt={d.name} loading="lazy" className="h-[124px] w-[100px] shrink-0 object-cover" style={{ borderRadius: '50px 50px 10px 10px', boxShadow: '0 0 0 2px var(--sf), 0 0 0 3.5px var(--a)' }} />}
      <div className="flex min-w-0 flex-1 flex-col">
        {name('text-[19px] !font-normal')}<Tags d={d} />{desc}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-2.5">{sized ? <Sizes d={d} /> : <Price d={d} big />}{act}</div>
      </div>
    </motion.article>
  );
}

/** Real food photos for the header: the cover first, then dishes from different sections. */
function headerPhotos(data: MenuData, n: number) {
  const out: string[] = data.restaurant.theme.coverUrl ? [data.restaurant.theme.coverUrl] : [];
  for (const c of data.categories) {
    const p = data.items.find((i) => i.category === c && photos(i).length);
    if (p && !out.includes(photos(p)[0])) out.push(photos(p)[0]);
  }
  return out.slice(0, n);
}

export function LookHeader({ data, T, table, look }: { data: MenuData; T: Template; table: string; look: string }) {
  const r = data.restaurant;
  const k = r.theme.logoSize === 's' ? 0.66 : r.theme.logoSize === 'm' ? 0.83 : 1;
  const open = r.store?.open !== false;
  const veg = data.items.length > 0 && data.items.every((i) => i.isVeg);
  const tagline = r.tagline || r.theme.welcome;
  const Logo = ({ size: full, ring }: { size: number; ring: string }) => { const size = Math.round(full * k); return (
    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5, ease }} className="grid shrink-0 place-items-center overflow-hidden rounded-full"
      style={{ width: size, height: size, background: r.theme.logoUrl ? '#fff' : T.primary, color: onColor(T.primary), boxShadow: `0 0 0 5px ${T.surface}, 0 0 0 7px ${ring}` }}>
      {r.theme.logoUrl ? <img src={r.theme.logoUrl} alt={`${r.name} logo`} className="size-full object-cover" /> : <span className="font-bold" style={{ fontFamily: 'var(--hf)', fontSize: size * 0.45 }}>{(r.name || '?').trim().charAt(0).toUpperCase()}</span>}
    </motion.div>
  ); };
  const facts = (center: boolean) => (
    <div className={`mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13.5px] font-bold ${center ? 'justify-center' : ''}`} style={{ color: 'var(--mu)' }}>
      <span className="inline-flex items-center gap-1.5" style={{ color: open ? '#15703a' : '#b42318' }}><i className="size-2 rounded-full bg-current" />{open ? 'Open now' : 'Kitchen closed'}</span>
      {veg && <span className="inline-flex items-center gap-1.5"><VegMark veg size={14} />Pure veg</span>}
      {r.openingHours && <span className="inline-flex items-center gap-1.5"><Clock size={14} />{r.openingHours}</span>}
      {r.city && <span className="inline-flex items-center gap-1.5"><MapPin size={14} />{r.city}</span>}
      {table && <span>{table}</span>}
    </div>
  );
  const title = (cls: string) => <h1 className={cls} style={{ fontFamily: 'var(--hf)', textWrap: 'balance' }}>{r.name}</h1>;

  if (look === 'poster') {
    const pics = headerPhotos(data, 2);
    return (
      <header className="relative overflow-hidden" style={{ background: T.accent, color: T.text }}>
        <div className="mx-auto max-w-3xl px-5 pb-6 pt-7">
          <div className="flex items-start justify-between">
            <Logo size={112} ring={T.text} />
            <div className="relative -mr-14 h-[190px] w-[230px] shrink-0">
              {pics[1] && <img src={pics[1]} alt="" className="absolute bottom-0 left-0 size-[104px] rounded-full object-cover" style={{ border: `3px solid ${T.text}` }} />}
              {pics[0] && <img src={pics[0]} alt="" className="absolute -top-10 right-0 size-[184px] rounded-full object-cover" style={{ border: `3px solid ${T.text}` }} />}
            </div>
          </div>
          {title('mt-3 text-[50px] font-extrabold leading-[.95] tracking-[-0.035em] sm:text-7xl')}
          {tagline && <p className="mt-2 max-w-[32ch] text-[16px] font-semibold">{tagline}</p>}
        </div>
        <div className="border-y-2 px-5 pb-3.5 [&>div]:mt-3.5" style={{ background: '#fff', borderColor: T.text }}><div className="mx-auto !mt-0 max-w-3xl">{facts(false)}</div></div>
      </header>
    );
  }
  if (look === 'gulabi') {
    const pics = headerPhotos(data, 3);
    return (
      <header className="px-5 pb-6 pt-8 text-center">
        <div className="mx-auto max-w-xl">
          {pics.length === 3 && (
            <div className="grid grid-cols-[1fr_1.25fr_1fr] items-end gap-2.5">
              {pics.map((p, i) => <img key={p} src={p} alt="" className={`w-full object-cover ${i === 1 ? 'h-[210px]' : 'h-[160px]'}`} style={{ borderRadius: '999px 999px 14px 14px' }} />)}
            </div>
          )}
          <div className={`relative flex justify-center `} style={pics.length === 3 ? { marginTop: -Math.round(56 * k) } : undefined}><Logo size={124} ring={T.accent} /></div>
          {title('mt-5 text-[52px] font-bold leading-[.95] sm:text-7xl')}
          {tagline && <p className="mx-auto mt-3 max-w-[34ch] text-balance text-[15.5px]" style={{ color: 'var(--mu)' }}>{tagline}</p>}
          {facts(true)}
        </div>
      </header>
    );
  }
  if (look === 'mogra') {
    const pics = headerPhotos(data, 1);
    return (
      <header>
        {pics[0] && <img src={pics[0]} alt="" className="h-[210px] w-full object-cover sm:h-[300px]" style={{ borderRadius: '0 0 50% 50% / 0 0 64px 64px' }} />}
        <div className={`relative mx-auto max-w-xl px-5 pb-4 text-center ${pics[0] ? '' : 'pt-10'}`} style={pics[0] ? { marginTop: -Math.round(66 * k) } : undefined}>
          <div className="flex justify-center"><Logo size={128} ring={T.accent} /></div>
          {title('mt-4 text-[42px] font-extrabold leading-none tracking-[-0.02em] sm:text-6xl')}
          {tagline && <p className="mx-auto mt-2.5 max-w-[34ch] text-balance text-[15.5px]" style={{ color: 'var(--mu)' }}>{tagline}</p>}
          {facts(true)}
        </div>
      </header>
    );
  }
  if (look === 'kulhad') {
    const pics = headerPhotos(data, 1);
    return (
      <header className="mx-auto max-w-3xl px-5 pb-4 pt-8">
        <div className="flex items-center gap-5 sm:gap-8">
          <div className="min-w-0 flex-1">
            <div className="mb-3 h-1 w-10 rounded-full" style={{ background: T.primary }} />
            {title('text-[40px] font-extrabold leading-[.98] sm:text-6xl')}
            {tagline && <p className="mt-2.5 text-[15px]" style={{ color: 'var(--mu)' }}>{tagline}</p>}
            {facts(false)}
          </div>
          <div className="relative shrink-0">
            {pics[0] ? (
              <img src={pics[0]} alt="" className="h-[190px] w-[132px] object-cover sm:h-[240px] sm:w-[180px]" style={{ borderRadius: '999px 999px 18px 18px' }} />
            ) : (
              <div className="h-[190px] w-[132px] sm:h-[240px] sm:w-[180px]" style={{ background: T.accent, opacity: 0.25, borderRadius: '999px 999px 18px 18px' }} />
            )}
            <div className="absolute -left-6 bottom-3"><Logo size={76} ring={T.accent} /></div>
          </div>
        </div>
      </header>
    );
  }
  if (look === 'sagar') {
    const pics = headerPhotos(data, 1);
    const wave = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0 40 C300 120 750 -20 1200 60 L1200 120 L0 120 Z" fill="${T.background}"/></svg>`)}")`;
    return (
      <header className="text-center">
        <div className="relative h-[168px] overflow-hidden sm:h-[220px]" style={{ background: `linear-gradient(135deg, ${T.primary}, ${T.primary}CC)` }}>
          {pics[0] && <img src={pics[0]} alt="" className="size-full object-cover opacity-25" />}
          <div aria-hidden className="absolute inset-x-0 -bottom-px h-14 bg-[length:100%_100%]" style={{ backgroundImage: wave }} />
        </div>
        <div className="relative mx-auto max-w-xl px-5 pb-4" style={{ marginTop: -Math.round(58 * k) }}>
          <div className="flex justify-center"><Logo size={116} ring={T.accent} /></div>
          {title('mt-4 text-[40px] font-extrabold leading-none tracking-[-0.025em] sm:text-6xl')}
          {tagline && <p className="mx-auto mt-2.5 max-w-[34ch] text-balance text-[15px]" style={{ color: 'var(--mu)' }}>{tagline}</p>}
          {facts(true)}
        </div>
      </header>
    );
  }
  if (look === 'kesar') {
    const pics = headerPhotos(data, 3);
    return (
      <header className="mx-auto max-w-2xl px-4 pb-3 pt-7 text-center">
        <div className="rounded-[24px] p-6 sm:p-8" style={{ background: T.surface, border: `1.5px solid ${T.accent}` }}>
          <div className="flex justify-center"><Logo size={108} ring={T.accent} /></div>
          {title('mt-4 text-[46px] font-bold leading-[.95] sm:text-6xl')}
          <div className="my-3 flex items-center justify-center gap-2.5" aria-hidden>
            <span className="h-px w-12" style={{ background: T.accent }} />
            <span className="text-[10px]" style={{ color: T.primary }}>◆</span>
            <span className="h-px w-12" style={{ background: T.accent }} />
          </div>
          {tagline && <p className="mx-auto max-w-[34ch] text-balance text-[15px]" style={{ color: 'var(--mu)' }}>{tagline}</p>}
          {pics.length > 0 && (
            <div className="mt-4 flex justify-center gap-2.5">
              {pics.map((p) => <img key={p} src={p} alt="" className="size-12 rounded-full object-cover" style={{ border: `2px solid ${T.accent}` }} />)}
            </div>
          )}
          {facts(true)}
        </div>
      </header>
    );
  }
  if (look === 'mint') {
    const pics = headerPhotos(data, 2);
    return (
      <header className="mx-auto max-w-2xl px-4 pb-3 pt-6 text-center">
        <div className="rounded-[26px] p-3.5 sm:p-4" style={{ background: T.surface, border: '1px solid var(--line)' }}>
          <div className="relative">
            <div className="grid grid-cols-2 gap-2">
              <div className="h-[130px] overflow-hidden rounded-[18px] sm:h-[170px]" style={{ background: 'var(--soft)' }}>{pics[0] && <img src={pics[0]} alt="" className="size-full object-cover" />}</div>
              <div className="h-[130px] overflow-hidden rounded-[18px] sm:h-[170px]" style={{ background: 'var(--soft)' }}>{(pics[1] || pics[0]) && <img src={pics[1] || pics[0]} alt="" className="size-full object-cover" />}</div>
            </div>
            <div className="relative flex justify-center" style={{ marginTop: -Math.round(44 * k) }}><Logo size={96} ring={T.accent} /></div>
          </div>
          <div className="px-2 pb-2">
            {title('mt-3 text-[38px] font-extrabold leading-none tracking-[-0.03em] sm:text-5xl')}
            {tagline && <p className="mx-auto mt-2 max-w-[34ch] text-balance text-[14.5px]" style={{ color: 'var(--mu)' }}>{tagline}</p>}
            {facts(true)}
          </div>
        </div>
      </header>
    );
  }
  // rajwada: a scalloped palace canopy with the logo hanging from its centre
  const scallop = (fill: string, y: number) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="30" viewBox="0 0 48 30"><path d="M0 0h48v${y}c-6 0-10 2-12 6-3 0-9 1-12 7-3-6-9-7-12-7-2-4-6-6-12-6z" fill="${fill}"/></svg>`)}")`;
  return (
    <header className="relative text-center">
      <div className="h-[112px]" style={{ background: T.primary }} />
      <div aria-hidden className="absolute inset-x-0 top-[111px] h-[30px]" style={{ backgroundImage: scallop(T.accent, 12), backgroundPosition: 'center', backgroundRepeat: 'repeat-x' }} />
      <div aria-hidden className="absolute inset-x-0 top-[111px] h-[30px]" style={{ backgroundImage: scallop(T.primary, 7), backgroundPosition: 'center', backgroundRepeat: 'repeat-x' }} />
      <div className="relative mx-auto max-w-xl px-5 pb-5" style={{ marginTop: -Math.round(84 * k) }}>
        <div className="flex justify-center"><Logo size={172} ring={T.accent} /></div>
        {title('mt-5 text-[46px] leading-none sm:text-7xl')}
        {tagline && <p className="mx-auto mt-3 max-w-[34ch] text-balance text-[15.5px]" style={{ color: 'var(--mu)' }}>{tagline}</p>}
        {facts(true)}
      </div>
    </header>
  );
}
