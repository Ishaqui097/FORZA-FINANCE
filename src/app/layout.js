import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL || '').trim();
let safeMetadataBase = new URL('http://localhost:3000');
try {
  if (rawSiteUrl) {
    safeMetadataBase = new URL(rawSiteUrl);
  }
} catch {
  safeMetadataBase = new URL('http://localhost:3000');
}

export const metadata = {
  metadataBase: safeMetadataBase,
  title: {
    default: 'FORZA Financial Services | Accounting, Taxation & Corporate Services',
    template: '%s | FORZA Financial Services',
  },
  description:
    'We help businesses simplify financial management, navigate taxation, maintain regulatory compliance, and make informed financial decisions through professional advisory and accounting solutions.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'FORZA Financial Services',
    title: 'FORZA Financial Services | Accounting, Taxation & Corporate Services',
    description:
      'Independent financial consulting, accounting, taxation, and regulatory compliance advisory.',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="antialiased bg-ivory-50 text-charcoal-900">{children}</body>
    </html>
  );
}
