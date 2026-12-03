import { useEffect, useState } from 'react';
import { useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import * as m from 'motion/react-m';
import { useLocale } from '../i18n';

const LANG_NAME = { en: 'English', ar: 'العربية' } as const;

export function Header() {
  const { t, other, linkProps } = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 8));

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    { href: '#work', label: t.nav.work },
    { href: '#experience', label: t.nav.experience },
    { href: '#skills', label: t.nav.skills },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <a className="skip" href="#main">
        {t.nav.skip}
      </a>
      <div className="header__in">
        <a className="brand" href="#top" style={{ viewTransitionName: 'brand' }}>
          <span className="brand__mark" aria-hidden="true" dir="ltr">
            KS
          </span>
          <span>{t.name.full}</span>
        </a>

        <nav
          id="site-nav"
          className={`nav${open ? ' is-open' : ''}`}
          aria-label={t.nav.label}
          style={{ viewTransitionName: 'nav' }}
        >
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__tools" style={{ viewTransitionName: 'tools' }}>
          <a className="lang" aria-label={`${t.hero.switchLabel}: ${LANG_NAME[other]}`} {...linkProps(other)}>
            {LANG_NAME[other]}
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-btn__icon" aria-hidden="true" />
            <span className="sr-only">{t.nav.menu}</span>
          </button>
        </div>
      </div>
      <m.div className="header__progress" style={{ scaleX: progress }} aria-hidden="true" />
    </header>
  );
}
