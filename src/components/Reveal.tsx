import { useRef, type ReactNode } from 'react';
import { useInView } from 'motion/react';
import * as m from 'motion/react-m';

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface RevealProps {
  as?: 'h2' | 'h3' | 'p';
  id?: string;
  className?: string;
  delay?: number;
  children: ReactNode;
}

/** Text rises out of a clipped line, the same move the hero name makes on load. */
export function Reveal({ as = 'h2', id, className = '', delay = 0, children }: RevealProps) {
  const Tag = as;
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  // Observe the wrapper: the moving child starts clipped, so it never "intersects".
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });

  return (
    <Tag ref={ref} id={id} className={`reveal ${className}`}>
      <m.span
        className="reveal__in anim"
        initial={{ y: '108%' }}
        animate={{ y: inView ? '0%' : '108%' }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay }}
      >
        {children}
      </m.span>
    </Tag>
  );
}
