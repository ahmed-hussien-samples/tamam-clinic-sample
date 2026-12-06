'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { LocaleSwitch } from '@/components/LocaleSwitch';
import { ThemeToggle } from '@/components/ThemeToggle';
import type { Bi, Locale } from '@/lib/i18n';

const t = (v: Bi, locale: Locale) => v[locale];

function Mark() {
  return (
    <svg width="26" height="26" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M29 29V4A25 25 0 0 0 4 29Z" fill="currentColor" />
      <path d="M35 29H60A25 25 0 0 0 35 4Z" fill="currentColor" opacity="0.55" />
      <path d="M29 35H4A25 25 0 0 0 29 60Z" fill="currentColor" opacity="0.55" />
      <path d="M35 35V60A25 25 0 0 0 60 35Z" fill="currentColor" />
    </svg>
  );
}

export function Rail({
  locale,
  nav,
  name,
  line,
  phone,
  hours,
  cta,
}: {
  locale: Locale;
  nav: { href: string; label: Bi }[];
  name: Bi;
  line: Bi;
  phone: string;
  hours: { day: Bi; time: Bi }[];
  cta: string;
}) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const link = (href: string) => `/${locale}${href}`;
  const active = (href: string) => pathname === link(href) || pathname.startsWith(`${link(href)}/`);

  const brand = (
    <Link href={`/${locale}`} className="brand" onClick={() => setOpen(false)}>
      <span style={{ color: 'var(--brand)', display: 'flex' }}>
        <Mark />
      </span>
      <span>
        <span className="word">{t(name, locale)}</span>
        <span className="sub">{t(line, locale)}</span>
      </span>
    </Link>
  );

  return (
    <>
      <aside className="rail">
        {brand}
        <nav aria-label="Main">
          {nav.map((item, i) => (
            <Link key={item.href} href={link(item.href)} data-active={active(item.href)}>
              <span className="n">{`0${i + 1}`}</span>
              {t(item.label, locale)}
            </Link>
          ))}
        </nav>
        <div className="foot">
          <div className="hours">
            {hours.map((h) => (
              <span key={h.day.en}>
                <b>{t(h.day, locale)}</b>
                <br />
                {t(h.time, locale)}
              </span>
            ))}
          </div>
          <a className="tel" href={`tel:${phone.replace(/\s/g, '')}`} dir="ltr">
            {phone}
          </a>
          <Link className="btn small" href={link('/book')}>
            {cta}
          </Link>
          <div className="railtools">
            <ThemeToggle dark={locale === 'ar' ? 'ليلي' : 'Dark'} light={locale === 'ar' ? 'نهاري' : 'Light'} />
            <LocaleSwitch locale={locale} label={locale === 'en' ? 'ع' : 'EN'} />
          </div>
        </div>
      </aside>

      <div className="mobilebar">
        {brand}
        <span className="spacer" />
        <Link className="btn small" href={link('/book')}>
          {cta}
        </Link>
        <button type="button" className="tool" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? 'Close' : locale === 'ar' ? 'القائمة' : 'Menu'}
        </button>
      </div>

      {open && (
        <div className="sheet">
          {nav.map((item, i) => (
            <Link key={item.href} href={link(item.href)} onClick={() => setOpen(false)}>
              {t(item.label, locale)}
            </Link>
          ))}
          <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
            <ThemeToggle dark={locale === 'ar' ? 'ليلي' : 'Dark'} light={locale === 'ar' ? 'نهاري' : 'Light'} />
            <LocaleSwitch locale={locale} label={locale === 'en' ? 'ع' : 'EN'} />
          </div>
        </div>
      )}
    </>
  );
}
