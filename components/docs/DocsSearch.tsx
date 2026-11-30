'use client';

import { useId, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { SearchItem } from '@/lib/docs';

const normalize = (s: string) => s.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function DocsSearch({ items }: { items: SearchItem[] }) {
  const t = useTranslations('Docs');
  const [query, setQuery] = useState('');
  const listId = useId();

  const results = useMemo(() => {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return items
      .map((item) => {
        const title = normalize(item.title);
        const module = normalize(item.module);
        const body = normalize(item.text);
        let score = 0;
        for (const w of words) {
          if (title.includes(w)) score += 5;
          else if (module.includes(w)) score += 2;
          else if (body.includes(w)) score += 1;
          else return null;
        }
        return { item, score };
      })
      .filter((r): r is { item: SearchItem; score: number } => r !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((r) => r.item);
  }, [items, query]);

  return (
    <div className="relative w-full">
      <label htmlFor={`${listId}-input`} className="sr-only">{t('searchLabel')}</label>
      <Search aria-hidden="true" size={18} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-slate-400" />
      <input
        id={`${listId}-input`}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t('searchPlaceholder')}
        autoComplete="off"
        aria-controls={listId}
        className="h-11 w-full rounded-lg border border-slate-300 bg-white ps-10 pe-3 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-[#2f275a] focus:outline-none focus:ring-2 focus:ring-[#2f275a]/20"
      />
      {query.trim() ? (
        <ul id={listId} className="absolute inset-x-0 top-full z-30 mt-2 max-h-[70vh] overflow-y-auto rounded-lg border border-slate-200 bg-white p-1 shadow-xl">
          {results.length === 0 ? (
            <li className="px-3 py-3 text-sm text-slate-500">{t('noResults')}</li>
          ) : (
            results.map((r) => (
              <li key={r.href}>
                <Link href={r.href} onClick={() => setQuery('')} className="block rounded-md px-3 py-2 hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-none">
                  <span className="block text-xs font-medium uppercase tracking-wide text-slate-500">{r.module}</span>
                  <span className="block text-sm font-semibold text-slate-900">{r.title}</span>
                  <span className="mt-0.5 line-clamp-2 block text-xs text-slate-600">{r.excerpt}</span>
                </Link>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
