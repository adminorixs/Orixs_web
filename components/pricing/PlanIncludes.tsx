'use client';

import { Check, CircleOff } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { PlanLimitRow, PlanModuleRow } from '@/lib/interface/pricing';

/**
 * 2026-12-14: "What's included" for an Orixs plan, built from master's limits and modules (Plans menu), grouped by
 * area. Each limit reads "Up to 10" (counted at any time), "500 / month", "25 GB" or "Unlimited"; what a Contact
 * sales plan agrees per company reads "Above 50", "Quoted" or "Custom" (2026-12-29). A plan with a free trial has a
 * fold-out with the trial's limits and the modules it leaves out.
 */
const GROUP_ORDER = ['team', 'sales', 'finance', 'work', 'commerce', 'ai', 'storage'];

export default function PlanIncludes({
  limits,
  modules,
  featured,
  freeTrial,
  addonTargets = [],
}: {
  limits: PlanLimitRow[];
  modules: PlanModuleRow[] | null | undefined;
  featured: boolean;
  freeTrial: boolean;
  /** 2026-12-18: limits this plan can buy more of; a limit of 0 then reads "Add-on" instead of "Not included". */
  addonTargets?: string[];
}) {
  const t = useTranslations('Pricing.planLimits');
  const locale = useLocale();
  const number = new Intl.NumberFormat(locale);

  const name = (row: PlanLimitRow) => (t.has(`resources.${row.key}`) ? t(`resources.${row.key}`) : row.label);
  const moduleName = (row: PlanModuleRow) => (t.has(`modules.${row.key}`) ? t(`modules.${row.key}`) : row.label);
  const groupName = (group: string) => (t.has(`groups.${group}`) ? t(`groups.${group}`) : group);
  // A trial cannot buy add-ons, so only the plan's own values offer one.
  const value = (row: PlanLimitRow, limit: number | null, trial = false) => {
    if (!trial && row.quoted) {
      const { kind, value: count } = row.quoted;
      return kind === 'above' ? t('above', { count: number.format(count ?? 0) }) : t(kind === 'custom' ? 'custom' : 'quoted');
    }
    if (limit === null || limit === undefined) return t('unlimited');
    if (limit === 0) return !trial && addonTargets.includes(row.key) ? t('addon') : t('none');
    if (row.type === 'size') return t('size', { count: number.format(limit), unit: row.unit ?? 'GB' });
    return row.type === 'monthly' ? t('perMonth', { count: number.format(limit) }) : t('upTo', { count: number.format(limit) });
  };

  const groups = [...GROUP_ORDER, ...limits.map((row) => row.group).filter((g) => !GROUP_ORDER.includes(g))]
    .filter((group, index, all) => all.indexOf(group) === index)
    .map((group) => ({ group, rows: limits.filter((row) => row.group === group) }))
    .filter((entry) => entry.rows.length > 0);

  const muted = featured ? 'text-slate-300' : 'text-slate-500';
  const strong = featured ? 'text-white' : 'text-[#102a3f]';
  const heading = `text-xs font-semibold uppercase tracking-[0.14em] ${featured ? 'text-[#b9ebd5]' : 'text-[#1f567d]'}`;
  const included = (modules ?? []).filter((m) => m.included);
  const left = (modules ?? []).filter((m) => !m.included);
  const trialRows = freeTrial ? limits : [];
  const trialOff = freeTrial ? (modules ?? []).filter((m) => m.included && m.trial_included === false) : [];

  return (
    <div className="flex-grow">
      <p className={heading}>{t('title')}</p>
      <div className="mt-3 space-y-4 text-sm">
        {groups.map(({ group, rows }) => (
          <div key={group}>
            <p className={`text-xs font-semibold ${featured ? 'text-[#7fd4ad]' : 'text-[#017f58]'}`}>{groupName(group)}</p>
            <dl className="mt-1.5 space-y-1">
              {rows.map((row) => (
                <div key={row.key} className="flex items-baseline justify-between gap-3">
                  <dt className={muted}>{name(row)}</dt>
                  <dd className={`shrink-0 text-end font-semibold ${row.limit === 0 ? muted : strong}`}>{value(row, row.limit)}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      {modules && modules.length > 0 ? (
        <div className="mt-5">
          <p className={heading}>{t('modulesTitle')}</p>
          <ul className="mt-2 flex flex-wrap gap-1.5 text-xs">
            {included.map((m) => (
              <li
                key={m.key}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium ${featured ? 'bg-white/10 text-slate-100' : 'bg-[#e6f5ef] text-[#17405f]'}`}
              >
                <Check aria-hidden="true" size={12} strokeWidth={3} className="text-[#017f58]" />
                {moduleName(m)}
              </li>
            ))}
            {left.map((m) => (
              <li
                key={m.key}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium line-through ${featured ? 'bg-white/5 text-slate-400' : 'bg-slate-100 text-slate-400'}`}
              >
                <CircleOff aria-hidden="true" size={12} />
                <span className="sr-only">{t('notIncluded')}: </span>
                {moduleName(m)}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {freeTrial && trialRows.length > 0 ? (
        <details className={`mt-5 rounded-2xl p-4 text-xs ${featured ? 'bg-white/5 text-slate-200' : 'bg-[#f8fbfc] text-slate-600'}`} onClick={(e) => e.stopPropagation()}>
          <summary className="cursor-pointer font-semibold">{t('trialTitle')}</summary>
          <dl className="mt-3 grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
            {trialRows.map((row) => (
              <div key={row.key} className="flex items-baseline justify-between gap-2">
                <dt>{name(row)}</dt>
                <dd className="shrink-0 font-semibold">{value(row, row.trial_limit, true)}</dd>
              </div>
            ))}
          </dl>
          {trialOff.length > 0 ? (
            <p className="mt-3">{t('trialModulesOff', { modules: trialOff.map(moduleName).join(', ') })}</p>
          ) : null}
        </details>
      ) : null}
    </div>
  );
}
