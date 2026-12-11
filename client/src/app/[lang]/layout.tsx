import { notFound } from 'next/navigation';

/**
 * Only English and Arabic exist. Anything else under the language prefix is a
 * real 404 rather than the Arabic home page served with a 200.
 */
export default async function LanguageLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== 'en' && lang !== 'ar') notFound();
  return <>{children}</>;
}
