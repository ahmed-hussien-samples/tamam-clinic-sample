import type { Bi } from './i18n';

export const site = {
  name: { en: 'Tamam', ar: 'تمام' } as Bi,
  full: { en: 'Tamam Clinic', ar: 'عيادة تمام' } as Bi,
  line: { en: 'Dental and general clinic', ar: 'عيادة أسنان وطب عام' } as Bi,
  tagline: {
    en: 'A small clinic for teeth and everyday health, with the price before the treatment.',
    ar: 'عيادة صغيرة للأسنان والصحة اليومية، والسعر معلوم قبل العلاج.',
  } as Bi,
  address: { en: '14 Sample Street, Mohandessin, Giza (fictional)', ar: '14 شارع المثال، المهندسين، الجيزة (وهمي)' } as Bi,
  where: { en: 'Mohandessin, Giza', ar: 'المهندسين، الجيزة' } as Bi,
  phone: '+20 100 000 0005',
  email: 'hello@example.com',
  nav: [
    { href: '/services', label: { en: 'Services', ar: 'الخدمات' } as Bi },
    { href: '/doctors', label: { en: 'Doctors', ar: 'الأطباء' } as Bi },
    { href: '/prices', label: { en: 'Prices', ar: 'الأسعار' } as Bi },
    { href: '/book', label: { en: 'Book and contact', ar: 'الحجز والتواصل' } as Bi },
  ],
};

export const money = (n: number, locale: 'en' | 'ar') =>
  locale === 'ar' ? `${n.toLocaleString('en-US')} ج.م` : `EGP ${n.toLocaleString('en-US')}`;

export const hours: { day: Bi; time: Bi }[] = [
  { day: { en: 'Saturday to Thursday', ar: 'السبت إلى الخميس' }, time: { en: '10:00 to 21:00', ar: '10:00 إلى 21:00' } },
  { day: { en: 'Friday', ar: 'الجمعة' }, time: { en: 'Emergencies only', ar: 'الطوارئ فقط' } },
];

export const steps: { title: Bi; text: Bi }[] = [
  {
    title: { en: 'Book', ar: 'احجز' },
    text: { en: 'Pick a time online or call. We confirm the same day.', ar: 'اختر موعداً عبر الموقع أو اتصل. نؤكد في نفس اليوم.' },
  },
  {
    title: { en: 'Visit', ar: 'زرنا' },
    text: {
      en: 'Short wait, a clear exam, and an explanation in plain words.',
      ar: 'انتظار قصير وفحص واضح وشرح بكلمات بسيطة.',
    },
  },
  {
    title: { en: 'Plan', ar: 'خطّط' },
    text: {
      en: 'You get the diagnosis, the options and the price before any treatment starts.',
      ar: 'تحصل على التشخيص والخيارات والسعر قبل بدء أي علاج.',
    },
  },
];

export type Doctor = { name: Bi; role: Bi; focus: Bi; initials: string };

export const doctors: Doctor[] = [
  {
    name: { en: 'Dr. Salma Hany', ar: 'د. سلمى هاني' },
    role: { en: 'Dentist', ar: 'طبيبة أسنان' },
    focus: { en: 'Fillings and root canal', ar: 'حشوات وعلاج عصب' },
    initials: 'SH',
  },
  {
    name: { en: 'Dr. Karim Adel', ar: 'د. كريم عادل' },
    role: { en: 'Orthodontist', ar: 'أخصائي تقويم' },
    focus: { en: 'Braces and aligners', ar: 'تقويم وشفاف' },
    initials: 'KA',
  },
  {
    name: { en: 'Dr. Mariam Fouad', ar: 'د. مريم فؤاد' },
    role: { en: 'General practitioner', ar: 'طبيبة عامة' },
    focus: { en: 'Everyday health, children, referrals', ar: 'الصحة اليومية والأطفال والتحويلات' },
    initials: 'MF',
  },
];

export const prices: { name: Bi; price: number; from?: boolean }[] = [
  { name: { en: 'Consultation and exam', ar: 'كشف واستشارة' }, price: 300 },
  { name: { en: 'Scale and polish', ar: 'تنظيف وتلميع' }, price: 600 },
  { name: { en: 'Tooth filling', ar: 'حشو سن' }, price: 800, from: true },
  { name: { en: 'Teeth whitening session', ar: 'جلسة تبييض أسنان' }, price: 2500 },
  { name: { en: 'Braces consultation and X-ray', ar: 'استشارة تقويم وأشعة' }, price: 500 },
  { name: { en: 'General medicine visit', ar: 'كشف طب عام' }, price: 350 },
];

export const faqs: { q: Bi; a: Bi }[] = [
  {
    q: { en: 'Do I need an appointment?', ar: 'هل أحتاج إلى موعد؟' },
    a: {
      en: 'Yes for most visits. We keep a few same-day slots for pain and emergencies.',
      ar: 'نعم لمعظم الزيارات. نحتفظ ببعض المواعيد في نفس اليوم للألم والطوارئ.',
    },
  },
  {
    q: { en: 'Do you accept insurance?', ar: 'هل تقبلون التأمين؟' },
    a: {
      en: 'We work with several providers. Bring your card and we confirm coverage before treatment.',
      ar: 'نتعامل مع عدة شركات تأمين. أحضر بطاقتك ونؤكد التغطية قبل العلاج.',
    },
  },
  {
    q: { en: 'Is treatment painful?', ar: 'هل العلاج مؤلم؟' },
    a: {
      en: 'We use local anaesthesia and go at your pace. Tell us at any point and we stop.',
      ar: 'نستخدم تخديراً موضعياً ونسير بحسب راحتك. أخبرنا في أي وقت وسنتوقف.',
    },
  },
  {
    q: { en: 'Do you treat children?', ar: 'هل تعالجون الأطفال؟' },
    a: {
      en: 'Yes. First visits are short and focus on getting comfortable.',
      ar: 'نعم. الزيارة الأولى قصيرة وتركز على أن يشعر الطفل بالراحة.',
    },
  },
  {
    q: { en: 'Are the prices final?', ar: 'هل الأسعار نهائية؟' },
    a: {
      en: 'These are sample prices for this template. A real clinic would list its own.',
      ar: 'هذه أسعار تجريبية لهذا القالب. العيادة الحقيقية تضع أسعارها.',
    },
  },
];

export type Service = {
  slug: string;
  title: Bi;
  text: Bi;
  intro: Bi;
  includes: Bi[];
  duration: Bi;
  from: number;
  doctor: number;
  img: string;
};

export const services: Service[] = [
  {
    slug: 'checkup',
    title: { en: 'Check-ups and cleaning', ar: 'فحص وتنظيف' },
    text: { en: 'Exam, X-ray if needed, scale and polish every six months.', ar: 'فحص وأشعة عند الحاجة وتنظيف وتلميع كل ستة أشهر.' },
    intro: {
      en: 'A routine visit catches small problems while they are cheap and painless to fix. We check teeth and gums, clean away plaque and explain what we see.',
      ar: 'الزيارة الدورية تكشف المشاكل الصغيرة وهي سهلة ورخيصة العلاج. نفحص الأسنان واللثة وننظف الجير ونشرح ما نراه.',
    },
    includes: [
      { en: 'Full exam of teeth and gums', ar: 'فحص كامل للأسنان واللثة' },
      { en: 'X-ray when needed', ar: 'أشعة عند الحاجة' },
      { en: 'Scale and polish', ar: 'تنظيف وتلميع' },
      { en: 'Written plan if anything needs work', ar: 'خطة مكتوبة إن احتاج شيء علاجاً' },
    ],
    duration: { en: '30 to 45 minutes', ar: '30 إلى 45 دقيقة' },
    from: 300,
    doctor: 0,
    img: '/img/room.jpg',
  },
  {
    slug: 'fillings',
    title: { en: 'Fillings and root canal', ar: 'حشوات وعلاج عصب' },
    text: { en: 'Tooth-coloured fillings and single-visit root canal where possible.', ar: 'حشوات بلون السن وعلاج عصب في زيارة واحدة عند الإمكان.' },
    intro: {
      en: 'If a tooth is damaged we repair it with a filling that matches its colour. When the nerve is infected, a root canal saves the tooth and ends the pain.',
      ar: 'إذا تضرر السن نرممه بحشوة بلون السن. وعند التهاب العصب يحفظ علاج العصب السن وينهي الألم.',
    },
    includes: [
      { en: 'Local anaesthesia', ar: 'تخدير موضعي' },
      { en: 'Tooth-coloured filling', ar: 'حشوة بلون السن' },
      { en: 'Root canal in one visit where possible', ar: 'علاج عصب في زيارة واحدة عند الإمكان' },
      { en: 'Aftercare advice', ar: 'تعليمات ما بعد العلاج' },
    ],
    duration: { en: '45 to 90 minutes', ar: '45 إلى 90 دقيقة' },
    from: 800,
    doctor: 0,
    img: '/img/office.jpg',
  },
  {
    slug: 'whitening',
    title: { en: 'Whitening', ar: 'تبييض الأسنان' },
    text: { en: 'In-clinic whitening with a shade guide before and after.', ar: 'تبييض داخل العيادة مع مقياس درجات اللون قبل وبعد.' },
    intro: {
      en: 'A single in-clinic session lifts stains from coffee, tea and age. We measure the shade before and after so you can see the change.',
      ar: 'جلسة واحدة داخل العيادة تزيل بقع القهوة والشاي والعمر. نقيس درجة اللون قبل وبعد لترى الفرق.',
    },
    includes: [
      { en: 'Cleaning before whitening', ar: 'تنظيف قبل التبييض' },
      { en: 'Gum protection', ar: 'حماية اللثة' },
      { en: 'Shade guide before and after', ar: 'مقياس اللون قبل وبعد' },
      { en: 'Care tips for sensitive teeth', ar: 'نصائح للأسنان الحساسة' },
    ],
    duration: { en: 'About 60 minutes', ar: 'حوالي 60 دقيقة' },
    from: 2500,
    doctor: 0,
    img: '/img/green.jpg',
  },
  {
    slug: 'braces',
    title: { en: 'Braces and aligners', ar: 'تقويم وشفاف' },
    text: { en: 'Metal, ceramic or clear options with a monthly payment plan.', ar: 'خيارات معدنية أو خزفية أو شفافة مع خطة دفع شهرية.' },
    intro: {
      en: 'We start with an exam and X-ray, then show you the options, the timeline and the full cost. Monthly check-ups keep treatment on track.',
      ar: 'نبدأ بالفحص والأشعة ثم نعرض عليك الخيارات والمدة والتكلفة الكاملة. زيارات شهرية تبقي العلاج في مساره.',
    },
    includes: [
      { en: 'Exam and X-ray', ar: 'فحص وأشعة' },
      { en: 'Metal, ceramic or clear options', ar: 'خيارات معدنية أو خزفية أو شفافة' },
      { en: 'Monthly payment plan', ar: 'خطة دفع شهرية' },
      { en: 'Retainers at the end', ar: 'مثبتات في النهاية' },
    ],
    duration: { en: '12 to 24 months', ar: 'من 12 إلى 24 شهراً' },
    from: 500,
    doctor: 1,
    img: '/img/clinic-room.jpg',
  },
  {
    slug: 'kids',
    title: { en: "Children's dentistry", ar: 'أسنان الأطفال' },
    text: { en: 'Gentle first visits, fluoride and sealants.', ar: 'زيارات أولى لطيفة وفلورايد وسدادات حماية.' },
    intro: {
      en: 'The first visit is short and about getting comfortable: a look, a ride in the chair and a sticker. Fluoride and sealants protect growing teeth.',
      ar: 'الزيارة الأولى قصيرة وهدفها أن يشعر الطفل بالراحة: نظرة وجلسة على الكرسي وملصق. الفلورايد والسدادات تحمي الأسنان النامية.',
    },
    includes: [
      { en: 'Gentle first visit', ar: 'زيارة أولى لطيفة' },
      { en: 'Fluoride treatment', ar: 'علاج بالفلورايد' },
      { en: 'Fissure sealants', ar: 'سدادات الشقوق' },
      { en: 'Brushing guide for parents', ar: 'دليل تفريش للأهل' },
    ],
    duration: { en: '20 to 30 minutes', ar: '20 إلى 30 دقيقة' },
    from: 300,
    doctor: 2,
    img: '/img/stetho.jpg',
  },
  {
    slug: 'medicine',
    title: { en: 'General medicine', ar: 'طب عام' },
    text: { en: 'Fever, blood pressure, blood tests and referrals.', ar: 'حمى وضغط وتحاليل دم وتحويلات.' },
    intro: {
      en: 'For everyday health problems: fever, blood pressure, blood tests and a referral to a specialist when you need one.',
      ar: 'للمشاكل الصحية اليومية: الحمى والضغط وتحاليل الدم والتحويل إلى أخصائي عند الحاجة.',
    },
    includes: [
      { en: 'Examination and advice', ar: 'فحص ونصيحة' },
      { en: 'Blood pressure and basic tests', ar: 'ضغط وتحاليل أساسية' },
      { en: 'Prescriptions', ar: 'وصفات علاجية' },
      { en: 'Referral letters', ar: 'خطابات تحويل' },
    ],
    duration: { en: '15 to 30 minutes', ar: '15 إلى 30 دقيقة' },
    from: 350,
    doctor: 2,
    img: '/img/stetho.jpg',
  },
];

export const credits: { file: string; title: string; author: string; license: string; url: string }[] = [
  {
    file: 'room.jpg',
    title: 'Dental treatment room featuring equipment and a chair in a modern clinic',
    author: 'Shixart1985',
    license: 'CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:Dental_treatment_room_featuring_equipment_and_a_chair_in_a_modern_clinic.jpg',
  },
  {
    file: 'office.jpg',
    title: 'Dentist office and equipment (49899000186)',
    author: 'Nenad Stojkovic',
    license: 'CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:Dentist_office_and_equipment_(49899000186).jpg',
  },
  {
    file: 'green.jpg',
    title: "Dentist's office in Zabrze, Poland, January 2022",
    author: 'MichalPL',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Dentist%E2%80%99s_office_in_Zabrze,_Poland,_Januray_2022.jpg',
  },
  {
    file: 'clinic-room.jpg',
    title: 'Behandlungsraum der Zahnmedizinischen Klinik in Mannheim (ZKW)',
    author: 'Dr. Dr. Valentin',
    license: 'CC BY-SA 3.0',
    url: 'https://commons.wikimedia.org/wiki/File:Behandlungsraum_der_Zahnmedizinischen_Klinik_in_Mannheim_(ZKW).jpg',
  },
  {
    file: 'stetho.jpg',
    title: 'Stethoscope-ja-2019',
    author: 'melvil',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Stethoscope-ja-2019.jpg',
  },
];
