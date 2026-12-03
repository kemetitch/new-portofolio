import { useEffect, useRef } from 'react';

/**
 * A faint drifting grid with a soft light that follows the mouse across the
 * section it sits in. The drift is pure CSS; this only tracks the pointer.
 */
export function GridBg() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = host.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);
        el.style.setProperty('--glow-on', '1');
      });
    };
    const onLeave = () => el.style.setProperty('--glow-on', '0');

    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="bg-grid" aria-hidden="true">
      <span className="bg-grid__lines" />
      <span className="bg-grid__glow" />
    </div>
  );
}

/** Slow-moving pools of light behind a dark section. CSS only. */
export function Aurora() {
  return (
    <div className="bg-aurora" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}
