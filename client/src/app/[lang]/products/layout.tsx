import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isAr = lang === 'ar';
  return {
    title: isAr ? 'المنتجات' : 'Products',
    description: isAr
      ? 'دليل منتجات عصامكو: منظفات صناعية، مطهرات، العناية بالسيارات، المغاسل، ومواد التصنيع للغير.'
      : 'The ESSAMCO catalogue: industrial detergents, disinfectants, car care, laundry and private label raw materials.',
    alternates: { canonical: `/${isAr ? 'ar' : 'en'}/products` },
  };
}

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
