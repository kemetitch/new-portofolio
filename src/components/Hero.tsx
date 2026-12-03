import * as m from 'motion/react-m';
import { PROFILE } from '../content';
import { useLocale } from '../i18n';
import { DotWave } from './DotWave';
import { EASE_OUT } from './Reveal';

export function Hero() {
  const { t } = useLocale();

  const line = (delay: number) => ({
    initial: { y: '110%' },
    animate: { y: '0%' },
    transition: { duration: 1, ease: EASE_OUT, delay },
  });
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE_OUT, delay },
  });

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <DotWave />
      <div className="hero__in">
        <m.p className="hero__status anim" {...fade(0)}>
          <span className="hero__pulse" aria-hidden="true" />
          {t.hero.location}
        </m.p>

        <h1 id="hero-title" className="hero__title" style={{ viewTransitionName: 'hero-title' }}>
          <span className="hero__name">
            <span className="hero__line">
              <m.span className="anim" {...line(0.1)}>
                {t.name.first}
              </m.span>
            </span>{' '}
            <span className="hero__line">
              <m.span className="anim" {...line(0.2)}>
                {t.name.last}
              </m.span>
            </span>
          </span>
          <span className="sr-only">, </span>
          <m.span className="hero__role anim" {...fade(0.5)}>
            {t.hero.role}
          </m.span>
        </h1>

        <m.p className="hero__intro anim" {...fade(0.62)}>
          {t.hero.intro}
        </m.p>

        <m.div className="hero__actions anim" {...fade(0.74)}>
          <a className="btn" href="#work">
            {t.hero.ctaWork}
          </a>
          <a className="btn btn--ghost" href={PROFILE.cv} download>
            {t.hero.ctaCv}
          </a>
        </m.div>
      </div>
    </section>
  );
}
