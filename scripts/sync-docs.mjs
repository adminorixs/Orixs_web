// Sync product guides into the website: node scripts/sync-docs.mjs <path to Adminorix app root>
// Reads config/help_center.php (order), resources/help/{locale}/**.md and public/help-screens/**.png,
// writes content/docs/{locale}/**.md, public/docs-screens/**.png and content/docs/manifest.json.
import fs from 'node:fs';
import path from 'node:path';

const src = process.argv[2];
if (!src) { console.error('usage: node scripts/sync-docs.mjs <adminorix app root>'); process.exit(1); }
const LOCALES = ['en', 'es', 'fr', 'ar']; // locales the website serves
const root = path.resolve(import.meta.dirname, '..');
const outContent = path.join(root, 'content/docs');
const outShots = path.join(root, 'public/docs-screens');

// Public reading order of modules (Settings last: it is administration, not daily work).
const ORDER = ['crm', 'work-center', 'finance-billing', 'finance-ledger', 'finance-purchases', 'finance-inventory',
  'organization-team', 'organization-payroll', 'organization-recruit', 'commerce', 'travel', 'support',
  'automation', 'dashboards-reports', 'settings'];

const cfg = fs.readFileSync(path.join(src, 'config/help_center.php'), 'utf8');
const modules = {};
let current = null;
for (const line of cfg.split('\n')) {
  const m = line.match(/^        '([a-z0-9-]+)' => \[/);
  if (m) { current = m[1]; modules[current] = []; continue; }
  const s = line.match(/^                '([a-z0-9-]+)' => \[/);
  if (s && current) modules[current].push(s[1]);
}
const slugs = ORDER.filter((m) => modules[m]);
const missing = Object.keys(modules).filter((m) => !ORDER.includes(m));
if (missing.length) { console.error('modules not in ORDER:', missing.join(', ')); process.exit(1); }

const title = (file) => {
  const t = fs.readFileSync(file, 'utf8').match(/^# (.+)$/m);
  if (!t) throw new Error('no title: ' + file);
  return t[1].trim();
};

fs.rmSync(outContent, { recursive: true, force: true });
fs.rmSync(outShots, { recursive: true, force: true });
const manifest = { modules: slugs.map((slug) => ({ slug, sections: modules[slug] })), titles: {} };

for (const locale of LOCALES) {
  const t = (manifest.titles[locale] = { index: '', modules: {}, sections: {} });
  const copy = (rel) => {
    const from = path.join(src, 'resources/help', locale, rel + '.md');
    const to = path.join(outContent, locale, rel + '.md');
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
    return title(from);
  };
  t.index = copy('index');
  for (const slug of slugs) {
    t.modules[slug] = copy(`${slug}/_overview`);
    for (const section of modules[slug]) t.sections[`${slug}/${section}`] = copy(`${slug}/${section}`);
  }
}

let shots = 0;
for (const slug of slugs) for (const section of modules[slug]) {
  const from = path.join(src, 'public/help-screens', slug, section + '.png');
  if (!fs.existsSync(from)) continue;
  const to = path.join(outShots, slug, section + '.png');
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  shots++;
}
fs.writeFileSync(path.join(outContent, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`modules ${slugs.length}, sections ${slugs.reduce((n, m) => n + modules[m].length, 0)}, screenshots ${shots}`);
