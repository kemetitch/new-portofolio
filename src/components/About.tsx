import { useRef } from 'react';
import {
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import * as m from 'motion/react-m';
import { useLocale } from '../i18n';
import { GridBg } from './Backgrounds';

function Word({
  children,
  progress,
  range,
  still,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  still: boolean;
}) {
  const opacity = useTransform(progress, (value) => {
    if (still) return 1;
    const local = (value - range[0]) / (range[1] - range[0]);
    return 0.16 + 0.84 * Math.min(1, Math.max(0, local));
  });
  return (
    <m.span className="anim" style={{ opacity }}>
      {children}{' '}
    </m.span>
  );
}

/** The summary inks itself in, word by word, as it is scrolled through. */
export function About() {
  const { t } = useLocale();
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.55'] });
  const words = t.about.split(' ');

  return (
    <section className="about" aria-label={t.name.full}>
      <GridBg />
      <p ref={ref} className="about__text">
        {words.map((word, index) => (
          <Word
            key={`${index}-${word}`}
            progress={scrollYProgress}
            range={[index / words.length, (index + 1.5) / words.length]}
            still={reduced}
          >
            {word}
          </Word>
        ))}
      </p>
    </section>
  );
}
