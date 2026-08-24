import type { Metadata } from 'next';
import '@/styles/globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CookieConsent from '@/components/layout/CookieConsent';
import CartDrawer from '@/components/cart/CartDrawer';
import MotionProvider from '@/components/providers/MotionProvider';

export const metadata: Metadata = {
  title: {
    default: 'LeatherForge — Craft With Your Hands | Professional Leather Craft Tools & Kits',
    template: '%s | LeatherForge',
  },
  description: 'Professional tools, kits & accessories for leather craft enthusiasts. Build handmade leather goods with precision cutting, punching, stitching, and edge tools.',
  keywords: ['leather craft tools', 'leather working kit', 'leather punch', 'stitching tools', 'edge beveler', 'leather craft supplies', 'leather craft starter kit'],
  openGraph: {
    title: 'LeatherForge — Craft With Your Hands',
    description: 'Professional Tools, Kits & Accessories For Leather Craft Enthusiasts',
    type: 'website',
    siteName: 'LeatherForge',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'LeatherForge - Craft With Your Hands' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LeatherForge — Craft With Your Hands',
    description: 'Professional Tools, Kits & Accessories For Leather Craft Enthusiasts',
    images: ['/og-image.jpg'],
  },
  metadataBase: new URL('https://christkoonce.com'),
  alternates: {
    canonical: '/',
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'LeatherForge',
  legalName: 'CHRISTKOONCE LLC',
  url: 'https://christkoonce.com',
  logo: 'https://christkoonce.com/og-image.jpg',
  description: 'Professional tools, kits & accessories for leather craft enthusiasts.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '5152 N Edgewood Dr Ste 1000',
    addressLocality: 'Provo',
    addressRegion: 'UT',
    postalCode: '84604',
    addressCountry: 'US',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'support@christkoonce.com',
  },
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'LeatherForge',
  url: 'https://christkoonce.com',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://christkoonce.com/shop/search?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-cream text-forge-black font-sans">
        <MotionProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
          />
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CartDrawer />
          <CookieConsent />
        </MotionProvider>
      </body>
    </html>
  );
}
