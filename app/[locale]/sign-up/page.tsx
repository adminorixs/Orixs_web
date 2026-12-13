import { redirect } from 'next/navigation';

/**
 * "Sign up" gateway (added 2026-12-13).
 *
 * The site's "Sign up" buttons (which replaced "Request a demo") land here and go straight to the Orixs app's
 * registration (onboarding), so visitors no longer stop at the login page first. /get-started/business still
 * opens the login page for people who already have an account. The app accepts ?lang=<locale> on its guest
 * pages, so the visitor keeps the language they chose here.
 */
const SIGN_UP_URL = 'https://dev.orixs.io/onboarding';

export default async function SignUpPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  redirect(`${SIGN_UP_URL}?lang=${encodeURIComponent(locale)}`);
}
