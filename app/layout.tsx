import type { Metadata } from 'next';
import { Cormorant_Garamond, EB_Garamond } from 'next/font/google';
import BoardFit from '@/components/BoardFit';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import JsonLd from '@/components/JsonLd';
import { cities, websiteLd } from '@/content/seo';
import { projects } from '@/content/projects';
import { site } from '@/content/site';
import './globals.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const body = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.title,
  authors: [{ name: 'Yan', url: site.url }],
  creator: 'Yan',
  keywords: ['interior designer', 'architectural designer', 'San Francisco Bay Area', 'residential remodel', 'home addition', 'kitchen remodel', 'bathroom remodel', 'commercial interior design', ...cities],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: site.title,
    title: site.title,
    description: site.description,
    url: '/',
    locale: 'en_US',
    images: [{ url: projects[0].cover.src, alt: projects[0].cover.alt }],
  },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description, images: [projects[0].cover.src] },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <JsonLd data={websiteLd} />
        <SiteHeader />
        <main className="boards">{children}</main>
        <SiteFooter />
        <BoardFit />
      </body>
    </html>
  );
}
