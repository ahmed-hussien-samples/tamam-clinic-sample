import Link from 'next/link';
import { doctors, money, type Service } from '@/lib/content';
import type { Locale } from '@/lib/i18n';

export function BlockHead({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div className="blockhead">
      <div>
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h2>{title}</h2>
      </div>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

export function PriceTable({ rows, locale }: { rows: { name: string; price: number; from?: boolean }[]; locale: Locale }) {
  return (
    <div className="ptable">
      {rows.map((r) => (
        <div className="prow" key={r.name}>
          <span>{r.name}</span>
          <span className="dots" />
          <span className="amt">
            {r.from ? <span className="from">{locale === 'ar' ? 'من' : 'from'}</span> : null}
            {money(r.price, locale)}
          </span>
        </div>
      ))}
    </div>
  );
}

export function DoctorCard({ index, locale }: { index: number; locale: Locale }) {
  const d = doctors[index];
  return (
    <div className="doc">
      <span className="ava">{d.initials}</span>
      <div>
        <h3>{d.name[locale]}</h3>
        <p className="role">{d.role[locale]}</p>
        <p className="focus">{d.focus[locale]}</p>
      </div>
    </div>
  );
}

export function ServiceCard({ service, locale }: { service: Service; locale: Locale }) {
  return (
    <Link className="card" href={`/${locale}/services/${service.slug}`}>
      <span className="icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M12 21c4.5 0 7-2.6 7-6.2 0-3.1-1.7-4.3-1.7-6.6 0-1.6.4-2.6.4-2.6s-1.6-.6-3.2.4C13.4 6.6 12 7 12 7s-1.4-.4-2.5-1c-1.6-1-3.2-.4-3.2-.4s.4 1 .4 2.6c0 2.3-1.7 3.5-1.7 6.6C5 18.4 7.5 21 12 21Z" />
        </svg>
      </span>
      <h3>{service.title[locale]}</h3>
      <p>{service.text[locale]}</p>
      <span className="go">
        {locale === 'ar' ? 'من ' : 'From '}
        {money(service.from, locale)}
      </span>
    </Link>
  );
}
