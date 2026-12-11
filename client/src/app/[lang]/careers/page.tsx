'use client';

import React, { use } from 'react';
import { InfoPage } from '../../../components/InfoPage';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export default function CareersPage({ params }: PageProps) {
  const resolved = use(params);
  const lang = resolved.lang === 'ar' ? 'ar' : 'en';
  return <InfoPage lang={lang} slug="careers" />;
}
