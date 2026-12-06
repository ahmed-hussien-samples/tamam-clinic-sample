import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DoctorCard, ServiceCard } from '@/components/Bits';
import { money, services } from '@/lib/content';
import { isLocale, locales, type Locale } from '@/lib/i18n';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return { title: service.title[locale], description: service.text[locale] };
}

export default async function ServicePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const docName = [ar ? 'د. سلمى' : 'Dr. Salma', ar ? 'د. كريم' : 'Dr. Karim', ar ? 'د. مريم' : 'Dr. Mariam'][service.doctor];

  return (
    <>
      <div className="phead">
        <div className="inner">
          <p className="crumb">
            <Link href={`/${locale}/services`}>{ar ? 'الخدمات' : 'Services'}</Link>
          </p>
          <span className="eyebrow">{ar ? 'خدمة' : 'Service'}</span>
          <h1>{service.title[locale]}</h1>
          <p>{service.text[locale]}</p>
        </div>
      </div>

      <div className="inner">
        <div className="detail">
          <div className="body">
            <img
              src={service.img}
              alt={service.title[locale]}
              style={{ width: '100%', borderRadius: 'var(--radius)', marginBottom: 26 }}
            />
            <p>{service.intro[locale]}</p>

            <h2>{ar ? 'ما تشمله' : "What's included"}</h2>
            <ul className="checklist">
              {service.includes.map((i) => (
                <li key={i.en}>{i[locale]}</li>
              ))}
            </ul>

            <h2>{ar ? 'من ستراه' : 'Who you will see'}</h2>
            <DoctorCard index={service.doctor} locale={locale} />

            <h2>{ar ? 'قبل الزيارة' : 'Before you come'}</h2>
            <p>
              {ar
                ? 'أحضر بطاقة التأمين إن كان لديك تأمين، وقائمة بالأدوية التي تأخذها. خصص ساعة تقريباً للزيارة الأولى.'
                : 'Bring your insurance card if you have one, and a list of any medicines you take. Allow about an hour for a first visit.'}
            </p>
          </div>

          <aside className="side">
            <span className="eyebrow">{ar ? 'السعر' : 'Price'}</span>
            <p className="price">{money(service.from, locale)}</p>
            <div className="meta">
              <div>
                <span>{ar ? 'المدة' : 'Length'}</span>
                <span>{service.duration[locale]}</span>
              </div>
              <div>
                <span>{ar ? 'الطبيب' : 'Doctor'}</span>
                <span>{docName}</span>
              </div>
              <div>
                <span>{ar ? 'التأمين' : 'Insurance'}</span>
                <span>{ar ? 'يُؤكد قبل العلاج' : 'Confirmed first'}</span>
              </div>
            </div>
            <Link className="btn" href={`/${locale}/book`}>
              {ar ? 'احجز هذه الخدمة' : 'Book this service'}
            </Link>
            <p className="small" style={{ marginTop: 12, marginBottom: 0 }}>
              {ar ? 'سعر تجريبي لقالب.' : 'Sample price for a template.'}
            </p>
          </aside>
        </div>
      </div>

      <section className="block tight">
        <div className="inner">
          <div className="cards">
            {others.map((s) => (
              <ServiceCard key={s.slug} service={s} locale={locale} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
