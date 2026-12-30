'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, CheckCircle2, Clock, Loader2, Mail, MessageCircle, Phone } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { countryOptions, dialCodeFor, dialCodeOptions } from '@/lib/data/countries';
import { sendSalesEnquiry } from '@/lib/api/salesEnquiryApi';
import { usePricing } from '@/hooks/api/usePricing';
import { type PlatformPricing } from '@/lib/interface/pricing';
import { DEFAULT_CURRENCY, soldCurrencies } from '@/lib/utils/currency';

/*
 * "Contact sales" form (2026-12-14). The visitor picks what they need and leaves their details; master stores the
 * request (Master > Sales enquiries) and emails the sales team with Reply-To set to the visitor.
 * The option keys below must match App\Models\SalesEnquiry in the master app.
 */
const REQUIREMENTS = [
  'crm', 'finance', 'people', 'payroll', 'recruitment', 'work_center', 'procurement',
  'marketplace', 'help_desk', 'communication', 'ai_copilot', 'travel', 'integrations', 'data_migration',
] as const;
const COMPANY_SIZES = ['1-10', '11-30', '31-50', '51-100', '101-250', '251-500', '501-1000', '1000+'] as const;
const CONTACT_METHODS = [
  { key: 'email', Icon: Mail },
  { key: 'phone', Icon: Phone },
  { key: 'whatsapp', Icon: MessageCircle },
] as const;
const CONTACT_TIMES = ['any', 'morning', 'afternoon', 'evening'] as const;
// Named in messages (ContactSales.plans). A plan created on master later is recognised from the live plan list.
const PLAN_KEYS = ['starter', 'growth', 'business', 'enterprise'];
const SOURCES = ['pricing', 'app', 'website'];

type FieldKey =
  | 'requirements' | 'company_name' | 'country' | 'company_size' | 'name' | 'job_title' | 'email'
  | 'phone_code' | 'phone' | 'contact_method' | 'contact_time' | 'message' | 'consent';

type FormState = {
  company_name: string;
  country: string;
  company_size: string;
  name: string;
  job_title: string;
  email: string;
  phone_code: string;
  phone: string;
  contact_method: string;
  contact_time: string;
  message: string;
  consent: boolean;
  company_website: string;
};

const EMPTY: FormState = {
  company_name: '',
  country: '',
  company_size: '',
  name: '',
  job_title: '',
  email: '',
  phone_code: '',
  phone: '',
  contact_method: 'email',
  contact_time: 'any',
  message: '',
  consent: false,
  company_website: '',
};

const inputClass = (invalid: boolean) =>
  `h-11 w-full rounded-md border bg-white px-3 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#017f58]/25 ${
    invalid ? 'border-red-500 focus:border-red-500' : 'border-slate-300 focus:border-[#017f58]'
  }`;

export function ContactSalesForm() {
  const t = useTranslations('ContactSales');
  const locale = useLocale();
  const params = useSearchParams();

  const { data: livePlans } = usePricing();
  const wanted = params.get('plan') ?? '';
  const livePlan = (Array.isArray(livePlans) ? (livePlans as unknown as PlatformPricing[]) : [])
    .flatMap((platform) => platform.plans ?? [])
    .find((item) => wanted !== '' && item.plan_key === wanted);
  const plan = livePlan || PLAN_KEYS.includes(wanted) ? wanted : undefined;
  const planName = PLAN_KEYS.includes(wanted) ? t(`plans.${wanted}`) : livePlan?.name ?? '';
  // The currency the visitor was looking at on the pricing page (?currency=), when it is sold.
  const currency = soldCurrencies(livePlans, 'RINI').find((item) => item.code === (params.get('currency') ?? '').toUpperCase()) ?? DEFAULT_CURRENCY;
  const source = SOURCES.includes(params.get('source') ?? '') ? (params.get('source') as string) : 'website';

  // Country names come from the browser's Intl data, which differs from the server's (e.g. "Hong Kong" vs
  // "Hong Kong SAR China"), so the list is built after the page has loaded to avoid a hydration mismatch.
  const [countries, setCountries] = useState<ReturnType<typeof countryOptions>>([]);
  useEffect(() => setCountries(countryOptions(locale)), [locale]);
  const dialCodes = useMemo(() => dialCodeOptions(), []);

  const [form, setForm] = useState<FormState>(EMPTY);
  const [needs, setNeeds] = useState<string[]>([]);
  const [phoneCodeChosen, setPhoneCodeChosen] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [sent, setSent] = useState<{ reference: string | null; name: string; method: string } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const chooseCountry = (code: string) => {
    setForm((current) => ({
      ...current,
      country: code,
      // Follow the country until the visitor picks a code themselves.
      phone_code: phoneCodeChosen && current.phone_code ? current.phone_code : dialCodeFor(code) ?? current.phone_code,
    }));
    setErrors((current) => ({ ...current, country: undefined, phone_code: undefined }));
  };

  const toggleNeed = (key: string) => {
    setNeeds((current) => (current.includes(key) ? current.filter((k) => k !== key) : [...current, key]));
    setErrors((current) => ({ ...current, requirements: undefined }));
  };

  const validate = (): Partial<Record<FieldKey, string>> => {
    const found: Partial<Record<FieldKey, string>> = {};
    const digits = form.phone.replace(/\D+/g, '');

    if (needs.length === 0) found.requirements = t('errors.requirements');
    if (!form.company_name.trim()) found.company_name = t('errors.required');
    if (!form.country) found.country = t('errors.required');
    if (!form.company_size) found.company_size = t('errors.required');
    if (!form.name.trim()) found.name = t('errors.required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) found.email = t('errors.email');
    if (!form.phone_code) found.phone_code = t('errors.required');
    if (!/^[0-9 ()\-.]+$/.test(form.phone.trim()) || digits.length < 5 || digits.length > 15) found.phone = t('errors.phone');
    if (!form.consent) found.consent = t('errors.consent');

    return found;
  };

  const focusFirstError = (found: Partial<Record<FieldKey, string>>) => {
    const first = Object.keys(found)[0];
    if (!first) return;
    const target = document.querySelector<HTMLElement>(`[data-field="${first}"]`);
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target?.querySelector<HTMLElement>('input, select, textarea')?.focus({ preventScroll: true });
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstError(found);
      return;
    }

    setSending(true);
    const result = await sendSalesEnquiry({
      name: form.name.trim(),
      email: form.email.trim(),
      phone_code: form.phone_code,
      phone: form.phone.trim(),
      job_title: form.job_title.trim() || undefined,
      company_name: form.company_name.trim(),
      country: form.country,
      company_size: form.company_size,
      requirements: REQUIREMENTS.filter((key) => needs.includes(key)),
      contact_method: form.contact_method,
      contact_time: form.contact_time,
      message: form.message.trim() || undefined,
      plan_key: plan,
      currency: currency.code,
      locale,
      source,
      consent: form.consent,
      company_website: form.company_website,
    });
    setSending(false);

    if (result.ok) {
      setSent({ reference: result.reference, name: form.name.trim().split(/\s+/)[0] ?? '', method: form.contact_method });
      cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (result.kind === 'validation') {
      const serverErrors: Partial<Record<FieldKey, string>> = {};
      for (const key of Object.keys(result.errors)) {
        const field = key.split('.')[0] as FieldKey;
        serverErrors[field] = field === 'requirements' ? t('errors.requirements') : t('errors.invalid');
      }
      setErrors(serverErrors);
      focusFirstError(serverErrors);
      return;
    }

    setFormError(result.kind === 'throttled' ? t('errors.throttled') : t('errors.failed'));
  };

  const fieldError = (key: FieldKey) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[key]}
      </p>
    ) : null;

  const label = (htmlFor: string, text: string, optional = false) => (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-800">
      {text}
      {optional && <span className="ms-1 font-normal text-slate-500">{t('optional')}</span>}
    </label>
  );

  return (
    <section className="bg-[#f8fbfc] pt-28 pb-16 sm:pt-32 sm:pb-20" aria-labelledby="contact-sales-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-8">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1f567d]">{t('eyebrow')}</p>
          <h1 id="contact-sales-title" className="mt-4 text-3xl font-semibold leading-tight text-[#102a3f] sm:text-4xl">
            {t('title')}
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">{t('lead')}</p>

          {plan && (
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#e6f5ef] px-3 py-1 text-sm font-semibold text-[#017f58]">
              {t('planChip', { plan: planName })}
            </p>
          )}

          <h2 className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">{t('next.title')}</h2>
          <ol className="mt-4 space-y-4">
            {(['review', 'contact', 'quote'] as const).map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#017f58] text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-900">{t(`next.${step}.title`)}</span>
                  <span className="block text-sm leading-6 text-slate-600">{t(`next.${step}.body`)}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-600">
            {t('emailInstead')}{' '}
            <a href="mailto:sales@orixs.io" dir="ltr" className="font-semibold text-[#017f58] underline-offset-4 hover:underline">
              sales@orixs.io
            </a>
          </div>
        </aside>

        <div ref={cardRef} className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          {sent ? (
            <div className="py-8 text-center" role="status">
              <CheckCircle2 aria-hidden="true" size={52} className="mx-auto text-[#017f58]" />
              <h2 className="mt-5 text-2xl font-semibold text-[#102a3f]">{t('success.title', { name: sent.name })}</h2>
              <p className="mx-auto mt-3 max-w-md text-base leading-7 text-slate-600">{t(`success.body.${sent.method}`)}</p>
              {sent.reference && (
                <p className="mt-4 text-sm text-slate-500">
                  {t('success.reference')}{' '}
                  <span dir="ltr" className="font-semibold text-slate-800">
                    {sent.reference}
                  </span>
                </p>
              )}
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/pricing" className="inline-flex h-11 items-center justify-center rounded-md bg-[#017f58] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#01694a]">
                  {t('success.backToPricing')}
                </Link>
                <Link href="/" className="inline-flex h-11 items-center justify-center rounded-md border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50">
                  {t('success.home')}
                </Link>
              </div>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="relative space-y-9">
              <fieldset data-field="requirements">
                <legend className="text-lg font-semibold text-[#102a3f]">{t('needs.title')}</legend>
                <p className="mt-1 text-sm text-slate-500">{t('needs.hint')}</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {REQUIREMENTS.map((key) => {
                    const checked = needs.includes(key);
                    return (
                      <label
                        key={key}
                        className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${
                          checked ? 'border-[#017f58] bg-[#e6f5ef]' : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          name="requirements"
                          value={key}
                          checked={checked}
                          onChange={() => toggleNeed(key)}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-[#017f58]"
                          aria-describedby={errors.requirements ? 'requirements-error' : undefined}
                        />
                        <span>
                          <span className="block text-sm font-semibold text-slate-900">{t(`needs.items.${key}.label`)}</span>
                          <span className="block text-xs leading-5 text-slate-500">{t(`needs.items.${key}.hint`)}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
                {fieldError('requirements')}
              </fieldset>

              <fieldset>
                <legend className="text-lg font-semibold text-[#102a3f]">{t('company.title')}</legend>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2" data-field="company_name">
                    {label('company_name', t('company.name'))}
                    <input
                      id="company_name"
                      autoComplete="organization"
                      value={form.company_name}
                      maxLength={160}
                      onChange={(e) => set('company_name', e.target.value)}
                      className={inputClass(!!errors.company_name)}
                      aria-invalid={!!errors.company_name}
                    />
                    {fieldError('company_name')}
                  </div>
                  <div data-field="country">
                    {label('country', t('company.country'))}
                    <select
                      id="country"
                      autoComplete="country"
                      value={form.country}
                      onChange={(e) => chooseCountry(e.target.value)}
                      className={inputClass(!!errors.country)}
                      aria-invalid={!!errors.country}
                    >
                      <option value="">{t('select')}</option>
                      {countries.map((country) => (
                        <option key={country.code} value={country.code}>
                          {country.name}
                        </option>
                      ))}
                    </select>
                    {fieldError('country')}
                  </div>
                  <div data-field="company_size">
                    {label('company_size', t('company.size'))}
                    <select
                      id="company_size"
                      value={form.company_size}
                      onChange={(e) => set('company_size', e.target.value)}
                      className={inputClass(!!errors.company_size)}
                      aria-invalid={!!errors.company_size}
                    >
                      <option value="">{t('select')}</option>
                      {COMPANY_SIZES.map((size) => (
                        <option key={size} value={size}>
                          {t(`company.sizes.${size}`)}
                        </option>
                      ))}
                    </select>
                    {fieldError('company_size')}
                  </div>
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-lg font-semibold text-[#102a3f]">{t('details.title')}</legend>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div data-field="name">
                    {label('name', t('details.name'))}
                    <input
                      id="name"
                      autoComplete="name"
                      value={form.name}
                      maxLength={120}
                      onChange={(e) => set('name', e.target.value)}
                      className={inputClass(!!errors.name)}
                      aria-invalid={!!errors.name}
                    />
                    {fieldError('name')}
                  </div>
                  <div data-field="job_title">
                    {label('job_title', t('details.jobTitle'), true)}
                    <input
                      id="job_title"
                      autoComplete="organization-title"
                      value={form.job_title}
                      maxLength={120}
                      onChange={(e) => set('job_title', e.target.value)}
                      className={inputClass(!!errors.job_title)}
                    />
                    {fieldError('job_title')}
                  </div>
                  <div data-field="email">
                    {label('email', t('details.email'))}
                    <input
                      id="email"
                      type="email"
                      dir="ltr"
                      autoComplete="email"
                      value={form.email}
                      maxLength={191}
                      onChange={(e) => set('email', e.target.value)}
                      className={inputClass(!!errors.email)}
                      aria-invalid={!!errors.email}
                    />
                    {fieldError('email')}
                  </div>
                  <div data-field={errors.phone_code && !errors.phone ? 'phone_code' : 'phone'}>
                    {label('phone', t('details.phone'))}
                    <div className="flex gap-2" dir="ltr">
                      <select
                        aria-label={t('details.phoneCode')}
                        value={form.phone_code}
                        onChange={(e) => {
                          setPhoneCodeChosen(true);
                          set('phone_code', e.target.value);
                        }}
                        className={`${inputClass(!!errors.phone_code)} !w-28 shrink-0`}
                        aria-invalid={!!errors.phone_code}
                      >
                        <option value="">+…</option>
                        {dialCodes.map((code) => (
                          <option key={code} value={code}>
                            {code}
                          </option>
                        ))}
                      </select>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel-national"
                        inputMode="tel"
                        value={form.phone}
                        maxLength={32}
                        onChange={(e) => set('phone', e.target.value)}
                        className={inputClass(!!errors.phone)}
                        aria-invalid={!!errors.phone}
                      />
                    </div>
                    {fieldError('phone_code')}
                    {fieldError('phone')}
                  </div>
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-lg font-semibold text-[#102a3f]">{t('contact.title')}</legend>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {CONTACT_METHODS.map(({ key, Icon }) => {
                    const checked = form.contact_method === key;
                    return (
                      <label
                        key={key}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm font-semibold transition-colors ${
                          checked ? 'border-[#017f58] bg-[#e6f5ef] text-[#01694a]' : 'border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="contact_method"
                          value={key}
                          checked={checked}
                          onChange={() => set('contact_method', key)}
                          className="h-4 w-4 accent-[#017f58]"
                        />
                        <Icon aria-hidden="true" size={17} />
                        {t(`contact.methods.${key}`)}
                      </label>
                    );
                  })}
                </div>
                <div className="mt-4 max-w-xs">
                  <label htmlFor="contact_time" className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-800">
                    <Clock aria-hidden="true" size={15} className="text-slate-500" />
                    {t('contact.time')}
                  </label>
                  <select id="contact_time" value={form.contact_time} onChange={(e) => set('contact_time', e.target.value)} className={inputClass(false)}>
                    {CONTACT_TIMES.map((time) => (
                      <option key={time} value={time}>
                        {t(`contact.times.${time}`)}
                      </option>
                    ))}
                  </select>
                </div>
              </fieldset>

              <div data-field="message">
                {label('message', t('message.label'), true)}
                <textarea
                  id="message"
                  rows={4}
                  maxLength={2000}
                  value={form.message}
                  placeholder={t('message.placeholder')}
                  onChange={(e) => set('message', e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-[#017f58] focus:outline-none focus:ring-2 focus:ring-[#017f58]/25"
                />
              </div>

              {/* Honeypot: hidden from people, filled in by bots; master drops such requests. */}
              <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
                <label>
                  Company website
                  <input tabIndex={-1} autoComplete="off" value={form.company_website} onChange={(e) => set('company_website', e.target.value)} />
                </label>
              </div>

              <div data-field="consent">
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-600">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => set('consent', e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#017f58]"
                    aria-invalid={!!errors.consent}
                  />
                  <span>
                    {t.rich('consent', {
                      privacy: (chunks) => (
                        <Link href="/privacy" className="font-medium text-[#017f58] underline underline-offset-2">
                          {chunks}
                        </Link>
                      ),
                    })}
                  </span>
                </label>
                {fieldError('consent')}
              </div>

              {formError && (
                <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#017f58] px-6 text-base font-semibold text-white transition-colors hover:bg-[#01694a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#017f58] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
              >
                {sending ? (
                  <>
                    <Loader2 aria-hidden="true" size={18} className="animate-spin" />
                    {t('sending')}
                  </>
                ) : (
                  <>
                    {t('submit')}
                    <ArrowRight aria-hidden="true" size={17} className="rtl:rotate-180" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
