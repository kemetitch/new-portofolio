import * as m from 'motion/react-m';
import { useLocale } from '../i18n';
import { Aurora } from './Backgrounds';
import { Reveal } from './Reveal';

export function Skills() {
  const { t } = useLocale();

  return (
    <section className="section skills on-dark" id="skills" aria-labelledby="skills-title">
      <Aurora />
      <Reveal id="skills-title" className="section__title">
        {t.skills.heading}
      </Reveal>

      <dl className="skills__list">
        {t.skills.groups.map((group) => (
          <div key={group.name} className="skills__row">
            <dt>{group.name}</dt>
            <dd>
              <ul className="tags tags--lg">
                {group.items.map((item, index) => (
                  <m.li
                    key={item}
                    className="tag anim"
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                    transition={{
                      type: 'spring',
                      stiffness: 220,
                      damping: 20,
                      delay: index * 0.05,
                    }}
                  >
                    {item}
                  </m.li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
