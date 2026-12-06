import Link from 'next/link';
import { BlockHead, PriceTable } from '@/components/Bits';
import { money, prices } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata = { title: 'Prices' };

export default async function PricesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';

  return (
    <>
      <div className="phead">
        <div className="inner">
          <span className="eyebrow">{ar ? 'الأسعار' : 'Prices'}</span>
          <h1>{ar ? 'السعر قبل العلاج' : 'The price before the treatment'}</h1>
          <p>
            {ar
              ? 'قائمة تجريبية بالجنيه المصري. السعر النهائي يُؤكد بعد الفحص، وقبل أن يبدأ أي علاج.'
              : 'A sample list in Egyptian pounds. The final price is confirmed after the exam, and before any treatment starts.'}
          </p>
        </div>
      </div>

      <section className="block">
        <div className="inner">
          <PriceTable locale={locale} rows={prices.map((p) => ({ name: p.name[locale], price: p.price, from: p.from }))} />
          <p className="small" style={{ marginTop: 16 }}>
            {ar
              ? 'الكشف يشمل الفحص والشرح. الأشعة والعلاج يُضافان حسب الحالة.'
              : 'A consultation includes the exam and the explanation. X-rays and treatment are added as needed.'}
          </p>
        </div>
      </section>

      <section className="block tight">
        <div className="inner">
          <BlockHead
            eyebrow={ar ? 'التأمين' : 'Insurance'}
            title={ar ? 'نتعامل مع عدة شركات' : 'We work with several providers'}
            text={
              ar
                ? 'أحضر بطاقتك في الزيارة الأولى. نتحقق من التغطية ونخبرك بنصيبك قبل العلاج.'
                : 'Bring your card to the first visit. We check the coverage and tell you your share before treatment.'
            }
          />
          <ul className="checklist">
            {(ar
              ? ['التحقق من التغطية في نفس الزيارة', 'فاتورة مفصلة لكل علاج', 'خطة دفع شهرية للتقويم', 'الدفع نقداً أو بالبطاقة']
              : ['Coverage checked during the visit', 'An itemised invoice for every treatment', 'A monthly plan for braces', 'Pay by cash or card']
            ).map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p style={{ marginTop: 18 }}>
            <Link className="btn" href={`/${locale}/book`}>
              {ar ? 'احجز موعداً' : 'Book a visit'}
            </Link>
            <span className="small" style={{ marginInlineStart: 14 }}>
              {ar ? 'أو ابدأ بكشف ' : 'Or start with a consultation at '}
              {money(300, locale)}
            </span>
          </p>
        </div>
      </section>
    </>
  );
}
