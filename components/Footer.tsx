import Link from 'next/link';
import { credits, hours, services, site } from '@/lib/content';
import type { Locale } from '@/lib/i18n';

export function Footer({ locale }: { locale: Locale }) {
  const l = (href: string) => `/${locale}${href}`;
  return (
    <footer className="foot">
      <div className="inner">
        <div className="cols">
          <div>
            <p style={{ fontFamily: 'var(--display)', fontSize: 24, marginBottom: 8 }}>{site.full[locale]}</p>
            <p className="small" style={{ maxWidth: '32ch', marginBottom: 12 }}>
              {site.tagline[locale]}
            </p>
            <ul>
              <li>{site.address[locale]}</li>
              <li dir="ltr">{site.phone}</li>
              <li>{site.email}</li>
            </ul>
          </div>
          <div>
            <h4>{locale === 'ar' ? 'الخدمات' : 'Services'}</h4>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={l(`/services/${s.slug}`)}>{s.title[locale]}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{locale === 'ar' ? 'المواعيد' : 'Hours'}</h4>
            <ul>
              {hours.map((h) => (
                <li key={h.day.en}>
                  {h.day[locale]} · {h.time[locale]}
                </li>
              ))}
              <li>
                <Link href={l('/prices')}>{locale === 'ar' ? 'الأسعار' : 'Prices'}</Link>
              </li>
              <li>
                <Link href={l('/credits')}>{locale === 'ar' ? 'مصادر الصور' : 'Image credits'}</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="base">
          <span>
            {locale === 'ar'
              ? 'قالب تجريبي. العيادة والأسماء والأسعار وهمية.'
              : 'Sample template. The clinic, names and prices are fictional.'}
          </span>
          <span>
            {credits.length} {locale === 'ar' ? 'صورة' : 'photographs'}
          </span>
        </div>
      </div>
    </footer>
  );
}
