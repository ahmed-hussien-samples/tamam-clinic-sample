import { credits } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata = { title: 'Image credits' };

export default async function CreditsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';

  return (
    <>
      <div className="phead">
        <div className="inner">
          <span className="eyebrow">{ar ? 'مصادر' : 'Credits'}</span>
          <h1>{ar ? 'مصادر الصور والخطوط' : 'Photographs and type'}</h1>
          <p>
            {ar
              ? 'الصور من ويكيميديا كومنز بترخيص حر، والخطوط من Google Fonts برخصة مفتوحة.'
              : 'Photographs come from Wikimedia Commons under free licences, and the typefaces from Google Fonts under open licences.'}
          </p>
        </div>
      </div>

      <section className="block">
        <div className="inner">
          <div className="faq">
            {credits.map((c) => (
              <details key={c.file}>
                <summary>
                  {c.file} · {c.title}
                </summary>
                <p>
                  {c.author} · {c.license} ·{' '}
                  <a href={c.url} target="_blank" rel="noreferrer" style={{ color: 'var(--brand)' }}>
                    Wikimedia Commons
                  </a>
                </p>
              </details>
            ))}
          </div>
          <p className="small" style={{ marginTop: 22, maxWidth: '68ch' }}>
            {ar
              ? 'الخطوط: Instrument Serif و Work Sans للإنجليزية، و Rubik للعربية. القالب محتوى تجريبي بالكامل.'
              : 'Typefaces: Instrument Serif and Work Sans for English, Rubik for Arabic. The template is entirely sample content.'}
          </p>
        </div>
      </section>
    </>
  );
}
