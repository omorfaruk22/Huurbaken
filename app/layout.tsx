import type { Metadata } from 'next';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/dm-serif-display/400.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Huurbaken | Verkoop uw verhuurde vastgoed met vertrouwen',
  description: 'Huurbaken koopt woningen en appartementen rechtstreeks van eigenaren, ook wanneer deze verhuurd zijn. Ontdek een helder en persoonlijk verkooptraject.',
  openGraph: { title: 'Huurbaken — Vastgoed verkopen, helder geregeld', description: 'Een persoonlijke en transparante route voor de verkoop van uw verhuurde vastgoed.', type: 'website', locale: 'nl_NL' },
  icons: { icon: '/favicon.svg' },
  robots: { index: true, follow: true }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="nl"><body className="antialiased">{children}</body></html>;
}
