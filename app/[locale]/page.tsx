import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import HuurbakenSite from '@/components/HuurbakenSite';
export function generateStaticParams() { return [{ locale: 'nl' }, { locale: 'en' }]; }
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const english = locale === 'en';
  return {
    title: english ? 'Huurbaken | Sell your rental property with confidence' : 'Huurbaken | Verkoop uw verhuurde vastgoed met vertrouwen',
    description: english ? 'Huurbaken buys homes and apartments directly from owners, including properties with tenants in place. Explore a clear, personal way to sell.' : 'Huurbaken koopt woningen en appartementen rechtstreeks van eigenaren, ook wanneer deze verhuurd zijn. Ontdek een helder en persoonlijk verkooptraject.',
    openGraph: { title: english ? 'Huurbaken — Property sales, made clear' : 'Huurbaken — Vastgoed verkopen, helder geregeld', description: english ? 'A personal, transparent route for selling your rental property.' : 'Een persoonlijke en transparante route voor de verkoop van uw verhuurde vastgoed.', locale: english ? 'en_GB' : 'nl_NL' }
  };
}
export default async function LocalizedPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!['nl', 'en'].includes(locale)) notFound();
  return <HuurbakenSite locale={locale as 'nl' | 'en'} />;
}
