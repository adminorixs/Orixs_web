'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { countryOptions, dialCodeFor, dialCodeOptions } from '@/lib/data/countries';
import { sendSalesEnquiry } from '@/lib/api/salesEnquiryApi';

/*
 * Reseller enquiry (2026-12-25). It uses the same master endpoint as "Contact sales", so the request is stored in
 * Master > Sales enquiries, master admins get the bell and the sales address gets the email. That endpoint has no
 * reseller fields yet, so the reseller answers go at the top of the message, in English for the sales team.
 * REQUIREMENTS, COMPANY_SIZES and CONTACT_METHODS must match App\Models\SalesEnquiry in the master app.
 */
const REQUIREMENTS = [
  'crm', 'finance', 'people', 'payroll', 'recruitment', 'work_center', 'procurement',
  'marketplace', 'help_desk', 'communication', 'ai_copilot', 'travel',
] as const;
const COMPANY_SIZES = ['1-10', '11-30', '31-50', '51-100', '101-250', '251-500', '501-1000', '1000+'] as const;
const CONTACT_METHODS = ['email', 'phone', 'whatsapp'] as const;

const BUSINESS_TYPES = {
  it: 'IT or software company',
  agency: 'Marketing or web agency',
  consultant: 'Business or finance consultant',
  distributor: 'Distributor or existing reseller',
  individual: 'Independent seller',
  other: 'Other',
} as const;
const ACCOUNT_RANGES = {
  under25: 'Fewer than 25',
  '25to49': '25 to 49',
  '50to99': '50 to 99',
  '100plus': '100 or more',
  unsure: 'Not sure yet',
} as const;

type BusinessType = keyof typeof BUSINESS_TYPES;
type AccountRange = keyof typeof ACCOUNT_RANGES;

const EMPTY = {
  name: '',
  email: '',
  phone_code: '',
  phone: '',
  company_name: '',
  country: '',
  business_type: '',
  accounts: '',
  company_size: '',
  contact_method: 'email',
  message: '',
  consent: false,
  company_website: '',
};

type FormState = typeof EMPTY;
type FieldKey = keyof FormState | 'requirements';
type Errors = Partial<Record<FieldKey, string>>;

// Order on screen, so the first problem is the one we scroll to.
const FIELD_ORDER: FieldKey[] = [
  'name', 'email', 'phone_code', 'phone', 'contact_method', 'company_name', 'country', 'business_type',
  'company_size', 'accounts', 'requirements', 'message', 'consent',
];

const inputClass = (invalid: boolean) =>
  `h-11 w-full rounded-md border bg-white px-3 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#017f58]/25 ${
    invalid ? 'border-red-500 focus:border-red-500' : 'border-slate-300 focus:border-[#017f58]'
  }`;

export function ResellerEnquiryForm() {
  const t = useTranslations('Reseller.form');
  // Shared wording (labels, errors, consent) lives with the contact-sales form.
  const tSales = useTranslations('ContactSales');
  const locale = useLocale();

  // Built after load: the browser's country names can differ from the server's (hydration mismatch).
  const [countries, setCountries] = useState<ReturnType<typeof countryOptions>>([]);
  useEffect(() => setCountries(countryOptions(locale)), [locale]);
  const dialCodes = useMemo(() => dialCodeOptions(), []);

  const [form, setForm] = useState<FormState>(EMPTY);
  const [needs, setNeeds] = useState<string[]>([]);
  const [phoneCodeChosen, setPhoneCodeChosen] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [sent, setSent] = useState<{ reference: string | null; name: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sent) return;
    successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    successRef.current?.focus({ preventScroll: true });
  }, [sent]);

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

  const validate = (): Errors => {
    const found: Errors = {};
    const digits = form.phone.replace(/\D+/g, '');
    for (const key of ['name', 'phone_code', 'company_name', 'country', 'business_type', 'company_size', 'accounts'] as const) {
      if (!form[key].trim()) found[key] = tSales('errors.required');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) found.email = tSales('errors.email');
    if (!/^[0-9 ()\-.]+$/.test(form.phone.trim()) || digits.length < 5 || digits.length > 15) found.phone = tSales('errors.phone');
    if (needs.length === 0) found.requirements = t('needsError');
    if (!form.consent) found.consent = tSales('errors.consent');
    return found;
  };

  const showErrors = (found: Errors) => {
    setErrors(found);
    const first = FIELD_ORDER.find((key) => found[key]);
    const target = first && formRef.current?.querySelector<HTMLElement>(`[data-field~="${first}"]`);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    (target.querySelector<HTMLElement>(`#reseller-${first}`) ?? target.querySelector<HTMLElement>('input'))?.focus({ preventScroll: true });
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const found = validate();
    if (Object.keys(found).length > 0) {
      showErrors(found);
      return;
    }

    const message = [
      '[RESELLER ENQUIRY]',
      `Accounts wanted: ${ACCOUNT_RANGES[form.accounts as AccountRange]}`,
      `Current business: ${BUSINESS_TYPES[form.business_type as BusinessType]}`,
      form.message.trim() && `\n${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setSending(true);
    const result = await sendSalesEnquiry({
      name: form.name.trim(),
      email: form.email.trim(),
      phone_code: form.phone_code,
      phone: form.phone.trim(),
      company_name: form.company_name.trim(),
      country: form.country,
      company_size: form.company_size,
      requirements: REQUIREMENTS.filter((key) => needs.includes(key)),
      contact_method: form.contact_method,
      message,
      locale,
      source: 'website',
      consent: form.consent,
      company_website: form.company_website,
    });
    setSending(false);

    if (result.ok) {
      setSent({ reference: result.reference, name: form.name.trim().split(/\s+/)[0] ?? '' });
      return;
    }

    if (result.kind === 'validation') {
      const serverErrors: Errors = {};
      for (const key of Object.keys(result.errors)) {
        const field = key.split('.')[0] as FieldKey;
        if (FIELD_ORDER.includes(field)) serverErrors[field] = tSales('errors.invalid');
      }
      if (Object.keys(serverErrors).length > 0) {
        showErrors(serverErrors);
        return;
      }
    }

    setFormError(result.kind === 'throttled' ? tSales('errors.throttled') : tSales('errors.failed'));
  };

  const errorId = (key: FieldKey) => (errors[key] ? `reseller-${key}-error` : undefined);
  const fieldError = (key: FieldKey) =>
    errors[key] ? (
      <p id={`reseller-${key}-error`} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[key]}
      </p>
    ) : null;

  const field = (key: FieldKey, text: string, control: ReactNode, className = '') => (
    <div data-field={key} className={className}>
      <label htmlFor={`reseller-${key}`} className="mb-1.5 block text-sm font-medium text-slate-800">
        {text}
      </label>
      {control}
      {fieldError(key)}
    </div>
  );

  const control = (key: keyof FormState) => ({
    id: `reseller-${key}`,
    className: inputClass(!!errors[key]),
    'aria-invalid': !!errors[key],
    'aria-describedby': errorId(key),
  });

  const select = (key: 'business_type' | 'accounts' | 'company_size', options: { value: string; label: string }[]) => (
    <select {...control(key)} value={form[key]} onChange={(e) => set(key, e.target.value)}>
      <option value="">{tSales('select')}</option>
      {options.map(({ value, label }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );

  const legend = 'text-lg font-semibold text-[#102a3f]';

  return (
    <section id="apply" className="scroll-mt-16 border-t border-slate-200 bg-[#f8fbfc] py-16 sm:py-20" aria-labelledby="apply-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1f567d]">{t('eyebrow')}</p>
          <h2 id="apply-title" className="mt-4 text-3xl font-semibold leading-tight text-[#102a3f] sm:text-4xl">
            {t('title')}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">{t('lead')}</p>
          <p className="mt-6 text-sm text-slate-600">
            {tSales('emailInstead')}{' '}
            <a href="mailto:sales@orixs.io" dir="ltr" className="font-semibold text-[#017f58] underline-offset-4 hover:underline">
              sales@orixs.io
            </a>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          {sent ? (
            <div ref={successRef} tabIndex={-1} role="status" className="py-8 text-center focus:outline-none">
              <CheckCircle2 aria-hidden="true" size={52} className="mx-auto text-[#017f58]" />
              <h3 className="mt-5 text-2xl font-semibold text-[#102a3f]">{tSales('success.title', { name: sent.name })}</h3>
              <p className="mx-auto mt-3 max-w-md text-base leading-7 text-slate-600">{t('successBody')}</p>
              {sent.reference && (
                <p className="mt-4 text-sm text-slate-500">
                  {tSales('success.reference')}{' '}
                  <span dir="ltr" className="font-semibold text-slate-800">
                    {sent.reference}
                  </span>
                </p>
              )}
              <Link href="/" className="mt-8 inline-flex h-11 items-center justify-center rounded-md border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50">
                {tSales('success.home')}
              </Link>
            </div>
          ) : (
            <form ref={formRef} noValidate onSubmit={onSubmit} className="relative space-y-9">
              <fieldset>
                <legend className={legend}>{tSales('details.title')}</legend>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {field('name', tSales('details.name'), <input {...control('name')} autoComplete="name" maxLength={120} value={form.name} onChange={(e) => set('name', e.target.value)} />)}
                  {field('email', tSales('details.email'), <input {...control('email')} type="email" dir="ltr" autoComplete="email" maxLength={191} value={form.email} onChange={(e) => set('email', e.target.value)} />)}
                  <div data-field="phone_code phone">
                    <label htmlFor="reseller-phone" className="mb-1.5 block text-sm font-medium text-slate-800">
                      {tSales('details.phone')}
                    </label>
                    <div className="flex gap-2" dir="ltr">
                      <select
                        {...control('phone_code')}
                        aria-label={tSales('details.phoneCode')}
                        className={`${inputClass(!!errors.phone_code)} !w-28 shrink-0`}
                        value={form.phone_code}
                        onChange={(e) => {
                          setPhoneCodeChosen(true);
                          set('phone_code', e.target.value);
                        }}
                      >
                        <option value="">+…</option>
                        {dialCodes.map((code) => (
                          <option key={code} value={code}>
                            {code}
                          </option>
                        ))}
                      </select>
                      <input {...control('phone')} type="tel" inputMode="tel" autoComplete="tel-national" maxLength={32} value={form.phone} onChange={(e) => set('phone', e.target.value)} />
                    </div>
                    {fieldError('phone') ?? fieldError('phone_code')}
                  </div>
                  {field(
                    'contact_method',
                    tSales('contact.title'),
                    <select {...control('contact_method')} value={form.contact_method} onChange={(e) => set('contact_method', e.target.value)}>
                      {CONTACT_METHODS.map((key) => (
                        <option key={key} value={key}>
                          {tSales(`contact.methods.${key}`)}
                        </option>
                      ))}
                    </select>,
                  )}
                </div>
              </fieldset>

              <fieldset>
                <legend className={legend}>{t('business')}</legend>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {field('company_name', tSales('company.name'), <input {...control('company_name')} autoComplete="organization" maxLength={160} value={form.company_name} onChange={(e) => set('company_name', e.target.value)} />)}
                  {field(
                    'country',
                    tSales('company.country'),
                    <select {...control('country')} autoComplete="country" value={form.country} onChange={(e) => chooseCountry(e.target.value)}>
                      <option value="">{tSales('select')}</option>
                      {countries.map((country) => (
                        <option key={country.code} value={country.code}>
                          {country.name}
                        </option>
                      ))}
                    </select>,
                  )}
                  {field('business_type', t('businessType'), select('business_type', (Object.keys(BUSINESS_TYPES) as BusinessType[]).map((key) => ({ value: key, label: t(`businessTypes.${key}`) }))))}
                  {field('company_size', t('teamSize'), select('company_size', COMPANY_SIZES.map((key) => ({ value: key, label: tSales(`company.sizes.${key}`) }))))}
                  {field('accounts', t('accounts'), select('accounts', (Object.keys(ACCOUNT_RANGES) as AccountRange[]).map((key) => ({ value: key, label: t(`accountRanges.${key}`) }))), 'sm:col-span-2')}
                </div>
              </fieldset>

              <fieldset data-field="requirements" aria-describedby={errorId('requirements')}>
                <legend className={legend}>{t('needs')}</legend>
                <p className="mt-1 text-sm text-slate-500">{t('needsHint')}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {REQUIREMENTS.map((key) => {
                    const checked = needs.includes(key);
                    return (
                      <label
                        key={key}
                        className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
                          checked ? 'border-[#017f58] bg-[#e6f5ef] text-[#01694a]' : 'border-slate-300 text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        <input type="checkbox" value={key} checked={checked} onChange={() => toggleNeed(key)} className="h-4 w-4 shrink-0 accent-[#017f58]" />
                        {tSales(`needs.items.${key}.label`)}
                      </label>
                    );
                  })}
                </div>
                {fieldError('requirements')}
              </fieldset>

              {field(
                'message',
                `${t('messageLabel')} ${tSales('optional')}`,
                // Master accepts 2000 characters including the reseller lines added above.
                <textarea {...control('message')} rows={4} maxLength={1700} placeholder={t('messagePlaceholder')} value={form.message} onChange={(e) => set('message', e.target.value)} className={`${inputClass(!!errors.message)} !h-auto py-2.5`} />,
              )}

              {/* Honeypot: hidden from people, filled in by bots; master drops such requests. */}
              <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
                <label>
                  Company website
                  <input tabIndex={-1} autoComplete="off" value={form.company_website} onChange={(e) => set('company_website', e.target.value)} />
                </label>
              </div>

              <div data-field="consent">
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-600">
                  <input type="checkbox" checked={form.consent} onChange={(e) => set('consent', e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#017f58]" aria-invalid={!!errors.consent} aria-describedby={errorId('consent')} />
                  <span>
                    {tSales.rich('consent', {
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
                {sending ? tSales('sending') : t('submit')}
                {sending ? <Loader2 aria-hidden="true" size={18} className="animate-spin" /> : <ArrowRight aria-hidden="true" size={17} className="rtl:rotate-180" />}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
