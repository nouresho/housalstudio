import './globals.css';
import type { ReactNode } from 'react';
import IntroReveal from '@/components/IntroReveal';
import HoloEffects from '@/components/HoloEffects';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { Analytics } from '@vercel/analytics/next';

const SITE = 'https://housalstudio.vercel.app';
const DESCRIPTION = 'Housal Studio — studio de branding, création de contenu, sites web et applications à Agadir, Maroc.';

export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'Housal Studio — Create. Mark. Impact.', template: '%s | Housal Studio' },
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: 'Housal Studio',
    locale: 'fr_MA',
    url: SITE,
    title: 'Housal Studio — Create. Mark. Impact.',
    description: DESCRIPTION,
  },
  twitter: { card: 'summary_large_image' },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="fr">
      <body>
        <IntroReveal />
        <HoloEffects />
        {children}
        <WhatsAppFloat />
        <Analytics />
      </body>
    </html>
  );
}