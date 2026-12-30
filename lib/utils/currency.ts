import type { Plan, PlatformPricing } from '../interface/pricing';
import { formatPlatformName } from './formatPlatformName';

/**
 * Currencies of the pricing pages (2026-12-30: INR is shown beside USD again).
 *
 * Master decides what is sold: a currency is offered here only when every priced plan has a price in it, so a plan is
 * never shown as "Request for quote" just because one price is missing. With one currency left, no switch is shown.
 */
export interface PriceCurrency {
  code: string;
  symbol: string;
}

export const DEFAULT_CURRENCY: PriceCurrency = { code: 'USD', symbol: '$' };

/** Visitors in these time zones see this currency first, as Indian companies do on the app's Billing page. */
const HOME_CURRENCY: Record<string, string> = { 'Asia/Kolkata': 'INR', 'Asia/Calcutta': 'INR' };

type PriceRow = { amount: number | string; currency_code: string; currency_symbol: string };

/** Currencies the plans of one platform (tab) are sold in, USD first. */
export function soldCurrencies(data: unknown, platform: string): PriceCurrency[] {
  const platforms = Array.isArray(data) ? (data as PlatformPricing[]).filter((item) => item && 'platform' in item) : [];
  const priced = platforms
    .filter((item) => formatPlatformName(item.platform.name) === platform)
    .flatMap((item) => item.plans ?? [])
    .map((plan: Plan) => (Array.isArray(plan.pricing) ? (plan.pricing as PriceRow[]) : []).filter((row) => Number(row.amount) > 0))
    .filter((rows) => rows.length > 0);
  if (priced.length === 0) return [];

  return priced[0]
    .filter((row) => priced.every((rows) => rows.some((other) => other.currency_code === row.currency_code)))
    .map((row) => ({ code: row.currency_code, symbol: row.currency_symbol || `${row.currency_code} ` }))
    .sort((a, b) => Number(b.code === DEFAULT_CURRENCY.code) - Number(a.code === DEFAULT_CURRENCY.code));
}

/** The wanted currency when it is sold, else the one of the visitor's country, else USD. Browser only. */
export function pickCurrency(sold: PriceCurrency[], wanted?: string | null): PriceCurrency {
  const find = (code?: string | null) => sold.find((item) => item.code === (code ?? '').toUpperCase());

  return find(wanted) ?? find(HOME_CURRENCY[Intl.DateTimeFormat().resolvedOptions().timeZone]) ?? sold[0] ?? DEFAULT_CURRENCY;
}

/** "3,000" or "29.99": no decimals on a whole amount. */
export function amountText(value: number): string {
  return Number.isInteger(value)
    ? value.toLocaleString('en-US')
    : value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
