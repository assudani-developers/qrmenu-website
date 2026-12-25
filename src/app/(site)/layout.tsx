import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { fetchCatalog } from '@/lib/api';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const open = (await fetchCatalog())?.signupsOpen !== false;
  return (
    <>
      <Nav signupsOpen={open} />
      {children}
      <Footer />
    </>
  );
}
