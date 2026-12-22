import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Navbar } from '@/components/Navbar';
import { FooterSection } from '@/components/FooterSection';
import PricingSignUp from '@/components/pricing/PricingSignUp';
import { isAppLocale, locales } from '@/i18n/routing';

/**
 * /pricing/sign-up?plan=&platform=&currency=&billing= (added 2026-12-22): the plan sign-up form as its own page.
 * It used to be a popup on /pricing that lost everything typed when the visitor clicked outside it.
 */
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: isAppLocale(locale) ? locale : 'en', namespace: 'Pricing.signUpPage' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    // The page only makes sense with a plan picked on /pricing, so search engines are pointed there.
    robots: { index: false, follow: true },
    alternates: {
      canonical: `/${locale}/pricing/sign-up`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/pricing/sign-up`])),
    },
  };
}

export default async function PricingSignUpPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="flex min-h-screen flex-col bg-[#f8fbfc]">
      <Navbar />
      {/* The form reads the chosen plan from the address, so it renders on the client. */}
      <Suspense fallback={<div className="min-h-[70vh]" />}>
        <PricingSignUp />
      </Suspense>
      <FooterSection />
    </main>
  );
}
