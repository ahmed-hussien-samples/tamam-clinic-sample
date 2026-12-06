import Link from 'next/link';
import { BlockHead, DoctorCard, PriceTable, ServiceCard } from '@/components/Bits';
import { hours, money, prices, services, site, steps } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';

  return (
    <>
      <section className="hero">
        <div className="inner">
          <div className="grid">
            <div>
              <span className="eyebrow">{site.line[locale]}</span>
              <h1>
                {ar
                  ? 'أسنان وصحة يومية، بلا مفاجآت في السعر'
                  : 'Teeth and everyday health, without the guesswork'}
              </h1>
              <p>
                {ar
                  ? 'عيادة صغيرة في المهندسين. نفحص، نشرح، ونعطيك الخيارات والسعر قبل أن يبدأ أي علاج.'
                  : 'A small clinic in Mohandessin. We examine, explain, and give you the options and the price before anything starts.'}
              </p>
              <div className="acts">
                <Link className="btn" href={`/${locale}/book`}>
                  {ar ? 'احجز موعداً' : 'Book a visit'}
                </Link>
                <Link className="btn ghost" href={`/${locale}/prices`}>
                  {ar ? 'شاهد الأسعار' : 'See prices'}
                </Link>
              </div>
            </div>
            <div className="shot">
              <img src="/img/clinic-room.jpg" alt={ar ? 'غرفة علاج في العيادة' : 'A treatment room at the clinic'} />
            </div>
          </div>
        </div>
      </section>

      <section className="block tight">
        <div className="inner">
          <div className="steps">
            {steps.map((s, i) => (
              <div className="step" key={s.title.en}>
                <span className="n">{`0${i + 1}`}</span>
                <h3>{s.title[locale]}</h3>
                <p>{s.text[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="inner">
          <BlockHead
            eyebrow={ar ? 'الخدمات' : 'Services'}
            title={ar ? 'ما نعالجه' : 'What we treat'}
            text={
              ar
                ? 'ست خدمات، كل واحدة بسعر معلن ووقت محدد.'
                : 'Six services, each with a listed price and a set appointment length.'
            }
          />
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
            eyebrow={ar ? 'الفريق' : 'The team'}
            title={ar ? 'من ستراه' : 'Who you will see'}
            text={ar ? 'ملفات تجريبية. الأسماء وهمية.' : 'Sample profiles. The names are fictional.'}
          />
          <div className="cards">
            {[0, 1, 2].map((i) => (
              <DoctorCard key={i} index={i} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="inner">
          <BlockHead
            eyebrow={ar ? 'الأسعار' : 'Prices'}
            title={ar ? 'الأسعار قبل العلاج' : 'The price before the treatment'}
            text={
              ar
                ? 'أسعار تجريبية بالجنيه. التأمين يُؤكد قبل بدء العلاج.'
                : 'Sample prices in Egyptian pounds. Insurance is confirmed before treatment starts.'
            }
          />
          <PriceTable
            locale={locale}
            rows={prices.slice(0, 4).map((p) => ({ name: p.name[locale], price: p.price, from: p.from }))}
          />
          <p style={{ marginTop: 16 }}>
            <Link className="small" href={`/${locale}/prices`} style={{ color: 'var(--brand)', fontWeight: 500 }}>
              {ar ? 'قائمة الأسعار الكاملة' : 'The full price list'}
            </Link>
          </p>
        </div>
      </section>

      <section className="block tight">
        <div className="inner">
          <div className="callout">
            <div>
              <h3>{ar ? 'مفتوح السبت إلى الخميس' : 'Open Saturday to Thursday'}</h3>
              <p>
                {hours.map((h) => `${h.day[locale]}: ${h.time[locale]}`).join(' · ')}
                {' · '}
                {site.address[locale]}
              </p>
            </div>
            <a className="btn" href={`tel:${site.phone.replace(/\s/g, '')}`} dir="ltr">
              {site.phone}
            </a>
          </div>
          <p className="small" style={{ marginTop: 14 }}>
            {ar ? 'أول زيارة؟ الكشف ' : 'First visit? A consultation is '}
            {money(300, locale)}
            {ar ? ' ويشمل الفحص والشرح.' : ' and includes the exam and the explanation.'}
          </p>
        </div>
      </section>
    </>
  );
}
