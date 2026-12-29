'use client';

import { PlusCircle } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { PRICE_CURRENCY, PRICE_SYMBOL, PlanAddonRow, PricingPlan } from '@/lib/interface/pricing';

/**
 * 2026-12-18: add-ons under the plan cards. A paid Orixs plan can buy more of one limit (+1 connected store, +500
 * products...) or a module it leaves out, for a monthly price per unit set on master (Plans > Add-on prices). Each
 * row says which plans can buy it. Only add-ons with a price are listed; prices are in USD (2026-12-29).
 * 2026-12-21: customers choose 1 to 12 months (12 cost 10) and extend an add-on from the app's Billing page.
 */
export default function PlanAddons({ plans }: { plans: PricingPlan[] }) {
  const t = useTranslations('Pricing.planAddons');
  const limitNames = useTranslations('Pricing.planLimits');
  const locale = useLocale();
  const number = new Intl.NumberFormat(locale);
  const money = (amount: number) =>
    PRICE_SYMBOL + (Number.isInteger(amount) ? amount.toLocaleString('en-US') : amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));

  const rows = new Map<string, { addon: PlanAddonRow; price: number; plans: string[] }>();
  plans.forEach((plan) => {
    (plan.addonRows ?? []).forEach((addon) => {
      const price = Number(addon.prices?.[PRICE_CURRENCY]);
      if (!(price > 0)) return;
      const row = rows.get(addon.key) ?? { addon, price, plans: [] };
      if (!row.plans.includes(plan.title)) row.plans.push(plan.title);
      rows.set(addon.key, row);
    });
  });
  if (rows.size === 0) return null;

  const name = (addon: PlanAddonRow) => {
    if (addon.kind === 'module') {
      const module = limitNames.has(`modules.${addon.target}`) ? limitNames(`modules.${addon.target}`) : addon.label;
      return t('module', { module });
    }
    const label = limitNames.has(`resources.${addon.target}`) ? limitNames(`resources.${addon.target}`) : addon.label;
    // File storage is sold in GB: "+10 GB File storage".
    const size = plans.flatMap((plan) => plan.limitRows ?? []).find((row) => row.key === addon.target)?.unit;
    return t('unit', { count: number.format(addon.unit ?? 1) + (size ? ` ${size}` : ''), label });
  };

  return (
    <div data-copilot-section="pricing-addons" className="mt-16 w-full max-w-4xl">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-[#102a3f] sm:text-3xl">{t('title')}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-500 sm:text-base">{t('subtitle')}</p>
        <p className="mx-auto mt-3 inline-block rounded-full bg-[#e8f6f0] px-4 py-1 text-sm font-medium text-[#017f58]">{t('lengths')}</p>
      </div>
      <ul className="mt-8 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {Array.from(rows.values()).map(({ addon, price, plans: planNames }) => (
          <li key={addon.key} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-start">
            <div className="flex min-w-0 items-start gap-3">
              <PlusCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#017f58]" />
              <div className="min-w-0">
                <p className="font-semibold text-[#102a3f]">{name(addon)}</p>
                <p className="text-xs text-slate-500">{t('plans', { plans: planNames.join(', ') })}</p>
              </div>
            </div>
            <p className="shrink-0 font-semibold text-[#102a3f]">
              <span dir="ltr">{money(price)}</span> <span className="text-sm font-normal text-slate-500">{t('perMonth')}</span>
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center text-xs text-slate-500">{t('note', { currency: PRICE_CURRENCY })}</p>
    </div>
  );
}
