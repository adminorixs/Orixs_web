'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import type { DocNavModule } from '@/lib/docs';

function Tree({ nav, onNavigate }: { nav: DocNavModule[]; onNavigate?: () => void }) {
  const pathname = usePathname();
  const activeModule = nav.find((m) => pathname === m.href || pathname.startsWith(m.href + '/'))?.slug;

  return (
    <ul className="space-y-1">
      {nav.map((m) => (
        <li key={m.slug}>
          <details open={m.slug === activeModule} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 [&::-webkit-details-marker]:hidden">
              <span>{m.title}</span>
              <ChevronDown aria-hidden="true" size={16} className="shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
            </summary>
            <ul className="ms-3 mt-1 space-y-0.5 border-s border-slate-200 ps-2">
              <li>
                <Link href={m.href} onClick={onNavigate} aria-current={pathname === m.href ? 'page' : undefined}
                  className={`block rounded-md px-3 py-1.5 text-sm ${pathname === m.href ? 'bg-[#2f275a]/10 font-semibold text-[#2f275a]' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}>
                  {m.title}
                </Link>
              </li>
              {m.sections.map((s) => (
                <li key={s.slug}>
                  <Link href={s.href} onClick={onNavigate} aria-current={pathname === s.href ? 'page' : undefined}
                    className={`block rounded-md px-3 py-1.5 text-sm ${pathname === s.href ? 'bg-[#2f275a]/10 font-semibold text-[#2f275a]' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </li>
      ))}
    </ul>
  );
}

export function DocsSidebar({ nav }: { nav: DocNavModule[] }) {
  const t = useTranslations('Docs');
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <div className="sticky top-[72px] z-30 border-b border-slate-200 bg-white/95 px-4 py-2 backdrop-blur lg:hidden">
        <button type="button" onClick={() => setOpen(true)} aria-expanded={open}
          className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800">
          <Menu aria-hidden="true" size={18} /> {t('menu')}
        </button>
      </div>

      <aside aria-label={t('menu')} className="sticky top-[72px] hidden h-[calc(100vh-72px)] w-72 shrink-0 overflow-y-auto border-e border-slate-200 bg-white px-3 py-6 lg:block">
        <Tree nav={nav} />
      </aside>

      {open ? (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label={t('menu')}>
          <div className="absolute inset-0 bg-slate-950/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 start-0 w-[min(20rem,85vw)] overflow-y-auto bg-white px-3 py-4 shadow-xl">
            <div className="mb-3 flex justify-end">
              <button type="button" onClick={() => setOpen(false)} aria-label={t('closeMenu')} className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-slate-100">
                <X aria-hidden="true" size={20} />
              </button>
            </div>
            <Tree nav={nav} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      ) : null}
    </>
  );
}
