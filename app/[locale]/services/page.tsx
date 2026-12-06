import Link from 'next/link';
import { BlockHead, ServiceCard } from '@/components/Bits';
import { services } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata = { title: 'Services' };

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';
  const visit = ar
    ? [
        'نبدأ بالفحص والأشعة إن احتجنا، ونشرح ما نراه',
        'تعرف الخيارات والمدة والسعر قبل أي علاج',
        'إن احتجت أخصائياً آخر نكتب لك خطاب تحويل',
        'الأسعار المعروضة في هذا القالب تجريبية',
      ]
    : [
        'We start with an exam and an X-ray if we need one, and explain what we see',
        'You hear the options, the timeline and the price before any treatment',
        'If you need another specialist we write you a referral',
        'The prices shown in this template are samples',
      ];

  return (
    <>
      <div className="phead">
        <div className="inner">
          <span className="eyebrow">{ar ? 'الخدمات' : 'Services'}</span>
          <h1>{ar ? 'ست خدمات في عيادة واحدة' : 'Six services under one roof'}</h1>
          <p>
            {ar
              ? 'أسنان وطب عام. كل خدمة لها وقت محدد وسعر معلن، ونشرح الخيارات قبل أن نبدأ.'
              : 'Dentistry and general medicine. Each service has a set appointment length and a listed price, and we explain the options before we start.'}
          </p>
        </div>
      </div>

      <section className="block">
        <div className="inner">
          <div className="cards">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <section className="block tight">
        <div className="inner">
          <BlockHead
            eyebrow={ar ? 'الزيارة' : 'The visit'}
            title={ar ? 'كيف تسير الزيارة' : 'How a visit goes'}
            text={ar ? 'ثلاث خطوات، بلا ضغط.' : 'Three steps, no pressure.'}
          />
          <ul className="checklist">
            {visit.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p style={{ marginTop: 18 }}>
            <Link className="btn" href={`/${locale}/book`}>
              {ar ? 'احجز موعداً' : 'Book a visit'}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
