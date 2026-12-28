'use client';

import { useTranslations } from 'next-intl';
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesCombined,
  ChevronDown,
  Headset,
  KanbanSquare,
  LifeBuoy,
  Mail,
  MessagesSquare,
  ReceiptText,
  ShieldCheck,
  Store,
  Target,
  Users,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { FeaturesTour } from '@/components/features/FeaturesTour';
import { RequestDemoForm } from '@/components/RequestDemoForm';

const stepDefs = [
  { id: 'setup', icon: Building2, number: '01' },
  { id: 'work', icon: KanbanSquare, number: '02' },
  { id: 'ask', icon: MessagesSquare, number: '03' },
];

const teamDefs = [
  { id: 'owner', icon: ChartNoAxesCombined },
  { id: 'sales', icon: Target },
  { id: 'finance', icon: ReceiptText },
  { id: 'people', icon: Users },
  { id: 'stores', icon: Store },
  { id: 'support', icon: Headset },
];

const capabilityDefs = [
  { id: 'copilot', icon: MessagesSquare },
  { id: 'communication', icon: Mail },
  { id: 'view', icon: ChartNoAxesCombined },
];

const flowSteps = ['lead', 'offer', 'work', 'invoice', 'report'];

const faqItems = ['what', 'all', 'privacy', 'ai', 'trial', 'help'];

export function OnePageProductSections() {
  const t = useTranslations('Home');

  return (
    <main>
      <section id="how-it-works" className="scroll-mt-20 border-y border-slate-200 bg-white py-16 sm:py-20" aria-labelledby="how-it-works-title">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1f567d]">{t('howItWorks.eyebrow')}</p>
              <h2 id="how-it-works-title" className="mt-4 text-3xl font-semibold leading-tight text-[#102a3f] sm:text-4xl">
                {t('howItWorks.title')}
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">{t('howItWorks.description')}</p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {stepDefs.map(({ id, icon: Icon, number }) => (
              <article key={id} className="border-t-2 border-[#cfe3ee] pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#1f567d]">{number}</span>
                  <Icon aria-hidden="true" size={22} className="text-[#017f58]" />
                </div>
                <h3 className="mt-8 text-xl font-semibold text-slate-900">{t(`howItWorks.steps.${id}.title`)}</h3>
                <p className="mt-3 leading-7 text-slate-600">{t(`howItWorks.steps.${id}.description`)}</p>
                <p className="mt-4 rounded-md bg-[#f1f7fa] px-4 py-3 text-sm leading-6 text-slate-700">
                  <span className="font-semibold text-[#1f567d]">{t('howItWorks.exampleLabel')}:</span> {t(`howItWorks.steps.${id}.example`)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="teams" className="scroll-mt-20 bg-[#f8fbfc] py-16 sm:py-20" aria-labelledby="teams-title">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1f567d]">{t('teams.eyebrow')}</p>
            <h2 id="teams-title" className="mt-4 text-3xl font-semibold leading-tight text-[#102a3f] sm:text-4xl">
              {t('teams.title')}
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">{t('teams.description')}</p>
          </div>
          <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {teamDefs.map(({ id, icon: Icon }) => (
              <article key={id}>
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#e6f5ee] text-[#017f58]">
                  <Icon aria-hidden="true" size={20} />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{t(`teams.items.${id}.title`)}</h3>
                <p className="mt-2 leading-7 text-slate-600">{t(`teams.items.${id}.description`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="platform" className="scroll-mt-20 bg-[#10304a] py-16 text-white sm:py-20" aria-labelledby="platform-title">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#7fd6b8]">{t('platform.eyebrow')}</p>
            <h2 id="platform-title" className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              {t('platform.title')}
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">{t('platform.description')}</p>
          </div>
          <div className="mt-10 grid gap-8 border-t border-white/15 pt-10 md:grid-cols-3 md:gap-10">
            {capabilityDefs.map(({ id, icon: Icon }) => (
              <div key={id}>
                <Icon aria-hidden="true" size={26} className="text-[#7fd6b8]" />
                <h3 className="mt-4 text-lg font-semibold text-white">{t(`platform.capabilities.${id}.title`)}</h3>
                <p className="mt-2 leading-7 text-slate-300">{t(`platform.capabilities.${id}.description`)}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 border-t border-white/15 pt-10">
            <h3 className="text-2xl font-semibold leading-tight">{t('platform.flow.title')}</h3>
            <p className="mt-3 max-w-3xl leading-7 text-slate-300">{t('platform.flow.description')}</p>
            <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {flowSteps.map((id, index) => (
                <li key={id} className="border-t-2 border-[#7fd6b8] pt-4">
                  <span className="text-sm font-semibold text-[#7fd6b8]">{index + 1}</span>
                  <h4 className="mt-2 font-semibold text-white">{t(`platform.flow.steps.${id}.title`)}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{t(`platform.flow.steps.${id}.description`)}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <FeaturesTour />

      <RequestDemoForm />

      <section id="faq" className="scroll-mt-20 border-t border-slate-200 bg-[#f8fbfc] py-16 sm:py-20" aria-labelledby="faq-title">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <h2 id="faq-title" className="text-3xl font-semibold leading-tight text-[#102a3f] sm:text-4xl">{t('faq.title')}</h2>
          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {faqItems.map((id) => (
              <details key={id} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#017f58] [&::-webkit-details-marker]:hidden">
                  {t(`faq.items.${id}.question`)}
                  <ChevronDown aria-hidden="true" size={20} className="shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
                </summary>
                <p className="max-w-3xl pb-5 leading-7 text-slate-600">{t(`faq.items.${id}.answer`)}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 text-base font-semibold text-[#017f58] sm:flex-row sm:gap-8">
            <Link href="/pricing" className="underline-offset-4 hover:text-[#01694a] hover:underline">{t('faq.pricing')}</Link>
            <Link href="/docs" className="underline-offset-4 hover:text-[#01694a] hover:underline">{t('faq.docs')}</Link>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 border-t border-slate-200 bg-white py-16 sm:py-20" aria-labelledby="contact-title">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8">
          <ShieldCheck aria-hidden="true" size={28} className="mx-auto text-[#1f567d]" />
          <h2 id="contact-title" className="mt-5 text-3xl font-semibold leading-tight text-[#102a3f] sm:text-4xl">
            {t('contact.title')}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">{t('contact.description')}</p>
          <ul className="mx-auto mt-8 grid max-w-2xl gap-4 text-start sm:grid-cols-2">
            {[
              { id: 'sales', emails: ['sales@orixs.io'], icon: BriefcaseBusiness, title: t('contact.salesLabel'), description: t('contact.salesDescription') },
              { id: 'support', emails: ['support@orixs.io'], icon: LifeBuoy, title: t('contact.supportLabel'), description: t('contact.supportDescription') },
            ].map(({ id, emails, icon: Icon, title, description }) => (
              <li
                key={id}
                className="flex items-start gap-4 rounded-lg border border-slate-200 bg-white p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#e6f5ee] text-[#017f58]">
                  <Icon aria-hidden="true" size={20} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#102a3f]">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
                  <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-6">
                    {emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        dir="ltr"
                        className="break-all text-base font-semibold text-[#017f58] underline-offset-4 hover:text-[#01694a] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#017f58]"
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          {/* 2026-12-13: "Request a demo" (href /get-started/business) became "Sign up", straight to registration.
              <Link href="/get-started/business" ...>{t('contact.requestDemo')} */}
          <Link href="/sign-up" className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#017f58] px-5 text-base font-semibold text-white transition-colors hover:bg-[#01694a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#017f58]">
            {t('contact.signUp')}
            <ArrowRight aria-hidden="true" size={17} className="rtl:rotate-180" />
          </Link>
        </div>
      </section>
    </main>
  );
}
