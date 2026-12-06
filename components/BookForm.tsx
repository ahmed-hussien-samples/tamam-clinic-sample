'use client';

import { useState } from 'react';
import { services } from '@/lib/content';
import type { Locale } from '@/lib/i18n';

export function BookForm({ locale }: { locale: Locale }) {
  const [sent, setSent] = useState(false);
  const ar = locale === 'ar';

  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      {sent ? (
        <p className="ok">
          {ar
            ? 'شكراً. هذا نموذج تجريبي ولا يرسل شيئاً. العيادة الحقيقية تتصل لتأكيد الموعد.'
            : 'Thank you. This is a sample form and nothing was sent. A real clinic would call to confirm the time.'}
        </p>
      ) : null}

      <div className="fgrid">
        <div className="f">
          <label htmlFor="name">{ar ? 'الاسم بالكامل' : 'Full name'}</label>
          <input id="name" name="name" type="text" required />
        </div>
        <div className="f">
          <label htmlFor="phone">{ar ? 'رقم الهاتف' : 'Phone'}</label>
          <input id="phone" name="phone" type="tel" required placeholder="+20 ..." />
        </div>
        <div className="f">
          <label htmlFor="email">{ar ? 'البريد الإلكتروني' : 'Email'}</label>
          <input id="email" name="email" type="email" placeholder="you@example.com" />
        </div>
        <div className="f">
          <label htmlFor="service">{ar ? 'الخدمة' : 'Service'}</label>
          <select id="service" name="service" defaultValue="">
            <option value="">{ar ? 'اختر' : 'Select'}</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title[locale]}
              </option>
            ))}
          </select>
        </div>
        <div className="f">
          <label htmlFor="day">{ar ? 'اليوم المفضل' : 'Preferred day'}</label>
          <input id="day" name="day" type="date" />
        </div>
        <div className="f">
          <label htmlFor="slot">{ar ? 'الوقت المفضل' : 'Preferred time'}</label>
          <select id="slot" name="slot" defaultValue="">
            <option value="">{ar ? 'أي وقت' : 'Any time'}</option>
            {(ar
              ? ['10:00 - 12:00', '12:00 - 15:00', '15:00 - 18:00', '18:00 - 21:00']
              : ['10:00 - 12:00', '12:00 - 15:00', '15:00 - 18:00', '18:00 - 21:00']
            ).map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="f full">
          <label htmlFor="note">{ar ? 'ما الذي تحتاجه؟' : 'What do you need?'}</label>
          <textarea id="note" name="note" placeholder={ar ? 'ألم، فحص دوري، استفسار عن التقويم...' : 'Pain, a check-up, a question about braces...'} />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 20, flexWrap: 'wrap' }}>
        <button className="btn" type="submit">
          {ar ? 'اطلب موعداً' : 'Request appointment'}
        </button>
        <span className="small">
          {ar ? 'نؤكد في نفس اليوم من 10:00 إلى 21:00.' : 'We confirm the same day, 10:00 to 21:00.'}
        </span>
      </div>
    </form>
  );
}
