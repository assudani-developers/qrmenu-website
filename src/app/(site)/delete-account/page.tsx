export const metadata = { title: 'Delete your account', description: 'How to delete your ScanPlate account and data.', alternates: { canonical: '/delete-account' } };
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-serif text-5xl font-bold">Delete your ScanPlate account</h1>
      <p className="mt-2 text-sm text-muted">ScanPlate · by Assudani Developers</p>
      <div className="card mt-8 space-y-5 p-8 leading-relaxed [&_h2]:mb-1 [&_h2]:text-lg [&_h2]:font-extrabold [&_p]:text-muted [&_li]:text-muted">
        <div>
          <h2>Delete from the app (instant)</h2>
          <ol className="list-decimal space-y-1 pl-5">
            <li>Open the ScanPlate app and sign in.</li>
            <li>Go to the <strong>Account</strong> tab.</li>
            <li>Under <strong>Security</strong>, tap <strong>Delete account</strong>.</li>
            <li>Enter your password and tap <strong>Delete my account forever</strong>.</li>
          </ol>
        </div>
        <div>
          <h2>Can&apos;t open the app?</h2>
          <p>Email <a className="font-bold underline" href="mailto:assudanigroup@gmail.com?subject=Delete%20my%20ScanPlate%20account">assudanigroup@gmail.com</a> from the email address on your account with the subject &quot;Delete my ScanPlate account&quot; and your registered mobile number. We delete it within 7 days and confirm by email.</p>
        </div>
        <div>
          <h2>What gets deleted</h2>
          <p>Your restaurant profile, owner name, mobile number, email, password, menu, dish photos, tables, orders, guest list, bookings and feedback. Your QR code stops working.</p>
        </div>
        <div>
          <h2>What we keep</h2>
          <p>Nothing that identifies you. Server backups roll over and are fully cleared within 30 days.</p>
        </div>
      </div>
    </main>
  );
}
