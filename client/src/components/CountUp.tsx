'use client';

import React, { useEffect, useRef, useState } from 'react';

/**
 * Counts up to its value. The first time the number scrolls into view it
 * animates from zero; any later change of value (the figures arrive from the
 * dashboard after the first paint) animates from wherever it currently sits.
 */
export function CountUp({
  value,
  prefix = '',
  suffix = '',
  duration = 1400,
  className = '',
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const shownRef = useRef(0);
  const seen = useRef(false);
  const [shown, setShown] = useState(0);

  const animateTo = (target: number) => {
    const from = shownRef.current;
    if (from === target) {
      setShown(target);
      return;
    }
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = Math.round(from + (target - from) * eased);
      shownRef.current = next;
      setShown(next);
      if (p < 1) requestAnimationFrame(step);
      else {
        shownRef.current = target;
        setShown(target);
      }
    };
    requestAnimationFrame(step);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // After the first reveal, follow the value straight away.
    if (seen.current || typeof IntersectionObserver === 'undefined') {
      seen.current = true;
      animateTo(value);
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          seen.current = true;
          io.disconnect();
          animateTo(value);
        }),
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {shown}
      {suffix}
    </span>
  );
}
