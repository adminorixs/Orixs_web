'use client';

import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export function Navbar() {
  const t = useTranslations('Common.nav');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { label: t('howItWorks'), href: '/#how-it-works' },
    { label: t('platform'), href: '/#platform' },
    { label: t('features'), href: '/#features' },
    { label: t('pricing'), href: '/pricing' },
    { label: t('reseller'), href: '/reseller' },
    { label: t('contact'), href: '/#contact' },
  ];

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="orixs-site-header fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <nav aria-label={t('primary')} className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="/" aria-label={t('home')} className="flex shrink-0 items-center" onClick={closeMenu}>
          <Image src="/orixs-logo.png" alt="Orixs" width={240} height={80} priority className="h-auto w-[112px]" />
        </Link>

        <div className="hidden items-center gap-7 xl:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-950">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-4 xl:flex">
          <LanguageSwitcher />
          <Link href="/#request-demo" className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-md border border-[#017f58] px-4 text-sm font-semibold text-[#017f58] transition-colors hover:bg-[#e6f5ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#017f58]">
            {t('requestDemo')}
          </Link>
          <a href="https://dev.orixs.io/login" className="inline-flex h-10 items-center justify-center rounded-md bg-[#017f58] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#01694a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#017f58]">
            {t('login')}
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#017f58] xl:hidden"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? t('closeMenu') : t('openMenu')}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-5 shadow-lg xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} onClick={closeMenu} className="rounded-md px-3 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950">
                {item.label}
              </Link>
            ))}
            <div className="px-3 py-3">
              <LanguageSwitcher />
            </div>
            <Link href="/#request-demo" onClick={closeMenu} className="mt-3 inline-flex h-11 items-center justify-center rounded-md border border-[#017f58] px-4 text-sm font-semibold text-[#017f58] transition-colors hover:bg-[#e6f5ef]">
              {t('requestDemo')}
            </Link>
            <a href="https://dev.orixs.io/login" onClick={closeMenu} className="mt-3 inline-flex h-11 items-center justify-center rounded-md bg-[#017f58] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#01694a]">
              {t('login')}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
