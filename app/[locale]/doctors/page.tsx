import Link from 'next/link';
import { BlockHead, DoctorCard } from '@/components/Bits';
import { doctors } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata = { title: 'Doctors' };

export default async function DoctorsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';

  return (
    <>
      <div className="phead">
        <div className="inner">
          <span className="eyebrow">{ar ? 'الفريق' : 'The team'}</span>
          <h1>{ar ? 'الأطباء والعيادة' : 'Doctors and clinic'}</h1>
          <p>
            {ar
              ? 'ثلاثة أطباء، عيادة واحدة. الملفات هنا تجريبية والأسماء وهمية.'
              : 'Three doctors, one clinic. The profiles here are samples and the names are fictional.'}
          </p>
        </div>
      </div>

      <section className="block">
        <div className="inner">
          <div className="cards">
            {doctors.map((d, i) => (
              <DoctorCard key={d.name.en} index={i} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <section className="block tight">
        <div className="inner">
          <BlockHead
            eyebrow={ar ? 'العيادة' : 'The clinic'}
            title={ar ? 'نظيفة ومضيئة وهادئة' : 'Clean, bright, quiet'}
            text={
              ar
                ? 'غرفتان للعلاج، جهاز أشعة، وتعقيم بين كل مريض وآخر.'
                : 'Two treatment rooms, an X-ray, and sterilisation between every patient.'
            }
          />
          <div className="gal">
            <figure>
              <img src="/img/room.jpg" alt={ar ? 'غرفة علاج' : 'A treatment room'} />
              <figcaption>{ar ? 'غرفة العلاج الأولى' : 'Treatment room one'}</figcaption>
            </figure>
            <figure>
              <img src="/img/green.jpg" alt={ar ? 'غرفة العلاج الثانية' : 'The second treatment room'} />
              <figcaption>{ar ? 'غرفة العلاج الثانية' : 'Treatment room two'}</figcaption>
            </figure>
            <figure>
              <img src="/img/office.jpg" alt={ar ? 'مكتب الأسنان' : 'The dental office'} />
              <figcaption>{ar ? 'مكتب الأسنان' : 'The dental office'}</figcaption>
            </figure>
            <figure>
              <img src="/img/stetho.jpg" alt={ar ? 'سماعة طبية' : 'A stethoscope'} />
              <figcaption>{ar ? 'الطب العام' : 'General medicine'}</figcaption>
            </figure>
          </div>
          <p style={{ marginTop: 20 }}>
            <Link className="btn" href={`/${locale}/book`}>
              {ar ? 'احجز موعداً' : 'Book a visit'}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
