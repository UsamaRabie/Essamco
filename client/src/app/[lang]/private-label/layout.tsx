import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isAr = lang === 'ar';
  return {
    title: isAr ? 'التصنيع للغير' : 'Private Label',
    description: isAr
      ? 'تصنيع كيماويات بعلامتك التجارية: تطوير التركيبات، التعبئة، والحد الأدنى للكميات.'
      : 'Private label chemical manufacturing: formulation, packaging and flexible minimum order quantities.',
    alternates: { canonical: `/${isAr ? 'ar' : 'en'}/private-label` },
  };
}

export default function PrivateLabelLayout({ children }: { children: React.ReactNode }) {
  return children;
}
