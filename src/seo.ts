import { CONTENT, LOCALES, PROFILE, localePath, type Locale } from './content';

const esc = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const OG_LOCALE: Record<Locale, string> = { en: 'en_US', ar: 'ar_EG' };

function jsonLd(locale: Locale, siteUrl: string) {
  const t = CONTENT[locale];
  const pageUrl = siteUrl ? siteUrl + localePath(locale) : undefined;
  const personId = siteUrl ? `${siteUrl}/#kareem-shehab` : undefined;
  const current = t.experience.roles[0];

  const person = {
    '@type': 'Person',
    '@id': personId,
    name: PROFILE.nameEn,
    alternateName: PROFILE.nameAr,
    givenName: 'Kareem',
    familyName: 'Shehab',
    jobTitle: t.hero.role,
    description: t.meta.description,
    url: pageUrl,
    image: siteUrl ? `${siteUrl}/og.png` : undefined,
    email: `mailto:${PROFILE.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Cairo', addressCountry: 'EG' },
    sameAs: [PROFILE.linkedin, PROFILE.github],
    worksFor: { '@type': 'Organization', name: current.company },
    alumniOf: { '@type': 'CollegeOrUniversity', name: t.details.education.school },
    knowsLanguage: ['ar', 'en'],
    knowsAbout: [
      'Frontend development',
      'Angular',
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Payload CMS',
      'Supabase',
      'Tailwind CSS',
      'Web accessibility (WCAG)',
      'RTL and LTR interfaces',
      'DGA design system',
      'Web performance',
    ],
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        url: pageUrl,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: locale,
        mainEntity: person,
      },
      {
        '@type': 'WebSite',
        url: siteUrl || undefined,
        name: PROFILE.nameEn,
        inLanguage: LOCALES,
      },
    ],
  };
}

/** Per-language tags injected into <head> at build time. */
export function headTags(locale: Locale, siteUrl: string) {
  const t = CONTENT[locale];
  const other: Locale = locale === 'en' ? 'ar' : 'en';
  const abs = (path: string) => (siteUrl ? siteUrl + path : path);
  const tags: string[] = [
    `<title>${esc(t.meta.title)}</title>`,
    `<meta name="description" content="${esc(t.meta.description)}" />`,
    `<meta name="author" content="${PROFILE.nameEn}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
  ];

  if (siteUrl) {
    tags.push(
      `<link rel="canonical" href="${abs(localePath(locale))}" />`,
      ...LOCALES.map(
        (code) => `<link rel="alternate" hreflang="${code}" href="${abs(localePath(code))}" />`,
      ),
      `<link rel="alternate" hreflang="x-default" href="${abs(localePath('en'))}" />`,
      `<meta property="og:url" content="${abs(localePath(locale))}" />`,
    );
  }

  tags.push(
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:site_name" content="${PROFILE.nameEn}" />`,
    `<meta property="og:title" content="${esc(t.meta.title)}" />`,
    `<meta property="og:description" content="${esc(t.meta.description)}" />`,
    `<meta property="og:locale" content="${OG_LOCALE[locale]}" />`,
    `<meta property="og:locale:alternate" content="${OG_LOCALE[other]}" />`,
    `<meta property="og:image" content="${abs('/og.png')}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(t.meta.ogAlt)}" />`,
    `<meta property="profile:first_name" content="Kareem" />`,
    `<meta property="profile:last_name" content="Shehab" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(t.meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(t.meta.description)}" />`,
    `<meta name="twitter:image" content="${abs('/og.png')}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd(locale, siteUrl)).replace(/</g, '\\u003c')}</script>`,
  );

  return tags.join('\n    ');
}
