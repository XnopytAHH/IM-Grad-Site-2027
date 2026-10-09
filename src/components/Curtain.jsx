import { useEffect, useState } from 'react';

const OPEN_DELAY_MS = 600;
const TOTAL_DURATION_MS = 4500;

// Wavy bottom edge of the top valance, drawn right to left on a 100 x 24 canvas.
const VALANCE_EDGE =
  'M100 8 C96 12 92 14 88 13 C86 12 85 9 84 11 C80 15 76 16 70 13 C66 11 62 9 58 13 ' +
  'C52 19 46 21 40 18 C34 15 30 11 26 11 C22 11 20 12 18 9 C16 6 12 6 8 9 C5 10 2 9 0 10';

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Red stage curtain that parts when the site first loads, then removes itself.
export default function Curtain() {
  const [isMounted, setIsMounted] = useState(() => !prefersReducedMotion());
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isMounted) return undefined;

    document.body.classList.add('curtain-active');
    const openTimer = setTimeout(() => setIsOpen(true), OPEN_DELAY_MS);
    const removeTimer = setTimeout(() => setIsMounted(false), TOTAL_DURATION_MS);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(removeTimer);
      document.body.classList.remove('curtain-active');
    };
  }, [isMounted]);

  if (!isMounted) return null;

  return (
    <div className={`curtain ${isOpen ? 'is-open' : ''}`} aria-hidden="true">
      <div className="curtain-panel curtain-panel-left" />
      <div className="curtain-panel curtain-panel-right" />
      <svg
        className="curtain-valance"
        viewBox="0 0 100 24"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="curtain-valance-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a050a" />
            <stop offset="1" stopColor="#8c1120" />
          </linearGradient>
        </defs>
        <path d={`${VALANCE_EDGE} V0 H100 Z`} fill="url(#curtain-valance-fill)" />
        <path
          d={VALANCE_EDGE}
          fill="none"
          stroke="#d7b66d"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
