import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isAr = lang === 'ar';
  return {
    title: isAr ? 'من نحن' : 'About Us',
    description: isAr
      ? 'تعرف على عصامكو: خبرة في تصنيع المنظفات والمطهرات الصناعية منذ 1997، رؤيتنا ورسالتنا ومعايير الجودة التي نعمل بها.'
      : 'Who we are: ESSAMCO has manufactured industrial detergents and disinfectants since 1997. Our vision, mission and the standards we work to.',
    alternates: { canonical: `/${isAr ? 'ar' : 'en'}/about` },
  };
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
