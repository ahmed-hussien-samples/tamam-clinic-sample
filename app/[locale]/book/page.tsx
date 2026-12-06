import { BookForm } from '@/components/BookForm';
import { BlockHead } from '@/components/Bits';
import { faqs, hours, site } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata = { title: 'Book and contact' };

export default async function BookPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';

  return (
    <>
      <div className="phead">
        <div className="inner">
          <span className="eyebrow">{ar ? 'الحجز والتواصل' : 'Book and contact'}</span>
          <h1>{ar ? 'اطلب موعداً' : 'Request an appointment'}</h1>
          <p>
            {ar
              ? 'أرسل النموذج أو اتصل. نؤكد في نفس اليوم من 10:00 إلى 21:00، ونحتفظ ببعض المواعيد للألم والطوارئ.'
              : 'Send the form or call. We confirm the same day between 10:00 and 21:00, and keep a few slots for pain and emergencies.'}
          </p>
        </div>
      </div>

      <div className="inner">
        <div className="detail">
          <div className="body">
            <BookForm locale={locale} />

            <h2 style={{ marginTop: 34 }}>{ar ? 'الأسئلة الشائعة' : 'Common questions'}</h2>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q.en}>
                  <summary>{f.q[locale]}</summary>
                  <p>{f.a[locale]}</p>
                </details>
              ))}
            </div>
          </div>

          <aside className="side">
            <span className="eyebrow">{ar ? 'العيادة' : 'The clinic'}</span>
            <div className="meta">
              <div>
                <span>{ar ? 'العنوان' : 'Address'}</span>
                <span style={{ textAlign: 'end' }}>{site.address[locale]}</span>
              </div>
              <div>
                <span>{ar ? 'الهاتف' : 'Phone'}</span>
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} dir="ltr">
                  {site.phone}
                </a>
              </div>
              <div>
                <span>{ar ? 'البريد' : 'Email'}</span>
                <span>{site.email}</span>
              </div>
              {hours.map((h) => (
                <div key={h.day.en}>
                  <span>{h.day[locale]}</span>
                  <span>{h.time[locale]}</span>
                </div>
              ))}
            </div>
            <p className="small" style={{ margin: 0 }}>
              {ar
                ? 'نموذج تجريبي: لا يرسل شيئاً، والهاتف والعنوان وهميان.'
                : 'Sample form: it sends nothing, and the phone and address are fictional.'}
            </p>
          </aside>
        </div>
      </div>

      <section className="block tight">
        <div className="inner">
          <BlockHead
            eyebrow={ar ? 'قبل الحجز' : 'Before booking'}
            title={ar ? 'ما تحتاجه' : 'What to bring'}
          />
          <ul className="checklist">
            {(ar
              ? ['بطاقة التأمين إن كان لديك تأمين', 'قائمة بالأدوية الحالية', 'أشعة أو تحاليل سابقة إن وجدت', 'اسم الطبيب إن كنت تفضل واحداً بعينه']
              : ['Your insurance card, if you have one', 'A list of medicines you take', 'Any previous X-rays or tests', 'The name of a doctor, if you have a preference']
            ).map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
