import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

type FooterLink = { label: string; href: string };
type FooterSectionDef = { heading: string; href?: string; links: FooterLink[] };
type FooterGroup =
  | { title: string; links: FooterLink[]; sections?: undefined }
  | { title: string; sections: FooterSectionDef[]; links?: undefined };

export function FooterSection() {
  const t = useTranslations('Common.footer');
  const tNav = useTranslations('Common.nav');

  const footerGroups: FooterGroup[] = [
    {
      title: t('product'),
      links: [
        { label: t('howItWorks'), href: '/#how-it-works' },
        { label: t('platform'), href: '/#platform' },
        { label: t('features'), href: '/#features' },
      ],
    },
    {
      title: t('getStarted'),
      links: [
        { label: t('requestDemo'), href: '/#contact' },
        { label: t('login'), href: '/get-started/business' },
      ],
    },
    {
      title: t('company'),
      sections: [
        {
          heading: t('customerSupport'),
          links: [{ label: 'support@orixs.io', href: 'mailto:support@orixs.io' }],
        },
        {
          heading: t('sales'),
          links: [{ label: 'sales@orixs.io', href: 'mailto:sales@orixs.io' }],
        },
        {
          heading: t('contact'),
          href: '/#contact',
          links: [
            { label: 'mahesh@orixs.io', href: 'mailto:mahesh@orixs.io' },
            { label: 'shivakumar@orixs.io', href: 'mailto:shivakumar@orixs.io' },
          ],
        },
      ],
    },
  ];

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-700">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,2fr)] lg:gap-16">
          <div className="max-w-sm">
            <Link href="/" aria-label={tNav('home')} className="inline-flex transition-opacity hover:opacity-75">
              <Image src="/orixs-logo.png" alt="Orixs" width={240} height={80} className="h-auto w-[112px]" />
            </Link>
            <p className="mt-5 text-sm leading-7 text-slate-500">{t('tagline')}</p>
          </div>

          <nav aria-label={t('navigation')} className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 sm:gap-x-10">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-slate-800">{group.title}</h2>
                {group.sections ? (
                  <div className="mt-4 space-y-5 text-sm">
                    {group.sections.map((section) => (
                      <div key={section.heading}>
                        {section.href ? (
                          <Link href={section.href} className="font-medium text-slate-800 transition-colors hover:text-[#17405f]">
                            {section.heading}
                          </Link>
                        ) : (
                          <p className="font-medium text-slate-800">{section.heading}</p>
                        )}
                        <ul className="mt-2 space-y-2">
                          {section.links.map((link) => (
                            <li key={link.href}>
                              <a href={link.href} dir="ltr" className="break-all text-slate-500 transition-colors hover:text-[#17405f]">
                                {link.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="mt-4 space-y-3 text-sm">
                    {(group.links ?? []).map((link) => (
                      <li key={link.href + link.label}>
                        <Link href={link.href} className="text-slate-500 transition-colors hover:text-[#17405f]">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl justify-center px-5 py-8 sm:px-6 sm:py-9 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <a href="https://alcorsystems.com" target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-75">
              <Image src="/alcor-systems-logo.jpeg" alt="Alcor Systems" width={64} height={64} className="h-14 w-14 object-contain" />
            </a>
            <p className="mt-3 text-sm font-medium text-slate-600">
              {t('builtWith')}{' '}
              <a href="https://alcorsystems.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-800 transition-colors hover:text-[#17405f]">
                ALCOR GROUP
              </a>
            </p>
            <p dir="ltr" className="mt-2 text-xs font-medium tracking-[0.12em] text-slate-400">{t('regions')}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <span>{t('rights')}</span>
          <div className="flex gap-5">
            <Link href="/privacy" className="transition-colors hover:text-[#17405f]">{t('privacy')}</Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-[#17405f]">{t('terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
