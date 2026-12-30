'use client';

import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ArrowLeft } from 'lucide-react';
import { Link, useRouter } from '@/i18n/navigation';
import PricingForm from '@/components/form/pricingForm';
import PageLoader from '@/components/loader/PageLoader';
import { usePricing } from '@/hooks/api/usePricing';
import { convertApiToPricingData } from '@/lib/utils/convertApiToPricingData';
import { PlatformPricing, PricingPlan } from '@/lib/interface/pricing';
import { pickCurrency, soldCurrencies } from '@/lib/utils/currency';

/**
 * Sign-up page for one plan (added 2026-12-22).
 *
 * The plan cards on /pricing used to open this form in a popup, and a click outside the popup closed it and threw
 * away everything typed. The form now has its own page: only Cancel or Back to pricing leave it. The pricing page
 * puts the chosen plan, currency, billing period and licence count in the address; the plan itself (price, limits,
 * trial) is read again from master, so the form always shows the current price. A link without a currency, or with one
 * that is not sold, opens in the visitor's own (lib/utils/currency.ts).
 */

type Billing = 'monthly' | 'yearly';

/** How a plan is named in the address: its Orixs plan key (starter, growth), else its master plan id. */
const planRef = (plan: PricingPlan) => String(plan.planKey || plan.planId || plan.title);

/** Address of the sign-up page for one plan card of the pricing page. */
export function pricingSignUpHref(plan: PricingPlan, platform: string, currency: string, billing: Billing, licenses = 1): string {
  const query = new URLSearchParams({ plan: planRef(plan), platform, currency, billing });
  if (!plan.planKey && licenses > 1) query.set('licenses', String(licenses));

  return `/pricing/sign-up?${query.toString()}`;
}

export default function PricingSignUp() {
  const t = useTranslations('Pricing.signUpPage');
  const params = useSearchParams();
  const router = useRouter();

  const wanted = params.get('plan') ?? '';
  const platform = params.get('platform') || 'RINI';
  const billing: Billing = params.get('billing') === 'yearly' ? 'yearly' : 'monthly';
  const licenses = Math.max(1, Math.min(100, parseInt(params.get('licenses') ?? '1', 10) || 1));

  const { data, isLoading } = usePricing();
  const wantedCurrency = params.get('currency');
  const currency = useMemo(() => pickCurrency(soldCurrencies(data, platform), wantedCurrency), [data, platform, wantedCurrency]);
  const pricingHref = data ? `/pricing?currency=${currency.code}` : '/pricing';

  const plan = useMemo(() => {
    if (!wanted || !Array.isArray(data) || data.length === 0 || !('platform' in data[0])) return null;
    const plans = convertApiToPricingData(data as PlatformPricing[], currency.code)[platform] ?? [];

    // Only a plan with a price can be signed up for here; Enterprise goes to Contact sales.
    return plans.find((item) => planRef(item) === wanted && Number(item.price) > 0) ?? null;
  }, [data, wanted, platform, currency]);

  return (
    <section className="bg-[#f8fbfc] pt-28 pb-16 sm:pt-32 sm:pb-20" aria-label={t('title')}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <Link
          href={pricingHref}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#017f58] hover:text-[#01694a]"
        >
          <ArrowLeft aria-hidden="true" size={16} className="rtl:rotate-180" />
          {t('back')}
        </Link>

        {isLoading ? (
          <PageLoader />
        ) : plan ? (
          <PricingForm
            key={`${planRef(plan)}-${currency.code}-${billing}`}
            onClose={() => router.push(pricingHref)}
            selectedPlan={plan as any}
            selectedTab={plan.title}
            currency={currency}
            billingPeriod={billing}
            initialLicenseCount={licenses}
          />
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
            <h1 className="text-xl font-semibold text-[#102a3f]">{t('notFoundTitle')}</h1>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">{t('notFoundBody')}</p>
            <Link
              href={pricingHref}
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#017f58] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#01694a]"
            >
              {t('back')}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
