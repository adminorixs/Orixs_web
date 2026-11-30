# Public documentation (/docs)

Pages: `/{locale}/docs`, `/{locale}/docs/{module}`, `/{locale}/docs/{module}/{section}` for en, es, fr, ar.

- Content: `content/docs/{locale}/**.md` plus `content/docs/manifest.json` (order and titles). Screenshots: `public/docs-screens/`.
- Source of truth is the product's Help Center. Refresh with: `node scripts/sync-docs.mjs <path to Adminorix app root>` (then review `git diff`, especially screenshots, for personal data).
- Loader and Markdown renderer: `lib/docs.ts` (no extra dependencies, raw HTML is escaped). UI: `app/[locale]/docs/`, `components/docs/`.
- Italian guides exist in the product but are not synced because the website has no Italian locale.
