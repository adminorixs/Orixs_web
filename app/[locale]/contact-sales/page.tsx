import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Navbar } from '@/components/Navbar';
import { FooterSection } from '@/components/FooterSection';
import { ContactSalesForm } from '@/components/ContactSalesForm';
import { isAppLocale, locales } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: isAppLocale(locale) ? locale : 'en', namespace: 'ContactSales' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: {
      canonical: `/${locale}/contact-sales`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/contact-sales`])),
    },
  };
}

export default async function ContactSalesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="flex min-h-screen flex-col bg-[#f8fbfc]">
      <Navbar />
      {/* The form reads ?plan=&currency=&source= from the address, so it renders on the client. */}
      <Suspense fallback={<div className="min-h-[70vh]" />}>
        <ContactSalesForm />
      </Suspense>
      <FooterSection />
    </main>
  );
}
