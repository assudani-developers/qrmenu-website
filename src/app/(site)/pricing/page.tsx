import Link from 'next/link';
import { Check, ShieldCheck } from 'lucide-react';
import LeadForm from '@/components/LeadForm';
import { fetchCatalog } from '@/lib/api';

export const metadata = { title: 'Pricing', description: 'ScanPlate is free. Every feature for every restaurant: QR menu, table ordering, kitchen screen, reports and more. No card, no payment.', alternates: { canonical: '/pricing' } };

const features = [
  'Unlimited dishes and unlimited menu scans', 'Import your menu from a photo', 'All 10 premium menu designs and every QR design',
  'Logo, cover photo and 3 photos per dish', 'Order from the table with a live kitchen screen and printed slips', 'Dedicated table-wise QR codes, unlimited tables',
  'Call waiter / ask for bill buttons', 'Offer prices, add-ons and bestseller tags', 'Sales reports, guest list and table bookings',
  'Timed menu sections and stock tracking', 'Guest feedback and Google review link', 'No “Powered by” branding',
];

export default async function Pricing() {
  const closed = (await fetchCatalog())?.signupsOpen === false;
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-center font-display text-5xl font-extrabold">Pricing</h1>
      <p className="mx-auto mb-12 mt-3 max-w-xl text-center text-muted">ScanPlate is completely free right now. Every feature is included for every restaurant. No card, no payment, no trial limit.</p>
      <div className="jamun relative rounded-[30px] p-8 shadow-[0_40px_90px_-30px_rgba(34,21,46,.7)] ring-2 ring-[#f2cd7a]/60">
        <div className="font-display text-2xl font-extrabold text-lux">Free</div>
        <p className="mt-1 text-sm text-white/70">Everything, for every restaurant</p>
        <div className="mt-5 flex items-end gap-1">
          <span className="font-display text-5xl font-extrabold leading-none">₹0</span>
          <span className="pb-1 text-sm text-white/60">forever free for now</span>
        </div>
        <ul className="my-7 grid gap-2.5 sm:grid-cols-2">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm font-semibold"><Check size={16} className="mt-0.5 shrink-0 text-lux" /><span>{f}</span></li>
          ))}
        </ul>
        <Link href={closed ? '/contact' : '/download'} className="haldi block rounded-2xl py-3.5 text-center font-extrabold shadow-[0_14px_30px_-10px_rgba(245,181,10,.7)] transition-transform hover:-translate-y-0.5">{closed ? 'Request access' : 'Get ScanPlate free'}</Link>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-white/55"><ShieldCheck size={13} />No in-app purchases. Nothing to pay.</p>
      </div>
      <div className="mx-auto mt-16 max-w-xl"><LeadForm title="Questions? Talk to us" /></div>
    </main>
  );
}
