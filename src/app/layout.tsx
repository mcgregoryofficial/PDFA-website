import type { Metadata } from 'next';
import './globals.css';
import Nav from '@/components/Nav';
import { THEME_INIT } from '@/components/ThemeToggle';
import Footer from '@/components/Footer';
import { ORG } from '@/data/org';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://pdfa.example';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'Protein Design For Africa — designing proteins for African health',
    template: '%s · Protein Design For Africa',
  },
  description:
    'PDFA is a student-led computational protein design initiative in Nigeria, designing protein binders against targets relevant to health in Africa and validating them with experimental partners.',
  keywords: [
    'protein design',
    'de novo protein design',
    'computational biology',
    'Africa',
    'Nigeria',
    'binder design',
    'structural bioinformatics',
  ],
  openGraph: {
    type: 'website',
    siteName: 'Protein Design For Africa',
    title: 'Protein Design For Africa',
    description: ORG.motto,
    url: SITE,
  },
  twitter: { card: 'summary_large_image' },
  robots: {
    // PREVIEW: the private preview must not be indexed. Flip this to allow indexing only
    // when PDFA authorises a public launch.
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        {/* Sets the saved or system theme before first paint, so there is no flash. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-clay focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
