import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  ArrowRight,
  BadgePercent,
  Bot,
  ChevronDown,
  Handshake,
  Headset,
  KanbanSquare,
  Layers,
  LayoutGrid,
  ReceiptText,
  RefreshCw,
  Store,
  Target,
  UserCog,
  Users,
  Wrench,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { FooterSection } from '@/components/FooterSection';
import { ResellerEnquiryForm } from '@/components/reseller/ResellerEnquiryForm';
import { Link } from '@/i18n/navigation';
import { isAppLocale, locales } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

// The worked example on the page. Illustration only: every reseller's discount is agreed individually.
const EXAMPLE = { accounts: 50, listPrice: 20, discountPercent: 30 };

const BENEFITS = [
  { id: 'price', Icon: BadgePercent },
  { id: 'volume', Icon: Layers },
  { id: 'admin', Icon: UserCog },
  { id: 'product', Icon: LayoutGrid },
  { id: 'services', Icon: Wrench },
  { id: 'direct', Icon: Handshake },
] as const;

const WAYS = [
  { id: 'margin', Icon: BadgePercent },
  { id: 'renewals', Icon: RefreshCw },
  { id: 'services', Icon: Wrench },
] as const;

const STEPS = ['contact', 'agree', 'accounts', 'sell'] as const;

// Names come from the contact-sales form, so both pages call the modules the same thing.
const MODULES = [
  { id: 'crm', Icon: Target },
  { id: 'finance', Icon: ReceiptText },
  { id: 'people', Icon: Users },
  { id: 'work_center', Icon: KanbanSquare },
  { id: 'marketplace', Icon: Store },
  { id: 'help_desk', Icon: Headset },
  { id: 'ai_copilot', Icon: Bot },
] as const;

const FAQ = ['discount', 'minimum', 'technical', 'support'] as const;

const eyebrow = 'text-sm font-semibold uppercase tracking-[0.14em] text-[#1f567d]';
const heading = 'mt-4 text-3xl font-semibold leading-tight text-[#102a3f] sm:text-4xl';
const container = 'mx-auto max-w-7xl px-5 sm:px-6 lg:px-8';
const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#017f58]';
const primaryButton = `inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#017f58] px-5 text-base font-semibold text-white transition-colors hover:bg-[#01694a] ${focusRing}`;
const secondaryButton = `inline-flex h-12 items-center justify-center rounded-md border border-slate-300 bg-white px-5 text-base font-semibold text-slate-800 transition-colors hover:bg-slate-50 ${focusRing}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: isAppLocale(locale) ? locale : 'en', namespace: 'Reseller' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: {
      canonical: `/${locale}/reseller`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/reseller`])),
    },
  };
}

export default async function ResellerPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Reseller');
  const tSales = await getTranslations('ContactSales');

  const usd = (amount: number) => `$${amount.toLocaleString('en-US')}`;
  const monthly = (amount: number) => t('deal.perMonth', { amount: usd(amount) });
  const regularTotal = EXAMPLE.accounts * EXAMPLE.listPrice;
  const youKeep = (regularTotal * EXAMPLE.discountPercent) / 100;

  const dealRows = [
    { label: t('deal.accounts'), value: String(EXAMPLE.accounts) },
    { label: t('deal.listPrice'), value: monthly(EXAMPLE.listPrice) },
    { label: t('deal.regularTotal'), value: monthly(regularTotal) },
    { label: t('deal.discount'), value: `${EXAMPLE.discountPercent}%` },
    { label: t('deal.youPay'), value: monthly(regularTotal - youKeep) },
  ];

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-[#f8fbfc] pb-16 pt-28 sm:pb-20 sm:pt-32" aria-labelledby="reseller-title">
          <div className={`${container} grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16`}>
            <div>
              <p className={eyebrow}>{t('hero.eyebrow')}</p>
              <h1 id="reseller-title" className="mt-4 text-4xl font-semibold leading-[1.1] text-[#102a3f] sm:text-5xl rtl:leading-[1.35]">
                {t('hero.title')}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">{t('hero.lead')}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#apply" className={primaryButton}>
                  {t('hero.apply')}
                  <ArrowRight aria-hidden="true" size={17} className="rtl:rotate-180" />
                </a>
                <a href="#earn" className={secondaryButton}>
                  {t('hero.seeEarnings')}
                </a>
              </div>
              <p className="mt-6 max-w-xl text-sm leading-6 text-slate-500">{t('hero.note')}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold text-[#102a3f]">{t('deal.title')}</h2>
                <span className="rounded-full bg-[#eaf2f7] px-3 py-1 text-xs font-semibold text-[#1f567d]">{t('deal.badge')}</span>
              </div>
              <dl className="mt-5 divide-y divide-slate-100 text-sm">
                {dealRows.map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-slate-600">{label}</dt>
                    <dd className="whitespace-nowrap font-semibold text-slate-900">{value}</dd>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-4 pt-5">
                  <dt className="text-base font-semibold text-[#01694a]">{t('deal.youKeep')}</dt>
                  <dd className="whitespace-nowrap text-2xl font-semibold text-[#017f58]">{monthly(youKeep)}</dd>
                </div>
              </dl>
              <p className="mt-5 text-xs leading-5 text-slate-500">{t('deal.footnote')}</p>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white py-16 sm:py-20" aria-labelledby="benefits-title">
          <div className={container}>
            <p className={eyebrow}>{t('benefits.eyebrow')}</p>
            <h2 id="benefits-title" className={heading}>{t('benefits.title')}</h2>
            <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.map(({ id, Icon }) => (
                <article key={id}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#e6f5ee] text-[#017f58]">
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{t(`benefits.items.${id}.title`)}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{t(`benefits.items.${id}.description`)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="earn" className="scroll-mt-20 bg-[#10304a] py-16 text-white sm:py-20" aria-labelledby="earn-title">
          <div className={container}>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#7fd6b8]">{t('earn.eyebrow')}</p>
              <h2 id="earn-title" className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">{t('earn.title')}</h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">{t('earn.description')}</p>
            </div>
            <div className="mt-10 grid gap-8 border-t border-white/15 pt-10 md:grid-cols-3 md:gap-10">
              {WAYS.map(({ id, Icon }) => (
                <div key={id}>
                  <Icon aria-hidden="true" size={26} className="text-[#7fd6b8]" />
                  <h3 className="mt-4 text-lg font-semibold text-white">{t(`earn.ways.${id}.title`)}</h3>
                  <p className="mt-2 leading-7 text-slate-300">{t(`earn.ways.${id}.description`)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20" aria-labelledby="steps-title">
          <div className={container}>
            <p className={eyebrow}>{t('steps.eyebrow')}</p>
            <h2 id="steps-title" className={heading}>{t('steps.title')}</h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {STEPS.map((id, index) => (
                <li key={id} className="border-t-2 border-[#cfe3ee] pt-6">
                  <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-[#017f58] text-sm font-semibold text-white">
                    {index + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">{t(`steps.items.${id}.title`)}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{t(`steps.items.${id}.description`)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-[#f8fbfc] py-16 sm:py-20" aria-labelledby="product-title">
          <div className={`${container} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16`}>
            <div>
              <p className={eyebrow}>{t('product.eyebrow')}</p>
              <h2 id="product-title" className={heading}>{t('product.title')}</h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">{t('product.description')}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/#features" className={secondaryButton}>{t('product.features')}</Link>
                <Link href="/pricing" className={secondaryButton}>{t('product.pricing')}</Link>
              </div>
            </div>
            <ul className="divide-y divide-slate-200 border-y border-slate-200">
              {MODULES.map(({ id, Icon }) => (
                <li key={id} className="flex items-start gap-4 py-4">
                  <Icon aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-[#017f58]" />
                  <div>
                    <p className="font-semibold text-slate-900">{tSales(`needs.items.${id}.label`)}</p>
                    <p className="text-sm leading-6 text-slate-600">{tSales(`needs.items.${id}.hint`)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20" aria-labelledby="faq-title">
          <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
            <h2 id="faq-title" className="text-3xl font-semibold leading-tight text-[#102a3f] sm:text-4xl">{t('faq.title')}</h2>
            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {FAQ.map((id) => (
                <details key={id} className="group">
                  <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-semibold text-slate-900 [&::-webkit-details-marker]:hidden ${focusRing}`}>
                    {t(`faq.items.${id}.question`)}
                    <ChevronDown aria-hidden="true" size={20} className="shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="pb-5 leading-7 text-slate-600">{t(`faq.items.${id}.answer`)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <ResellerEnquiryForm />
      </main>
      <FooterSection />
    </>
  );
}
