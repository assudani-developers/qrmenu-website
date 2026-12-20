export const metadata = { title: 'Terms of Service', alternates: { canonical: '/terms' } };
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-serif text-5xl font-bold">Terms of Service</h1>
      <p className="mt-2 text-sm text-muted">Last updated: 19 November 2026</p>
      <div className="card mt-8 space-y-5 p-8 leading-relaxed [&_h2]:mb-1 [&_h2]:text-lg [&_h2]:font-extrabold [&_p]:text-muted">

<div><h2>The service</h2><p>ScanPlate provides a hosted digital menu, QR codes and table ordering tools.</p></div>
<div><h2>Pricing</h2><p>ScanPlate is currently free to use. There are no subscriptions, no in-app purchases and no hidden charges. If we ever introduce paid features, we will tell you in advance and nothing will be charged without your clear consent.</p></div>
<div><h2>Deleting your account</h2><p>You can delete your account at any time from the app (Account → Delete account) or by following the steps at /delete-account.</p></div>
<div><h2>Your content</h2><p>You are responsible for the accuracy of your menu, prices and taxes. Do not upload unlawful content.</p></div>
<div><h2>Availability</h2><p>We work to keep the service available but do not guarantee uninterrupted access.</p></div>
      </div>
    </main>
  );
}
