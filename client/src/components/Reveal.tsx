'use client';

import React, { useEffect, useRef, useState } from 'react';

/**
 * Blocks arrive the way the approved reference does: they slide in sideways
 * into place and do not fade. In English (LTR) a block starts to the left of
 * where it lands and travels right; in Arabic (RTL) it mirrors and starts to
 * the right, travelling left.
 *
 * Card grids are not animated at all in the reference, so callers pass
 * `animate={false}` for them and the wrapper renders as a plain element.
 *
 * Content stays in the DOM and is visible when JavaScript or
 * IntersectionObserver is unavailable.
 */
export function Reveal({
  children,
  delay = 0,
  distance = 120,
  className = '',
  as = 'div',
  animate = true,
}: {
  children: React.ReactNode;
  /** Milliseconds before this block starts moving. */
  delay?: number;
  /** How far the block travels, in pixels. */
  distance?: number;
  className?: string;
  as?: 'div' | 'li' | 'section';
  animate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [travel, setTravel] = useState(distance);

  useEffect(() => {
    setRtl(document.documentElement.dir === 'rtl');
    // On a phone a 280px travel is most of the screen, so scale the distance
    // down with the viewport. Wide screens keep the measured value exactly.
    const clamp = () => setTravel(Math.round(Math.min(distance, window.innerWidth * 0.35)));
    clamp();
    window.addEventListener('resize', clamp);
    return () => window.removeEventListener('resize', clamp);
  }, [distance]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !animate) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    let io: IntersectionObserver | null = null;
    const observe = () => {
      if (io) return;
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setShown(true);
              if (io) io.disconnect();
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
      );
      io.observe(el);
    };

    // Wait until the page stops changing height before watching the block.
    // The page is briefly short while the images settle, and an observer created
    // during that moment reports blocks far down as visible, which revealed the
    // whole page at once so nothing animated when the reader actually reached it.
    let lastH = -1;
    let stable = 0;
    let raf = 0;
    const settle = () => {
      const h = document.documentElement.scrollHeight;
      if (h === lastH) stable += 1;
      else { lastH = h; stable = 0; }
      if (stable >= 4) { observe(); return; }
      raf = requestAnimationFrame(settle);
    };
    raf = requestAnimationFrame(settle);

    // Safety net, checked when it fires: a block that is on screen and still
    // hidden (print, snapshot tools, a browser that reflows late) is shown.
    const fallback = window.setTimeout(() => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) setShown(true);
    }, 2500);

    return () => {
      window.clearTimeout(fallback);
      cancelAnimationFrame(raf);
      if (io) io.disconnect();
    };
  }, [animate]);

  const Tag = as as 'div';

  if (!animate) {
    return (
      <Tag ref={ref} className={className}>
        {children}
      </Tag>
    );
  }

  const offset = rtl ? travel : -travel;

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={className}
      style={{
        transform: shown ? 'none' : `translate3d(${offset}px, 0, 0)`,
        transition: `transform .55s cubic-bezier(.16, 1, .3, 1) ${delay}ms`,
        willChange: 'transform',
      }}
    >
      {children}
    </Tag>
  );
}
