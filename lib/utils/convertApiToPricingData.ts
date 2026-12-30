
import { PlatformPricing, PricingPlan, Plan } from '../interface/pricing';
import { formatPlatformName } from './formatPlatformName';

/**
 * Convert raw API response into the shape the Pricing page expects.
 *
 * New fields added:
 *  • aiCreditsLimit   – per‑plan AI credit cap
 *  • maxUserLimit     – maximum users allowed
 *  • freeTrial        – boolean flag
 *  • trialDays        – number of trial days
 *  • minLicenses / maxLicenses – licence boundaries (nullable → undefined)
 *
 * currency: the code the prices are read in (see lib/utils/currency.ts).
 */
export function convertApiToPricingData(
  data: PlatformPricing[],
  currency: string
): Record<string, PricingPlan[]> {
  const result: Record<string, PricingPlan[]> = {};

  data.forEach((platformData) => {
    const tabKey = formatPlatformName(platformData.platform.name);

    result[tabKey] = platformData.plans.map((plan: Plan, index: number) => {
      // the price block in the chosen currency; a plan without one is a Contact sales plan
      const currencyData = plan.pricing?.find(
        (p: PricingPlan) => p.currency_code === currency
      );

      /* ---------- core values ---------- */
      const price        = currencyData?.amount || '0';
      const discount     = currencyData?.discount || 0;
      const discountType = currencyData?.discount_type || 'none';

      /* ---------- NEW values ---------- */
      const aiCreditsLimit = plan.ai_credits_limit ?? null;
      const maxUserLimit   = plan.max_user_limit ?? null;
      const freeTrial      = Boolean(plan.free_trial);   // 0 / 1 → false / true
      const trialDays      = plan.number_of_days ?? 0;
      const minLicenses    = plan.min_licenses ?? undefined;
      const maxLicenses    = plan.max_licenses ?? undefined;
      const recommended    = plan.mark_as_recommended ?? "No";
      const freeTrialUserLimit    = plan.free_trial_user_limit ?? 0;
      const freeTrialAiCreditLimit    = plan.free_trial_ai_credits_limit ?? 0
      ;

      return {
        /* existing fields */
        title: plan.name,
        description: plan.description,
        price,
        planType: plan.plan_type,
        planId: plan.id,
        planKey: plan.plan_key ?? null,
        limitRows: Array.isArray(plan.limits) ? plan.limits : null,
        moduleRows: Array.isArray(plan.modules) ? plan.modules : null,
        addonRows: Array.isArray(plan.addons) ? plan.addons : null,
        features: plan.feature,
        cta:'Get Started',
        highlight: index === 1,
        discount,
        discountType,
        currency_code: currency,
        freeTrialUserLimit,
        freeTrialAiCreditLimit,
        /* new fields surfaced to UI */
        aiCreditsLimit,
        maxUserLimit,
        freeTrial,
        trialDays,
        minLicenses,
        maxLicenses,
        recommended,
      } as PricingPlan;
    });
  });

  return result;
}
