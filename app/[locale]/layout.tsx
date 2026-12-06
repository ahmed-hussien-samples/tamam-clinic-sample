import type { Metadata } from 'next';
import Link from 'next/link';
import '../../styles/globals.css';
import { Footer } from '@/components/Footer';
import { Rail } from '@/components/Rail';
import { hours, site } from '@/lib/content';
import { isLocale, locales, type Locale } from '@/lib/i18n';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: {
    default: 'Tamam Clinic — Dental and general clinic',
    template: '%s — Tamam Clinic',
  },
  description:
    'A small clinic for teeth and everyday health: check-ups, fillings, whitening, braces, children and general medicine, with the price before the treatment. Sample clinic template.',
};

const themeScript = `try{var q=new URLSearchParams(location.search).get('theme');if(q==='dark'||q==='light'){localStorage.setItem('tamam-theme',q)}var t=localStorage.getItem('tamam-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}`;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Work+Sans:wght@300;400;500;600&family=Rubik:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="shell">
          <Rail
            locale={locale}
            nav={site.nav}
            name={site.name}
            line={site.where}
            phone={site.phone}
            hours={hours}
            cta={locale === 'ar' ? 'احجز موعداً' : 'Book a visit'}
          />
          <main className="main">
            {children}
            <Footer locale={locale} />
          </main>
        </div>
        <div className="bookbar">
          <div className="t">
            {locale === 'ar' ? 'السبت إلى الخميس' : 'Saturday to Thursday'}
            <b>{locale === 'ar' ? '10:00 إلى 21:00' : '10:00 to 21:00'}</b>
          </div>
          <Link className="btn small" href={`/${locale}/book`}>
            {locale === 'ar' ? 'احجز موعداً' : 'Book a visit'}
          </Link>
        </div>
      </body>
    </html>
  );
}
