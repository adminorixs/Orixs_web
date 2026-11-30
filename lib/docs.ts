import fs from 'node:fs';
import path from 'node:path';
import manifest from '@/content/docs/manifest.json';
import type { AppLocale } from '@/i18n/routing';

/**
 * Public product documentation. Content lives in content/docs/{locale}/**.md (synced from the product by
 * scripts/sync-docs.mjs) and is read at build time only. Missing translations fall back to English.
 */

const CONTENT = path.join(process.cwd(), 'content/docs');

type Manifest = {
  modules: { slug: string; sections: string[] }[];
  titles: Record<string, { index: string; modules: Record<string, string>; sections: Record<string, string> }>;
};
const data = manifest as unknown as Manifest;

export type DocNavSection = { slug: string; title: string; href: string };
export type DocNavModule = { slug: string; title: string; href: string; sections: DocNavSection[] };

export function docsNav(locale: AppLocale): DocNavModule[] {
  const t = data.titles[locale] ?? data.titles.en;
  return data.modules.map((m) => ({
    slug: m.slug,
    title: t.modules[m.slug] ?? data.titles.en.modules[m.slug],
    href: `/docs/${m.slug}`,
    sections: m.sections.map((s) => ({
      slug: s,
      title: t.sections[`${m.slug}/${s}`] ?? data.titles.en.sections[`${m.slug}/${s}`],
      href: `/docs/${m.slug}/${s}`,
    })),
  }));
}

export function docsIndexTitle(locale: AppLocale): string {
  return (data.titles[locale] ?? data.titles.en).index;
}

/** Every docs path (without locale) for static generation: [], [module], [module, section]. */
export function allDocSlugs(): string[][] {
  const out: string[][] = [[]];
  for (const m of data.modules) {
    out.push([m.slug]);
    for (const s of m.sections) out.push([m.slug, s]);
  }
  return out;
}

export function hasDoc(slug: string[]): boolean {
  if (slug.length === 0) return true;
  const m = data.modules.find((x) => x.slug === slug[0]);
  if (!m) return false;
  if (slug.length === 1) return true;
  return slug.length === 2 && m.sections.includes(slug[1]);
}

export function screenshotFor(slug: string[]): string | null {
  if (slug.length !== 2) return null;
  return fs.existsSync(path.join(process.cwd(), 'public/docs-screens', slug[0], `${slug[1]}.png`))
    ? `/docs-screens/${slug[0]}/${slug[1]}.png`
    : null;
}

function readMarkdown(locale: AppLocale, slug: string[]): { md: string; locale: AppLocale } {
  const rel = slug.length === 0 ? 'index' : slug.length === 1 ? `${slug[0]}/_overview` : `${slug[0]}/${slug[1]}`;
  for (const l of [locale, 'en'] as AppLocale[]) {
    const file = path.join(CONTENT, l, `${rel}.md`);
    if (fs.existsSync(file)) return { md: fs.readFileSync(file, 'utf8'), locale: l };
  }
  throw new Error(`Missing doc ${rel}`);
}

export type Heading = { id: string; text: string };
export type DocPage = {
  title: string;
  html: string;
  headings: Heading[];
  excerpt: string;
  /** Plain text used by the search index. */
  text: string;
  contentLocale: AppLocale;
};

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function inline(s: string): string {
  let out = escapeHtml(s);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*])\*([^*\s][^*]*)\*(?!\*)/g, '$1<em>$2</em>');
  return out;
}

const slugify = (s: string) =>
  s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N}]+/g, '-').replace(/^-+|-+$/g, '') || 'section';

/** A small Markdown renderer for the guide subset: headings, paragraphs, lists, tables, bold, italic, code. Raw HTML is escaped. */
export function renderMarkdown(md: string): { title: string; html: string; headings: Heading[] } {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const html: string[] = [];
  const headings: Heading[] = [];
  const used = new Set<string>();
  let title = '';
  let i = 0;

  const uniqueId = (text: string) => {
    let id = slugify(text);
    let n = 2;
    while (used.has(id)) id = `${slugify(text)}-${n++}`;
    used.add(id);
    return id;
  };

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    const h = line.match(/^(#{1,4})\s+(.+?)\s*$/);
    if (h) {
      const level = h[1].length;
      if (level === 1 && !title) { title = h[2]; i++; continue; }
      const id = uniqueId(h[2]);
      if (level === 2) headings.push({ id, text: h[2] });
      html.push(`<h${level} id="${id}">${inline(h[2])}</h${level}>`);
      i++;
      continue;
    }

    if (line.trim().startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(lines[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
        i++;
      }
      const header = rows[0];
      const body = rows.slice(/^[\s:|-]+$/.test(rows[1]?.join('') ?? '') ? 2 : 1);
      html.push(
        '<div class="docs-table"><table><thead><tr>' + header.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>' +
          body.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>',
      );
      continue;
    }

    const list = line.match(/^(\s*)([-*]|\d+\.)\s+/);
    if (list) {
      const ordered = /\d/.test(list[2]);
      const items: string[] = [];
      while (i < lines.length) {
        const m = lines[i].match(/^\s*([-*]|\d+\.)\s+(.*)$/);
        if (m) { items.push(m[2]); i++; continue; }
        if (lines[i].trim() && /^\s{2,}\S/.test(lines[i]) && items.length) { items[items.length - 1] += ' ' + lines[i].trim(); i++; continue; }
        break;
      }
      const tag = ordered ? 'ol' : 'ul';
      html.push(`<${tag}>${items.map((x) => `<li>${inline(x)}</li>`).join('')}</${tag}>`);
      continue;
    }

    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|\||\s*([-*]|\d+\.)\s)/.test(lines[i])) {
      para.push(lines[i].trim());
      i++;
    }
    html.push(`<p>${inline(para.join(' '))}</p>`);
  }

  return { title, html: html.join('\n'), headings };
}

const stripMarkdown = (s: string) => s.replace(/[*`|#>_-]+/g, ' ').replace(/\s+/g, ' ').trim();

export function loadDoc(locale: AppLocale, slug: string[]): DocPage {
  const { md, locale: contentLocale } = readMarkdown(locale, slug);
  const { title, html, headings } = renderMarkdown(md);
  const firstParagraph = md.split('\n').find((l) => l.trim() && !/^(#|\||[-*]\s|\d+\.\s)/.test(l.trim())) ?? '';
  return { title, html, headings, excerpt: stripMarkdown(firstParagraph).slice(0, 220), text: stripMarkdown(md), contentLocale };
}

export type SearchItem = { title: string; module: string; href: string; excerpt: string; text: string };

/** Search index for one locale: every section with its title, module and a trimmed body. */
export function searchIndex(locale: AppLocale): SearchItem[] {
  const items: SearchItem[] = [];
  for (const m of docsNav(locale)) {
    const overview = loadDoc(locale, [m.slug]);
    items.push({ title: m.title, module: m.title, href: m.href, excerpt: overview.excerpt, text: overview.text.slice(0, 600) });
    for (const s of m.sections) {
      const doc = loadDoc(locale, [m.slug, s.slug]);
      items.push({ title: s.title, module: m.title, href: s.href, excerpt: doc.excerpt, text: doc.text.slice(0, 600) });
    }
  }
  return items;
}

/** Previous and next page in reading order (overview, then each section, module by module). */
export function neighbours(locale: AppLocale, slug: string[]): { prev: DocNavSection | null; next: DocNavSection | null } {
  const flat: DocNavSection[] = [];
  for (const m of docsNav(locale)) {
    flat.push({ slug: m.slug, title: m.title, href: m.href });
    flat.push(...m.sections);
  }
  const href = '/docs' + (slug.length ? '/' + slug.join('/') : '');
  const idx = flat.findIndex((x) => x.href === href);
  return { prev: idx > 0 ? flat[idx - 1] : null, next: idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null };
}
