export type Locale = 'en' | 'ar';

export const LOCALES: Locale[] = ['en', 'ar'];

export const PROFILE = {
  email: 'kareem.shehab2255@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kareem-shehab-73390a197/',
  github: 'https://github.com/kemetitch',
  cv: '/kareem-shehab-cv.pdf',
  nameEn: 'Kareem Shehab',
  nameAr: 'كريم شهاب',
};

export const localePath = (locale: Locale) => (locale === 'ar' ? '/ar/' : '/');
export const localeFromPath = (path: string): Locale =>
  /^\/ar(\/|$)/.test(path) ? 'ar' : 'en';
export const dirOf = (locale: Locale) => (locale === 'ar' ? 'rtl' : 'ltr');

export interface Content {
  meta: { title: string; description: string; ogAlt: string };
  name: { first: string; last: string; full: string; other: string };
  nav: {
    label: string;
    skip: string;
    menu: string;
    work: string;
    experience: string;
    skills: string;
    contact: string;
  };
  hero: {
    role: string;
    intro: string;
    ctaWork: string;
    ctaCv: string;
    location: string;
    switchLabel: string;
  };
  about: string;
  work: {
    heading: string;
    govHeading: string;
    gov: { name: string; kind: string; stack: string[]; body: string }[];
    corpHeading: string;
    sites: {
      title: string;
      stack: string[];
      body: string;
      visit: string;
      links: { name: string; url: string; domain: string }[];
    };
    products: {
      title: string;
      stack: string[];
      body: string;
      items: { name: string; label: string }[];
    };
  };
  experience: {
    heading: string;
    roles: { company: string; title: string; period: string; place: string; points: string[] }[];
  };
  skills: { heading: string; groups: { name: string; items: string[] }[] };
  details: {
    education: { heading: string; school: string; degree: string; years: string; grade: string };
    certs: { heading: string; items: { name: string; issuer: string }[] };
    languages: { heading: string; items: { name: string; level: string }[] };
  };
  contact: {
    heading: string;
    body: string;
    emailLabel: string;
    linkedin: string;
    github: string;
    cv: string;
    footer: string;
  };
}

const siteLinks = [
  { url: 'https://www.3pillars-sa.com/', domain: '3pillars-sa.com' },
  { url: 'https://www.3pillars-it.com/en', domain: '3pillars-it.com' },
  { url: 'https://www.3pillars-digits.com/en', domain: '3pillars-digits.com' },
  { url: 'https://www.enviromet-sa.com/', domain: 'enviromet-sa.com' },
];

const en: Content = {
  meta: {
    title: 'Kareem Shehab | Frontend Engineer – Angular, React, Next.js',
    description:
      'Frontend engineer in Cairo building accessible Arabic and English interfaces for Saudi government platforms, enterprise products and CMS-driven websites.',
    ogAlt: 'Kareem Shehab, frontend engineer: Angular, React and Next.js, Arabic and English interfaces',
  },
  name: { first: 'Kareem', last: 'Shehab', full: 'Kareem Shehab', other: 'كريم شهاب' },
  nav: {
    label: 'Sections',
    skip: 'Skip to content',
    menu: 'Menu',
    work: 'Work',
    experience: 'Experience',
    skills: 'Skills',
    contact: 'Contact',
  },
  hero: {
    role: 'Frontend engineer',
    intro:
      'I build Arabic and English interfaces for Saudi government platforms and enterprise products, and corporate websites that editors can run without a developer.',
    ctaWork: 'See the work',
    ctaCv: 'Download CV',
    location: 'Based in Cairo, Egypt',
    switchLabel: 'Language',
  },
  about:
    'Nearly four years building web applications for major Saudi government entities and enterprise platforms. I deliver responsive, accessible interfaces, and I have independently built corporate websites with custom content management.',
  work: {
    heading: 'Selected work',
    govHeading: 'Saudi government platforms',
    gov: [
      {
        name: 'General Administration of Mujahideen',
        kind: 'Attendance and time management system',
        stack: ['Angular', 'DGA design system'],
        body: 'Developed attendance and time management screens with backend API integration, using DGA-aligned components and layouts with WCAG accessibility practices.',
      },
      {
        name: 'Nuclear and Radiological Regulatory Commission',
        kind: 'Digital services platform',
        stack: ['Angular'],
        body: 'Contributed to frontend development for the commission’s digital services, delivering reusable UI components and responsive layouts with a focus on accessibility.',
      },
      {
        name: 'Saudi Conventions and Exhibitions General Authority',
        kind: 'Arabic and English government platform',
        stack: ['Angular', 'DGA design system', 'Figma'],
        body: 'Translated Figma designs into responsive Arabic and English pages, implementing the DGA design system across components and layouts with WCAG accessibility practices.',
      },
      {
        name: 'General Authority for Survey and Geospatial Information',
        kind: 'Government website UI',
        stack: ['HTML', 'CSS'],
        body: 'Implemented the website UI for Saudi Arabia’s national surveying and geospatial authority, translating designs into responsive pages.',
      },
    ],
    corpHeading: 'Corporate websites and enterprise products',
    sites: {
      title: 'Three Pillars Group and subsidiary websites',
      stack: ['Next.js', 'Payload CMS', 'Supabase'],
      body: 'Four websites developed independently, from frontend implementation to custom CMS. Non-technical teams create pages, configure sections, control navigation and edit by role.',
      visit: 'Visit',
      links: [
        { name: '3Pillars Group', ...siteLinks[0] },
        { name: '3Pillars IT', ...siteLinks[1] },
        { name: '3Pillars Digits', ...siteLinks[2] },
        { name: 'EnviroMet', ...siteLinks[3] },
      ],
    },
    products: {
      title: 'EZStaffs, EZVenues and EZTicket',
      stack: ['Angular'],
      body: 'Frontend development across three enterprise products: application features, backend API integration and consistent, reusable UI components.',
      items: [
        { name: 'EZStaffs', label: 'Event staffing' },
        { name: 'EZVenues', label: 'Venue booking' },
        { name: 'EZTicket', label: 'Ticketing' },
      ],
    },
  },
  experience: {
    heading: 'Experience',
    roles: [
      {
        company: 'Three Pillars Technology and Communications Co.',
        title: 'Frontend Developer',
        period: 'Feb 2024 – Present',
        place: 'Cairo, Egypt',
        points: [
          'Delivered frontend features for the Nuclear and Radiological Regulatory Commission (NRRC), the Saudi Conventions and Exhibitions General Authority and the General Administration of Mujahideen using Angular.',
          'Implemented the Digital Government Authority (DGA) design system during its early rollout for the exhibitions authority and Mujahideen platforms, translating its guidelines into reusable UI components and accessible layouts.',
          'Implemented the website UI for the General Authority for Survey and Geospatial Information (GEOSA), translating designs into responsive layouts using HTML and CSS.',
          'Developed frontend features for EZStaffs, EZVenues and EZTicket, creating reusable UI components and integrating backend services using Angular.',
          'Independently developed four corporate websites with custom content management using Next.js, Payload CMS and Supabase.',
          'Built configurable page layouts, custom content collections and role-based editing permissions, so editors create pages, manage navigation and reorder or hide sections on their own.',
          'Improved frontend performance and usability across production websites through code refactoring, rendering improvements and fixes for responsive layouts and cross-browser compatibility.',
        ],
      },
      {
        company: 'Data Value',
        title: 'Frontend Developer',
        period: 'Jan 2023 – Jan 2024',
        place: 'Egypt',
        points: [
          'Developed responsive web applications using React and TypeScript, building reusable components and implementing state management to support maintainable frontend code.',
          'Integrated REST APIs and managed asynchronous data flows, collaborating with designers and backend developers to deliver application features.',
          'Improved performance through refactoring, lazy loading and code splitting; addressed accessibility and cross-browser compatibility.',
        ],
      },
    ],
  },
  skills: {
    heading: 'Skills',
    groups: [
      { name: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'] },
      { name: 'Frameworks and libraries', items: ['Angular', 'React', 'Next.js'] },
      { name: 'Styling', items: ['Tailwind CSS', 'Sass', 'Bootstrap'] },
      {
        name: 'CMS and data',
        items: ['Payload CMS', 'Supabase', 'Headless CMS', 'REST API integration'],
      },
      {
        name: 'Frontend architecture',
        items: [
          'Reusable components',
          'State management',
          'Dynamic page builders',
          'Role-based access control',
        ],
      },
      {
        name: 'UI and quality',
        items: [
          'Responsive design',
          'RTL/LTR interfaces',
          'DGA design system implementation',
          'WCAG accessibility',
          'Web performance',
          'Cross-browser compatibility',
        ],
      },
      { name: 'Tools', items: ['Git', 'GitHub', 'Figma'] },
    ],
  },
  details: {
    education: {
      heading: 'Education',
      school: 'Misr Higher Institute for Commerce and Computers',
      degree: 'Bachelor of Computer Science',
      years: '2019 – 2023',
      grade: 'GPA 3.3 (Very Good)',
    },
    certs: {
      heading: 'Certifications and achievements',
      items: [
        { name: 'Front-End Development Using React', issuer: 'Information Technology Institute (ITI)' },
        { name: 'Certificate of Achievement', issuer: 'ACPC Championship' },
      ],
    },
    languages: {
      heading: 'Spoken languages',
      items: [
        { name: 'Arabic', level: 'Native' },
        { name: 'English', level: 'Professional working proficiency' },
      ],
    },
  },
  contact: {
    heading: 'Need an interface that works in both directions?',
    body: 'Email is the fastest way to reach me.',
    emailLabel: 'Email Kareem',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cv: 'Download CV',
    footer: 'Designed and built with React.',
  },
};

const ar: Content = {
  meta: {
    title: 'كريم شهاب | مهندس واجهات أمامية – Angular و React و Next.js',
    description:
      'مهندس واجهات أمامية في القاهرة يبني واجهات عربية وإنجليزية سهلة الوصول لمنصات حكومية سعودية ومنتجات مؤسسية ومواقع شركات بأنظمة إدارة محتوى.',
    ogAlt: 'كريم شهاب، مهندس واجهات أمامية: Angular و React و Next.js، وواجهات بالعربية والإنجليزية',
  },
  name: { first: 'كريم', last: 'شهاب', full: 'كريم شهاب', other: 'Kareem Shehab' },
  nav: {
    label: 'الأقسام',
    skip: 'انتقل إلى المحتوى',
    menu: 'القائمة',
    work: 'الأعمال',
    experience: 'الخبرة',
    skills: 'المهارات',
    contact: 'تواصل',
  },
  hero: {
    role: 'مهندس واجهات أمامية',
    intro:
      'أبني واجهات عربية وإنجليزية لمنصات حكومية سعودية ومنتجات مؤسسية، ومواقع شركات يديرها المحررون دون الحاجة إلى مطوّر.',
    ctaWork: 'استعرض الأعمال',
    ctaCv: 'تحميل السيرة الذاتية',
    location: 'مقيم في القاهرة، مصر',
    switchLabel: 'اللغة',
  },
  about:
    'قرابة أربع سنوات في بناء تطبيقات الويب لجهات حكومية سعودية كبرى ومنصات مؤسسية. أقدّم واجهات متجاوبة وسهلة الوصول، وطوّرتُ بشكل مستقل مواقع شركات بأنظمة إدارة محتوى مخصصة.',
  work: {
    heading: 'أعمال مختارة',
    govHeading: 'منصات حكومية سعودية',
    gov: [
      {
        name: 'الإدارة العامة للمجاهدين',
        kind: 'نظام الحضور وإدارة الوقت',
        stack: ['Angular', 'نظام تصميم DGA'],
        body: 'طوّرتُ شاشات الحضور وإدارة الوقت مع ربطها بواجهات البرمجة الخلفية، باستخدام مكونات وتخطيطات متوافقة مع نظام تصميم هيئة الحكومة الرقمية وممارسات سهولة الوصول WCAG.',
      },
      {
        name: 'هيئة الرقابة النووية والإشعاعية',
        kind: 'منصة الخدمات الرقمية',
        stack: ['Angular'],
        body: 'شاركتُ في تطوير الواجهة الأمامية للخدمات الرقمية للهيئة، وقدّمتُ مكونات واجهة قابلة لإعادة الاستخدام وتخطيطات متجاوبة مع التركيز على سهولة الوصول.',
      },
      {
        name: 'الهيئة العامة للمعارض والمؤتمرات',
        kind: 'منصة حكومية بالعربية والإنجليزية',
        stack: ['Angular', 'نظام تصميم DGA', 'Figma'],
        body: 'حوّلتُ تصاميم Figma إلى صفحات متجاوبة بالعربية والإنجليزية، وطبّقتُ نظام تصميم هيئة الحكومة الرقمية على المكونات والتخطيطات مع ممارسات سهولة الوصول WCAG.',
      },
      {
        name: 'الهيئة العامة للمساحة والمعلومات الجيومكانية',
        kind: 'واجهة موقع حكومي',
        stack: ['HTML', 'CSS'],
        body: 'نفّذتُ واجهة موقع الجهة الوطنية للمساحة والمعلومات الجيومكانية في المملكة العربية السعودية، وحوّلتُ التصاميم إلى صفحات متجاوبة.',
      },
    ],
    corpHeading: 'مواقع شركات ومنتجات مؤسسية',
    sites: {
      title: 'مواقع مجموعة Three Pillars وشركاتها التابعة',
      stack: ['Next.js', 'Payload CMS', 'Supabase'],
      body: 'أربعة مواقع طوّرتُها بشكل مستقل، من تنفيذ الواجهة الأمامية إلى نظام إدارة المحتوى المخصص. تستطيع الفرق غير التقنية إنشاء الصفحات وضبط الأقسام والتحكم في التنقل والتحرير حسب الصلاحيات.',
      visit: 'زيارة',
      links: [
        { name: '3Pillars Group', ...siteLinks[0] },
        { name: '3Pillars IT', ...siteLinks[1] },
        { name: '3Pillars Digits', ...siteLinks[2] },
        { name: 'EnviroMet', ...siteLinks[3] },
      ],
    },
    products: {
      title: 'EZStaffs و EZVenues و EZTicket',
      stack: ['Angular'],
      body: 'تطوير الواجهة الأمامية لثلاثة منتجات مؤسسية: خصائص التطبيقات، والربط مع الواجهات الخلفية، ومكونات واجهة متسقة وقابلة لإعادة الاستخدام.',
      items: [
        { name: 'EZStaffs', label: 'توظيف كوادر الفعاليات' },
        { name: 'EZVenues', label: 'حجز القاعات' },
        { name: 'EZTicket', label: 'إصدار التذاكر' },
      ],
    },
  },
  experience: {
    heading: 'الخبرة',
    roles: [
      {
        company: 'Three Pillars Technology and Communications Co.',
        title: 'مطوّر واجهات أمامية',
        period: 'فبراير 2024 – حتى الآن',
        place: 'القاهرة، مصر',
        points: [
          'نفّذتُ خصائص الواجهة الأمامية لهيئة الرقابة النووية والإشعاعية، والهيئة العامة للمعارض والمؤتمرات، والإدارة العامة للمجاهدين باستخدام Angular.',
          'طبّقتُ نظام تصميم هيئة الحكومة الرقمية (DGA) في مرحلة إطلاقه المبكرة على منصتَي هيئة المعارض والمجاهدين، وحوّلتُ إرشاداته إلى مكونات واجهة قابلة لإعادة الاستخدام وتخطيطات سهلة الوصول.',
          'نفّذتُ واجهة موقع الهيئة العامة للمساحة والمعلومات الجيومكانية، وحوّلتُ التصاميم إلى تخطيطات متجاوبة باستخدام HTML و CSS.',
          'طوّرتُ خصائص الواجهة الأمامية لمنتجات EZStaffs و EZVenues و EZTicket، وأنشأتُ مكونات واجهة قابلة لإعادة الاستخدام وربطتُها بالخدمات الخلفية باستخدام Angular.',
          'طوّرتُ بشكل مستقل أربعة مواقع شركات بأنظمة إدارة محتوى مخصصة باستخدام Next.js و Payload CMS و Supabase.',
          'بنيتُ تخطيطات صفحات قابلة للتهيئة، ومجموعات محتوى مخصصة، وصلاحيات تحرير حسب الأدوار، ليتمكن المحررون من إنشاء الصفحات وإدارة التنقل وإعادة ترتيب الأقسام أو إخفائها باستقلالية.',
          'حسّنتُ أداء الواجهات وسهولة استخدامها في المواقع العاملة عبر إعادة هيكلة الشيفرة، وتحسين العرض، ومعالجة مشكلات التخطيطات المتجاوبة والتوافق بين المتصفحات.',
        ],
      },
      {
        company: 'Data Value',
        title: 'مطوّر واجهات أمامية',
        period: 'يناير 2023 – يناير 2024',
        place: 'مصر',
        points: [
          'طوّرتُ تطبيقات ويب متجاوبة باستخدام React و TypeScript، وبنيتُ مكونات قابلة لإعادة الاستخدام وطبّقتُ إدارة الحالة لدعم شيفرة واجهات سهلة الصيانة.',
          'ربطتُ واجهات REST API وأدرتُ تدفقات البيانات غير المتزامنة، بالتعاون مع المصممين ومطوّري الواجهات الخلفية لتسليم خصائص التطبيقات.',
          'حسّنتُ الأداء عبر إعادة الهيكلة والتحميل المؤجل وتقسيم الشيفرة، وعالجتُ سهولة الوصول والتوافق بين المتصفحات.',
        ],
      },
    ],
  },
  skills: {
    heading: 'المهارات',
    groups: [
      { name: 'لغات البرمجة', items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'] },
      { name: 'الأطر والمكتبات', items: ['Angular', 'React', 'Next.js'] },
      { name: 'التنسيق', items: ['Tailwind CSS', 'Sass', 'Bootstrap'] },
      {
        name: 'إدارة المحتوى والبيانات',
        items: ['Payload CMS', 'Supabase', 'Headless CMS', 'ربط REST API'],
      },
      {
        name: 'معمارية الواجهات',
        items: [
          'مكونات قابلة لإعادة الاستخدام',
          'إدارة الحالة',
          'منشئات صفحات ديناميكية',
          'التحكم في الوصول حسب الأدوار',
        ],
      },
      {
        name: 'الواجهة والجودة',
        items: [
          'التصميم المتجاوب',
          'واجهات RTL/LTR',
          'تطبيق نظام تصميم DGA',
          'سهولة الوصول WCAG',
          'أداء الويب',
          'التوافق بين المتصفحات',
        ],
      },
      { name: 'الأدوات', items: ['Git', 'GitHub', 'Figma'] },
    ],
  },
  details: {
    education: {
      heading: 'التعليم',
      school: 'معهد مصر العالي للتجارة والحاسبات',
      degree: 'بكالوريوس علوم الحاسب',
      years: '2019 – 2023',
      grade: 'المعدل 3.3 (جيد جدًا)',
    },
    certs: {
      heading: 'الشهادات والإنجازات',
      items: [
        { name: 'تطوير الواجهات الأمامية باستخدام React', issuer: 'معهد تكنولوجيا المعلومات (ITI)' },
        { name: 'شهادة إنجاز', issuer: 'بطولة ACPC' },
      ],
    },
    languages: {
      heading: 'اللغات',
      items: [
        { name: 'العربية', level: 'اللغة الأم' },
        { name: 'الإنجليزية', level: 'إجادة مهنية' },
      ],
    },
  },
  contact: {
    heading: 'واجهة تحتاج أن تعمل في الاتجاهين؟',
    body: 'البريد الإلكتروني أسرع وسيلة للتواصل معي.',
    emailLabel: 'راسل كريم',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cv: 'تحميل السيرة الذاتية',
    footer: 'صُمّم وبُني باستخدام React.',
  },
};

export const CONTENT: Record<Locale, Content> = { en, ar };
