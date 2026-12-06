import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { DocsSearch } from '@/components/docs/DocsSearch';
import { allDocSlugs, docsIndexTitle, docsNav, hasDoc, loadDoc, neighbours, screenshotFor, searchIndex } from '@/lib/docs';
import { isAppLocale, locales, type AppLocale } from '@/i18n/routing';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => allDocSlugs().map((slug) => ({ locale, slug })));
}

type Props = { params: Promise<{ locale: string; slug?: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug = [] } = await params;
  if (!isAppLocale(locale) || !hasDoc(slug)) return {};
  const t = await getTranslations({ locale, namespace: 'Docs' });
  const doc = loadDoc(locale, slug);
  const path = '/docs' + (slug.length ? '/' + slug.join('/') : '');
  return {
    title: slug.length ? `${doc.title} | Orixs` : t('metaTitle'),
    description: slug.length ? doc.excerpt : t('metaDescription'),
    alternates: {
      canonical: `/${locale}${path}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
    },
  };
}

export default async function DocsPage({ params }: Props) {
  const { locale: raw, slug = [] } = await params;
  if (!isAppLocale(raw) || !hasDoc(slug)) notFound();
  const locale: AppLocale = raw;
  setRequestLocale(locale);

  const t = await getTranslations('Docs');
  const nav = docsNav(locale);
  const doc = loadDoc(locale, slug);
  const shot = screenshotFor(slug);
  const { prev, next } = neighbours(locale, slug);
  const mod = nav.find((m) => m.slug === slug[0]);
  const notice = doc.contentLocale !== locale;

  if (slug.length === 0) {
    return (
      <div className="mx-auto max-w-[1100px]">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#017f58]">{t('eyebrow')}</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950 md:text-4xl">{t('heroTitle')}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">{t('heroLead')}</p>
        <div className="mt-6 max-w-2xl"><DocsSearch items={searchIndex(locale)} /></div>

        <h2 className="mt-12 text-xl font-bold text-slate-950">{t('browseModules')}</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {nav.map((m) => (
            <li key={m.slug}>
              <Link href={m.href} className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#017f58]/40 hover:shadow-md">
                <span className="text-base font-semibold text-slate-950">{m.title}</span>
                <span className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">{loadDoc(locale, [m.slug]).excerpt}</span>
                <span className="mt-3 text-xs font-medium text-[#017f58]">{t('sectionsCount', { count: m.sections.length })}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="docs-prose mt-12 max-w-3xl" dangerouslySetInnerHTML={{ __html: doc.html }} />

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#017f58] px-6 py-5 text-white">
          <p className="text-lg font-semibold">{t('cta')}</p>
          <Link href="/get-started/business" className="inline-flex h-10 items-center rounded-md bg-white px-4 text-sm font-semibold text-[#017f58] hover:bg-slate-100">{t('ctaButton')}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-[1300px] gap-10">
      <article className="min-w-0 flex-1">
        <nav aria-label={t('breadcrumb')} className="mb-4 text-sm text-slate-500">
          <Link href="/docs" className="hover:text-slate-900">{docsIndexTitle(locale) || t('eyebrow')}</Link>
          {mod && slug.length === 2 ? (<><span className="mx-2" aria-hidden="true">/</span><Link href={mod.href} className="hover:text-slate-900">{mod.title}</Link></>) : null}
        </nav>
        <h1 className="text-3xl font-bold text-slate-950 md:text-4xl">{doc.title}</h1>
        {notice ? <p className="mt-4 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{t('translationNotice')}</p> : null}

        {shot ? (
          <figure className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot} alt={t('screenshotAlt', { title: doc.title })} width={1440} loading="lazy" className="h-auto w-full" />
          </figure>
        ) : null}

        <div className="docs-prose mt-8" dangerouslySetInnerHTML={{ __html: doc.html }} />

        {slug.length === 1 && mod ? (
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {mod.sections.map((s) => (
              <li key={s.slug}>
                <Link href={s.href} className="block rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900 hover:border-[#017f58]/40 hover:bg-slate-50">{s.title}</Link>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-12 flex items-stretch justify-between gap-4 border-t border-slate-200 pt-6">
          {prev ? (
            <Link href={prev.href} className="group flex max-w-[48%] items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 hover:border-[#017f58]/40">
              <ArrowLeft aria-hidden="true" size={16} className="shrink-0 rtl:rotate-180" />
              <span><span className="block text-xs text-slate-500">{t('previous')}</span><span className="block text-sm font-semibold text-slate-900">{prev.title}</span></span>
            </Link>
          ) : <span />}
          {next ? (
            <Link href={next.href} className="group ms-auto flex max-w-[48%] items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 text-end hover:border-[#017f58]/40">
              <span><span className="block text-xs text-slate-500">{t('next')}</span><span className="block text-sm font-semibold text-slate-900">{next.title}</span></span>
              <ArrowRight aria-hidden="true" size={16} className="shrink-0 rtl:rotate-180" />
            </Link>
          ) : null}
        </div>
      </article>

      {doc.headings.length > 1 ? (
        <aside aria-label={t('onThisPage')} className="sticky top-[96px] hidden h-fit w-56 shrink-0 xl:block">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{t('onThisPage')}</p>
          <ul className="space-y-1.5 border-s border-slate-200 ps-3 text-sm">
            {doc.headings.map((h) => (
              <li key={h.id}><a href={`#${h.id}`} className="text-slate-600 hover:text-slate-950">{h.text}</a></li>
            ))}
          </ul>
        </aside>
      ) : null}
    </div>
  );
}
