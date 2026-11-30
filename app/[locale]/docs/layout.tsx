import { setRequestLocale } from 'next-intl/server';
import { Navbar } from '@/components/Navbar';
import { FooterSection } from '@/components/FooterSection';
import { DocsSidebar } from '@/components/docs/DocsSidebar';
import { docsNav } from '@/lib/docs';
import { isAppLocale } from '@/i18n/routing';

export default async function DocsLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolved = isAppLocale(locale) ? locale : 'en';
  setRequestLocale(resolved);

  return (
    <div className="flex min-h-screen flex-col bg-white pt-[72px]">
      <Navbar />
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col lg:flex-row">
        <DocsSidebar nav={docsNav(resolved)} />
        <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12 lg:py-10">{children}</main>
      </div>
      <FooterSection />
    </div>
  );
}
