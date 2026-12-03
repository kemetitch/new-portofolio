import { useEffect, useRef } from 'react';

type Tone = 'light' | 'dark';

const RGB: Record<Tone, [number, number, number]> = {
  light: [27, 131, 84],
  dark: [125, 222, 170],
};

const TAU = Math.PI * 2;
const BUCKETS = 24;

/**
 * A field of dots laid on a plane in perspective, rolling like a slow swell.
 * Dots near the pointer brighten. Pauses when off screen or in a hidden tab,
 * and draws a single still frame when reduced motion is requested.
 */
export function DotWave({ tone = 'light' }: { tone?: Tone }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    const host = canvas?.parentElement;
    if (!canvas || !ctx || !host) return;

    const [r, g, b] = RGB[tone];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const buckets: number[][] = Array.from({ length: BUCKETS }, () => []);

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let time = 2;
    let last = 0;
    let frame = 0;
    let running = false;
    let inView = false;
    let parallax = 0.5;
    const pointer = { x: -9999, y: -9999, nx: 0.5 };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      if (!width || !height) return;

      const fov = 520;
      const depth = 900;
      const horizon = height * 0.3;
      const lift = height * 0.66;
      const spanX = width * 1.8;
      parallax += (pointer.nx - parallax) * 0.04;
      const shift = (parallax - 0.5) * -90;

      for (let j = rows - 1; j >= 0; j--) {
        const z = (j / (rows - 1)) * depth;
        const s = fov / (fov + z);
        const far = j / rows;
        for (let i = 0; i < cols; i++) {
          const u = i / (cols - 1) - 0.5;
          const wave =
            Math.sin(i * 0.21 + time * 0.8) * 16 +
            Math.cos(j * 0.32 - time * 0.6) * 14 +
            Math.sin((i - j) * 0.09 + time * 0.4) * 10;
          const x = width / 2 + (u * spanX + shift) * s;
          const y = horizon + (lift + wave) * s;
          if (x < -4 || x > width + 4 || y > height + 4) continue;

          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 150);
          const radius = (0.6 + 1.5 * s) * (1 + near * 1.1);
          const alpha =
            (0.1 + 0.6 * s * s) * (0.8 + wave / 90) * (1 - far * 0.55) + near * 0.55;
          const k = Math.max(0, Math.min(BUCKETS - 1, Math.floor(alpha * BUCKETS)));
          buckets[k].push(x, y, radius);
        }
      }

      // One path per opacity level keeps this to ~24 fills a frame.
      for (let k = 0; k < BUCKETS; k++) {
        const list = buckets[k];
        if (!list.length) continue;
        ctx.fillStyle = `rgba(${r},${g},${b},${((k + 0.5) / BUCKETS).toFixed(3)})`;
        ctx.beginPath();
        for (let n = 0; n < list.length; n += 3) {
          ctx.moveTo(list[n] + list[n + 2], list[n + 1]);
          ctx.arc(list[n], list[n + 1], list[n + 2], 0, TAU);
        }
        ctx.fill();
        list.length = 0;
      }
    };

    const loop = (now: number) => {
      time += Math.min(64, now - last) / 1000;
      last = now;
      draw();
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduced || !inView || document.hidden) return;
      running = true;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.round(Math.min(96, Math.max(34, width / 17)));
      rows = Math.round(Math.min(40, Math.max(22, height / 22)));
      draw();
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.nx = pointer.x / Math.max(1, width);
    };

    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
      pointer.nx = 0.5;
    };

    const onVisibility = () => (document.hidden ? stop() : start());

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    });
    const ro = new ResizeObserver(resize);

    io.observe(canvas);
    ro.observe(canvas);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [tone]);

  return <canvas ref={ref} className={`dotwave dotwave--${tone}`} aria-hidden="true" />;
}
