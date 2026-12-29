import { AxiosRequestHeaders, Method } from "axios";

export interface PricingSuccessResponse {
  status: "success";
  message: string;
  data: {
    redirectUrl: string;
    master_client_id: number;
    user_id: number;
    payment_link?: string | null;
    razorpay_id?: string | null;
    free_trial?: boolean; // 2026-12-13: true when master started a free trial (no payment link)
  };
}
export interface PricingSuccessResponse {
  status: "success";
  message: string;
  data: {
    redirectUrl: string;
    master_client_id: number;
    user_id: number;
    payment_link?: string | null; // Optional, may not always be present
    razorpay_id?: string | null; // Optional, may not always be present
    free_trial?: boolean; // 2026-12-13: true when master started a free trial (no payment link)
  };
}
export interface PlatformPricing {
  platform: {
    id: number;
    name: string;             // e.g., "rini-dev"
    display_name?: string;    // optional if not always present
    description: string;
  };
  plans: Plan[];
}
export type CountryCode = string;

export interface PincodeValidator {
  regex: RegExp;
  message: string;
}
export interface PartnerPlanPricing{
  amount:string;
  currency_code:string;
  currency_name: string;
  currency_symbol: string;
  discount: string;
  discount_type:string;
}

export interface MasterClientValidationErrors {
  details: Record<string, string[]>;
  company_name?: string[];
  company_email?: string[];
  website?: string[];
  business_mobile_country_code?: string[];
  business_mobile_number?: string[];
  country?: string[];
  state?: string[];
  pincode?: string[];
  timezone?: string[];
  language?: string[];
  status?: string[];
  admin_name?: string[];
  admin_email?: string[];
  admin_password?: string[];
  admin_mobile_number?: string[];
  role?: string[];
  deployment_type?: string[];
  custom_domain_name?: string[];
  cname?: string[];
  custom_saas_prefix?: string[];
  self_hosting_domain?: string[];
  start_date?: string[];
  platforms?: string[];
  ["platforms.*"]?: string[];
  licenses_limit?: string[];
}

export interface ValidationErrorResponse {
  status: "error";
  message: string;
  error: MasterClientValidationErrors;
}
export interface ValidationErrorDetails {
  [field: string]: string[];
}

export interface PricingFormValidationErrorResponse {
  message: string;
  error: {
    message: string;
    code: number;
    details: ValidationErrorDetails;
  };
}


export enum PricingActionType {
  ADD_MASTERCLIENT = "add_master_client"
}

export interface HandlePricingParams {
  method: Method;
  type: PricingActionType;
  data?: any;
  headers?: AxiosRequestHeaders | null;
  id?: string | number | null;
}
export interface HandlePartnerParams {
  method: Method;
  type: string;
  data?: any;
  headers?: AxiosRequestHeaders | null;
  id?: string | number | null;
}

/** Orixs sells its plans and add-ons in USD only since 2026-12-29 (master: config('subscription.currencies')). */
export const PRICE_CURRENCY = 'USD';
export const PRICE_SYMBOL = '$';

export interface PricingPlan {
  discount: number;
  discountType: string;
  title: string;
  planId?: number;
  price: string;
  features: string[];
  cta: string;
  highlight?: boolean;
  description?: string;
  currency_code:string;
  maxUserLimit?:number | null;
  /** Set for Orixs subscription plans (starter, growth, business, enterprise...): one flat price per company, no licences. */
  planKey?: string | null;
  recommended?:string | null;
  freeTrial: boolean;
  trialDays: number;
  aiCreditsLimit: number | null,
  freeTrialUserLimit?:number | null,
  freeTrialAiCreditLimit?:number | null,
  minLicenses?: number | null;
  maxLicenses?: number | null;
  /** 2026-12-14: every limit and module of an Orixs plan (null for older per-licence plans). */
  limitRows?: PlanLimitRow[] | null;
  moduleRows?: PlanModuleRow[] | null;
  /** 2026-12-18: add-ons this plan can buy on top (null for older per-licence plans). */
  addonRows?: PlanAddonRow[] | null;
}

/**
 * One Orixs plan limit from master: null = unlimited; trial_limit only when the plan has a free trial.
 * quoted (2026-12-29) = agreed per company on a Contact sales plan: "Above 50", "Quoted" or "Custom", not unlimited.
 */
export interface PlanLimitRow {
  key: string;
  label: string;
  group: string;                // team, sales, finance, work, commerce, ai, storage
  type: string;                 // seat, total, size (counted at any time) or monthly
  unit?: string | null;         // "GB" for a size
  limit: number | null;
  quoted?: { kind: 'above' | 'quoted' | 'custom'; value: number | null } | null;
  trial_limit: number | null;
}

/** A module an Orixs plan can leave out; trial_included is null when the plan has no free trial. */
export interface PlanModuleRow {
  key: string;
  label: string;
  included: boolean;
  trial_included: boolean | null;
}

/**
 * 2026-12-18: something an Orixs plan can buy on top: more of one limit (unit = how much one adds) or a module the
 * plan leaves out. prices = monthly price of one unit per currency; a currency missing here is not sold.
 */
export interface PlanAddonRow {
  key: string;
  kind: 'limit' | 'module';
  target: string;
  label: string;
  unit: number | null;
  prices: Record<string, number>;
  plan_keys: string[];
}

export interface Plan {
  id: number;
  name: string;
  display_name: string;
  description: string;
  plan_type: string;

  pricing: any;                 // detailed currency-based pricing array
  feature: any;                 // feature set array or object
  price: any;                   // fallback or summary price field (if used)
  currency: Currency;

  min_licenses: number | null;
  max_licenses: number | null;
  monthly_amounts: CurrencyAmount[];
  yearly_amounts: CurrencyAmount[];

  ai_credits_limit: number | null;
  max_user_limit: number | null;
  plan_key?: string | null;
  limits?: PlanLimitRow[] | null;     // 2026-12-14: Orixs plans only
  modules?: PlanModuleRow[] | null;   // 2026-12-14: Orixs plans only
  addons?: PlanAddonRow[] | null;     // 2026-12-18: Orixs plans only

  free_trial: number;           // 1 or 0
  free_trial_ai_credits_limit: number;           // 1 or 0
  free_trial_user_limit: number;           // 1 or 0
  number_of_days: number;       // trial duration

  mark_as_recommended: 'Yes' | 'No';
}


export interface CurrencyAmount {
  currency_id: number;
  currency_code: string;
  currency_name: string;
  currency_symbol: string;
  amount: string;
}

export interface Currency {
  code: string;
  name: string;
  symbol: string;
}
// interface PlatformPricing {
//   platform: {
//     id: number;
//     name: string; // e.g., "rini-insurance", "scene-one"
//     description: string;
//   };
//   plans: Plan[];
// }

export type PlanWithPlatform = {
  id: number;
  name: string;
  display_name: string;
  description: string;
  plan_type: string;
  pricing: any[]; // replace with actual pricing type if needed
  feature: string[];
  platformName: string;
  platformId: number | null;
  min_licenses: number | null;
};
