import type { Metadata, Viewport } from 'next';
import { Inter, Barlow_Condensed } from 'next/font/google';
import './globals.css';
import { ServiceWorkerRegistration } from '@/components/service-worker-registration';
import { CartProvider } from '@/lib/cart-context';

// Two typefaces: Barlow Condensed for headings (--font-display) and Inter
// for body copy and dense admin screens (--font-body).
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const barlow = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://scifi-networks.vercel.app'),
  title: {
    default: 'SciFi Networks — Connect Beyond Limits',
    template: '%s | SciFi Networks',
  },
  description:
    'SciFi Networks provides fast, reliable home and business Internet across Kemera, Nyanchwa, and growing service areas. Get connected, track your request, and get support — all in one place.',
  openGraph: {
    title: 'SciFi Networks — Connect Beyond Limits',
    description: 'Fast, reliable internet built for the way you live, work and play.',
    siteName: 'SciFi Networks',
    type: 'website',
    images: [{ url: '/brand/og-image.png', width: 1200, height: 630, alt: 'SciFi Networks. Connect beyond limits.' }],
  },
  twitter: { card: 'summary_large_image', images: ['/brand/og-image.png'] },
  manifest: '/manifest.json',
  applicationName: 'SciFi Networks',
  appleWebApp: { capable: true, title: 'SciFi', statusBarStyle: 'black-translucent' },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#08161F',
  viewportFit: 'cover',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${barlow.variable}`} suppressHydrationWarning>
      <head>
        {/* Night is the default. The saved choice is applied before first paint so there is no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('scifi-theme');document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark');}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`,
          }}
        />
      </head>
      <body className="font-body">
        <CartProvider>{children}</CartProvider>
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
