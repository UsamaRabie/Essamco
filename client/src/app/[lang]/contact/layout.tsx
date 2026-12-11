import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isAr = lang === 'ar';
  return {
    title: isAr ? 'تواصل معنا' : 'Contact Us',
    description: isAr
      ? 'تواصل مع فريق عصامكو لطلبات التسعير والتوريد بالجملة والتصنيع للغير.'
      : 'Talk to the ESSAMCO team about quotations, bulk supply and private label manufacturing.',
    alternates: { canonical: `/${isAr ? 'ar' : 'en'}/contact` },
  };
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
