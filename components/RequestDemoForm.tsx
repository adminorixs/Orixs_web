'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { countryOptions, dialCodeFor, dialCodeOptions } from '@/lib/data/countries';
import { sendDemoRequest } from '@/lib/api/salesEnquiryApi';

/*
 * "Request a demo" on the home page (2026-12-28). Master stores the request (Master > Demo requests) and alerts the
 * master admins, who then call the visitor or email a meeting invitation.
 * MODULES, COMPANY_SIZES and TIMES must match App\Models\DemoRequest in the master app.
 */
const MODULES = [
  'crm', 'finance', 'people', 'payroll', 'recruitment', 'work_center', 'procurement',
  'marketplace', 'help_desk', 'communication', 'ai_copilot', 'travel', 'integrations',
] as const;
const COMPANY_SIZES = ['1-10', '11-30', '31-50', '51-100', '101-250', '251-500', '501-1000', '1000+'] as const;
const TIMES = ['any', 'morning', 'afternoon', 'evening'] as const;

const EMPTY = {
  name: '',
  email: '',
  phone_code: '',
  phone: '',
  company_name: '',
  country: '',
  company_size: '',
  preferred_date: '',
  contact_time: 'any',
  message: '',
  consent: false,
  company_website: '',
};
type FormState = typeof EMPTY;
type FieldKey = keyof FormState | 'requirements';
type Errors = Partial<Record<FieldKey, string>>;

// Order on screen, so the first problem is the one we scroll to.
const FIELD_ORDER: FieldKey[] = [
  'requirements', 'name', 'email', 'company_name', 'country', 'phone_code', 'phone', 'company_size',
  'preferred_date', 'contact_time', 'message', 'consent',
];

/** YYYY-MM-DD in the visitor's own time zone. */
const localDate = (daysAhead: number) => {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

const inputClass = (invalid: boolean) =>
  `h-11 w-full rounded-md border bg-white px-3 text-sm text-slate-900 shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#017f58]/25 ${
    invalid ? 'border-red-500 focus:border-red-500' : 'border-slate-300 focus:border-[#017f58]'
  }`;

export function RequestDemoForm() {
  const t = useTranslations('RequestDemo');
  // Shared wording (labels, module names, errors, consent) lives with the contact-sales form.
  const tSales = useTranslations('ContactSales');
  const locale = useLocale();

  // Built after load: country names and today's date can differ between the server and the browser.
  const [countries, setCountries] = useState<ReturnType<typeof countryOptions>>([]);
  const [dateRange, setDateRange] = useState<{ min?: string; max?: string }>({});
  useEffect(() => setCountries(countryOptions(locale)), [locale]);
  useEffect(() => setDateRange({ min: localDate(0), max: localDate(180) }), []);
  const dialCodes = useMemo(() => dialCodeOptions(), []);

  const [form, setForm] = useState<FormState>(EMPTY);
  const [modules, setModules] = useState<string[]>([]);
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

  const toggleModule = (key: string) => {
    setModules((current) => (current.includes(key) ? current.filter((k) => k !== key) : [...current, key]));
    setErrors((current) => ({ ...current, requirements: undefined }));
  };

  const validate = (): Errors => {
    const found: Errors = {};
    const required = tSales('errors.required');
    const digits = form.phone.replace(/\D+/g, '');

    if (modules.length === 0) found.requirements = t('errors.modules');
    if (!form.name.trim()) found.name = required;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) found.email = tSales('errors.email');
    if (!form.company_name.trim()) found.company_name = required;
    if (!form.country) found.country = required;
    if (!form.phone_code) found.phone_code = required;
    if (!/^[0-9 ()\-.]+$/.test(form.phone.trim()) || digits.length < 5 || digits.length > 15) found.phone = tSales('errors.phone');
    if (!form.company_size) found.company_size = required;
    if (form.preferred_date && form.preferred_date < localDate(0)) found.preferred_date = t('errors.date');
    if (!form.consent) found.consent = tSales('errors.consent');

    return found;
  };

  const showErrors = (found: Errors) => {
    setErrors(found);
    const first = FIELD_ORDER.find((key) => found[key]);
    const target = first && formRef.current?.querySelector<HTMLElement>(`[data-field~="${first}"]`);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.querySelector<HTMLElement>('[aria-invalid="true"], input, select, textarea')?.focus({ preventScroll: true });
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    setFormError(null);

    const found = validate();
    if (Object.keys(found).length > 0) {
      showErrors(found);
      return;
    }

    setSending(true);
    const result = await sendDemoRequest({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      company_name: form.company_name.trim(),
      requirements: MODULES.filter((key) => modules.includes(key)),
      preferred_date: form.preferred_date || undefined,
      message: form.message.trim() || undefined,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || undefined,
      locale,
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
        serverErrors[field] = field === 'requirements' ? t('errors.modules') : tSales('errors.invalid');
      }
      showErrors(serverErrors);
      return;
    }

    setFormError(tSales(result.kind === 'throttled' ? 'errors.throttled' : 'errors.failed'));
  };

  const errorText = (key: FieldKey) =>
    errors[key] ? (
      <p id={`demo-${key}-error`} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[key]}
      </p>
    ) : null;

  const field = (key: FieldKey, text: string, control: ReactNode, optional = false) => (
    <div data-field={key}>
      <label htmlFor={`demo-${key}`} className="mb-1.5 block text-sm font-medium text-slate-800">
        {text}
        {optional && <span className="ms-1 font-normal text-slate-500">{tSales('optional')}</span>}
      </label>
      {control}
      {errorText(key)}
    </div>
  );

  const a11y = (key: FieldKey) => ({
    id: `demo-${key}`,
    'aria-invalid': !!errors[key],
    'aria-describedby': errors[key] ? `demo-${key}-error` : undefined,
    className: inputClass(!!errors[key]),
  });

  return (
    <section id="request-demo" className="scroll-mt-20 border-t border-slate-200 bg-[#f1f7fa] py-16 sm:py-20" aria-labelledby="request-demo-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14 lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1f567d]">{t('eyebrow')}</p>
          <h2 id="request-demo-title" className="mt-4 text-3xl font-semibold leading-tight text-[#102a3f] sm:text-4xl">
            {t('title')}
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">{t('description')}</p>
          <ol className="mt-8 space-y-4">
            {(['pick', 'confirm', 'meet'] as const).map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#017f58] text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <span className="pt-0.5 text-slate-700">{t(`steps.${step}`)}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          {sent ? (
            <div ref={successRef} tabIndex={-1} role="status" className="py-10 text-center focus:outline-none">
              <CheckCircle2 aria-hidden="true" size={52} className="mx-auto text-[#017f58]" />
              <h3 className="mt-5 text-2xl font-semibold text-[#102a3f]">{tSales('success.title', { name: sent.name })}</h3>
              <p className="mx-auto mt-3 max-w-md leading-7 text-slate-600">{t('success')}</p>
              {sent.reference && (
                <p className="mt-4 text-sm text-slate-500">
                  {tSales('success.reference')}{' '}
                  <span dir="ltr" className="font-semibold text-slate-800">
                    {sent.reference}
                  </span>
                </p>
              )}
            </div>
          ) : (
            <form ref={formRef} noValidate onSubmit={onSubmit} className="relative space-y-7">
              <fieldset data-field="requirements" aria-describedby={errors.requirements ? 'demo-requirements-error' : undefined}>
                <legend className="text-lg font-semibold text-[#102a3f]">{t('modules')}</legend>
                <p className="mt-1 text-sm text-slate-500">{t('modulesHint')}</p>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {MODULES.map((key) => {
                    const checked = modules.includes(key);
                    return (
                      <label
                        key={key}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                          checked ? 'border-[#017f58] bg-[#e6f5ef] text-[#01694a]' : 'border-slate-200 text-slate-800 hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          value={key}
                          checked={checked}
                          onChange={() => toggleModule(key)}
                          className="h-4 w-4 shrink-0 accent-[#017f58]"
                        />
                        {tSales(`needs.items.${key}.label`)}
                      </label>
                    );
                  })}
                </div>
                {errorText('requirements')}
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                {field('name', tSales('details.name'),
                  <input {...a11y('name')} autoComplete="name" maxLength={120} value={form.name} onChange={(e) => set('name', e.target.value)} />)}
                {field('email', tSales('details.email'),
                  <input {...a11y('email')} type="email" dir="ltr" autoComplete="email" maxLength={191} value={form.email} onChange={(e) => set('email', e.target.value)} />)}
                {field('company_name', tSales('company.name'),
                  <input {...a11y('company_name')} autoComplete="organization" maxLength={160} value={form.company_name} onChange={(e) => set('company_name', e.target.value)} />)}
                {field('country', tSales('company.country'),
                  <select {...a11y('country')} autoComplete="country" value={form.country} onChange={(e) => chooseCountry(e.target.value)}>
                    <option value="">{tSales('select')}</option>
                    {countries.map((country) => (
                      <option key={country.code} value={country.code}>
                        {country.name}
                      </option>
                    ))}
                  </select>)}
                <div data-field="phone_code phone">
                  <label htmlFor="demo-phone" className="mb-1.5 block text-sm font-medium text-slate-800">
                    {tSales('details.phone')}
                  </label>
                  <div className="flex gap-2" dir="ltr">
                    <select
                      {...a11y('phone_code')}
                      aria-label={tSales('details.phoneCode')}
                      className={`${inputClass(!!errors.phone_code)} !w-24 shrink-0`}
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
                    <input {...a11y('phone')} type="tel" inputMode="tel" autoComplete="tel-national" maxLength={32} value={form.phone} onChange={(e) => set('phone', e.target.value)} />
                  </div>
                  {errorText('phone_code')}
                  {errorText('phone')}
                </div>
                {field('company_size', tSales('company.size'),
                  <select {...a11y('company_size')} value={form.company_size} onChange={(e) => set('company_size', e.target.value)}>
                    <option value="">{tSales('select')}</option>
                    {COMPANY_SIZES.map((size) => (
                      <option key={size} value={size}>
                        {tSales(`company.sizes.${size}`)}
                      </option>
                    ))}
                  </select>)}
                {field('preferred_date', t('date'),
                  <input {...a11y('preferred_date')} type="date" min={dateRange.min} max={dateRange.max} value={form.preferred_date} onChange={(e) => set('preferred_date', e.target.value)} />, true)}
                {field('contact_time', t('time'),
                  <select {...a11y('contact_time')} value={form.contact_time} onChange={(e) => set('contact_time', e.target.value)}>
                    {TIMES.map((time) => (
                      <option key={time} value={time}>
                        {tSales(`contact.times.${time}`)}
                      </option>
                    ))}
                  </select>)}
              </div>

              {field('message', t('message'),
                <textarea {...a11y('message')} rows={3} maxLength={2000} className={`${inputClass(false)} !h-auto py-2.5`} value={form.message} onChange={(e) => set('message', e.target.value)} />, true)}

              {/* Honeypot: hidden from people, filled in by bots; master drops such requests. */}
              <div aria-hidden="true" className="absolute start-0 top-0 h-px w-px overflow-hidden opacity-0">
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
                    aria-describedby={errors.consent ? 'demo-consent-error' : undefined}
                  />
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
                {errorText('consent')}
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
