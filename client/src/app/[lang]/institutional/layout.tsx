import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isAr = lang === 'ar';
  return {
    title: isAr ? 'الحلول المؤسسية' : 'Institutional Solutions',
    description: isAr
      ? 'توريد بالجملة، تعبئة مخصصة وتوثيق فني للمدارس والمستشفيات والقطاع الصناعي.'
      : 'Bulk supply, custom packaging and technical documentation for schools, hospitals and industry.',
    alternates: { canonical: `/${isAr ? 'ar' : 'en'}/institutional` },
  };
}

export default function InstitutionalLayout({ children }: { children: React.ReactNode }) {
  return children;
}
