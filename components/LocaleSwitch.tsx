'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Locale } from '@/lib/i18n';

export function LocaleSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() || `/${locale}`;
  const segments = pathname.split('/');
  segments[1] = locale === 'en' ? 'ar' : 'en';
  return (
    <Link className="tool" href={segments.join('/') || '/'} aria-label="Switch language">
      {label}
    </Link>
  );
}
