import { useRef } from 'react';
import { useScroll, useSpring } from 'motion/react';
import * as m from 'motion/react-m';
import { useLocale } from '../i18n';
import { Reveal } from './Reveal';

export function Experience() {
  const { t } = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section className="section xp" id="experience" aria-labelledby="xp-title">
      <Reveal id="xp-title" className="section__title">
        {t.experience.heading}
      </Reveal>

      <div ref={ref} className="xp__wrap">
        <div className="xp__rail" aria-hidden="true">
          <m.span className="xp__fill" style={{ scaleY: fill }} />
        </div>
        <ol className="xp__list">
        {t.experience.roles.map((role) => (
          <li key={role.company} className="role">
            <div className="role__aside">
              <p className="role__period">{role.period}</p>
              <h3 className="role__company">
                <bdi>{role.company}</bdi>
              </h3>
              <p className="role__title">
                {role.title}
                <span className="role__place">{role.place}</span>
              </p>
            </div>
            <ul className="role__points">
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
        </ol>
      </div>
    </section>
  );
}
