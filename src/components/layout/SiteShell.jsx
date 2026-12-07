import Header from './Header';
import Footer from './Footer';
import { getPublicSettings } from '@/lib/publicData';

export default async function SiteShell({ children }) {
  const settings = await getPublicSettings();

  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-charcoal-900">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
    </div>
  );
}
